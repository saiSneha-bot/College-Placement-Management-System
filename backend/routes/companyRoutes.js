const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');
const bcrypt = require('bcrypt');
const authorizeRoles = require('../middleware/roleMiddleware');

router.get('/', authMiddleware, async(req, res) =>  {
    try{
        const result = await pool.query("SELECT * FROM Company");
        res.json(result.rows);
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.post('/', authMiddleware, async(req, res) =>  {
    try{
        const {name, email, password, location} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(`INSERT INTO Company(name, email, password, location) VALUES ($1, $2, $3, $4) RETURNING *`, [name, email, hashedPassword, location]);
        res.json({message : "Company created Successfully", company : result.rows[0]});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.post("/register", async(req, res) => {
    try{
        const {name, email, password, location} = req.body;
        const existing = await pool.query("SELECT * FROM Student WHERE email = $1", [email]);
        if(existing.rows.length > 0){
            return res.status(400).json({message : "Email already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(`INSERT INTO Company (name, email, password, location) VALUES($1, $2, $3, $4) RETURNING *`, [name, email, hashedPassword, location]);
        res.json({message : "Company registered successfully"});
    }
    catch(error){
        console.log(error);
        return res.status(500).json({error : error.message});
    }
});


router.put("/change-password", authMiddleware, authorizeRoles("company"), async(req, res) =>  {
    try{
        const { oldPassword, newPassword } = req.body;
        const companyId = req.user.company_id;
        const result = await pool.query("SELECT * FROM Company WHERE company_id = $1", [companyId]);
        const company = result.rows[0];
        const match = await bcrypt.compare(oldPassword, company.password);
        if(!match){
            return res.status(400).json({message : "Old password is incorrect"});
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await pool.query("UPDATE Student SET password = $1 WHERE student_id = $2", [hashedPassword, companyId]);
        res.json({message : "Password changed successfully"});
    }
    catch(error){
        console.log(error);
        res.status(500).json({error : error.message});
    }
});

router.put('/:id', authMiddleware, authorizeRoles('company'), async(req, res) =>  {
    try{
        const { id } = req.params;
        const {name, location} = req.body;
        const companyId = req.user.company_id; 
        const result = await pool.query(`UPDATE Company SET name = $1, location = $2 WHERE company_id = $3 AND company_id = $4 RETURNING *`, [name, location, id, companyId]);
        if(result.rows.length == 0){
            res.json({message : "Company not found"});
        }

        res.json({message : "Company updated Successfully", company : result.rows[0]});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});

router.delete('/:id', authMiddleware, async(req, res) =>  {
    try{
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM Company WHERE company_id = $1 RETURNING *`, [id]);
        if(result.rows.length == 0){
            res.json({message : "Company not found"});
        }

        res.json({message : "Company deleted Successfully", company : result.rows[0]});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
});




module.exports = router;

