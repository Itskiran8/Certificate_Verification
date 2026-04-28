import axios from "axios";
import { useEffect, useState } from "react";
import "../style.css";

function Admin() {
  const [data, setData] = useState([]);

  // 🔥 Excel + Normal Date Fix Function
  const formatDate = (excelDate) => {
    if (!excelDate) return "";

    // Excel numeric date
    if (!isNaN(excelDate)) {
      const excelEpoch = new Date(1899, 11, 30);
      const convertedDate = new Date(
        excelEpoch.getTime() + excelDate * 24 * 60 * 60 * 1000
      );

      const day = String(convertedDate.getDate()).padStart(2, "0");
      const month = String(convertedDate.getMonth() + 1).padStart(2, "0");
      const year = convertedDate.getFullYear();

      return `${day}-${month}-${year}`;
    }

    // Normal date
    const d = new Date(excelDate);

    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();

    return `${day}-${month}-${year}`;
  };

  // Fetch Data
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/certificates");
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Delete Certificate
  const deleteCert = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/certificates/${id}`);
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Certificate ID</th>
              <th>Student Name</th>
              <th>Event Name</th>
              <th>Issuer Type</th>
              <th>Organization</th>
              <th>Domain</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Issue Date</th>
              <th>Certificate Type</th>
              <th>Action</th>
              <th>signatory1Name</th>
              <th>signatory2Name</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item._id}>
                <td>{item.certificateId}</td>
                <td>{item.studentName}</td>
                <td>{item.eventName}</td>
                <td>{item.issuerType}</td>
                <td>{item.organization}</td>
                <td>{item.domain}</td>

                {/* 🔥 Date Fix Applied */}
                <td>{formatDate(item.startDate)}</td>
                <td>{formatDate(item.endDate)}</td>
                <td>{formatDate(item.issueDate)}</td>

                <td>{item.certificateType}</td>
                <td>{item.signatory1Name}</td>
                <td>{item.signatory2Name}</td>

                <td>
                  <button
                    className="Delete"
                    onClick={() => deleteCert(item._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Admin;