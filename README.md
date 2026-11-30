🎓 College Placement Management System

A full-stack web application designed to simplify and streamline the college placement process by connecting students and companies through a centralized platform.

The system enables students to explore job opportunities, track applications, receive skill-based job recommendations, and manage their placement activities. Companies can post job openings and manage applications efficiently.

🚀 Key Features

👨‍🎓 Student Module

- Secure student authentication using JWT.
- Password encryption using bcrypt.
- Student profile and resume management.
- Resume upload with PDF text extraction.
- Job browsing and skill-based job recommendations.
- Job match analysis with matching and missing skills.
- CGPA-based eligibility validation.
- Apply for eligible job opportunities.
- Duplicate application prevention.
- Application status tracking.
- Application timeline and notifications.
- Interview scheduling and details.

🏢 Company Module

- Secure company authentication.
- Role-based access control.
- Create and manage job postings.
- Specify job descriptions and minimum CGPA requirements.
- View student applications.
- Update application statuses.
- Manage interview schedules.

🔐 Security and Validation

- JWT-based authentication.
- Password hashing with bcrypt.
- Protected API routes.
- Role-based authorization for students and companies.
- Input validation and application eligibility checks.

🧠 Job Match Analysis

The system provides a skill-based job matching mechanism that compares a student's skills and extracted resume text with the skills mentioned in job descriptions.

It calculates a Match Score (%) based on the identified matching skills and displays:

- Match percentage
- Matching skills
- Missing skills

Recommended jobs are arranged according to their match score, helping students identify relevant opportunities more easily.

🛠️ Technology Stack

Technology| Purpose
React.js| Frontend user interface
Bootstrap| Responsive UI styling
Node.js| Backend runtime
Express.js| REST API development
PostgreSQL| Relational database
JWT| Authentication
bcrypt| Password hashing
Git & GitHub| Version control

🏗️ Project Architecture

College-Placement-Management-System/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── api/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
└── README.md

⚙️ Installation and Setup

Prerequisites

Make sure the following are installed:

- Node.js and npm
- PostgreSQL
- Git
- Visual Studio Code (recommended)

1. Clone the Repository

    git clone https://github.com/saiSneha-bot/College-Placement-Management-System.git
    cd College-Placement-Management-System

2. Set Up the Backend
        cd backend
        npm install

    Create a ".env" file inside the "backend" folder and configure your environment variables:

        PORT=5000
        DATABASE_URL=your_postgresql_connection_string
        JWT_SECRET=your_secret_key

    Use your own database credentials and secret values. Never upload your ".env" file to GitHub.

    Start the backend:
        npm run dev

3. Set Up the Frontend
    
    Open another terminal:
        cd frontend
        npm install

    Start the frontend:
        npm run dev

Open the local URL displayed in your terminal to access the application.

🗄️ Database

The application uses PostgreSQL to store and manage relational data, including:

- Student information
- Company information
- Job postings
- Applications
- Interview details
- Related placement activities

The database uses relationships and constraints to maintain data consistency and prevent duplicate applications.

🎯 Project Objectives

- Digitize and simplify the college placement process.
- Provide a centralized platform for students and recruiters.
- Improve job discovery through skill-based recommendations.
- Maintain secure access to student and company functionalities.
- Make application tracking and placement coordination more efficient.

🔮 Future Enhancements

- Advanced recommendation system using machine learning.
- Placement analytics dashboard.
- Enhanced recruiter search and filtering.

👩‍💻 Developed By

B.Tech Computer Science and Engineering Student

This project was developed as a full-stack application to explore practical concepts in web development, REST APIs, database management, authentication, and secure application design.

---

⭐ If you find this project interesting, feel free to explore the repository!
