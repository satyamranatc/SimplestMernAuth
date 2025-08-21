import React from 'react'
import axios from "axios"
import { useState,useEffect } from 'react'

export default function App() {

  let [UserData,setUserData] = useState({});


  async function handleSubmit(e)
  {
    e.preventDefault();
    let email = e.target[0].value;
    let password = e.target[1].value;

    console.log(email,password);

    let res = await axios.post("http://localhost:5500/api/auth/signIn",{
      "email":email,
      "password":password
    })
    localStorage.setItem("User",JSON.stringify({"user":res.data.user}))
  }

  useEffect(()=>{
    let user = JSON.parse(localStorage.getItem("User"));
    console.log(user.user);
    if(user != null)
    {
      setUserData(user);
    }
  },[])

  return (
    <div>


    <nav>
      <h2>Logo</h2>
      <ul>
        <li>Home</li>
        <li>Service</li>
        {UserData?
       <div>
         <li>{"Hello"+ UserData.user.name}</li>
         <br />
        <li>Logout</li>
       </div>
        :
        <li>Login</li>
        }
      </ul>
    </nav>

    <hr />


    <center>
      <form onSubmit={handleSubmit} >
        <input type="text" placeholder='Enter Email' />
        <input type="password" placeholder='Enter Password'/>
        <button>Login</button>
      </form>
    </center>


    </div>
  )
}
