import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function ResumeUpload() {

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const uploadResume = async () => {

        if (!file) {
            alert("Please select a file first");
            return;
        }

        const formData = new FormData();
        formData.append("resume", file);

        try {
            setLoading(true);

            const res = await api.post(
                "/upload/resume",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            alert(res.data.message);
            setFile(null);

        } catch (error) {
            console.log(error);
            alert(
                error.response?.data?.message ||
                "Upload failed"
            );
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

                            <div className="card-body">

                                <h3 className="mb-4 fw-bold text-center">
                                    Upload Resume
                                </h3>

                                <input
                                    type="file"
                                    className="form-control mb-3"
                                    onChange={(e) =>
                                        setFile(e.target.files[0])
                                    }
                                />

                                {file && (
                                    <div className="alert alert-info py-2">
                                        Selected File: {file.name}
                                    </div>
                                )}

                                <button
                                    className="btn btn-primary w-100"
                                    onClick={uploadResume}
                                    disabled={loading}
                                >
                                    {loading
                                        ? "Uploading..."
                                        : "Upload Resume"}
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ResumeUpload;