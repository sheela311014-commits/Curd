import React, { useEffect, useRef, useState } from 'react'

const LoginTracker = () => {

    const inputRef = useRef (null);
    const attemptRef = useRef(0);
    const [message,setMessage]=useState("");

    useEffect(()=>{
        inputRef.current.focus();
    })

    const handleLogin = () => {
        attemptRef.current +=1;

        if (attemptRef.current >=3){
            setMessage("Too many lagin attempts ! wait few more mins..")
        }
        else{
            setMessage(`attempt ${attemptRef.current}: invalid login `);
        }
    }

  return (
    <div>
        <h2> Login </h2>
        <input type='text' placeholder='Enter your user name' ref={inputRef}/>
        <br />
        <br />
        <button onClick={handleLogin}> Login </button>
        <p> {message} </p>
    </div>
  )
}

export default LoginTracker