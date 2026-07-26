const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

router.get('/student-applications', authMiddleware, authorizeRoles('student'), async(req, res)=> {
    try{
        const result = await pool.query(`SELECT a.application_id, s.student_id, s.name AS student_name, s.email, j.job_id, j.title AS job_title, j.package, c.name AS company_name, a.status, a.applied_at FROM Application a JOIN Student s ON a.student_id = s.student_id JOIN Job j ON a.job_id = j.job_id JOIN Company c ON j.company_id = c.company_id`);
        res.json(result.rows);
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});


router.get('/company-jobs', authMiddleware, authorizeRoles('company'), async(req, res) =>  {
    try{
        const company_id = req.user.company_id;
        const result = await pool.query(`SELECT * FROM Job WHERE company_id = $1`,[company_id]);
        res.json(result.rows);
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.get('/student-status/:id', authMiddleware, authorizeRoles('student') , async(req, res)=> {
    try{
        const { id } = req.params;
        if(req.user.role == 'student' && req.user.student_id != id){
             return res.status(403).json({message : "Access denied."});
        }
        const result = await pool.query(`SELECT s.name, s.email, a.application_id, a.job_id, a.status, j.title AS job_title FROM Student s JOIN Application a ON s.student_id = a.student_id JOIN Job j ON a.job_id = j.job_id WHERE s.student_id = $1`, [id]);
        res.json(result.rows);
    }
    catch(error){
        res.status(500).json({error : error.message});
    }

});


router.get('/stats', authMiddleware, async(req, res) =>  {
    const students = await pool.query(`SELECT COUNT(*) FROM Student`);
    const companies = await pool.query(`SELECT COUNT(*) FROM Company`);
    const jobs = await pool.query(`SELECT COUNT(*) FROM Job`);
    const applications = await pool.query(`SELECT COUNT(*) FROM Application`);

    res.json({students : students.rows[0].count, companies : companies.rows[0].count, jobs : jobs.rows[0].count, applications : applications.rows[0].count})
});

router.get('/company-stats', authMiddleware, authorizeRoles("company"), async(req, res)=> {
    try{
        const company_id = req.user.company_id;
        const result = await pool.query(`SELECT COUNT(*) AS total_applications, COUNT(*) FILTER (WHERE a.status = 'Selected') AS selected, COUNT(*) FILTER (WHERE a.status = 'Shortlisted') AS shortlisted, COUNT(*) FILTER (WHERE a.status = 'Rejected') AS rejected FROM Application a JOIN Job j ON a.job_id = j.job_id WHERE j.company_id = $1`, [company_id]);
        res.json(result.rows[0]);
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});


module.exports = router;