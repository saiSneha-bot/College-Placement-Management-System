CREATE TABLE Student(
    student_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255) NOT NULL,
    branch VARCHAR(50),
    cgpa DECIMAL(3, 2),
    skills TEXT
);

CREATE TABLE Company(
    company_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255) NOT NULL,
    location VARCHAR(100)
);

CREATE TABLE Job(
    job_id SERIAL PRIMARY KEY,
    company_id INT,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    min_cgpa DECIMAL(3, 2),
    package VARCHAR(50),
    FOREIGN KEY (company_id) REFERENCES Company(company_id)
);

CREATE TABLE Application(
    application_id SERIAL PRIMARY KEY,
    job_id INT,
    student_id INT,
    status VARCHAR(50) DEFAULT 'Applied',
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES Job(job_id),
    FOREIGN KEY (student_id) REFERENCES Student(student_id)
);



