import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function CompanyDashboard() {
    const [applications, setApplications] = useState([]);
    const [stats, setStats] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchApplications();
        fetchStats();
    }, []);

    const fetchApplications = async () => {
        try {
            const res = await api.get("/Application");
            setApplications(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchStats = async() => {
        try{
            const res = await api.get("/dashboard/company-stats");
            setStats(res.data);
        }
        catch(error){
            console.log(error);
        }
    }

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/Application/${Number(id)}`, {status});
            alert("Status Updated");
            fetchApplications();
            fetchStats();
        } catch (error) {
            alert(error.response?.data?.message);
        }
    };

    const getStatusBadge = (status) =>  {
        switch(status) {
            case "Selected":
                return "bg-success";
                
            case "Shortlisted":
                return "bg-primary";
                
            case "Rejected":
                return "bg-danger";
                
            default:
                return "bg-warning";    
        }
    };

    return (
        <div className="bg-light min-vh-100">
            <Navbar />

            <div className="container py-4">

                {/* Page Title */}
                <h1 className="mb-4 fw-bold">
                    Company Dashboard
                </h1>

                {stats && (
                    <div className="row mb-4">
                        <div className="col-md-3">
                            <div className="card text-center p-3">
                                <h3>{stats.total_applications}</h3>
                                <p>Total Applications</p>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card text-center p-3">
                                <h3>{stats.selected}</h3>
                                <p>Selected</p>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card text-center p-3">
                                <h3>{stats.shortlisted}</h3>
                                <p>Shortlisted</p>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card text-center p-3">
                                <h3>{stats.rejected}</h3>
                                <p>Rejected</p>
                            </div>
                        </div>

                    </div>
                )}

                {applications.length === 0 ? (
                    <div className="alert alert-info">
                        No Applications Found
                    </div>
                ) : (
                    <div className="row">
                        {applications.map(app => (
                            <div key={app.application_id} className="col-12 mb-3">

                                <div className="card shadow-sm border-0">

                                    <div className="card-body">

                                        <p className="mb-1">
                                            <strong>Name :</strong> {app.student_name}
                                        </p>

                                        <p className="mb-1">
                                            <strong>Email :</strong> {app.email}
                                        </p>

                                        <p className="mb-1">
                                            <strong>Branch :</strong> {app.branch}
                                        </p>

                                        <p className="mb-1">
                                            <strong>CGPA :</strong> {app.cgpa}
                                        </p>

                                        <p className="mb-1">
                                            <strong>Skills :</strong> {app.skills}
                                        </p>

                                        <p className="mb-1">
                                            <strong>Job :</strong> {app.job_title}
                                        </p>

                                        <p className="mb-3">
                                            <strong>Current Status:</strong>{" "}
                                            <span className={`badge ${getStatusBadge(app.status)}`}>
                                                {app.status}
                                            </span>
                                        </p>

                                        <div className="d-flex flex-wrap gap-2">

                                            <button
                                                className="btn btn-success btn-sm"
                                                onClick={() =>
                                                    updateStatus(
                                                        app.application_id,
                                                        "Selected"
                                                    )
                                                }
                                            >
                                                Select
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    updateStatus(
                                                        app.application_id,
                                                        "Rejected"
                                                    )
                                                }
                                            >
                                                Reject
                                            </button>

                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() =>
                                                    updateStatus(
                                                        app.application_id,
                                                        "Shortlisted"
                                                    )
                                                }
                                            >
                                                Shortlist
                                            </button>

                                            {app.resume && (
                                                <a href={`http://localhost:5000/uploads/${app.resume}`} target="_blank" rel="noreferrer" className="btn btn-dark btn-sm">
                                                    View Resume
                                                </a>
                                            )}

                                            <button className="btn btn-info btn-sm" onClick={() => navigate(`/timeline/${app.application_id}`)}>View Timeline</button>
                                            <button className="btn btn-warning btn-sm" onClick={() => navigate(`/schedule-interview/${app.application_id}`)}>Schedule Interview</button>

                                        </div>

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

export default CompanyDashboard;