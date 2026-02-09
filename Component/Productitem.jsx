import React from 'react'

const Productitem = ({ product }) => {
  return (
    <div>
        <h3> Displaying Products</h3>
        <section>
        <h3> {product?.name} </h3>
        <p> {product?.price} </p>
        <p> {product?.description} </p>
        </section>
    </div>
  )
}

export default Productitem