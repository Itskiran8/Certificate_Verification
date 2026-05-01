// import {BrowserRouter, Routes, Route } from "react-router-dom";


// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Verify from "./pages/Verify";
// import Admin from "./pages/Admin";
// import Footer from "./components/Footer";
// import AdminLogin from "./pages/AdminLogin";
// import AdminDashboard from "./pages/AdminDashboard";


// function App() {

//   return (
//     <BrowserRouter>
//     <>
//       <Navbar />
  
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/verify" element={<Verify />} />
//          <Route path="/adminlogin" element={<AdminLogin/>}/>
//         <Route path="/Admin" element={<Admin/>} />
//           <Route path="/admindashboard" element={<AdminDashboard/>} />

       

//       </Routes>

//     </>
//     </BrowserRouter>
//   );
// }

// export default App;


// import AdminDashboard from "./pages/AdminDashboard";

// function App() {
//   return (
//     <div>
//       <AdminDashboard />
//     </div>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Verify from "./pages/Verify";
import AdminLogin from "./pages/AdminLogin";
import Admin from "./pages/Admin";
import AdminDashboard from "./pages/AdminDashboard";
import UserLogin from "./pages/UserLogin";
import UserDashboard from "./pages/UserDashboard";
import Users from "./pages/Users";
import UserRegister from "./pages/UserRegister";
import MyCertificates
from "./pages/MyCertificates";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
         <Route path="/Admin" element={<Admin/>} />
         <Route path="/userregister"
element={<UserRegister />} />
         <Route path="/userlogin" element={<UserLogin />} />
         <Route path="/userdashboard"
element={<UserDashboard />} />
<Route path="/users" element={<Users />} />
<Route
 path="/mycertificates"
 element={<MyCertificates />}
/>
 </Routes>

    </>
  );
}

export default App;