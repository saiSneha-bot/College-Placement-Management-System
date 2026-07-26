import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function Applications() {

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const studentId = localStorage.getItem("student_id");

            const res = await api.get(
                `/dashboard/student-status/${studentId}`
            );

            setApplications(res.data);
        }
        catch (error) {
            console.log(error);
        }
        finally {
            setLoading(false);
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
                    Loading applications...
                </p>
            </div>
        );
    }

    return (
        <div className="bg-light min-vh-100">

            <Navbar />

            <div className="container py-4">

                <h2 className="fw-bold mb-4">
                    My Applications
                </h2>

                {applications.length === 0 ? (
                    <div className="alert alert-warning">
                        No Applications Found
                    </div>
                ) : (
                    <div className="row">

                        {applications.map(app => (

                            <div
                                key={app.application_id}
                                className="col-12 mb-3"
                            >

                                <div className="card shadow-sm border-0">

                                    <div className="card-body">

                                        <h4 className="card-title">
                                            {app.job_title}
                                        </h4>

                                        <p className="mb-2">
                                            <strong>
                                                Application ID:
                                            </strong>{" "}
                                            {app.application_id}
                                        </p>

                                        <p className="mb-0">
                                            <strong>Status:</strong>{" "}

                                            <span
                                                className={`badge ${
                                                    app.status === "Selected"
                                                        ? "bg-success"
                                                        : app.status === "Rejected"
                                                        ? "bg-danger"
                                                        : "bg-warning text-dark"
                                                }`}
                                            >
                                                {app.status}
                                            </span>
                                        </p>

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

export default Applications;