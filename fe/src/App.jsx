import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'
const API = import.meta.env.VITE_API_URL

function App() {
  const [users,setUSers]=useState([])
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")

  const addUsers=async()=>{
    const resp=await axios(`${API}users`,{
      method:"POST",
      data:{
        name,email
      }
    })
    setName("")
    setEmail("")
    getUsers()
  }
  const getUsers=async()=>{

    const resp=await axios(`${API}users`,{
      method:"GET",
      headers: {
        'Content-Type': 'application/json'
      }
    })
    console.log(resp)
    const data=await resp.data
    console.log(data)
    setUSers(data)
  }
  return (
    <>
    <input type="text" placeholder="name" value={name} onChange={(e)=>setName(e.target.value)}></input>
    <input type="text" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)}></input>
    <button onClick={addUsers}>Add User</button>
    <div>
      {users.map(user => (
        <div key={user.id}>
          <div>{user.name}</div>
          <div>{user.email}</div>
        </div>
      ))}
      <button onClick={getUsers}>Get Users</button>
    </div>
    </>
  )
  
  
}

export default App
