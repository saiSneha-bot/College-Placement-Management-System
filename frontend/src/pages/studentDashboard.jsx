import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function StudentDashboard() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [appliedJobs, setAppliedJobs] = useState([]);
    const [matchScores, setMatchScores] = useState([]);

    useEffect(() => {
        fetchJobs();
        fetchApplied();
        fetchMatchScores();
    }, []);

    // Fetch all jobs
    const fetchJobs = async () => {
        try {
            const res = await api.get("/Job");
            setJobs(res.data);
        } catch (error) {
            console.log("Job loading error:", error);
        } finally {
            setLoading(false);
        }
    };

    // Fetch already applied jobs
    const fetchApplied = async () => {
        try {
            const studentId = localStorage.getItem("student_id");

            const res = await api.get(
                `/dashboard/student-status/${studentId}`
            );

            setAppliedJobs(
                res.data.map(app => Number(app.job_id))
            );

        } catch (error) {
            console.log("Applied jobs error:", error);
        }
    };

    // Fetch job match scores
    const fetchMatchScores = async () => {
        try {
            const res = await api.get("/Job/match-score");

            console.log("Match score response:", res.data);

            setMatchScores(res.data);

        } catch (error) {
            console.log("Match score error:", error);
        }
    };

    // Apply for a job
    const applyJob = async (jobId) => {
        try {
            const res = await api.post("/Application", {
                job_id: jobId
            });

            alert(res.data.message);

            fetchApplied();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    // Sort jobs by highest match score
    const sortedJobs = [...jobs].sort((a, b) => {

        const matchA = matchScores.find(
            item =>
                Number(item.job_id) === Number(a.job_id)
        );

        const matchB = matchScores.find(
            item =>
                Number(item.job_id) === Number(b.job_id)
        );

        const scoreA = matchA
            ? Number(matchA.match_score)
            : 0;

        const scoreB = matchB
            ? Number(matchB.match_score)
            : 0;

        return scoreB - scoreA;
    });

    // Loading screen
    if (loading) {
        return (
            <div className="text-center mt-5">

                <div
                    className="spinner-border text-primary"
                    role="status"
                ></div>

                <p className="mt-2">
                    Loading jobs...
                </p>

            </div>
        );
    }

    return (
        <div className="bg-light min-vh-100">

            <Navbar />

            <div className="container py-4">

                <h2 className="fw-bold mb-4">
                    Student Dashboard
                </h2>

                {jobs.length === 0 ? (

                    <div className="alert alert-info">
                        No Jobs Available
                    </div>

                ) : (

                    <div className="row">

                        {sortedJobs.map(job => {

                            const match = matchScores.find(
                                item =>
                                    Number(item.job_id) ===
                                    Number(job.job_id)
                            );

                            const score = match
                                ? Number(match.match_score)
                                : 0;

                            const matchingSkills =
                                match?.matching_skills || [];

                            const missingSkills =
                                match?.missing_skills || [];

                            return (

                                <div
                                    key={job.job_id}
                                    className="col-12 mb-3"
                                >

                                    <div className="card shadow-sm border-0">

                                        <div className="card-body">

                                            {/* Job title */}
                                            <h4 className="card-title">
                                                {job.title}
                                            </h4>

                                            {/* Job description */}
                                            <p className="text-muted mb-2">
                                                {job.description}
                                            </p>

                                            {/* CGPA */}
                                            <p className="mb-1">
                                                <strong>
                                                    CGPA Required:
                                                </strong>{" "}
                                                {job.min_cgpa}
                                            </p>

                                            {/* Package */}
                                            <p className="mb-3">
                                                <strong>
                                                    Package:
                                                </strong>{" "}
                                                {job.package}
                                            </p>

                                            {/* Job Match Analysis */}
                                            <div className="bg-light rounded p-3 mb-3">

                                                <h5 className="fw-bold">
                                                    Job Match Analysis
                                                </h5>

                                                {/* Match percentage */}
                                                <p className="mb-2">
                                                    <strong>
                                                        Match Score:
                                                    </strong>{" "}
                                                    <span className="text-success fw-bold">
                                                        {match
                                                            ? `${score}%`
                                                            : "Calculating..."
                                                        }
                                                    </span>
                                                </p>

                                                {/* Progress bar */}
                                                <div
                                                    className="progress mb-3"
                                                    style={{
                                                        height: "12px"
                                                    }}
                                                >

                                                    <div
                                                        className="progress-bar bg-success"
                                                        role="progressbar"
                                                        style={{
                                                            width: `${score}%`
                                                        }}
                                                        aria-valuenow={score}
                                                        aria-valuemin="0"
                                                        aria-valuemax="100"
                                                    ></div>

                                                </div>

                                                {/* Matching skills */}
                                                <p className="mb-1">
                                                    <strong>
                                                        Matching Skills:
                                                    </strong>
                                                </p>

                                                {matchingSkills.length > 0 ? (

                                                    <div className="mb-2">

                                                        {matchingSkills.map(skill => (

                                                            <span
                                                                key={skill}
                                                                className="badge bg-success me-2 mb-1"
                                                            >
                                                                {skill}
                                                            </span>

                                                        ))}

                                                    </div>

                                                ) : (

                                                    <p className="text-muted">
                                                        No matching skills found.
                                                    </p>

                                                )}

                                                {/* Missing skills */}
                                                <p className="mb-1">
                                                    <strong>
                                                        Skills to Improve:
                                                    </strong>
                                                </p>

                                                {missingSkills.length > 0 ? (

                                                    <div>

                                                        {missingSkills.map(skill => (

                                                            <span
                                                                key={skill}
                                                                className="badge bg-warning text-dark me-2 mb-1"
                                                            >
                                                                {skill}
                                                            </span>

                                                        ))}

                                                    </div>

                                                ) : (

                                                    <p className="text-success">
                                                        {match
                                                            ? "You have all recognized skills for this job!"
                                                            : "Checking required skills..."
                                                        }
                                                    </p>

                                                )}

                                            </div>

                                            {/* Apply button */}
                                            <button
                                                className={
                                                    appliedJobs.includes(
                                                        Number(job.job_id)
                                                    )
                                                        ? "btn btn-secondary"
                                                        : "btn btn-success"
                                                }
                                                disabled={appliedJobs.includes(
                                                    Number(job.job_id)
                                                )}
                                                onClick={() =>
                                                    applyJob(job.job_id)
                                                }
                                            >

                                                {appliedJobs.includes(
                                                    Number(job.job_id)
                                                )
                                                    ? "Already Applied"
                                                    : "Apply"
                                                }

                                            </button>

                                        </div>

                                    </div>

                                </div>

                            );
                        })}

                    </div>

                )}

            </div>

        </div>
    );
}

export default StudentDashboard;