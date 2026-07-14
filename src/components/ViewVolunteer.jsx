import React, { useEffect, useState } from 'react'
import axios from 'axios'

const ViewVolunteer = () => {

    const [volunteerData, changeVolunteerData] = useState([])

    const fetchData = () => {

        axios.post("http://localhost:3000/view_volunteer", {})
            .then((response) => {
                changeVolunteerData(response.data)
            })
            .catch((error) => {
                console.log(error)
                alert("Failed to Fetch Volunteers")
            })

    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>
            <div
                className="py-5"
                style={{
                    backgroundColor: "#f8f9fa",
                    minHeight: "100vh"
                }}
            >

                <div className="container">

                    <div
                        className="card border-0"
                        style={{
                            borderRadius: "15px",
                            boxShadow: "0px 8px 20px rgba(0,0,0,0.2)"
                        }}
                    >

                        <div className="card-header bg-primary text-white text-center">
                            <h2 className="mb-0">Volunteer Details</h2>
                        </div>

                        <div className="card-body">

                            <div className="table-responsive">

                                <table className="table table-bordered table-hover table-striped">

                                    <thead className="table-primary text-center">

                                        <tr>
                                            <th>Volunteer ID</th>
                                            <th>Full Name</th>
                                            <th>Email</th>
                                            <th>Phone</th>
                                            <th>DOB</th>
                                            <th>Gender</th>
                                            <th>Blood Group</th>
                                            <th>Department</th>
                                            <th>Year</th>
                                            <th>Camp Name</th>
                                            <th>Address</th>
                                            <th>Hours</th>
                                            <th>Unit No</th>
                                        </tr>

                                    </thead>

                                    <tbody>

                                        {
                                            volunteerData.map((value, index) => (

                                                <tr key={index}>

                                                    <td>{value.volunteer_id}</td>
                                                    <td>{value.full_name}</td>
                                                    <td>{value.email}</td>
                                                    <td>{value.phone}</td>
                                                    <td>{value.date_of_birth}</td>
                                                    <td>{value.gender}</td>
                                                    <td>{value.blood_group}</td>
                                                    <td>{value.department}</td>
                                                    <td>{value.year_of_study}</td>
                                                    <td>{value.camp_name}</td>
                                                    <td>{value.address}</td>
                                                    <td>{value.hours_completed}</td>
                                                    <td>{value.unit_number}</td>

                                                </tr>

                                            ))
                                        }

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </>

    )
}

export default ViewVolunteer