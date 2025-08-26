"use client"
import { MyContext } from '@/Helper/Context'
import axios from 'axios'
import Header from './Contact/Component/Header'
import React, { useContext, useEffect  ,useState } from 'react'

export default function page() {
  const [user , setUser] = useState([""])

  const userr = useContext(MyContext)
  console.log(userr)
  
   
const getApi = async ()=>{
const  {data}  = await axios.get("https://jsonplaceholder.typicode.com/users")
console.log(data)
setUser(data)

}

useEffect (()=>{
  getApi()
},[])

  return (
    <>
    <Header></Header>
       <h1>
        go to contact
     <div>{userr}</div>

      </h1>
<div className='bg-green-200 p-5'></div>
     <button onClick={getApi}className ="bg-rose-500  text-white px-10 py-2 rounded font-bold">Get Data
     </button>
      <div className="p-8 bg-slate-200 mt-5">

      <ul>
 {user.map((e)=>{
        return <li>{e.username} ---<a href={`${e.id }`}>Explore</a></li>
      }

      )} 
      </ul>
      </div>

     
    </>
  )
}

