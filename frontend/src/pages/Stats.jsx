import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function Stats() {

    const [stats, setStats] = useState({
        students: 0,
        companies: 0,
        jobs: 0,
        applications: 0
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await api.get("/dashboard/stats");
            setStats(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div>

            <Navbar />

            <h1>Dashboard Analytics</h1>

            <div className="d-flex gap-3 flex-wrap">

                <div className="card text-center p-4">
                    <h2>{stats.students}</h2>
                    <p>Total Students</p>
                </div>

                <div className="card text-center p-4">
                    <h2>{stats.companies}</h2>
                    <p>Total Companies</p>
                </div>

                <div className="card text-center p-4">
                    <h2>{stats.jobs}</h2>
                    <p>Total Jobs</p>
                </div>

                <div className="card text-center p-4">
                    <h2>{stats.applications}</h2>
                    <p>Total Applications</p>
                </div>

            </div>

        </div>
    );
}

export default Stats;