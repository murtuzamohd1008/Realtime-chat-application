
import { useContext, useEffect } from "react"
import { contextData } from "../contextapi/ContextApi.jsx"
import { useSelector,useDispatch } from "react-redux";
import axios from "axios";
import { setMessage } from "../redux/messageSlice.js";

export const getMessage=()=>{
    const {SERVER_URL}=useContext(contextData);
    const {userData,selectedUser}=useSelector((state)=>state.user);
   console.log(selectedUser);
   const dispatch=useDispatch();
     useEffect(()=>{
     
        const fetchData=async ()=>{
           try{
                 let response=await axios.get(SERVER_URL + `/getmessage/${selectedUser._id}`,{
                    withCredentials:true
                 })
                 dispatch(setMessage(response.data))
                 console.log(result.data);
           }catch (error) {
        if (error.response && error.response.status === 404) {
          // conversation not found → set empty messages
          dispatch(setMessage([]));
          console.log("No conversation yet, starting fresh...");
        } else {
          console.log("Error fetching messages:", error);
        }
      }
           
        }
        fetchData()
     },[selectedUser,userData])
}