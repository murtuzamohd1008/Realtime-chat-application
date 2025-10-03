import React from 'react'
import './App.css';
import { getCurrentUserData } from './cutomhooks/CurrentUserData.jsx';
import { Route, Routes, Navigate } from 'react-router-dom';
import Login from './components/Login.jsx';
import { ToastContainer } from 'react-toastify';
import Signup from './components/Signup';
import Home from './components/Home.jsx';
import Profile from './components/Profile.jsx';
import { useSelector } from 'react-redux';
import { getAllUser } from './cutomhooks/GetAllUser.jsx';
import { useEffect } from 'react';
import {io} from 'socket.io-client'
import { useContext } from 'react';
import { contextData } from './contextapi/ContextApi.jsx';
import { useDispatch } from 'react-redux';
import {setOnlineUsers, setSocket} from './redux/userSlice.js'
const App = () => {
  const dispatch=useDispatch();
//  const {userData}=useSelector(state=>state.user)
  const {SERVER_URL}=useContext(contextData)
  getCurrentUserData();
  getAllUser();
 
  const {userData,socket,onlineUsers} = useSelector(state => state.user)
 
  useEffect(()=>{
    if(userData){
            
        const socketio=io(SERVER_URL,{
        query:{
          userId:userData?._id
        }
       });
       dispatch(setSocket(socketio))

       socketio.on("getOnlineUsers",(users)=>{
         dispatch(setOnlineUsers(users))
       })
       return ()=>socketio.close()
       
    }else{
      if(socket){
        socket.close()
        dispatch(setSocket(null))
      }
    }
       
      
  },[userData])

  return <>
    <Routes>
      <Route path='/login' element={!userData ? <Login /> : <Navigate to='/' />} />
      <Route path='/signup' element={!userData ? <Signup /> : <Navigate to='/profile' />} />
      <Route path='/' element={userData ? <Home /> : <Navigate to="/login" />} />
      <Route path='/profile' element={userData ? <Profile /> : <Navigate to="/login" />} />
    </Routes>
    <ToastContainer />
  </>
}

export default App