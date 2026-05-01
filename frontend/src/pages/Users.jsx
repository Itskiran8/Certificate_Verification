import { useEffect, useState } from "react";
import axios from "axios";

function Users() {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {

        const res = await axios.get(
            "http://localhost:5000/api/users"
        );

        setUsers(res.data);
    };

    return (

        <div>

            <h1>All Users</h1>

            <table>

                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                    </tr>
                </thead>

                <tbody>

                    {users.map((user) => (

                        <tr key={user._id}>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Users;