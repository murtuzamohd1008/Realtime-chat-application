import React, { useEffect } from 'react'
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoIosSearch } from 'react-icons/io';
import axios from 'axios';
import {RxCross1} from 'react-icons/rx'
import dp from '../assets/dp.jpg'
import { useState } from 'react';
import { useSelector } from 'react-redux';
import User from './User';
import { contextData } from '../contextapi/ContextApi';
import { useContext } from 'react';
import { useDispatch } from 'react-redux';
import { setAllUsers, setSearchUser, setUserData } from '../redux/userSlice';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import SearchUser from './SearchUser';
const Sidebar = () => {
    const dispatch=useDispatch();
    const navigate=useNavigate()
    const [input,setInput]=useState("");
    const {allUser,selectedUser,searchedUser}=useSelector(state=>state.user);
   console.log(searchedUser)
    const [toggle,setToggle]=useState(false)
    const { userData } = useSelector((state) => state.user)
     const {SERVER_URL}=useContext(contextData);
     //const [search,setSearch]=useState(searchedUser)
    
     const logout=async ()=>{
        console.log('hello lo')
        try{
            const logout=await axios.get(SERVER_URL + '/logout',{
                withCredentials:true
            })
               console.log(logout)
           dispatch(setUserData(null));
           dispatch(setAllUsers(null));
          navigate("/login")
            if(logout){
                toast.success("user logout successfully",{
                    position:"top-right",
                    autoClose:true,
                    theme:"colored"
                    
                })
            }
        

        }catch(error){
            console.log("logout error:",error)
        }
     }

     const handleSearch=async ()=>{
        try{
              let response=await axios.get(`${SERVER_URL}/searchuser?query=${input}`,
                {
                    withCredentials:true,
                })
               dispatch(setSearchUser(response.data));
        }catch(error){
           console.log(error)
        }
     }
   
     useEffect(()=>{
        if(input){
              handleSearch();
        }
      if(!input){
        dispatch(setSearchUser(null))
      }
     },[input])

    //  const handleFilter=(e)=>{
    //     let newInput=e.target.value;
    //     let filterData=allUser.filter((user)=>())
    //  }


    return (
        <div className={`w-full flex justify-center  flex-col gap-[30px]`}>
            <h1 className='text-2xl font-bold text-blue-500'>HiMate</h1>
            <div className='flex justify-between items-center'>
                <div className='flex items-center gap-[15px]'>
                    <div className='w-[50px] h-[50px] rounded-full shadow-gray-600 shadow-md overflow-hidden' onClick={()=>navigate("/profile")} >
                        <img className='w-[100%] h-[100%] cursor-pointer' src={userData?.image || dp} alt="" />
                    </div>

                    <span className='font-semibold text-[18px] text-green-300'>{userData?.name||userData.userName}</span>
                </div>
                <div className='relative'>
                    <div className='' onClick={()=>setToggle(true)}>
                        
                            <BsThreeDotsVertical className='text-2xl font-bold cursor-pointer' />
                        
                    </div>
                    {
                        toggle?<div className='absolute w-[130px] h-[40px] bg-gray-500  right-[10px] flex justify-center items-center px-1' >
                           <span className='font-semibold text-[17px] transition-all duration-300 cursor-pointer hover:text-gray-300' onClick={()=>logout()} >logout</span>
                           {/* <span><RxCross1 className='cursor-pointer font-bold ' onClick={()=>setToggle(false)}/></span> */}
                     </div>:<></>
                    }
                     
                </div>
            </div>
            <div className='w-full relative'>
                <div className='w-[100%] bg-gray-700 shadow-gray-black shadow-lg flex justify-between items-center py-2 rounded-full'>
                      <input value={input} onChange={(e)=>setInput(e.target.value)} className='w-[90%] h-full bg-gray-700 py-2 outline-none rounded-full border-none px-2 ' type="text" placeholder='search here..' />
                      <IoIosSearch className='w-[15%] text-2xl cursor-pointer'/>
              </div>
              {
                input &&
              
              <div className='w-full overflow-y-auto h-[700px] lg:max-h-[500px] bg-gray-900 flex gap-[24px] flex-col py-[50px] '>
               {
                 searchedUser?.map((user)=>(<SearchUser name={user.name} image={user.image}/>))
               }
              </div>}
            </div>

{
    input=="" &&

            <div id='allUserArea' className='w-full overflow-y-auto h-[1000px] lg:max-h-[500px] bg-gray-900 flex gap-[24px] flex-col py-[30px]'>
                {
                    allUser?.map((user)=>(<User user={user}/>))
                }
            </div>
}
        </div>
    )
}

export default Sidebar