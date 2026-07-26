const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');
const bcrypt = require('bcrypt');
const authorizeRoles = require('../middleware/roleMiddleware');

router.get('/', authMiddleware, async(req, res)=> {
    try{
        const result = await pool.query('SELECT * FROM Student');
        res.json(result.rows);
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.post('/', authMiddleware, async(req, res) => {
    try{
        const {name, email, password, branch, cgpa, skills} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10); 
        const result = await pool.query(`INSERT INTO Student(name, email, password, branch, cgpa, skills) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`, [name, email, hashedPassword, branch, cgpa, skills]);
        res.json({message : "Student created successfully", student : result.rows[0]});
    }
    catch(error){
        res.status(500).json({error: error.message});
    }
});

router.post("/register", async(req, res) => {
    try{
        const {name, email, password, branch, cgpa, skills} = req.body;
        const existing = await pool.query("SELECT * FROM Student WHERE email = $1", [email]);
        if(existing.rows.length > 0){
            return res.status(400).json({message : "Email already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(`INSERT INTO Student (name, email, password, branch, cgpa, skills) VALUES($1, $2, $3, $4, $5, $6) RETURNING *`, [name, email, hashedPassword, branch, cgpa, skills]);
        res.json({message : "Student registered successfully"});
    }
    catch(error){
        console.log(error);
        return res.status(500).json({error : error.message});
    }
});

router.put("/change-password", authMiddleware, authorizeRoles("student"), async(req, res) =>  {
    try{
        const { oldPassword, newPassword } = req.body;
        const studentId = req.user.student_id;
        const result = await pool.query("SELECT * FROM Student WHERE student_id = $1", [studentId]);
        const student = result.rows[0];
        const match = await bcrypt.compare(oldPassword, student.password);
        if(!match){
            return res.status(400).json({message : "Old password is incorrect"});
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await pool.query("UPDATE Student SET password = $1 WHERE student_id = $2", [hashedPassword, studentId]);
        res.json({message : "Password changed successfully"});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.put('/:id', authMiddleware, authorizeRoles('student') , async(req, res)=> {
    try{
        const { id } = req.params;
        const {name, branch, cgpa, skills} = req.body;
        const studentId = req.user.student_id;
        const result = await pool.query(`UPDATE Student SET name = $1, branch = $2, cgpa = $3, skills = $4 WHERE student_id = $5 AND student_id = $6 RETURNING *`, [name, branch, cgpa, skills, id, studentId]);
        if(result.rows.length == 0){
            return res.json({message : "Student not found"});
        }

        res.json({message : "Student profile updated successfully", student : result.rows[0]});
    }
    catch(error){
        res.status(500).json({error: error.message});
    }
});

router.delete('/:id', authMiddleware, async(req, res)=> {
    try{
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM Student WHERE student_id = $1 RETURNING *`, [id]);
        if(result.rows.length == 0){
            return res.json({message : "Student Not Found"});
        }

        res.json({message : "Student deleted Successfully", student : result.rows[0]});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

module.exports = router;