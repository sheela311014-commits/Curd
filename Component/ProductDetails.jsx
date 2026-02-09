import React from 'react'
import { useContext } from 'react'
import { UserContext } from '../src/App'

const ProductDetails = () => {

 let {user} = useContext(UserContext)
  // console.log(user)

  return (
    <div>
        <h1>Username : {user.uName}</h1>
        <h2>email: {user.email} </h2>
    </div>
  )
}

export default ProductDetails