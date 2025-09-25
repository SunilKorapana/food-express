// import "./Header.css"
// import { logo_url } from "../utils/Constants"
// import { useState } from "react"
// import { Link } from "react-router-dom"

// export default function Header(){

//     const [login, setLogin] = useState("Login")

    

//     return(
//     <div className="header">
//         <div >
//             <img className="logo-image" src={logo_url} alt="Logo Image"/>
//         </div>
//         <div className="nav-items">
//             <li><Link to="/">Home</Link></li>
//             <li><Link to="/contact">Contact us</Link></li>
//             <li><Link to="/about">About us</Link></li>
//             <li><Link to="/cart">Cart</Link></li>
//             <button className="login" onClick={()=> {
//                 setLogin( login === "Login" ? "Logout" : "Login")
//             }}>{login}</button>
//         </div>
//     </div>
        
//     )
// }

import "./Header.css";
import { logo_url } from "../utils/Constants";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [login, setLogin] = useState("Login");

  return (
    <div className="header">
      <div>
        <img className="logo-image" src={logo_url} alt="Logo Image" />
      </div>
      <div className="nav-items">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/contact">Contact us</Link>
        </li>
        <li>
          <Link to="/about">About us</Link>
        </li>
        <li>
          <Link to="/cart">Cart</Link>
        </li>
        <button
          className="login"
          onClick={() => setLogin(login === "Login" ? "Logout" : "Login")}
        >
          {login}
        </button>
      </div>
    </div>
  );
}
