import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useContext } from 'react';
import { contextData } from '../contextapi/ContextApi';
import { toast } from 'react-toastify';
import { useDispatch,useSelector } from 'react-redux';
import { setSelectedUser, setUserData } from '../redux/userSlice.js';
const Login = () => {
const {SERVER_URL}=useContext(contextData)
    const navigate=useNavigate()
    const dispatch=useDispatch();
    const {userData,selectedUser}=useSelector(state=>state.user);

  console.log(userData)
  const [loading,setLoading]=useState(false)
  const [email,setEmail]=useState(null);
  const [password,setPassword]=useState(null);
 
  const handleLogin=async (e)=>{
        e.preventDefault();
        setLoading(true)
        try{
    
        const data=await axios.post(SERVER_URL + '/login',{
            email,
            password
        },{
            withCredentials:true,
        })
        navigate('/')
      dispatch(setSelectedUser(null))
        console.log(data)
        if(data){
          dispatch(setUserData(data.data.user))
          setLoading(false)
            toast.success(data.data.message,{
                position:"top-right",
                autoClose:true,
                theme:"colored"
            })
        }

      //  dispatch(selectedUser(null))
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
        <div className='w-full max-w-[500px] h-[400px] shadow-gray-500 shadow-lg  flex flex-col gap-[10px]  rounded-sm  '>
          
            <h1 className='text-white bg-blue-400 py-6 text-3xl text-center font-bold rounded-bl-full rounded-br-full shadow-gray-500 shadow-lg '>Login to HiMate</h1>
            <form className='w-[100%] mx-auto mt-9' onSubmit={handleLogin} >

               <div className=' mx-auto w-[90%] flex flex-col gap-5'>
                 <div className=' mx-auto w-[90%] flex flex-col ml-14 gap-1'>
                     <label className='text-[16px] text-gray-500 ' htmlFor="">Email</label>
                     <input name='email' onChange={(e)=>setEmail(e.target.value)} value={email} className='w-[80%] py-2 px-3  rounded-lg   border-blue-400 border-2 outline-none ' type="text" placeholder='email'  />
                </div>
                
                 <div className=' mx-auto w-[90%] flex flex-col ml-14 gap-1 '>
                     <label className='text-[16px] text-gray-500 ' htmlFor="">Password</label>
                       <input name='password' value={password} onChange={(e)=>setPassword(e.target.value)} className='w-[80%] py-2 px-3  rounded-lg border-blue-400 border-2 outline-none' type="password"  placeholder='password' />
                </div>
                <div className='mx-auto w-[100%] lg:w-[90%] text-center'>
                    <button className='w-[80%] transition-all duration-300  ease-out bg-blue-500  font-semibold py-2 px-10 rounded-lg hover:text-white border-blue-400 border-2 text-black lg:mr-[13px]'>
                           {
                            loading?"loading...":"login"
                           }
                    </button>
                </div>
               </div>
              
            </form>
             <p className='text-center'>don't have an account? <span className='text-[18px] text-blue-500 cursor-pointer' onClick={()=>navigate('/signup')}>Signup</span></p>
        </div>
    </div>
  )
}

export default Login