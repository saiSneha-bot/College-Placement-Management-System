import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function Jobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [cgpaFilter, setCgpaFilter] = useState("");

    useEffect(() => {
        fetchJobs();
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

    if (loading) {
        return (
            <div className="text-center mt-5">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="mt-2">Loading jobs...</p>
            </div>
        );
    }

    return (
        <div className="bg-light min-vh-100">

            <Navbar />

            <div className="container py-4">

                {/* PAGE TITLE */}
                <h2 className="mb-4 fw-bold">
                    All Jobs
                </h2>

                <input className="form-control mb-4" placeholder="Search Jobs..." value={search} onChange={(e) => setSearch(e.target.value)}/>
                <input className="form-control mb-3" placeholder="Filter by Minimum CGPA" value={cgpaFilter} onChange={(e) => setCgpaFilter(e.target.value)}/>

                {jobs.length === 0 ? (
                    <div className="alert alert-warning">
                        No Jobs Available
                    </div>
                ) : (
                    <div className="row">

                     {jobs
                        .filter(job => {
                            return(
                                job.title.toLowerCase().includes(search.toLowerCase()) && (
                                    cgpaFilter === "" || Number(job.min_cgpa) >= Number(cgpaFilter)
                                )
                            ); 
                        })
                        .map(job => (
                             <div key={job.job_id} className="col-12 mb-3">

                                <div className="card shadow-sm border-0">
                                    <div className="card-body">
                                        <h4>{job.title}</h4>
                                        <p className="text-muted">{job.description}</p>
                                        <p><strong>CGPA Required:</strong> {job.min_cgpa}</p>
                                        <p><strong>Package:</strong> {job.package}</p>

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

export default Jobs;