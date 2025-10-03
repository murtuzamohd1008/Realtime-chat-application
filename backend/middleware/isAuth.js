import jwt from 'jsonwebtoken'

export const isAuth=async (req,res,next)=>{

 try{
      let token=req.cookies.token;
      if(!token){
           return res.status(401).json({message:"token not found"})
      }
      let verifyToken=await jwt.verify(token,process.env.SECRET_KEY);
        // console.log("user id from auth",verifyToken.id)
      req.userId=verifyToken.id;

      next()
      
 }catch(error){
   return res.status(500).json({
    message:"auth error",
    error:error
   })
 }

}