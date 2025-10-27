import React from 'react'
import '../Styling/UserSign.css'
import axios from 'axios'
import { toast } from'react-toastify';
import { useState } from 'react';

function UserSign() {

    let [user, setUser] = useState({
        U_name: "",
        email: "",
        password: "",
        re_password: "",
        phone: "",
        age: ""
    })

    function handleChange(e) {
        let {name, value} =  e.target
        setUser((prevState) => ({...prevState, [name]: value }))
    }


    function handleSubmit(e) {
        e.preventDefault();
        axios.post('http://localhost:3000/Admin', user)
        .then(res => {
            console.log(res.data)
            toast.success("Admin Signup successful")
        })
        .catch(err => {
            console.log(err)
            toast.error("Admin Signup failed")
        })
    }

    //html with place from from admin 
    return (
        <>
        
            <div className="UserSign">
                <div className="thumbnail">    </div>
                <form onSubmit={handleSubmit} action="">
                    <label htmlFor="">Name</label>
                    <input name='U_name' value={user.U_name} onChange={handleChange} type="text" placeholder="Admin Name" required />

                    <label htmlFor="">email</label>
                    <input name='email' value={user.email} onChange={handleChange} type="email" placeholder="Admin email" required />

                    <label htmlFor="">Password</label>
                    <input name='password' value={user.password} onChange={handleChange} type="password" placeholder="Password" required />

                    <label htmlFor="">Re-password</label>
                    <input name='re_password' value={user.re_password} onChange={handleChange} type="text" placeholder="Re-enter password" required />

                    <label htmlFor="">phone</label>
                    <input name='phone' value={user.phone} onChange={handleChange} type="number" placeholder="Phone number" required />
                    
                    <label htmlFor="">Age</label>
                    <input name='age' value={user.age} onChange={handleChange} type="number" placeholder="Age" required />

                    <button>Submit</button>

                </form>
            </div>
            
        </>
    )
}

export default UserSign