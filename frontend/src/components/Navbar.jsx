import { Link } from "react-router-dom";


function Navbar(){

return(

<nav className="navbar">

<div className="logo">
CertVerify
</div>

<ul className="nav-links">

<li>
<Link to="/">Home</Link>
</li>

<li>
    
<Link to="/verify">Verify</Link>
</li>

<li>
<Link to="/adminlogin">AdminLogin</Link>
</li>

<li>
<Link to="/userlogin">UserLogin</Link>
</li>

</ul>

</nav>

)

}

export default Navbar