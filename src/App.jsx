import { useState } from 'react'
import LandingPage from './Components/LandingPage'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AdminLogin from './Components/AdminLogin'
import UserLogin from './Components/UserLogin'
import AdminSign from './Components/AdminSign'
import Navbar from './Components/Navbar'
import { ToastContainer } from 'react-toastify'
import AdminHomePage from './Components/AdminHomePage'
import Errorpage from './Components/ErrorPage'
import UserSign from './Components/UserSign'
import LoginOtp from './Components/LoginOtp'


function App() {

  return (
    <>
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<LandingPage/>}/>
            <Route path='/*' element={<Errorpage/>}/>
            <Route path='/admin-login' element={<AdminLogin/>}/>
            <Route path='/user-login'  element={<UserLogin/>}/>
            <Route path='/admin-sign'  element={<AdminSign/>}/>
            <Route path='/navbar' element={<Navbar/>}/>
            <Route path='/admin-homepage/*' element={<AdminHomePage/>}/>
           <Route path='/user-sign' element={<UserSign/>}/>
            <Route path='/admin-otp' element={<LoginOtp/>}/>
            
        </Routes>
        <ToastContainer></ToastContainer>
    </BrowserRouter>
   
    </>
  )
}

export default App
