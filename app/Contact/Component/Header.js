"use client"
import { MyContext } from '@/Helper/Context'
import React, { useContext } from 'react'
import Navbar from './Navbar'
import Hello from './Hello'
import Toast from './Toast'
import Clickme from './Clickme'
Hello
const Header = () => {
  const user2 = useContext(MyContext)
  
  return (
    <div className='bg-green-300'>

      {user2}
      <Navbar></Navbar>
      <Hello></Hello>
      <Toast></Toast>
      <Clickme></Clickme>
    </div>
  )
}

export default Header
