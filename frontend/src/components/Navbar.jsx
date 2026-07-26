import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const role = localStorage.getItem("role");
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">

        <span className="navbar-brand">
            Placement System
        </span>

        <div className="navbar-nav">

            {role === "student" && (
                <>
                    <Link className="nav-link" to="/student">
                        Dashboard
                    </Link>

                    <Link className="nav-link" to="/applications">
                        Applications
                    </Link>

                    <Link className="nav-link" to="/profile">
                        Profile
                    </Link>

                    <Link className="nav-link" to="/resume">
                        Upload Resume
                    </Link>

                    <Link className="nav-link" to="/my-resume">
                        My Resume
                    </Link>

                    <Link className="nav-link" to="/recommended-jobs">
                        Recommended Jobs
                    </Link>

                    <Link className="nav-link" to="/my-interviews">
                        My Interviews
                    </Link>


                    <Link className="nav-link" to="/change-password">
                        Change Password
                    </Link>

                    <Link className="nav-link" to="/notifications">
                        Notifications
                    </Link>
                </>
            )}

            {role === "company" && (
                <>
                    <Link className="nav-link" to="/company">
                        Dashboard
                    </Link>

                    <Link className="nav-link" to="/my-jobs">
                        My Jobs
                    </Link>

                    <Link className="nav-link" to="/profile">
                        Profile
                    </Link>

                    <Link className="nav-link" to="/stats">
                        Stats
                    </Link>

                    <Link className="nav-link" to="/change-password">
                        Change Password
                    </Link>
                </>
            )}

            <Link className="nav-link" to="/jobs">
                All Jobs
            </Link>

        </div>

        <button
            className="btn btn-danger ms-auto"
            onClick={handleLogout}
        >
            Logout
        </button>

    </nav>
    );
}

export default Navbar;