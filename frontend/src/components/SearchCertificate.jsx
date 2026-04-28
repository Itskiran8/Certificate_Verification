import axios from "axios";
import {useState} from "react";
import CertificateCard from "./CertificateCard";


function SearchCertificate(){

const[id,setId]=useState("");

const[data,setData]=useState(null);

const search=async()=>{

try{

const res = await axios.get(
`http://localhost:5000/api/certificates/${id}`
);

setData(res.data);

}catch{

alert("Certificate not found");

}

};

return(

<div className="search-box">

<h2>Verify Certificate</h2>

<input
placeholder="Enter Certificate ID"
onChange={(e)=>setId(e.target.value)}
/>

<button onClick={search}>
Search
</button>

{data && <CertificateCard data={data}/>}

</div>

)

}

export default SearchCertificate