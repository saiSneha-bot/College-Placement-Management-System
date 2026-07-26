import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function ViewResume() {

    const [resume, setResume] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchResume();
    }, []);

    const fetchResume = async () => {
        try {
            const res = await api.get("/upload/my-resume");
            setResume(res.data.resume);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-light min-vh-100">

            <Navbar />

            <div className="container py-4">

                <div className="row justify-content-center">

                    <div className="col-md-6">

                        <div className="card shadow-sm border-0">

                            <div className="card-body text-center">

                                <h3 className="mb-4 fw-bold">
                                    Your Resume
                                </h3>

                                {loading ? (
                                    <div className="text-center">
                                        <div className="spinner-border text-primary"></div>
                                        <p className="mt-2">
                                            Loading...
                                        </p>
                                    </div>
                                ) : resume ? (
                                    <>
                                        <div className="alert alert-success">
                                            <strong>Uploaded File:</strong>{" "}
                                            {resume}
                                        </div>

                                        <div className="d-flex justify-content-center gap-2">

                                            <a
                                                href={`http://localhost:5000/uploads/${resume}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="btn btn-primary"
                                            >
                                                View Resume
                                            </a>

                                            <a
                                                href={`http://localhost:5000/uploads/${resume}`}
                                                download
                                                className="btn btn-success"
                                            >
                                                Download Resume
                                            </a>

                                        </div>
                                    </>
                                ) : (
                                    <div className="alert alert-warning">
                                        No resume uploaded
                                    </div>
                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ViewResume;