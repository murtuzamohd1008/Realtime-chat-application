import React from 'react'
import dp from '../assets/dp.jpg'
const SearchUser = ({name,image}) => {
  return (
    <div className='w-full'>
             <div className='w-[100%] h-[60px] bg-gray-800 flex items-center shadow-black gap-[10px] shadow-lg rounded-full hover:bg-gray-600 cursor-pointer '> 
                        <div className='w-[60px] h-[60px] mt-[7px]'>
                            <img className='w-[90%] h-[90%] rounded-full' src={image||dp} alt="" />
                        </div>
                        <div>
                            <p className='text-[17px] text-green-400 '>{name}</p>
                        </div>
                    </div>
    </div>
  )
}

export default SearchUser