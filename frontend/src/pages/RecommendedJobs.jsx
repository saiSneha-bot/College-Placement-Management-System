import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function RecommendedJobs() {
    const [jobs, setJobs] = useState([]);

    useEffect(() =>  {
        fetchRecommendedJobs();
    }, []);

    const fetchRecommendedJobs = async() => {
        try{
            const res = await api.get("/Job/match-score");
            setJobs(res.data);
        }
        catch(error){
            console.log(error);
        }
    };

    return (
        <div className="bg-light min-vh-100">
            <Navbar />
            <div className="container py-4">
                <h2>Recommended Jobs</h2>
                {jobs.length === 0 ? (
                    <div className="alert alert-info">
                        No matching jobs found
                    </div>
                ) : (
                    jobs.map(job => (
                        <div key={job.job_id} className="card p-3 mb-2">
                            <h4>{job.title}</h4>
                            <p>{job.description}</p>
                            <p><strong>Match Score:</strong> {job.match_score}%</p>

                            <p>
                                <strong>Matching Skills:</strong>{" "}
                                {job.matching_skills.length > 0 ? job.matching_skills.join(", ") : "No matching skills"} </p>

                            <p>
                                <strong>Missing Skills:</strong>{" "}
                                {job.missing_skills.length > 0  ? job.missing_skills.join(", "): "No missing skills"}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default RecommendedJobs;