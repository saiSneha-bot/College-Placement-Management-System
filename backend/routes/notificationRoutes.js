const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware'); 
const authorizeRoles = require('../middleware/roleMiddleware');

router.get("/", authMiddleware, authorizeRoles("student"), async(req, res) =>  {
    try{
        const result = await pool.query(`SELECT * FROM Notification WHERE student_id = $1 ORDER BY created_at DESC`, [req.user.student_id]);
        res.json(result.rows);
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

module.exports = router;