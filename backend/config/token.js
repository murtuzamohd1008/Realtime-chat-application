
import jwt from 'jsonwebtoken'
export const genrateToken=async (id)=>{
try{
     const token=await jwt.sign({id},process.env.SECRET_KEY,{expiresIn:"10d"});
     return token
}catch(error){
  console.log("generate token error:",error);
}
}
