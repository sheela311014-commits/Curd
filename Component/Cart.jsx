import React, { useState } from 'react'

const Cart = () => {
    const Products =[
        {Id: 1, Name:"Laptop", Price:"50000"},
        {Id: 2, Name:"Mobile", Price:"30000"},
        {Id: 3, Name:"Headphones", Price:"20000"},
        {Id: 4, Name:"Powerbank", Price:"10000"}
    ]
    const [cart, setcard]=useState([]);
    const AddtoCard =(Products)=>{
        setcard([...cart,Products]);
        console.log(cart)
    }

    const removefromCard = (index)=>{
        const updateCard = cart.filter((_,i) => i !== index)
        setcard(updateCard);

    }

  return (
    <div>
        <h1 style={{color:"brown"}}> Flipkart </h1>
        <h2> Products </h2>
        {
            Products.map((Products)=>{
                return(
                    <div>
                        <strong>{Products.Name} </strong> -Rs.{Products.Price}
                        <button style={{marginLeft: "20px"}} onClick={()=>AddtoCard (Products)}> Add to Cart </button>
                    </div>
                )
            })
        }

        <hr />
        <h2 style={{color:"brown"}}>My Cart</h2>
        <h3>Total Products in Card - {cart.length}</h3>
        {
            cart.length === 0 && <p>  Cart is Empty </p>
        }

        {
            cart.map((item,index)=>{
                return(
                    <div>
                        {item.Name} - Rs. {item.Price} 

                        <button style={{marginLeft: "20px"}} onClick={()=>{removefromCard(index) }}>Remove Item </button>
                    </div>
                )
            })
        }


    </div>
  )
}

export default Cart