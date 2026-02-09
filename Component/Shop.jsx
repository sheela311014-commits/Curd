import React, { useState } from 'react'
import Productitem from './Productitem'

const Shop = () => {

    let [product,setproduct] = useState({ name:"Iphone", price :"50,000", description:"New Model" })
       
  return (
    <div>
        <h1> Welcome Shop </h1>
        <Productitem product = {product}/>
        

    </div>
  )
}

export default Shop