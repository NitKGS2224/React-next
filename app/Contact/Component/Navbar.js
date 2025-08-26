import { MyContext } from '@/Helper/Context'
import React, { useContext } from 'react'

const Navbar = () => {
  const userr2 = useContext(MyContext) 
  return (
    <div className="bg-fuchsia-200">
      {userr2}
    </div>
  )
}

export default Navbar
