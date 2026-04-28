import axios from "axios";
import {useEffect,useState} from "react";

function AdminDashboard(){

const[data,setData]=useState([]);

useEffect(()=>{

fetchData();

},[]);

const fetchData=async()=>{

const res = await axios.get(
"http://localhost:5000/api/certificates"
);

setData(res.data);

};

const deleteCert=async(id)=>{

await axios.delete(
`http://localhost:5000/api/certificates/${id}`
);

fetchData();

};

return(

<div>

<h1>Admin Dashboard</h1>

<table>

<thead>

<tr>
<th>Name</th>
<th>Domain</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{data.map((item)=>(

<tr key={item._id}>

<td>{item.studentName}</td>

<td>{item.domain}</td>

<td>

<button
onClick={()=>deleteCert(item._id)}
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

)

}

export default AdminDashboard