import { createSlice } from "@reduxjs/toolkit";



const userSlice=createSlice({
    name:'user',
   initialState:{
    userData:null,
    allUser:null,
    selectedUser:null,
    socket:null,
    onlineUsers:null,
    searchedUser:null
   },
   reducers:{
       setUserData:(state,action)=>{
       state.userData=action.payload;
       },

       setAllUsers:(state,action)=>{
           state.allUser=action.payload
       },
       setSelectedUser:(state,action)=>{
        state.selectedUser=action.payload
       },
       setSocket:(state,action)=>{
            state.socket=action.payload
       },
       setOnlineUsers:(state,action)=>{
              state.onlineUsers=action.payload
       },
       setSearchUser:(state,action)=>{
        state.searchedUser=action.payload
       }
    
}
})

export const {setUserData,setAllUsers,setSelectedUser,setSocket,setOnlineUsers,setSearchUser}=userSlice.actions;
export default userSlice.reducer