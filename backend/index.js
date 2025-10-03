import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'
import cookieParser from 'cookie-parser';
import { connectDB } from './config/config.js';
import authRouter from './route/auth.rout.js';
import {userRouter} from './route/user.routes.js';
import messageRouter from './route/message.route.js';
import { app,server } from './socket/socket.js';
dotenv.config()
// const app=express();
const PORT =process.env.PORT||4000
 app.use(express.json())
 app.use(cors({
   origin:"http://localhost:5173",
   credentials:true
 }))
 app.use(cookieParser())
 app.use(authRouter)
 app.use(userRouter)
 app.use(messageRouter)

 server.listen(PORT,()=>{
    console.log(`server started at ${PORT}`);
    connectDB()
 })