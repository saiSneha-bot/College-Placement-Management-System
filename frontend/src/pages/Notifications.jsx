import { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function Notifications() {
    const [notifications, setNotifications] = useState([]);

    useEffect(() =>  {
        fetchNotifications();
    }, []);

    const fetchNotifications = async() => {
        const res = await api.get("/notifications");
        setNotifications(res.data);
    };

    return (
        <div className="bg-light min-vh-100">
            <Navbar />
            <div className="container py-4">
                <h2 className="mb-4">Notifications</h2>
                {notifications.length === 0 ? (
                    <div className="alert alert-info">No notifications yet</div>
                ) : (
                    notifications.map(n => (
                        <div key={n.notification_id} className="card mb-2">
                            <div className="card-body">
                                <h6>{n.message}</h6>
                                <small className="text-muted">{new Date(n.created_at).toLocaleString()}</small>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Notifications;