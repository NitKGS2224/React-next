

"use client"

import axios from 'axios'
import React, { useEffect  ,useState } from 'react'

export default function page({params}) {
  const {id} = params ;

    const [user , setUser] = useState([""])
   
const getApi = async ()=>{
const  {data}  = await axios.get("https://jsonplaceholder.typicode.com/users/"+id)
console.log(data.username)
setUser(data)

}

useEffect (()=>{
  getApi()
},[])



  return (
    <div>
      
      page {JSON.stringify(user)}
    </div>
  )
}
