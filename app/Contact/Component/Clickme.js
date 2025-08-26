import axios from 'axios'
import React, { useState } from 'react'

const Clickme = () => {
  const [userData , setuserData] = useState("")
  const [ num , setNum] = useState(10);

  const getDATA  = async ()=>{
    const response = await axios.get("http://picsm.photos/v2/list")
    const a = JSON.stringify(response.data)
    console.log(a)
    setuserData(a)
  }
  return (
    <div>
      <button onClick={getDATA} className="bg-fuchsia-200 m-1 p-3 mask-radial-to-fuchsia-50">Clickme</button>
      <br>
      </br>
      {userData}
    </div>
  )
}

export default Clickme
