import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function StudentDashboard() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [appliedJobs, setAppliedJobs] = useState([]);

    useEffect(() => {
        fetchJobs();
        fetchApplied();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await api.get("/Job");
            setJobs(res.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const fetchApplied = async() => {
        try{
            const studentId = localStorage.getItem("student_id");
            const res = await api.get(`/dashboard/student-status/${studentId}`);
            setAppliedJobs(res.data.map(app => Number(app.job_id)));
        }catch(error){
            console.log(error);
        }
    };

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

                        {jobs.map(job => (
                            <div
                                key={job.job_id}
                                className="col-12 mb-3"
                            >

                                <div className="card shadow-sm border-0">

                                    <div className="card-body">

                                        <h4 className="card-title">
                                            {job.title}
                                        </h4>

                                        <p className="text-muted mb-2">
                                            {job.description}
                                        </p>

                                        <p className="mb-1">
                                            <strong>
                                                CGPA Required:
                                            </strong>{" "}
                                            {job.min_cgpa}
                                        </p>

                                        <p className="mb-3">
                                            <strong>
                                                Package:
                                            </strong>{" "}
                                            {job.package}
                                        </p>

                                        <button
                                            className={appliedJobs.includes(Number(job.job_id)) ? "btn btn-secondary" : "btn btn-success"}
                                            disabled = {appliedJobs.includes(Number(job.job_id))}
                                            onClick={() =>
                                                applyJob(job.job_id)
                                            }
                                        >
                                            {
                                                appliedJobs.includes(Number(job.job_id)) ? "Already Applied" : "Apply"
                                            }
                                        </button>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}

export default StudentDashboard;