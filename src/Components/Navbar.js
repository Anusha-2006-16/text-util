import React, { useState } from 'react'
import { Link } from "react-router-dom";

const Navbar = (props) => {
const [mode,setMode]=useState("Enable Light Mode");

     const[myStyle,setMyStyle]=useState({
        color:'white',
        backgroundColor:'black'
     })
 const handleMode = (e) => {
    e.preventDefault();
    if (myStyle.backgroundColor === 'black') {
      setMyStyle({
        backgroundColor: 'white',
        color: 'black',
      });
      setMode("Enable Dark Mode");
    } else {
      setMyStyle({
        backgroundColor: 'black',
        color: 'white',
      });
      setMode("Enable Light Mode");
    }
  }
  return (
    <div>
            
                <nav className="navbar navbar-expand-lg " style={{backgroundColor:myStyle.backgroundColor}}>

        <div className="container-fluid">
            <a className="navbar-brand"style={{color:myStyle.color}} href="#">{props.title}</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                <a className="nav-link active" aria-current="page" to="/textUtils" href="/textUtils" style={{color:myStyle.color}} >Home</a>
                </li>
                <li className="nav-item">
                
                <a className="nav-link" href="/about" style={{color:myStyle.color}}>About</a>

                </li>
                
                
            </ul>
            <form className="d-flex" role="search"  >
           
                <button className="btn  px-3" type="submit" style={myStyle} onClick={handleMode}>{mode}</button>
            </form>
            </div>

            
  </div>
</nav>
    </div>
  )
}

export default Navbar
