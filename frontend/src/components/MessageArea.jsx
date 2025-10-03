import React, { useRef, useState } from 'react'
import dp from '../assets/dp.jpg'
import {useSelector} from 'react-redux'
import { IoMdArrowBack } from "react-icons/io";
import { useDispatch } from 'react-redux';
import { setSelectedUser } from '../redux/userSlice';
import { GrGallery } from "react-icons/gr";
import { BsEmojiSmile } from "react-icons/bs";
import { IoSend } from "react-icons/io5";
import EmojiPicker from 'emoji-picker-react';
import SenderMessage from './SenderMessage';
import ReceiverMessage from './receiverMessage';
import { useContext } from 'react';
import {contextData} from '../contextapi/ContextApi.jsx'
import axios from 'axios';
import { setMessage } from '../redux/messageSlice.js';
import { useEffect } from 'react';
const MessageArea = () => {
  const {SERVER_URL}=useContext(contextData)
  const {selectedUser,userData,socket,onlineUsers}=useSelector(state=>state.user)
 const dispatch=useDispatch();
 const [showEmoji,setShowEmoji]=useState(false)
const [input ,setInput]=useState("");
const [frontendimg,setFrontendImg]=useState(null)
const [backendimg,setBackend]=useState(null)
let {messages}=useSelector(state=>state.message);
const imageRef=useRef();
 const handleSend=async (e)=>{
  if(input.length==0 && backendimg==null){
    return
  }
e.preventDefault()
     try{  
      let formdata=new FormData();
      formdata.append("message",input);
      formdata.append("image",backendimg);
      let response=await axios.post(SERVER_URL + `/sendmessage/${selectedUser._id}`,formdata,{
         withCredentials:true
      })
      dispatch(setMessage([...messages,response.data]))
      console.log(response)
      setInput("")
      setFrontendImg(null)
      setBackend(null)
     }catch(error){
       console.log("error from send message:",error);
     }
 }
  const onEmojiClick=(emojiData)=>{
    setInput((prev)=>prev+emojiData.emoji);
    setShowEmoji(false);
  }

  const handleImage=()=>{
       imageRef.current.click();
  }
  const haddleImageChange=(e)=>{
    let file=e.target.files[0];
    if(file){
      setBackend(file);
    }
    setFrontendImg(URL.createObjectURL(file));
  }

  useEffect(()=>{
  socket.on("newmessage",(mess)=>{
    dispatch(setMessage([...messages,mess]))
  })
  return ()=>socket.off("newmessage")

  },[messages,setMessage])
  return (
    <div className="w-full flex flex-col">
      {selectedUser && <div className='flex flex-col'>
      <div className='w-full h-[100px] bg-blue-400 rounded-br-3xl rounded-bl-3xl flex items-center gap-[17px] px-[20px]'>
        <div className='text-white'>
            <IoMdArrowBack onClick={()=>dispatch(setSelectedUser(null))} className='text-2xl cursor-pointer'/>
        </div>
         <div>
          <img className='w-[60px] h-[60px] rounded-full' src={selectedUser?.image||dp} alt="img" />
         </div>
         <div>
          <span className='text-white text-[20px]'>
            {selectedUser?.name}
          </span>
          </div>


      </div>
      <div id='messageArea' className='max-h-[75vh] bg-white px-[20px] flex flex-col gap-[40px] overflow-y-scroll py-[40px] pb-[100px]'>
           {
        showEmoji && <div className='absolute bottom-[80px] z-50'><EmojiPicker onEmojiClick={onEmojiClick} width={300} height={400} className='shadow-lg'/></div>
      }
         {
          messages && messages.map((mess)=>(
            mess.sender===userData._id?<SenderMessage message={mess.message} image={mess.image}/>:<ReceiverMessage message={mess.message} image={mess.image}/>
          ))
         }
    
     
      </div>
      </div>
}
{
  !selectedUser &&<h1 className='text-[40px] text-green-500 font-bold ml-[350px] mt-[200px] capitalize'>welcome to HiMate !</h1>

}



{
  selectedUser &&
<div className=' w-[95%] lg:w-[60%] h-[50px] bg-gray-800 fixed bottom-[20px] right-3 lg:right-[70px] rounded-full py-[10px] shadow-lg shadow-black'>
  {
      frontendimg && <img src={frontendimg} className=' w-[150px] h-[150px] shadow-lg shadow-gray-500 rounded-lg absolute bottom-[100px] right-[5%]' alt="" />
  }
   {/* <img src={frontendimg} className=' w-[150px] h-[150px] shadow-lg shadow-gray-500 rounded-lg absolute bottom-[100px] right-[5%]' alt="" /> */}
     <form onSubmit={handleSend} action="" className='w-full flex justify-center items-center px-[20px]'>
     
      <input type="file" hidden ref={imageRef} onChange={ haddleImageChange}/>
      <div className='w-[100%] flex gap-2 items-center'>
        <span onClick={()=>setShowEmoji((prev)=>!prev)} className='bg-yellow-300 py-1 px-1 text-[20px] text-green cursor-pointer rounded-full'>< BsEmojiSmile/></span>
        <input onChange={(e)=>setInput(e.target.value)} value={input} className='bg-gray-800 text-white text-[20px] w-[90%] outline-none' type="text" placeholder='message...' />
      </div>
      <div className='flex gap-[20px] items-center text-blue-400 text-[23px]'>
        <GrGallery onClick={handleImage}  className='cursor-pointer'/>
        {
         
           (input.trim().length>0 || backendimg!==null) &&( <button><IoSend className='cursor-pointer'/></button>)
          
        }
      
        
       
      
      </div>
     </form>
</div>}
    </div>
  )
}

export default MessageArea