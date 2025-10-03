import {v2 as cloudinary} from 'cloudinary'
import dotenv from 'dotenv'
import path from 'path'
import fs, { existsSync } from 'fs'
dotenv.config()
cloudinary.config({
    cloud_name:process.env.CLOUDINARY_NAME,
    api_key:process.env.CLOUDINARY_API,
    api_secret:process.env.CLOUDINARY_SECRET
});

const cloudinaryFunction=async (filePath)=>{

    try{

        if(!filePath){
            return null
        }
  let absolutePath=path.resolve(filePath);
  console.log("absolute path:",absolutePath);
  const cloudinaryUrl=await cloudinary.uploader.upload(absolutePath,{
    resource_type:"auto"
  });
  if(fs.existsSync(absolutePath)){
    fs.unlinkSync(absolutePath)
  }
  console.log("cloudinary url:",cloudinaryUrl.secure_url);
  
return cloudinaryUrl.secure_url

    }catch(error){
        if(fs.existsSync(absolutePath)){
             fs.unlinkSync(absolutePath)
        }
       console.log("cloudinary url error:",error);
       return null
    }
   
     
}
export default cloudinaryFunction;