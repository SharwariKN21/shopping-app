import React from 'react'
import Navbar from './Navbar'
import { Routes,Route } from 'react-router-dom'
import AddProducts from './AddProducts'
import Dashboard from './Dashboard'
import ViewProducts from './ViewProducts'
import UpdateProducts from './UpdateProducts'
function AdminHomePage() {
  return (
    <div className="AdminHomePage">
        <Navbar/>
        <h1>Admin Home Page</h1>
        <Routes>
            <Route path='/add-products'element={<AddProducts/>}/>
            <Route path='/' element={<Dashboard/>}/>
            <Route path='/view-products/:id' element={<ViewProducts/>}/>
             {/* <Route path='/update-products/:id' element={<UpdateProducts/>}/> */}

        </Routes>
    </div>
  )
}

export default AdminHomePage