import {
    useEffect,
    useState
} from "react";

import axios from "axios";

import "../style.css";

function MyCertificates() {

    const [certificates, setCertificates] =
        useState([]);

    const user =
        JSON.parse(
            localStorage.getItem("user")
        ) || {};



    useEffect(() => {

        fetchCertificates();

    }, []);




    const fetchCertificates = async () => {

        try {

            const res = await axios.get(

                `http://localhost:5000/api/certificates/user/${user?.username}`

            );

            setCertificates(res.data);

        } catch (err) {

            console.log(err);
        }
    };




    return (

        <div
            style={{
                padding: "30px"
            }}
        >

            <h1>
                My Certificates
            </h1>

            <table>

                <thead>

                    <tr>

                        <th>
                            Certificate ID
                        </th>

                        <th>
                            Student Name
                        </th>

                        <th>
                            Event
                        </th>

                        <th>
                            Organization
                        </th>

                        <th>
                            Certificate Type
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {

                        certificates.map((item) => (

                            <tr key={item._id}>

                                <td>
                                    {item.certificateId}
                                </td>

                                <td>
                                    {item.studentName}
                                </td>

                                <td>
                                    {item.eventName}
                                </td>

                                <td>
                                    {item.organization}
                                </td>

                                <td>
                                    {item.certificateType}
                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>
    );
}

export default MyCertificates;