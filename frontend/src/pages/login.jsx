import { useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

function Login(){
    const [role, setRole] = useState("student");
    const [email, setEmail] = useState("");
    const [password, setPassword]  = useState("");

    const handleLogin = async() => {
        if(!email || !password){
                return alert("Enter email and Password");
        }
        try{
            const endpoint = role === "student" ? "auth/Student/login" : "auth/Company/login";
            const res = await api.post(endpoint, {email, password});
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", res.data.role);

            if(res.data.student_id){
                localStorage.setItem("student_id", res.data.student_id);
            }

            if(res.data.company_id){
                localStorage.setItem("company_id", res.data.company_id);
            }

            alert("Login Successfull");

            if(res.data.role && res.data.role === "student"){
                window.location.href = "/student";
            }
            else if(res.data.role === "company"){
                window.location.href = "/company";
            }
            else{
                alert('Role not received from backend');
            }
        }
        catch(error){
            alert(
                error.response?.data?.message || "Login Failed"
            );
        }
    };

    return (
    <div className="container mt-5">

        <div
            className="card p-4 mx-auto"
            style={{ maxWidth: "400px" }}
        >

            <h2 className="text-center mb-4">
                Login
            </h2>

            <select
                className="form-select mb-3"
                value={role}
                onChange={(e) => setRole(e.target.value)}
            >
                <option value="student">Student</option>
                <option value="company">Company</option>
            </select>

            <input
                className="form-control mb-3"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                className="form-control mb-3"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                className="btn btn-primary w-100"
                onClick={handleLogin}
            >
                Login
            </button>

            <p className="text-center mt-3">
                {role == "student" ? (
                    <>
                        Don't have an Student Account?{" "}<Link to="/register">Register</Link>
                    </>
                ) : (
                    <>
                        Don't have an Company Account?{" "}<Link to="/company-register">Register</Link>  
                    </>
                )}
                </p>

        </div>

    </div>
    );
}

export default Login;

