import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useContext } from 'react';
import { contextData } from '../contextapi/ContextApi';
import { toast } from 'react-toastify';
import { User } from '../../../backend/model/user.model';
import { useDispatch} from 'react-redux';
import { setUserData } from '../redux/userSlice.js';
import { useSelector } from 'react-redux';
const Signup = () => {
const {SERVER_URL}=useContext(contextData);
  const dispatch=useDispatch();
    const navigate=useNavigate()
    const [loading,setLoading]=useState(false);
  const [userName,setUserName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  console.log(password)
  const {userData}=useSelector(state=>state.user);
 
  const handleSignup=async (e)=>{
        e.preventDefault();
        setLoading(true)
        try{
    
        const response=await axios.post(SERVER_URL + '/signup',{
            userName,
            email,
            password
        },{
            withCredentials:true,
        })

         console.log(response)
        if(response.data){
         dispatch(setUserData(response.data.user))
            setLoading(false)
            toast.success(response.data.message,{
                position:"top-right",
                autoClose:true,
                theme:"colored"
            })
            navigate('/profile')
        }

        setUserName('');
        setEmail('');
        setPassword('');
        }catch(error){
            setLoading(false)
          toast.error(error.response.data.message,{
             position:"top-right",
                autoClose:true,
                theme:"colored"
          })
        }
       
    }


  return (
    <div className='w-full h-[100vh] bg-slate-200 flex justify-center items-center'>
        <div className='w-full max-w-[500px] h-[600px] shadow-gray-500 shadow-lg  flex flex-col gap-[10px]  rounded-sm '>
            <h1 className='text-center text-[30px] font-bold bg-blue-400 text-white py-7 shadow-gray-500 rounded-br-full  rounded-bl-full shadow-lg'>welcome to HiMate</h1>
            <h1 className='text-blue-400 text-3xl text-center font-bold'>Signup</h1>
            <form className='w-[100%] mx-auto' onSubmit={handleSignup}>
                <div className=' mx-auto w-[90%] flex flex-col gap-5'>
                     <div className=' mx-auto w-[90%] flex flex-col ml-14 gap-1 '>
                     <label className='text-[16px] text-gray-500 ' htmlFor="">UserName</label>
                     <input name='userName' onChange={(e)=>setUserName(e.target.value)} value={userName} className='w-[80%] py-2 px-3  rounded-lg border-none  outline-blue-400 shadow-gray-400 shadow-lg' type="text" required placeholder='user name' />
                </div>
                
                 <div className=' mx-auto w-[90%] flex flex-col ml-14 gap-1'>
                     <label className='text-[16px] text-gray-500 ' htmlFor="">Email</label>
                     <input name='email' onChange={(e)=>setEmail(e.target.value)} value={email} className='w-[80%] py-2 px-3  rounded-lg border-none  outline-blue-400 shadow-gray-400 shadow-lg' type="text" placeholder='email' required />
                </div>
                
                 <div className=' mx-auto w-[90%] flex flex-col ml-14 gap-1 '>
                     <label className='text-[16px] text-gray-500 ' htmlFor="">Password</label>
                       <input name='password' value={password} onChange={(e)=>setPassword(e.target.value)} className='w-[80%] py-2 px-3  rounded-lg border-none  outline-blue-400 shadow-gray-400 shadow-lg' type="password" required placeholder='password' />
                </div>
                <div className='mx-auto w-[90%] text-center'>
                    <button className='transition-all duration-300  ease-out bg-blue-500  font-semibold py-1 px-12 rounded-lg hover:text-white border-blue-400 border-2 text-black'>
                          {
                            loading?"loading...":"submit"
                          }
                    </button>
                </div>
               </div>
            </form>
            <p className='text-center text-[18px] mt-3'>
                have already  an account? <span className='font-semibold text-blue-400 cursor-pointer' onClick={()=>navigate('/login')}>login</span>
            </p>
        </div>
    </div>
  )
}

export default Signup