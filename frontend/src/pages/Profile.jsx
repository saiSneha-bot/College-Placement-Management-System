import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function Profile() {

    const role = localStorage.getItem("role");
    const studentId = localStorage.getItem("student_id");
    const companyId = localStorage.getItem("company_id");

    const [data, setData] = useState(null);
    const [editing, setEditing] = useState(false);

    const [name, setName] = useState("");
    const [branch, setBranch] = useState("");
    const [cgpa, setCgpa] = useState("");
    const [skills, setSkills] = useState("");
    const [location, setLocation] = useState("");

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {

            if (role === "student") {
                const res = await api.get("/student");
                const myProfile = res.data.find(
                    s => s.student_id == studentId
                );

                setData(myProfile);

                setName(myProfile.name || "");
                setBranch(myProfile.branch || "");
                setCgpa(myProfile.cgpa || "");
                setSkills(myProfile.skills || "");
            }

            if (role === "company") {
                const res = await api.get("/company");
                const myProfile = res.data.find(
                    c => c.company_id == companyId
                );

                setData(myProfile);

                setName(myProfile.name || "");
                setLocation(myProfile.location || "");
            }

        } catch (error) {
            console.log(error);
        }
    };

    const updateProfile = async () => {
        try {

            if (role === "student") {
                await api.put(`/student/${studentId}`, {
                    name,
                    branch,
                    cgpa,
                    skills
                });
            }

            if (role === "company") {
                await api.put(`/company/${companyId}`, {
                    name,
                    location
                });
            }

            alert("Profile updated");
            setEditing(false);
            fetchProfile();

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="bg-light min-vh-100">
            <Navbar />

            <div className="container py-4">

                <h2 className="mb-4 fw-bold">
                    My Profile
                </h2>

                {!data ? (
                    <div className="text-center mt-5">
                        <div className="spinner-border text-primary"></div>
                        <p className="mt-2">Loading profile...</p>
                    </div>
                ) : !editing ? (
                    <div className="card shadow-sm border-0">

                        <div className="card-body">

                            <h3 className="mb-3">
                                {data.name}
                            </h3>

                            <p><strong>Email:</strong> {data.email}</p>

                            {role === "student" ? (
                                <>
                                    <p><strong>Branch:</strong> {data.branch}</p>
                                    <p><strong>CGPA:</strong> {data.cgpa}</p>
                                    <p><strong>Skills:</strong> {data.skills}</p>
                                </>
                            ) : (
                                <p><strong>Location:</strong> {data.location}</p>
                            )}

                            <button
                                className="btn btn-primary mt-3"
                                onClick={() => setEditing(true)}
                            >
                                Edit Profile
                            </button>

                        </div>
                    </div>

                ) : (
                    <div className="card shadow-sm border-0">

                        <div className="card-body">

                            <h4 className="mb-3">
                                Edit Profile
                            </h4>

                            <input
                                className="form-control mb-2"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Name"
                            />

                            {role === "student" ? (
                                <>
                                    <input
                                        className="form-control mb-2"
                                        value={branch}
                                        onChange={(e) => setBranch(e.target.value)}
                                        placeholder="Branch"
                                    />

                                    <input
                                        className="form-control mb-2"
                                        value={cgpa}
                                        onChange={(e) => setCgpa(e.target.value)}
                                        placeholder="CGPA"
                                    />

                                    <input
                                        className="form-control mb-2"
                                        value={skills}
                                        onChange={(e) => setSkills(e.target.value)}
                                        placeholder="Skills"
                                    />
                                </>
                            ) : (
                                <input
                                    className="form-control mb-2"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    placeholder="Location"
                                />
                            )}

                            <div className="d-flex gap-2">

                                <button
                                    className="btn btn-success"
                                    onClick={updateProfile}
                                >
                                    Save
                                </button>

                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setEditing(false)}
                                >
                                    Cancel
                                </button>

                            </div>

                        </div>
                    </div>

                )}

            </div>
        </div>
    );
}

export default Profile;