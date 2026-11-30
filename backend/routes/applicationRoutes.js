const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware'); 
const authorizeRoles = require('../middleware/roleMiddleware');

router.get('/', authMiddleware, authorizeRoles('company'), async(req, res) =>  {
    try{
        const company_id = req.user.company_id;
        const result = await pool.query(`SELECT a.*, s.name AS student_name, s.email, s.branch, s.cgpa, s.skills, s.resume, j.title AS job_title FROM application a JOIN Job j ON a.job_id = j.job_id JOIN Student s ON a.student_id = s.student_id WHERE j.company_id = $1`, [company_id]);
        res.json(result.rows);
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.get("/timeline/:id", authMiddleware, async(req, res) => {
    try{
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM ApplicationTimeline WHERE application_id = $1 ORDER BY updated_at ASC`, [id]);
        res.json(result.rows);
    }
    catch(error){
        res.status(500).json({ error : error.message });
    }
});

router.post('/', authMiddleware, authorizeRoles('student') , async(req, res) =>  {
    try{
        const {job_id} = req.body;
        const student_id = req.user.student_id;
        const existing = await pool.query(`SELECT * FROM Application WHERE job_id = $1 AND student_id = $2`, [job_id, student_id]);
        if(existing.rows.length  > 0){
            return res.status(400).json({message : 'Already applied for this Job.'});
        }

        const studentResult = await pool.query(`SELECT cgpa FROM Student WHERE student_id = $1`, [student_id]);
        const jobResult = await pool.query(`SELECT min_cgpa FROM Job WHERE job_id = $1`, [job_id]);

        const studentCgpa = studentResult.rows[0].cgpa;
        const requiredCgpa = jobResult.rows[0].min_cgpa;

        if(studentCgpa < requiredCgpa){
            return res.status(400).json({message : 'CGPA requirement not met. '});
        }

        const result = await pool.query(`INSERT INTO Application(job_id, student_id) VALUES ($1, $2) RETURNING *`, [job_id, student_id]);
        await pool.query(`INSERT INTO ApplicationTimeline(application_id, status) VALUES($1, $2)`, [result.rows[0].application_id, "Applied"]);
        res.json({message : "Application created Successfully", application : result.rows[0]});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.put('/:id', authMiddleware, authorizeRoles('company'), async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const company_id = req.user.company_id;

        const allowedStatuses = ['Shortlisted', 'Rejected', 'Selected'];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid application status'
            });
        }

        const check = await pool.query(
            `SELECT j.company_id
             FROM Application a
             JOIN Job j ON a.job_id = j.job_id
             WHERE a.application_id = $1`,
            [id]
        );

        if (check.rows.length === 0) {
            return res.status(404).json({
                message: 'Application not found'
            });
        }

        if (check.rows[0].company_id != company_id) {
            return res.status(403).json({
                message: 'Unauthorized access'
            });
        }

        const updatedResult = await pool.query(
            `UPDATE Application
             SET status = $1
             WHERE application_id = $2
             RETURNING *`,
            [status, id]
        );

        const application = updatedResult.rows[0];

        await pool.query(
            `INSERT INTO ApplicationTimeline(application_id, status)
             VALUES ($1, $2)`,
            [id, status]
        );

        const jobResult = await pool.query(
            `SELECT j.title
             FROM Application a
             JOIN Job j ON a.job_id = j.job_id
             WHERE a.application_id = $1`,
            [id]
        );

        const job_title = jobResult.rows[0].title;

        await pool.query(
            `INSERT INTO Notification(student_id, message, job_title, status)
             VALUES ($1, $2, $3, $4)`,
            [
                application.student_id,
                `Your application for ${job_title} has been ${status}`,
                job_title,
                status
            ]
        );

        res.json({
            message: 'Application updated successfully',
            application: application
        });

    } catch (error) {
        console.log('FULL ERROR:', error);
        res.status(500).json({
            error: error.message
        });
    }
});

router.delete('/:id', authMiddleware, authorizeRoles('student'), async(req, res) =>  {
    try{
        const { id } = req.params;
        const student_id  = req.user.student_id;
        const result = await pool.query(`DELETE FROM Application WHERE application_id = $1 AND student_id = $2 RETURNING *`, [id, student_id ]);
        if(result.rows.length == 0){
            res.json({message : "Application not found"});
        }

        res.json({message : "Appliation deleted Successfully", company : result.rows[0]});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

module.exports = router;