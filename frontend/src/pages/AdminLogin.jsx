import React, { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

import "../style.css";

function AdminLogin() {

    const navigate = useNavigate();

    const [username, setUsername] =
        useState("");

    const [password, setPassword] =
        useState("");



    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(

                "http://localhost:5000/api/admin/login",

                {
                    username,
                    password
                }

            );



            // SAVE ADMIN SESSION

            localStorage.setItem(

                "admin",

                JSON.stringify({
                    username: username
                })

            );



            // SAVE TOKEN

            localStorage.setItem(
                "token",
                res.data.token
            );



            alert("Login Successful");

            navigate("/admindashboard");

        } catch (error) {

            alert(
                error.response?.data?.message
                || "Login Failed"
            );
        }
    };




    return (

        <div className="auth-container">

            <div className="auth-box">

                <h2>
                    Admin Login
                </h2>

                <p>
                    Enter your credentials
                </p>

                <form onSubmit={handleLogin}>

                    <input
                        type="text"
                        placeholder="Enter Username"
                        required
                        value={username}
                        onChange={(e) =>
                            setUsername(e.target.value)
                        }
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        required
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                    />

                    <button type="submit">
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
}

export default AdminLogin;