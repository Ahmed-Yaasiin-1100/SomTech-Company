import React from 'react'

function Navigation() {
  return (
    <>
    <div className="header">
        <div className="logo">
            <h3>Som<span>Tech</span></h3>
        </div>
        <div className="navbar">
            <ul>
               <li><a href="#">Home</a></li>
                <li><a href="#">Services</a></li>
                <li><a href="#">Projects</a></li>
                <li><a href="#">Clients Voices</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
        </div>
        <button>Get Started</button>
    </div>
    </>
  )
}

export default Navigation