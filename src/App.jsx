// import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cart from '../Component/Cart'
import Crud from '../Component/Crud'
import SmartSearch from '../Component/SmartSearch'
import LoginTracker from '../Component/LoginTracker'
import LoginTracker2 from '../Component/LoginTracker2'
import Shop from '../Component/Shop'
import Productitem from '../Component/Productitem'
import { createContext, useState } from 'react'
import ProductDetails from '../Component/ProductDetails'


export let UserContext = createContext();


 function App() {

 const [user,setUser] = useState ({uName: "Sheela", city: "Chennai", email:"sheela@gmail.com"})
//  console.log(UserContext)

  return (
    <> 
    {/* <UserContext.Provider value={ {user} }> 
     <div>
      <header />
      < ProductDetails />
      <footer />
    </div>
    </UserContext.Provider>
    */}
    <Crud />
    </>
  )
}

export default App
