import React from 'react'
import Sidebar from './Sidebar'
import MessageArea from './MessageArea'
import { useSelector } from 'react-redux'
import { getMessage } from '../cutomhooks/getmessage.jsx'

const Home = () => {
  const {selectedUser}=useSelector(state=>state.user)
  getMessage()
  return (
     <div className=''>
           <div className='w-full h-[100vh] flex overflow-hidden '>
          <div className={`lg:w-[30%] w-full  ${selectedUser?"hidden":"flex"} lg:block  bg-gray-900 text-white shadow-md px-3 py-2`}>
            <Sidebar/>
          </div>
          <div className={`w-[100%] lg:w-[70%] ${selectedUser?"flex":"hidden"} lg:flex`}>
            <MessageArea/>
          </div>
    </div>
     </div>
   
  )
}

export default Home