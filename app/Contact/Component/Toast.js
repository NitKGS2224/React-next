import React from 'react'
  import { ToastContainer, toast } from 'react-toastify';
  import "react-toastify/dist/ReactToastify.css"
const Toast = () => {
  
  const notify =()=>{
    console.log("hello");
   toast.success('🦄 Wow so easy!', {
position: "bottom-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",

});
  }
  return (
    <div>
      
      <button onClick={notify} className="bg-amber-300 p-1">Login </button>
      <ToastContainer></ToastContainer>
    </div>
  )
}

export default Toast
