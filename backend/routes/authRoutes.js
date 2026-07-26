const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middleware/authMiddleware');
const bcrypt = require('bcrypt');

router.post('/Student/login', async(req, res) =>  {
    try{
        const {email, password} = req.body;
        const result = await pool.query(`SELECT * FROM Student WHERE email = $1`, [email]);
        if(result.rows.length == 0){
             return res.status(401).json({message :'Invalid email or password'});
        }
        const student = result.rows[0];
        const isMatch = await bcrypt.compare(password, student.password);
        if(!isMatch){
            return res.status(401).json({message : 'Invalid email or password'});
        }
        const token = jwt.sign({
                student_id : student.student_id,
                email : student.email,
                role:'student'
            },
            process.env.JWT_SECRET,
            {
                expiresIn : '1h'
            }
        )
        res.json({message : 'Student login successfull', token, role:"student", student_id:result.rows[0].student_id});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }    
});


router.post('/Company/login', async(req, res) =>  {
    try{
        const {email, password} = req.body;
        const result = await pool.query(`SELECT * FROM Company WHERE email = $1`, [email]);
        if(result.rows.length == 0){
             return res.json({message :'Invalid email or password'});
        }
        
        const company = result.rows[0];
        const isMatch = await bcrypt.compare(password, company.password);
        if(!isMatch){
            return res.status(401).json({message : 'Invalid email or password '});
        }
        const token = jwt.sign({
                company_id : company.company_id,
                email : company.email,
                role:'company'
            },
            process.env.JWT_SECRET,
            {
                expiresIn : '1h'
            }
        );

        res.json({message : "Company Login successfull", token, role : "company", company_id : company.company_id});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }    
});

router.get('/profile', authMiddleware, (req, res)=> {
    res.json(req.user);

})


module.exports = router;

