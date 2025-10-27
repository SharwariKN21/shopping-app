import React from 'react'
import {useEffect,useState} from 'react'
import axios from 'axios'
import { toast } from 'react-toastify';
import {Link} from 'react-router-dom'
import Star from './Star'
import '../Styling/Dashboard.css'
import {useNavigate } from 'react-router-dom';

function Dashboard() {

let[items,setItems]=useState([])
let[force,setForce]=useState(0)
useEffect(()=>{
  axios.get("http://localhost:2000/Products")
  .then((res)=>{
    console.log(res.data)
    setItems(res.data)
  })
  .catch((err)=>{
    console.log(err)
  })
},[force])

function remove_item(id,name){
  axios.delete(`http://localhost:2000/Products/${id}`)
  .then((res)=>{
    console.log(res.data)
    toast.success(`${name}has been deleted successfully`)
    setForce(++force)
  })
  .catch((err=>{
    console.log(err)
    toast.error("data not found")
  }))

}

  let navigate = useNavigate()
  function edit_item(id){
    navigate(`/admin-homepage/updateproducts/${id}`)
  }


  return (
    <div className="Dashboard">
        {items.map((item=>
      
            <div className="item_dashboard">
              <div className="thumbnail">
                <img src= {item.p_image} alt=""/>
              </div>
              <div className="desc">

                <Link state={item} to={`/admin-homepage/view-products/${item.id} `}><h4>{item.p_name}|| {item.p_category}</h4></Link>
                <strike>M.R.P:{item.p_price}</strike>
                <span>Offer price:<b>{item.p_price-item.p_price*0.15}</b></span>
                <div className="sub_desc">
                  <span id="rating">
                    {item.p_rating}<Star/>
                  
                  </span>
                </div>
                <span id="desc">
                  {item.p_desc}</span>
              </div>
              <div className="btn">
                <button  onClick={()=>{edit_item(item.id)}}className="btn btn-warning">Edit</button>
                <button onClick={()=>{remove_item(item.id,item.p_name)}}>Delete</button>

              </div>
            
          
    </div>
      
        ))}
  </div>
  )}


export default Dashboard