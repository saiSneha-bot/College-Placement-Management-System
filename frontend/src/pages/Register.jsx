import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function Register(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [branch, setBranch] = useState("");
    const [cgpa, setCgpa] = useState("");
    const [skills, setSkills] = useState("");

    const handleRegister = async() =>  {
        if(!name || !email || !password || !branch || !cgpa || !skills){
            return alert("Please fill all fields");
        }

        try{
            await api.post("Student/register", {name, email, password, branch, cgpa, skills});
            alert("Registration Successful. ");
            window.location.href = "/";
        }
        catch(error){
            alert(error.response?.data?.message || "Registration Failed");
        }
    };


    return (
        <div className="container mt-5">
            <div className = "card p-4 mx-auto" style = {{ maxWidth : "500px" }}>
                <h2 className ="text-center mb-4">Student Registration</h2>
                <input className="form-control mb-3" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <input className="form-control mb-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input className="form-control mb-3" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <input className="form-control mb-3" placeholder="Branch" value={branch} onChange={(e) => setBranch(e.target.value)} />
                <input className="form-control mb-3" type="number" step="0.01" placeholder="CGPA" value={cgpa} onChange={(e) => setCgpa(e.target.value)} />
                <textarea className="form-control mb-3" placeholder="Skills" value={skills} onChange={(e) => setSkills(e.target.value)} />
                <button className="btn btn-success w-100" onClick = {handleRegister}>Register</button>
                <p className="text-center mt-3">Already have an account?{" "} <Link to="/">Login</Link></p>
            </div>
        </div>
    );

}

export default Register;