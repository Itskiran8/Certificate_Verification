import { useNavigate } from "react-router-dom";
import "../style.css";

function UserDashboard() {

    const navigate = useNavigate();

    const user =
        JSON.parse(localStorage.getItem("user"));

    const logout = () => {

        localStorage.removeItem("user");

        navigate("/userlogin");
    };

    return (

        <div className="dashboard-container">

            {/* Sidebar */}

            <div className="sidebar">

                <h2>User Panel</h2>

                <ul>

                    <li
                        onClick={() =>
                            navigate("/userdashboard")
                        }
                    >
                        Dashboard
                    </li>

                    <li
 onClick={() =>
   navigate("/mycertificates")
 }
>
   My Certificates
</li>

                    <li>
                        Profile
                    </li>

                    <li onClick={logout}>
                        Logout
                    </li>

                </ul>

            </div>

            {/* Main Content */}

            <div className="main">

                <h1>
                    Welcome {user?.username} 👋
                </h1>

                <p
                    style={{
                        marginTop: "10px",
                        color: "#555"
                    }}
                >
                   
                </p>

                <div
                    style={{
                        marginTop: "30px",
                        background: "white",
                        padding: "20px",
                        borderRadius: "10px",
                        boxShadow:
                            "0 5px 15px rgba(0,0,0,0.1)"
                    }}
                >

                    <h3>User Information</h3>

                    <p>
                        <strong>Name:</strong>
                        {" "}
                        {user?.username}
                    </p>

                    <p>
                        <strong>Email:</strong>
                        {" "}
                        {user?.email}
                    </p>

                </div>

            </div>

        </div>
    );
}

export default UserDashboard;