import React from 'react'
import {useLocation} from 'react-router-dom'
import Star from './Star'
import '../Styling/ViewProducts.css'

function ViewProducts() {
    let location=useLocation()
    console.log(location)
    let product =location.state
  return (
    <div className="viewProduct">
        <div className="thumbnail">
            <img src={product.p_image} alt=""/>
        </div>
        <div className="desc">
            <h1>{product.p_name} || {product.p_category} ||{product.p_rating}</h1>
            <h2>M.R.P: <strike>{product.p_price}</strike></h2>
            <h2><span>Offer price:<b>{product.p_price-product.p_price*0.15}</b></span></h2>
            <h4>{product.p_desc}</h4>
            <h3>
                <span >
                    {product.p_rating}<Star/>
                </span>
            </h3>
            <button className='btn btn-warning'></button>
        </div>
    </div>
  )
}

export default ViewProducts