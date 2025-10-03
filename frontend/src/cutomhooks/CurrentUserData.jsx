import axios from "axios";
import { useEffect } from "react";
import { useContext } from "react";
import { contextData } from "../contextapi/ContextApi";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";
export const getCurrentUserData=()=>{
    const dispatch=useDispatch();
    const {SERVER_URL}=useContext(contextData);
    const {userData}=useSelector(state=>state.user);
  
    useEffect( ()=>{
             const fetchData=async ()=>{
                 try{
             let result=await axios.get(SERVER_URL + "/getcurrentuser",{
                withCredentials:true
             })
             
             if(result){
                dispatch(setUserData(result.data.user))
             }
        }catch(error){
             console.log("get current user error",error);
        }
             }
             fetchData()
    },[])
}