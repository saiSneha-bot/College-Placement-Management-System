import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function MyInterviews() {

    const [interviews, setInterviews] = useState([]);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        fetchInterviews();
    }, []);

    useEffect(() =>  {
        const interval = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const fetchInterviews = async () => {
        try {
            const res = await api.get("/interview/my-interviews");
            setInterviews(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const isInterviewOver = (date) => {
        return new Date(date) < new Date();
    };

    const getTimeLeft = (date) => {
        const diff = new Date(date) - currentTime;
        if(diff <= 0) return "Started / Ended";
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        return `${days}d ${hours}h ${minutes}m ${seconds}s`;

    };

    const getStatus = (date) =>{
        const diff = new Date(date) - currentTime;
        if(diff <= 0) return "LIVE";
        if(diff <= 15 * 60 * 1000) return "STARTING SOON";
        return "UPCOMING"
    };

    const canJoinInterview = (date) => {
        const diff = new Date(date) - currentTime;
        return diff <= 0 && diff > -2 * 60 * 60 * 1000;
    };

    return (
        <div className="bg-light min-vh-100">

            <Navbar />

            <div className="container py-4">

                <h2 className="mb-4">My Interviews</h2>

                {interviews.length === 0 ? (
                    <div className="alert alert-info">
                        No interviews scheduled
                    </div>
                ) : (
                    interviews.map(interview => (

                        <div
                            key={interview.interview_id}
                            className="card p-3 mb-3"
                        >
                            <h4>{interview.company_name}</h4>

                            <h6 className="text-muted">
                                {interview.job_title}
                            </h6>

                            <p className="mt-2">
                                <strong>Date:</strong>{" "}
                                {new Date(interview.interview_date).toLocaleString()}
                            </p>

                            <p>
                                <strong>Starts in :</strong>{" "}
                                {getTimeLeft(interview.interview_date)}
                            </p>

                            <p>
                                <strong>Status :</strong>{" "}
                                <span style={{
                                    color : getStatus(interview.interview_date) === "LIVE" ? "red" : getStatus(interview.interviw_date) === "STARTING SOON" ? "orange" : "green", fontWeight : "bold"
                                }}> {getStatus(interview.interview_date)} </span>
                            </p>

                            <p>
                                {isInterviewOver(interview.interview_date) ? (
                                    <span className="text-danger fw-bold">
                                        Interview Ended
                                    </span>
                                ) : (
                                    <span className="text-success fw-bold">
                                        Upcoming Interview
                                    </span>
                                )}
                            </p>

                            <button
                                className="btn btn-success"
                                disabled={!canJoinInterview(interview.interview_date)}
                                onClick={() =>
                                    window.open(interview.meeting_link, "_blank")
                                }
                            >
                                Join Interview
                            </button>

                        </div>

                    ))
                )}

            </div>

        </div>
    );
}

export default MyInterviews;