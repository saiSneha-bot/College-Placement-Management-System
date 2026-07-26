const express = require("express");
const router = express.Router();
const multer = require("multer");
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const pdfParse = require("pdf-parse");
console.log("pdf-parse =", pdfParse);
const fs = require("fs");


const storage = multer.diskStorage({
    destination : (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename : (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

router.get("/my-resume", authMiddleware, authorizeRoles("student"), async(req, res) =>  {
    const result = await pool.query("SELECT resume FROM Student WHERE student_id = $1", [req.user.student_id]);
    res.json(result.rows[0]);
});


router.post( "/resume", authMiddleware, authorizeRoles("student"), upload.single("resume"), async (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json({
                    message: "No file uploaded."
                });
            }

            const filename = req.file.filename;

            await pool.query(
                "UPDATE Student SET resume = $1 WHERE student_id = $2",
                [filename, req.user.student_id]
            );

            const dataBuffer = fs.readFileSync(req.file.path);

            const data = await pdfParse(dataBuffer);
            const resumeText = data.text.toLowerCase();

            await pool.query(
                "UPDATE Student SET resume_text = $1 WHERE student_id = $2",
                [resumeText, req.user.student_id]
            );

            res.json({
                message: "Resume Uploaded and processed",
                file: filename
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                error: error.message
            });
        }
    }
);

module.exports = router;

