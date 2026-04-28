import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Verify from "./pages/Verify";
import Admin from "./pages/Admin";
import Footer from "./components/Footer";
import AdminLogin from "./pages/AdminLogin";


function App() {

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/verify" element={<Verify />} />
         <Route path="/adminlogin" element={<AdminLogin/>}/>
        <Route path="/Admin" element={<Admin/>} />
       

      </Routes>

    </>
    
  );
}

export default App;