import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function ChangePassword(){
    const role = localStorage.getItem("role");
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleChangePassword = async() => {
        if(newPassword !== confirmPassword){
            return alert("Passwords do not match");
        }

        try{
            const endpoint = role === "student" ? "/Student/change-password" : "/Company/change-password";
            const res = await api.put(endpoint, {
                oldPassword, newPassword
            });

            alert(res.data.message);
            setOldPassword("");
            setNewPassword("");
            setConfirmPassword("");
        }catch(error){
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div className="bg-light min-vh-100">
            <Navbar />
            <div className="container py-4">
                <div className="card shadow-sm p-4">
                    <h2 className="mb-4">Change Password</h2>
                    <input type="password" className="form-control mb-3" placeholder="Old Password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)}></input>
                    <input type="password" className="form-control mb-3" placeholder="New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}></input>
                    <input type="password" className="form-control mb-3" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}></input>
                    <button className="btn btn-primary" onClick={handleChangePassword}>Change Password</button>
                </div>
            </div>
        </div>
    );
}    

export default ChangePassword;