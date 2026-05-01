import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../style.css";

function UserRegister() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                "http://localhost:5000/api/users/register",
                formData
            );

            alert("Registration Successful");

            navigate("/userlogin");

        } catch (err) {

            alert(err.response?.data?.message);
        }
    };

    return (

        <div className="auth-container">

            <div className="auth-box">

                <h2>User Register</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="username"
                        placeholder="Enter Username"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Register
                    </button>

                </form>

            </div>

        </div>
    );
}

export default UserRegister;