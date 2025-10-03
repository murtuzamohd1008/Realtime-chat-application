import React from 'react'
import dp from '../assets/dp.jpg'
import { useEffect,useRef } from 'react'
import { useSelector } from 'react-redux';
const SenderMessage = ({message,image}) => {
   const scroll=useRef();
    useEffect(()=>{
      scroll?.current.scrollIntoView({behavior:"smooth"});
    })

      const imageLoad=()=>{
     scroll?.current.scrollIntoView({behavior:"smooth"})
  }

  const {userData}=useSelector(state=>state.user)
  
  return (
    <div className='flex items-center gap-[3px]' ref={scroll}>
      <div className='w-fit max-w-[500px] px-[10px] py-[10px]  bg-blue-400 text-white  text-[18px] relative right-0 ml-auto shadow-gray-300 shadow-lg text-center rounded-tr-none rounded-2xl'>
               {image &&  <img onLoad={imageLoad} className='w-[150px] mx-auto rounded-lg' src={image} alt="" />}
        {message &&  <span>{message}</span>}
      </div>
      <img className='w-[50px] h-[50px] rounded-full' src={userData.image||dp} alt="" />
         
  
    </div>
  )
}

export default SenderMessage