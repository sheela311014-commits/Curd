import React, { useState, useRef, useEffect} from 'react'

const SmartSearch = () => {

    const [Search,setsearch]= useState("");
    const [History,setHistory] = useState ([]);


    const inputRef = useRef(null);
    const PrevSearchRef = useRef("Empty");

    useEffect(()=>{
        inputRef.current.focus();
    },[])

    useEffect(()=>{
        if (Search !== ""){
            PrevSearchRef.current = Search;
            setHistory((prev)=>[...prev,Search]);
        }
    },[Search])

    const clearSearch = ()=>{
        setsearch("");
        inputRef.current.focus();
    }

    const clearHistory = () =>{
        setHistory ([]);
    }

  return (
    <div align="center">
        <h1> Smart Search </h1>
        <input
         ref={inputRef}
         type='text' 
         value={Search} 
         placeholder='type to seach..'
         onChange={(e)=>setsearch(e.target.value)}/>

        <p> Searching for: {Search} </p>
        <p> Previous Search: {PrevSearchRef.current} </p>

        <h3> Search Histrory</h3>
        <ul>
            {
                History.map((item, index) => {
                    return(
                        <li key={index}> {item} </li>
                    )
                })

            }
            
        </ul>

        <button onClick={clearSearch}> Clear </button>
        <button onClick={clearHistory}> Clear History </button>

    </div>
  )
}

export default SmartSearch