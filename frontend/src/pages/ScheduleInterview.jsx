import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function ScheduleInterview() {

    const { id } = useParams();

    const [interviewDate, setInterviewDate] = useState("");
    const [meetingLink, setMeetingLink] = useState("");

    const scheduleInterview = async () => {
        try {

            await api.post("/interview/schedule", {
                application_id: id,
                interview_date: interviewDate,
                meeting_link: meetingLink
            });

            alert("Interview Scheduled Successfully");

        } catch (error) {
            console.log(error);
            alert("Something went wrong");
        }
    };

    return (
        <div className="bg-light min-vh-100">

            <Navbar />

            <div className="container py-4">

                <div className="card p-4">

                    <h3 className="mb-3">
                        Schedule Interview
                    </h3>

                    <label>Date & Time</label>

                    <input
                        type="datetime-local"
                        className="form-control mb-3"
                        value={interviewDate}
                        onChange={(e) =>
                            setInterviewDate(e.target.value)
                        }
                    />

                    <label>Meeting Link</label>

                    <input
                        type="text"
                        className="form-control mb-3"
                        value={meetingLink}
                        onChange={(e) =>
                            setMeetingLink(e.target.value)
                        }
                    />

                    <button
                        className="btn btn-primary"
                        onClick={scheduleInterview}
                    >
                        Schedule
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ScheduleInterview;