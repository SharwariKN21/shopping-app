import React from 'react'

import { Link } from 'react-router-dom'
import admin from '/admin-login.jpg'
import user from '/user.jpeg'
import '../Styling/Landing.css'
import Navbar from './Navbar'

function LandingPage() {
      
    return (
        <>
        <Navbar></Navbar>
        <div className="Landing">
            <div className="admin">
                <Link to="/admin-login">
                <img src={admin}></img>
        
            <h1>Admin-Login</h1>
            </Link>
            </div>

            <div className="user">
                <Link to="/user-login">
            <img src={user}></img>
            <h1>User-Login</h1>
            </Link>
            </div>

        </div>
        </>
    )
}

export default LandingPage