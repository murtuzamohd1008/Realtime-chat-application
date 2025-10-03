
import dp from '../assets/dp.jpg'
import arrow from '../assets/arrow.jpg'
import { IoIosCamera } from "react-icons/io";
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { useContext } from 'react'
import { useSelector } from 'react-redux';
import { contextData } from '../contextapi/ContextApi'
import { useRef } from 'react'
import {setUserData} from '../redux/userSlice.js'
import { toast } from 'react-toastify'

const Profile = () => {
 
  const { SERVER_URL } = useContext(contextData);
  const { userData } = useSelector((state) => state.user);
  const dispatch=useDispatch();
  const navigate = useNavigate();
  const [name, setName] = useState(userData?.name||"");
  const [frontendimg, setFrontendImg] = useState(userData.image||dp);
  const [backendimg, setBackendImg] = useState(null);
  const [loading, setLoading] = useState(false);
  const imageRef = useRef();

  const handleChange = (e) => {
    let file = e.target.files[0];
    setBackendImg(file);
    setFrontendImg(URL.createObjectURL(file));
  }
  const handleFrontendImage = () => {
    imageRef.current.click()
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      const formdata = new FormData();
      formdata.append("name", name);
      if (backendimg) {
        formdata.append("image", backendimg)
      }

      const result = await axios.put(SERVER_URL + '/editprofile', formdata, {
        withCredentials: true
      })
      if(result){
         dispatch(setUserData(result.data.user))
       toast.success(result.data.message,{
        position:"top-right",
        autoClose:true,
        theme:"colored"
       })
      }
     navigate('/')
      setLoading(false)
     
    } catch (error) {
      setLoading(false)
      console.log("error from ",error)
    }
  }

  return (
    <div className='w-full h-[100vh] bg-slate-200 flex justify-center items-center flex-col '>
      <div className='fixed top-[20px] left-[20px] text-blue-500 bg-white p-1 rounded-full font-bold text-2xl cursor-pointer'>
        <img className='w-[20px] bg-slate-200 text-blue-400 ' src={arrow} onClick={() => navigate('/')} alt="" />
      </div>
      <div className=' bg-white rounded-full border-4 border-blue-500 shadow-gray-400 shadow-lg relative'>
        <div className=' w-[90px] h-[90px] sm:w-[100px] sm:h-[100px] md:w-[150px] md:h-[150px] overflow-hidden rounded-full flex justify-center items-center'>
          <img className='h-[100%] w-[100%]' src={frontendimg} alt="" />
        </div>

        <div className='absolute   md:bottom-0 bottom-0 left-[60px] sm:left-[70px] md:left-[110px] bg-blue-400 shadow-gray-400 shadow-lg text-4xl font-bold text-gray-500 cursor-pointer rounded-full' onClick={handleFrontendImage}>
          <IoIosCamera className='text-[25px]'/>
        </div>
      </div>
      <form onSubmit={handleSubmit} className='w-[100%] sm:w-[80%] md:w-[45%] flex justify-center items-center flex-col mt-[50px] gap-[20px]'>
        <input onChange={handleChange} type="file" accept='image/*' hidden ref={imageRef} />
        <input value={name} onChange={(e) => setName(e.target.value)} className='w-[80%] py-2 px-3  rounded-lg border-none   outline-blue-400 shadow-gray-400 shadow-lg ' type="text" placeholder='enter your name' />
        {/* //username */}
        <input value={userData?.userName} className='w-[80%] py-2 px-3 text-gray-400   rounded-lg border-none  outline-blue-400 shadow-gray-400 shadow-lg ' type="text" readOnly />
        {/* email */}
        <input value={userData?.email} className='w-[80%] py-2 px-3 text-gray-400  rounded-lg border-none  outline-blue-400 shadow-gray-400 shadow-lg ' type="email" readOnly />
        <button className='transition-all duration-300  ease-out bg-blue-500  font-semibold py-2 px-16 rounded-lg hover:text-white border-blue-400 border-2 text-blackSave'> {
          loading ? "Saving..." : "Save profile"
        }</button>
      </form>
    </div>
  )
}

export default Profile