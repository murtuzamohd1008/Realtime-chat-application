import React from 'react'
import { useDispatch } from 'react-redux';
import {setSelectedUser} from '../redux/userSlice.js'
import dp from '../assets/dp.jpg'
const User = ({user}) => {
  const dispatch=useDispatch();

  const handleReload=()=>{
    dispatch(setSelectedUser(user));
  }
  return (
    <div className='w-full' onClick={handleReload}>
        <div className='w-[100%] h-[60px] bg-gray-800 flex items-center shadow-black gap-[10px] shadow-lg rounded-full hover:bg-gray-600 cursor-pointer '> 
            <div className='w-[60px] h-[60px] mt-[7px]'>
                <img className='w-[90%] h-[90%] rounded-full' src={user.image||dp} alt="" />
            </div>
            <div>
                <p className='text-[17px] text-green-400 '>{user.name}</p>
            </div>
        </div>
    </div>
  )
}

export default User