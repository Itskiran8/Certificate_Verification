import axios from "axios";
import { useState } from "react";

function UploadExcel() {

  const [file, setFile] = useState();

  const upload = async () => {

    const formData = new FormData();

    formData.append("file", file);

    await axios.post(
      "http://localhost:5000/api/certificates/upload",
      formData
    );

    alert("Uploaded");
  };

  return (

    <div className="upload">

      <h2>Upload Excel</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={upload}>
        Upload
      </button>

    </div>
  );
}

export default UploadExcel;