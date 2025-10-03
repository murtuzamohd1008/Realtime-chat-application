import { getMessage, sendmessage } from "../controller/message.controller.js";
import { isAuth } from "../middleware/isAuth.js";
import { multerFunction } from "../middleware/multer.js";
import express from 'express'

const messageRouter=express.Router();

messageRouter.post('/sendmessage/:receiver',isAuth,multerFunction.single("image"),sendmessage);
messageRouter.get('/getmessage/:receiver',isAuth,getMessage);
export default messageRouter