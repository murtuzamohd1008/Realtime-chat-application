import { genrateToken } from "../config/token.js";
import { User } from "../model/user.model.js";
import bcrypt from 'bcrypt'
export const signup=async (req,res)=>{
   try{
         
      const {userName,email,password}=req.body;

      if(!userName || !email || !password){
        return res.status(400).json({message:"fill all the entrie"});
      }

      const existUserName=await User.findOne({userName:userName});
      if(existUserName){
        return res.status(400).json({message:"userName already exist"})
      }

      const existUser=await User.findOne({email:email});
      if(existUser){
        return res.status(401).json({message:"email already exist"});
      }
     
      if(password.length<6){
        return res.status(401).json({message:"password must be at least 6 character"})
      }
      const hashPassword=await bcrypt.hash(password,12);
      if(!hashPassword){
        return res.status(500).json({message:"password did not hass"});
      }

      const newUser=await User.create({
        userName:userName,
        email:email,
        password:hashPassword
      })

      if(!newUser){
        return res.send({message:"user not created"});
      }
      let token=await genrateToken(newUser._id);
      res.cookie("token",token,{
        httpOnly:true,
        maxAge:7*24*60*60*1000,
        sameSite:"Strict",
        secure:false
      })
  console.log(newUser)
      res.status(201).json({
        message:"user created successfully",
        user:newUser
   })


   }catch(error){
   return res.status(500).json({message:"server error",
    error:error
   })
   }
}

export const login=async (req,res)=>{
    try{
          const {email,password}=req.body;
    if(!email || !password){
        return res.status(401).json({message:"fill all the entries"});
    }
    
    if(password.length<6){
        return res.status(401).json({message:"password must be at least 6 character"})
    }
    const existUser=await User.findOne({email:email});
    if(!existUser){
        return res.status(401).json({message:"user does not exist"});
    }

    const comparePassword=await bcrypt.compare(password,existUser.password);
   if(!comparePassword){
    return res.status(401).json({message:"user password incorrect"})
   }

    let token=await genrateToken(existUser._id);

    res.cookie("token",token,{
        httpOnly:true,
        maxAge:7*24*60*60*1000,
        sameSite:"Strict",
        secure:false
    })

    res.status(201).json({
        message:"user logged in successfully",
        user:existUser
    })

    }catch(error){
     return res.status(500).json({
        message:"server error from login",
        error:error
     })
    }
}

export const logout=(req,res)=>{

    try{
         res.clearCookie("token",{
            httpOnly:true,
            sameSite:"Strict",
            secure:false
         })
         return res.status(201).json({message:"user logout successfully"})
    }catch(error){
        return res.status(500).json({message:"logout error",
            error:error
        })
    }
}