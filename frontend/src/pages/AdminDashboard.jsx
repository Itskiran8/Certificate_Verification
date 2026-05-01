import { useEffect, useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

import "../style.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);

    // ADMIN DATA
    const admin =
        JSON.parse(
            localStorage.getItem("admin")
        ) || {};



    useEffect(() => {

        fetchUsers();

    }, []);




    const fetchUsers = async () => {

        try {

            const res = await axios.get(

                "http://localhost:5000/api/admin/users",

                {
                    headers: {
                        Authorization:
                            localStorage.getItem("token") || ""
                    }
                }

            );

            setUsers(res.data);

        } catch (err) {

            console.log(
                "API error:",
                err
            );
        }
    };




    const deleteUser = async (id) => {

        await axios.delete(

            `http://localhost:5000/api/admin/user/${id}`,

            {
                headers: {
                    Authorization:
                        localStorage.getItem("token")
                }
            }

        );

        fetchUsers();
    };




    const logout = () => {

        localStorage.removeItem("admin");

        localStorage.removeItem("token");

        navigate("/adminlogin");
    };




    return (

        <div className="dashboard-container">

            {/* Sidebar */}

            <div className="sidebar">

                <h2>
                    Admin Panel
                </h2>

                <ul>

                    <li
                        onClick={() =>
                            navigate("/admindashboard")
                        }
                    >
                        Dashboard
                    </li>

                    <li
                        onClick={() =>
                            navigate("/users")
                        }
                    >
                        Users
                    </li>

                    <li
                        onClick={() =>
                            navigate("/admin")
                        }
                    >
                        Certificates
                    </li>

                    <li onClick={logout}>
                        Logout
                    </li>

                </ul>

            </div>



            {/* Main Content */}

            <div className="main">

                <h1>
                    Welcome
                    {" "}
                    {admin?.username}
                    👋
                </h1>

                <p
                    style={{
                        marginTop: "10px",
                        color: "#555"
                    }}
                >

                    Manage users and certificates here.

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

                    <h3>
                        Admin Information
                    </h3>

                    <p>

                       <p>
   <strong>Username:</strong>
   {" "}
   {admin.username}
</p>

                    </p>

                   
                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;