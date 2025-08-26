import { MyContext } from '@/Helper/Context'
import React, { useContext } from 'react'

const Hello = () => {
  const hello = useContext(MyContext);
  return (
    <div>
      {hello}
    </div>
  )
}

export default Hello
