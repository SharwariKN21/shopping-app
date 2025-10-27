import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
function LoginOtp() {
    let [isShow,setShow] = useState(false);
    let [otp,setOptp] = useState();
  let navigate=useNavigate()

  let otp_local = localStorage.getItem("OTPNUMBER");
  console.log(otp_local);
  
    function verifyOtp(e){
        e.preventDefault()
        if(otp === otp_local){
            navigate("/admin-homepage");
        }
        else{
            toast.error("Otp Not Matched");
        }
    }
  return (
    <div className='LoginOtp'>
        <h1>LoginOtp</h1>
        <form action="">
            <button onClick={verifyOtp}>Check</button>
        <input type="text" value={otp} onChange={(e)=>{setOptp(e.target.value)}} placeholder='Enter Otp' />
        </form>
        <button onClick={()=>{setShow(!isShow)}}>Show</button>
        {/* {isShow ? <img src="http://localhost:5173/admin-login.jpg" alt="" /> : <p>Image not Preset</p>} */}
        {isShow && <img src="http://localhost:5173/admin-login.jpg" />}
    </div>
  )
}
export default LoginOtp