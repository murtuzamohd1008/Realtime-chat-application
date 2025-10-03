import cloudinaryFunction from "../config/cloudinary.js";
import { User } from "../model/user.model.js";
export const getCurrntUser=async (req,res)=>{
       
    try{
          let  userId=req.userId;
          const user=await User.findById(userId).select("-password");
          if(!user){
            return res.status(404).json({message:"user not found"});
          }
          return res.status(201).json({
            message:"user found successfully",
            user:user,
        })
    }catch(error){
          return res.status(500).json({message:`current user error:${error}`})
    }
}

export const editProfile=async (req,res)=>{
        try{
          const {name}=req.body;
          let image;
         // console.log("this is request from file:",req.file)
          if(req.file){
            image=await cloudinaryFunction(req.file.path)
            console.log("hello from edit")
           // console.log(image)
          }
           console.log(req.userId)
          const user=await User.findByIdAndUpdate(req.userId,{
            name,
            image
          },{new:true})

          if(!user){
            return res.status(401).json({message:"user not found"})
          }
          return res.status(201).json({
            message:"user updated successfully",
            user:user
          })

        }catch(error){
          return res.status(500).json({message:"server error"})
        }
        
}

export const getUsers=async (req,res)=>{
        try{
              let allUsers=await User.find({
                _id:{$ne:req.userId}
              })

              if(!allUsers){
                return res.status(401).json({message:"there is no user"})
              }

              return res.status(201).json(allUsers)
        }catch(error){
              return res.status(500).json({message:"search user  error"})
        }
        
}

