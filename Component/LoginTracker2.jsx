import React, { useEffect, useRef, useState } from 'react'

const LoginTracker2 = () => {
    const userRef = useRef(null);
    const passRef = useRef(null);
    const attemptRef = useRef(0); 
    const [ isLoggedIn, setIsloggedIn] = useState(false)
    const [message,setmessage]= useState("");

    useEffect(()=>{
            if(isLoggedIn){
                setmessage ("Login Succesfully")
            }
        },[isLoggedIn]);

    const handleLogin = ()=>{
        const username = userRef.current.value;
        const password = passRef.current.value;

        

        if (username === "admin" && password === "1234"){
            setIsloggedIn (true)
            return;
        }

        attemptRef.current +=1;

        if( attemptRef.current >=5){
           setmessage ("Account Locked! Too many attempts"); 
        }else{
            setmessage (`invalid Login! Attempt ${attemptRef.current}`)
        }
    }
  return (
    <div>
        <h1> Login Tracker </h1>
        <input type='text' placeholder='Enter Username' ref={userRef}/>
        <br />
        <br/>
        <input type='password' placeholder='Enter Password' ref={passRef}/>
        <br/>
        <br />
        <button onClick={handleLogin}> Login </button>
        <p> {message} </p>
    </div>
  )
}

export default LoginTracker2