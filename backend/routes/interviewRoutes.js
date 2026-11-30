const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


router.post("/schedule", authMiddleware, authorizeRoles("company"), async(req, res) => {
    try {
        const { application_id, interview_date, meeting_link } = req.body;

        const formattedDate = new Date(interview_date);

        // Save interview details
        const result = await pool.query(
            `INSERT INTO Interview(application_id, interview_date, meeting_link)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [application_id, formattedDate, meeting_link]
        );
        
        await pool.query(
            `INSERT INTO ApplicationTimeline(application_id, status)
             VALUES ($1, $2)`,
            [application_id, "Interview Scheduled"]
        );

        res.json({
            message: "Interview scheduled successfully",
            interview: result.rows[0]
        });

    } catch(error) {
        console.log("FULL ERROR:", error);
        res.status(500).json({ error: error.message });
    }
});

router.get("/my-interviews", authMiddleware, authorizeRoles("student"), async(req, res) =>  {
    try{
        const result = await pool.query(`SELECT i.interview_id, i.interview_date, i.meeting_link, j.title AS job_title, c.name AS company_name FROM Interview i JOIN Application a ON i.application_id = a.application_id JOIN Job j ON a.job_id = j.job_id JOIN Company c ON j.company_id = c.company_id WHERE a.student_id = $1 ORDER BY interview_date ASC`, [req.user.student_id]);
        res.json(result.rows);
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});
module.exports = router;
