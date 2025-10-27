import React, { useState } from 'react'
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import '../Styling/AdminLogin.css'
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import axios from 'axios';
function AdminLogin() {

  let [email, setEmail] = useState("")
  let [pwd , setPwd] = useState("")
  let [admins,setAdmin]=useState([])

  useEffect(()=>{axios.get("http://localhost:2000/Admin")
    .then((res)=>{
      console.log(res.data)
      setAdmin(res.data)
    })
    .catch((err)=>{
      console.log(err)
    })
  },[])

  let isPresent = admins.filter((admin)=>{
    return admin.email===email && admin.password===pwd
  })

  // let navigate=useNavigate()
  function login_admin(e){
    e.preventDefault()
    if (isPresent.length > 0){
      toast.success("Login Successfull")
  // localStorage.setItem("OTPNUMBER",Math.round(Math.random() * 10000).toString());
  //     navigate("/admin-otp")
    }
    else{
      toast.error("Invalid User")
    }
  }

  let navigate=useNavigate()
  function val_details(e){
    e.preventDefault();

    if(admins === "abcd" && pwd === "1234")
    {
      toast.success("login successful")
    }
    else{
      toast.error("invalid credentials")
    }
    
  }


  return (
   <>
  

   <div className="AdminLogin">
<img width="500" src="admin-login.jpg"></img>
    <form onSubmit={login_admin} action="">
      <label htmlFor="">Admin Name  </label>
      <input type="text"  placeholder='enter email'
      value={email}
      onChange={(e)=>{setEmail(e.target.value)}} />
      <br /><br />
      <label htmlFor="">Password  </label>
      <input type="password"  placeholder='enter password'
       value={pwd}
      onChange={(e)=>{setPwd(e.target.value)}} />
      <br /><br />
      <Link to="/Admin-Sign" >Register</Link>
      <br /><br />
      <button>Login</button>
    </form>
   </div>
  

   </>
  )
}

export default AdminLogin