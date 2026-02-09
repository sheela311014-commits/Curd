import React, { useState } from 'react'

const Crud = () => {

    let [userlist,setlist] =useState ([
        {name:"Sheela", city:"chennai", edu:"MCA", phone:"9876543456" }
    ])

    let [name,setName] = useState("");
    let [city,setCity] = useState("");
    let [edu,setEdu] = useState("");
    let [phone,setPhone] = useState("");

    const save = () => { 
        let newuser = {name:name, city:city, edu:edu, phone:phone};
        
        if (userIndex === "new"){
            setlist ([...userlist,newuser])
        }else{
            userlist[userIndex] = newuser;
            setlist([...userlist]);
            setUserIndex("new");
        }

        setName("")
        setCity("")
        setEdu("")
        setPhone("")
    }

    let [userIndex,setUserIndex]=useState("new")

    const edituser = (user,index) => {
     setUserIndex(index);
     setName(user.name);
     setCity(user.city);
     setEdu(user.edu);
     setPhone(user.phone); 
    }

    const deluser = (index)=>{
        userlist.splice(index,1);
        setlist([...userlist])
    }
  return (
    <section>
        <h1 align="center"> Crud Operation Using UseState Hook and Spread Operator</h1>
        <p align="center">
            <input type="text" placeholder='Enter Name' onChange={(obj) =>setName(obj.target.value)} value={name}/>
            <input type="text" placeholder='Enter City' onChange={(obj) =>setCity(obj.target.value)} value={city}/>
            <input type="text" placeholder='Enter Education' onChange={(obj) =>setEdu(obj.target.value)} value={edu}/>
            <input type="text" placeholder='Enter PhoneNum' onChange={(obj) =>setPhone(obj.target.value)} value={phone}/>
            <button onClick={save}> save </button>
        </p>

        <table align='center'>
            <thead>
                <tr>
                    <th>SI</th>
                    <th>Name</th>
                    <th>City</th>
                    <th>PhoneNum</th>
                    <th colSpan={2}>Modify</th>
                    
                </tr>
            </thead>
            <tbody>
                { userlist.map((user,index)=>{
                    return(
                        <tr key={index}>
                             {/* <td>{index} </td> */}
                        <td>{user.name} </td>
                        <td>{user.city}</td>
                        <td>{user.edu}</td>
                        <td>{user.phone} </td>
                        <td> <button onClick={()=>edituser(user,index)}> Edit </button>
                        <button onClick= {()=>deluser(index)}> Delete </button></td>  

                        </tr>
                                        )
                })}
            </tbody>
        </table>
    </section>
  )
}

export default Crud