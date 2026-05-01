import { useState } from "react";
import axios from "axios";
import {
    useNavigate,
    Link
} from "react-router-dom";

import "../style.css";

function UserLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] =
        useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:5000/api/users/login",
                {
                    email,
                    password
                }
            );

            // SESSION STORAGE
            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            alert("Login Successful");

            navigate("/userdashboard");

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Login Failed"
            );
        }
    };

    return (

        <div className="auth-container">

            <div className="auth-box">

                <h2>User Login</h2>

                <p>
                    Enter your login credentials
                </p>

                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                    />

                    <button type="submit">
                        Login
                    </button>

                </form>

                {/* REGISTER OPTION */}

                <p
                    style={{
                        marginTop: "15px",
                        fontSize: "14px"
                    }}
                >
                    If you are not registered?

                    <Link
                        to="/userregister"
                        style={{
                            color: "#2a5298",
                            marginLeft: "5px",
                            textDecoration: "none",
                            fontWeight: "bold"
                        }}
                    >
                        Register Here
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default UserLogin;