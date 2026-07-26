const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json({
            message: "Database Connected Successfully",
            time: result.rows[0].now
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Database Connection Failed");
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

const studentRoutes = require('./routes/studentRoutes');
app.use('/api/Student', studentRoutes);

const companyRoutes = require('./routes/companyRoutes');
app.use('/api/Company', companyRoutes);

const applicationRoutes = require('./routes/applicationRoutes');
app.use('/api/Application', applicationRoutes);

const jobRoutes = require('./routes/jobRoutes');
app.use('/api/Job', jobRoutes);

const dashboardRoutes = require('./routes/dashboardRoutes');
app.use('/api/dashboard',dashboardRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const uploadRoutes = require("./routes/uploadRoutes");
app.use('/api/upload', uploadRoutes);

const notificationRoutes = require("./routes/notificationRoutes");
app.use('/api/notifications', notificationRoutes);

const interviewRoutes = require("./routes/interviewRoutes");
app.use("/api/interview", interviewRoutes);
