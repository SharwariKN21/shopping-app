import React, { Component } from 'react'
import axios from 'axios'
import { useState } from 'react'
import { toast } from 'react-toastify'
import '../Styling/AdminSign.css'

function AdminSign() {
    let [admin, setAdmin] = useState({
        u_name: "",
        phone: "",
        email: "",
        password: "",
        re_password: "",
        age: "",
        profile: ""
    })


    function handleChange(e) {
        let { name, value } = e.target;
        setAdmin((prevState)=>({
            ...prevState,
            [name] : value
        }))
        // console.log(e.target);
        // console.log(admin.u_name);
        
        
    }
    function register_admin(e) {
        e.preventDefault()
        // fetch("http://localhost:2000/Admin",{
        //     method : "POST",
        //     "content_type" : "application/JSON",
        //     body : JSON.stringify(admin)
        // })
        axios.post("http://localhost:2000/Admin",admin)
            .then((res) => {
                console.log(res)
                // toast.success("Admin Registered success")
                // toast.warn("Admin Registered success")
                toast.error("Admin Registered success")
                toast.info("Admin Registered success")
            })
            .catch((err) => {
                console.log(err)
                toast.error("Invalid Information")
            })
    }


    return (
        <div className='AdminSign'>
            <div className='thumbnail'>
                <form onSubmit={register_admin} action="">
                    <label htmlFor="">
                        Name:
                    </label>
                    <input type="text" name='u_name' value={admin.u_name} onChange={handleChange} placeholder='enter name of 
                        admin'required />
                    <label htmlFor="">
                        email:
                    </label>
                    <input type="text"
                        name='email'
                        value={admin.email}
                        onChange={handleChange}
                        placeholder='enter email of 
                        admin'
                        required />
                    <label htmlFor="">
                        password
                    </label>
                    <input type="text" name='password' value={admin.password} onChange={handleChange} placeholder='enter password'
                        required />
                    <label htmlFor="">
                        Re-password
                    </label>
                    <input type="text" name='re_password' value={admin.re_password} onChange={handleChange} placeholder='enter re-password 
                        admin'required />
                    <label htmlFor="">
                        phone:
                    </label>
                    <input type="text" name='phone' value={admin.phone} onChange={handleChange} placeholder='enter phone number'
                        required />
                    <label htmlFor="">
                        age:
                    </label>
                    <input type="text" name='age' value={admin.age} onChange={handleChange} placeholder='enter age of
                        admin'required />
                    <label htmlFor="">
                        profile:
                    </label>
                    <input type="text" name='profile' value={admin.profile} onChange={handleChange} placeholder='
                        'required />
                    <button>Register</button>

                </form>
            </div>
        </div>
    )



}


export default AdminSign