const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

router.get('/', authMiddleware, async(req, res) =>  {
    try{
        const result = await pool.query("SELECT * FROM Job");
        res.json(result.rows);
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.get("/recommended-jobs", authMiddleware, authorizeRoles("student"), async(req, res) => {
    const result = await pool.query("SELECT resume_text FROM Student WHERE student_id = $1", [req.user.student_id]);
    const text = result.rows[0].resume_text || "";
    const jobs = await pool.query(`SELECT * FROM Job`);
    const words = text.toLowerCase().split(/\W+/).filter(word => word.length > 2);

    const recommended = jobs.rows.map(job => {
        const jobText = (job.title + " " + job.description).toLowerCase();
        let score = 0;
        words.forEach(word => {
            if(jobText.includes(word)){
                score++;
            }
        });
        return {
            ...job,
            score
        };
    })
    .filter(job => job.score > 0).sort((a,b) => b.score - a.score);
    res.json(recommended);

});

router.post('/', authMiddleware, authorizeRoles('company') , async(req, res) =>  {
    try{
        const {title, description, min_cgpa, package} = req.body;
        const company_id = req.user.company_id;
        const result = await pool.query(`INSERT INTO Job(company_id, title, description, min_cgpa, package) VALUES ($1, $2, $3, $4, $5) RETURNING *`, [company_id, title, description, min_cgpa, package]);
        res.json({message : "Job created Successfully", job : result.rows[0]});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.put('/:id', authMiddleware, authorizeRoles('company'), async(req, res) =>  {
    try{
        const { id } = req.params;
        const {title, description, min_cgpa, package} = req.body;
        const company_id = req.user.company_id;
        const result = await pool.query(`UPDATE Job SET title = $1, description = $2, min_cgpa = $3, package = $4 WHERE job_id = $5 AND company_id = $6 RETURNING *`, [title, description, min_cgpa, package, id, company_id]);
        if(result.rows.length == 0){
            res.json({message : "Job not found"});
        }

        res.json({message : "Job details updated Successfully", job : result.rows[0]});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.delete('/:id', authMiddleware, authorizeRoles('company'), async(req, res) =>  {
    try{
        const { id } = req.params;
        const company_id = req.user.company_id;
        const result = await pool.query(`DELETE FROM Job WHERE job_id = $1 AND company_id = $2 RETURNING *`, [id, company_id]);
        if(result.rows.length == 0){
            res.json({message : "Job not found"});
        }

        res.json({message : "Job deleted Successfully", job : result.rows[0]});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.get(
    "/match-score",
    authMiddleware,
    authorizeRoles("student"),
    async (req, res) => {
        try {
            const student_id = req.user.student_id;

            const studentResult = await pool.query(
                `SELECT skills, resume_text
                 FROM Student
                 WHERE student_id = $1`,
                [student_id]
            );

            if (studentResult.rows.length === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            const student = studentResult.rows[0];

            const studentText = (
                (student.skills || "") + " " +
                (student.resume_text || "")
            ).toLowerCase();

            const skillList = [
                "python",
                "java",
                "javascript",
                "c++",
                "c",
                "react",
                "node.js",
                "express",
                "sql",
                "postgresql",
                "mysql",
                "mongodb",
                "html",
                "css",
                "rest api",
                "git",
                "github",
                "machine learning",
                "data analysis",
                "tensorflow",
                "docker",
                "cloud computing"
            ];

            const jobsResult = await pool.query(
                `SELECT job_id, title, description,
                        min_cgpa, package
                 FROM Job
                 ORDER BY job_id DESC`
            );

            const recommendations = jobsResult.rows.map(job => {
                const jobText = (
                    (job.title || "") + " " +
                    (job.description || "")
                ).toLowerCase();

                const requiredSkills = skillList.filter(skill =>
                    jobText.includes(skill)
                );

                const matchingSkills = requiredSkills.filter(skill =>
                    studentText.includes(skill)
                );

                const missingSkills = requiredSkills.filter(skill =>
                    !studentText.includes(skill)
                );

                const matchScore = requiredSkills.length === 0
                    ? 0
                    : Math.round(
                        (matchingSkills.length /
                         requiredSkills.length) * 100
                    );

                return {
                    ...job,
                    match_score: matchScore,
                    matching_skills: matchingSkills,
                    missing_skills: missingSkills
                };
            });

            recommendations.sort(
                (a, b) => b.match_score - a.match_score
            );

            res.json(recommendations);

        } catch (error) {
            console.log("MATCH SCORE ERROR:", error);

            res.status(500).json({
                error: error.message
            });
        }
    }
);
module.exports = router;

