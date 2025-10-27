import React from 'react'
import { useState } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

function UpdateProducts(){
    let [products, setProducts] = useState({
        p_name: "",
        p_category: "",
        p_price: "",
        p_desc: "",
        p_image: "",
        p_rating: "",
    })
    let p_category = [
        "Electronics",
        "Clothing",
        "Footwear",
        "Home Appliances",
        "Beauty & Personal Care",
        "Sports & Fitness",
        "Books",
        "Toys & Games",
        "Furniture",
        "Groceries",
        "Jewelry & Accessories",
        "Automotive",
        "Health & Wellness",
        "Pet Supplies",
        "Office Supplies",
        "Garden & Outdoor",
        "Music Instruments",
        "Baby Products",
        "Stationery",
        "Tools & Hardware"
    ];
    let p_name = [
  "Samsung Galaxy S24 Ultra",             
  "Levi’s Slim Fit Jeans",                
  "Nike Air Zoom Pegasus 40",             
  "LG 7kg Front Load Washing Machine",    
  "L’Oréal Paris Revitalift Serum",       
  "Decathlon Yoga Mat",                   
  "Atomic Habits by James Clear",         
  "LEGO Star Wars Millennium Falcon",    
  "IKEA Malm Study Table",                
  "Tata Sampann Toor Dal (1kg)",          
  "Tanishq Gold Pendant",                 
  "Bosch Car Wiper Blade",                
  "Dr. Trust Digital Weighing Scale",     
  "Pedigree Adult Dog Food",              
  "Classmate A4 Spiral Notebook",         
  "Falcon Gardening Tool Kit",            
  "Yamaha F310 Acoustic Guitar",         
  "Pampers Newborn Diapers",              
  "Camlin Permanent Marker Set",          
  "Black+Decker Cordless Drill Machine" 
];
function handleChange(e){
    let {name,value}=e.target
    setProducts((prevState)=>({
        ...prevState,
        [name]:value
    }))
}
 
  
 {
   let param =useParams()
   console.log(param.id)
   console.log(param)

   useEffect(()=>{
    axios.get(`http://localhost:3000/Products/${param.id}`)
    .then((res)=>{
        console.log(res.data)
        setProducts(res.data)
    })

   .catch((err)=>{
    console.log(err)
   })
},[])
function update_item(e){
    e.preventDefault()
    axios.put(`http://localhost:3000/Products/${param.id}`,products)
    .then((res)=>{
        toast.success("Data updated successfully")
    })
    .catch((error=>{
        toast.error("Data not found")
    }))
}
  return (
    <div className="updateProduct">
        <form onSubmit={update_item} action="">

            <label htmlFor="">
                    Name:
                </label>
                <select name="p_name" value={products.p_name} onChange={handleChange} placeholder='Name of product'>
                {p_name.map((item)=>{
                    return(
                        <option>{item}</option>
                    )
                })}
        </select>
            <select name="p_category" onChange={handleChange} value={products.p_category} id="" placeholder="Name of the category">
                    {p_category.map((item) => {
                        return (
                            <option>{item}</option>
                        )
                    })}
                </select>
                <label htmlFor="">
                    Price:
                </label>
                <input type="text" name='p_price' value={products.p_price} onChange={handleChange} placeholder='Price of product'
                    required />

                <label htmlFor="">
                    Description:
                </label>
                <input type="text" name='p_desc' value={products.p_desc} onChange={handleChange} placeholder='Description of product'
                    required />

                <label htmlFor="">
                    Image:
                </label>
                <input type="text" name='p_image' value={products.p_image} onChange={handleChange} placeholder='Image of product'
                    required />

                <label htmlFor="">
                    Rating:
                </label>
                <input type="text" name='p_rating' value={products.p_rating} onChange={handleChange} placeholder='Rating of product'
                    required />
<button>Update Product</button>
                </form>
    </div>
   
  )
}
}

export default UpdateProducts