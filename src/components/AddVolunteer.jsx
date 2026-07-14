import React, { useState } from 'react'
import axios from 'axios'

const AddVolunteer = () => {

    const [input, changeInput] = useState({
        volunteer_id: "",
        full_name: "",
        email: "",
        phone: "",
        date_of_birth: "",
        gender: "",
        blood_group: "",
        department: "",
        year_of_study: "",
        camp_name: "",
        address: "",
        hours_completed: "",
        unit_number: ""
    })

    const inputHandler = (event) => {
        changeInput({ ...input, [event.target.name]: event.target.value })
    }

    const readValue = () => {

        console.log(input)

        axios.post("http://localhost:3000/add_volunteer", input)
            .then((response) => {

                alert(response.data.status)

                changeInput({
                    volunteer_id: "",
                    full_name: "",
                    email: "",
                    phone: "",
                    date_of_birth: "",
                    gender: "",
                    blood_group: "",
                    department: "",
                    year_of_study: "",
                    camp_name: "",
                    address: "",
                    hours_completed: "",
                    unit_number: ""
                })

            })
            .catch((error) => {
                console.log(error)
                alert("Failed to Register Volunteer")
            })

    }

    return (
            <div
                className="py-5"
                style={{
                    background: "linear-gradient(to right,#dbeafe,#f8f9fa)",
                    minHeight: "100vh"
                }}
            >

                <div className="container">

                    <div className="row justify-content-center">

                        <div className="col-lg-9">

                            <div
                                className="card border-0"
                                style={{
                                    borderRadius: "18px",
                                    boxShadow: "0px 10px 30px rgba(0,0,0,0.25)"
                                }}
                            >

                                <div
                                    className="card-header text-center text-white"
                                    style={{
                                        background: "#2a0c27",
                                        borderTopLeftRadius: "18px",
                                        borderTopRightRadius: "18px"
                                    }}
                                >
                                    <h2 className="fw-bold mb-0">
                                        Volunteer Registration
                                    </h2>
                                </div>

                                <div className="card-body p-4">

                                    <div className="row g-3">

                                        <div className="col-md-6">
                                            <label className="fw-bold">Volunteer ID</label>
                                            <input type="text" className="form-control"
                                                name="volunteer_id"
                                                value={input.volunteer_id}
                                                onChange={inputHandler} />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Full Name</label>
                                            <input type="text" className="form-control"
                                                name="full_name"
                                                value={input.full_name}
                                                onChange={inputHandler} />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Email</label>
                                            <input type="email" className="form-control"
                                                name="email"
                                                value={input.email}
                                                onChange={inputHandler} />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Phone</label>
                                            <input type="text" className="form-control"
                                                name="phone"
                                                value={input.phone}
                                                onChange={inputHandler} />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Date of Birth</label>
                                            <input type="date" className="form-control"
                                                name="date_of_birth"
                                                value={input.date_of_birth}
                                                onChange={inputHandler} />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Gender</label>
                                            <select className="form-select"
                                                name="gender"
                                                value={input.gender}
                                                onChange={inputHandler}>
                                                <option value="">Select Gender</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Blood Group</label>
                                            <select className="form-select"
                                                name="blood_group"
                                                value={input.blood_group}
                                                onChange={inputHandler}>
                                                <option value="">Select Blood Group</option>
                                                <option value="A+">A+</option>
                                                <option value="A-">A-</option>
                                                <option value="B+">B+</option>
                                                <option value="B-">B-</option>
                                                <option value="AB+">AB+</option>
                                                <option value="AB-">AB-</option>
                                                <option value="O+">O+</option>
                                                <option value="O-">O-</option>
                                            </select>
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Department</label>
                                            <select className="form-select"
                                                name="department"
                                                value={input.department}
                                                onChange={inputHandler}>
                                                <option value="">Select Department</option>
                                                <option value="MCA">MCA</option>
                                                <option value="MBA">MBA</option>
                                                <option value="CSE">CSE</option>
                                                <option value="ECE">ECE</option>
                                                <option value="ME">ME</option>
                                                <option value="IT">IT</option>
                                            </select>
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Year of Study</label>
                                            <select className="form-select"
                                                name="year_of_study"
                                                value={input.year_of_study}
                                                onChange={inputHandler}>
                                                <option value="">Select Year</option>
                                                <option value="1">1</option>
                                                <option value="2">2</option>
                                                <option value="3">3</option>
                                                <option value="4">4</option>
                                            </select>
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Camp Name</label>
                                            <input type="text" className="form-control"
                                                name="camp_name"
                                                value={input.camp_name}
                                                onChange={inputHandler} />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Address</label>
                                            <textarea
                                                className="form-control"
                                                rows="2"
                                                name="address"
                                                value={input.address}
                                                onChange={inputHandler}>
                                            </textarea>
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Hours Completed</label>
                                            <input type="number" className="form-control"
                                                name="hours_completed"
                                                value={input.hours_completed}
                                                onChange={inputHandler} />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="fw-bold">Unit Number</label>
                                            <input type="text" className="form-control"
                                                name="unit_number"
                                                value={input.unit_number}
                                                onChange={inputHandler} />
                                        </div>

                                        <div className="col-12 text-center mt-4">

                                            <button
                                                className="btn btn-warning px-5 py-2 fw-bold"
                                                style={{
                                                    borderRadius: "30px",
                                                    boxShadow: "0px 5px 15px rgba(25,135,84,0.4)"
                                                }}
                                                onClick={readValue}
                                            >
                                                Register Volunteer
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

    )
}

export default AddVolunteer