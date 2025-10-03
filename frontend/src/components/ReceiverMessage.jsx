import React from 'react'
import dp from '../assets/dp.jpg'
import { useRef } from 'react'
import { useEffect } from 'react';
import { useSelector } from 'react-redux';

const ReceiverMessage = ({message,image}) => {
const {selectedUser}=useSelector(state=>state.user)
  const scroll=useRef();
  useEffect(()=>{
    scroll?.current.scrollIntoView({behavior:"smooth"})
  })
  const imageLoad=()=>{
     scroll?.current.scrollIntoView({behavior:"smooth"})
  }
  
  return (
    <div className='flex gap-[10px]' ref={scroll}>
      <div>
      <img className='w-[50px] h-[50px] rounded-full' src={selectedUser.image} alt=""/>
     </div>
      <div className='w-fit max-w-[500px] px-[10px] py-[10px]  bg-blue-300 text-white  text-[18px] relative left-0  shadow-gray-300 shadow-lg text-center rounded-tl-none rounded-2xl'>
           {image &&  <img onLoad={imageLoad} className='w-[150px] mx-auto rounded-lg' src={image||dp} alt="" />}
        {message &&  <span>{message}</span>}
      </div>
     
    </div>
  )
}

export default ReceiverMessage