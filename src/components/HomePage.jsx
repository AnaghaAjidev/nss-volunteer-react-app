import React from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                minHeight: "100vh",
                backgroundColor: "#f8f9fa"
            }}
        >

            <div
                className="card text-center p-5 border-0"
                style={{
                    width: "500px",
                    borderRadius: "15px",
                    boxShadow: "0px 8px 20px rgba(0,0,0,0.2)"
                }}
            >

                <h2 className="text-primary fw-bold mb-3">
                   NSS Volunteer Management System
                </h2>

                <p className="text-muted mb-4">
                    Register volunteers and view all volunteer details.
                </p>

                <div className="d-grid gap-3">

                    <Link to="/add" className="btn btn-success btn-lg">
                        Add Volunteer
                    </Link>

                    <Link to="/view" className="btn btn-primary btn-lg">
                        View Volunteers
                    </Link>

                </div>

            </div>

        </div>
    )
}

export default HomePage