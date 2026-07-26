import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { useParams } from "react-router-dom";

function ApplicationTimeline() {

    const [timeline, setTimeline] = useState([]);
    const { id } = useParams();

    useEffect(() => {
        fetchTimeline();
    }, []);

    const fetchTimeline = async () => {
        try {
            console.log(id);
            const res = await api.get(`/Application/timeline/${id}`);
            setTimeline(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="bg-light min-vh-100">

            <Navbar />

            <div className="container py-4">

                <h2 className="mb-4">
                    Application Timeline
                </h2>

                {timeline.length === 0 ? (
                    <div className="alert alert-info">
                        No updates yet
                    </div>
                ) : (
                    <ul className="list-group">

                        {timeline.map((t, index) => (
                            <li key={t.timeline_id} className="list-group-item">

                                <div className="d-flex justify-content-between">

                                    <strong>
                                        {t.status}
                                    </strong>

                                    <span className="text-muted">
                                        {new Date(t.updated_at).toLocaleString()}
                                    </span>

                                </div>

                            </li>
                        ))}

                    </ul>
                )}

            </div>

        </div>
    );
}

export default ApplicationTimeline;