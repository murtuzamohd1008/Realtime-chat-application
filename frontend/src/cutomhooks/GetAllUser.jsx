import axios from "axios"
import { useEffect } from "react"
import { useContext } from "react"
import { contextData } from "../contextapi/ContextApi"
import { useSelector } from "react-redux"
import { setAllUsers } from "../redux/userSlice"
import { useDispatch } from "react-redux"

export const getAllUser=()=>{
 const {SERVER_URL}=useContext(contextData)
 const {userData}=useSelector(state=>state.user)

 const dispatch=useDispatch();
    useEffect(()=>{
        const fetchAllData=async ()=>{
            try{
                  let response=await axios(SERVER_URL + "/getallusers",{
                withCredentials:true
             })
             if(response.data){
              dispatch(setAllUsers(response.data))
          
             }
            }catch(error){
                console.log("alluser error:",error);
            }
       
        }
        fetchAllData()

    },[userData])
}