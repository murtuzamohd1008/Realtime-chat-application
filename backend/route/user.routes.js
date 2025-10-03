import express from 'express'
import { isAuth } from '../middleware/isAuth.js';
import { editProfile, getCurrntUser, getUsers } from '../controller/user.controller.js';
import { multerFunction } from '../middleware/multer.js';
import { searchUser } from '../controller/message.controller.js';
export const userRouter=express.Router();

userRouter.get("/getcurrentuser",isAuth,getCurrntUser)
userRouter.put("/editprofile",isAuth,multerFunction.single("image"),editProfile)
userRouter.get("/getallusers",isAuth,getUsers);
userRouter.get('/searchuser',searchUser)

