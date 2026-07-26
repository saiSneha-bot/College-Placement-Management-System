import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function MyJobs() {

    const [jobs, setJobs] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [minCgpa, setMinCgpa] = useState("");
    const [pkg, setPkg] = useState("");
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await api.get("/dashboard/company-jobs");
            setJobs(res.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const createJob = async () => {
        if (!title || !description || !minCgpa || !pkg) {
            return alert("Fill all fields");
        }
        try {
            await api.post("/Job", {
                title,
                description,
                min_cgpa: minCgpa,
                package: pkg
            });
            alert("Job Created");
            clearForm();
            fetchJobs();
        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    const deleteJob = async (id) => {
        try {
            await api.delete(`/Job/${id}`);
            alert("Job deleted");
            fetchJobs();
        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    const startEdit = (job) => {
        setEditId(job.job_id);
        setTitle(job.title);
        setDescription(job.description);
        setMinCgpa(job.min_cgpa);
        setPkg(job.package);
    };

    const updateJob = async () => {
        try {
            await api.put(`Job/${editId}`, {
                title,
                description,
                min_cgpa: minCgpa,
                package: pkg
            });

            alert("Job Updated.");
            clearForm();
            fetchJobs();
        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    const clearForm = () => {
        setTitle("");
        setDescription("");
        setMinCgpa("");
        setPkg("");
        setEditId(null);
    };

    if (loading) {
        return (
            <div className="text-center mt-5">
                <h4>Loading...</h4>
            </div>
        );
    }

    return (
        <div className="bg-light min-vh-100">
            <Navbar />

            <div className="container py-4">

                {/* PAGE TITLE */}
                <h2 className="mb-4 fw-bold">
                    Manage My Posted Jobs
                </h2>

                {/* FORM CARD */}
                <div className="card shadow-sm border-0 mb-4">
                    <div className="card-body">

                        <h4 className="mb-3">
                            {editId ? "Update Job" : "Create Job"}
                        </h4>

                        <div className="mb-3">
                            <input
                                className="form-control"
                                placeholder="Title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <input
                                className="form-control"
                                placeholder="Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <input
                                className="form-control"
                                placeholder="Min CGPA"
                                value={minCgpa}
                                onChange={(e) => setMinCgpa(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <input
                                className="form-control"
                                placeholder="Package"
                                value={pkg}
                                onChange={(e) => setPkg(e.target.value)}
                            />
                        </div>

                        <div className="d-flex gap-2">

                            {editId ? (
                                <button
                                    className="btn btn-success"
                                    onClick={updateJob}
                                >
                                    Update Job
                                </button>
                            ) : (
                                <button
                                    className="btn btn-primary"
                                    onClick={createJob}
                                >
                                    Create Job
                                </button>
                            )}

                            <button
                                className="btn btn-secondary"
                                onClick={clearForm}
                            >
                                Clear
                            </button>

                        </div>

                    </div>
                </div>

                {/* JOB LIST */}
                {jobs.map(job => (
                    <div key={job.job_id} className="card shadow-sm border-0 mb-3">

                        <div className="card-body">

                            <h4 className="card-title">
                                {job.title}
                            </h4>

                            <p className="mb-1">{job.description}</p>

                            <p className="mb-1">
                                <strong>CGPA Required:</strong> {job.min_cgpa}
                            </p>

                            <p className="mb-3">
                                <strong>Package:</strong> {job.package}
                            </p>

                            <div className="d-flex gap-2">

                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => startEdit(job)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteJob(job.job_id)}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    </div>
                ))}

            </div>
        </div>
    );
}

export default MyJobs;