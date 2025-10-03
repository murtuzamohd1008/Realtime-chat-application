import cloudinaryFunction from "../config/cloudinary.js";
import Conversation from "../model/ConversationModel.js";

import Message from "../model/message.js";
import { getreceiversocketid } from "../socket/socket.js";
import { io } from "../socket/socket.js";
import {User} from '../model/user.model.js'

// export const sendmessage=async (req,res)=>{
//    try{

//         let sender=req.userId;
//     let {receiver}=req.params;
//     let {message}=req.body
//     let image;
//     if(req.file){
//         image=await cloudinaryFunction(req.file.path)
//     }

//     let existingConversation=await conversation.findOne({
//         participants:{$all:[sender,receiver]}
//     })
//     let newMessage=await Message.create({
//         sender,
//         receiver,
//         message,
//         image
//     })
//     if(!existingConversation){
//         existingConversation=await conversation.create({
//             participants:[sender,receiver],
//             messages:[newMessage._id]
//         })
//     }
//     else{
//        existingConversation.messages.push(newMessage._id);
// await existingConversation.save();
//     }

//     return res.status(201).json(newMessage);
//    }catch(error){
//     return res.status(500).json({message:"server error"})
//    }
// }

// export const getMessage=async (req,res)=>{
//     try{
//               let sender=req.userId;
//     let {receiver}=req.params;  
//      let conversation=await conversation.findOne({
//         participants:{$$all:[sender,receiver]}
//      }).populate("messages");
//      if(!conversation){
//         return res.status(401).json({message:"conversation not found"})
//      }
//      return res.status(201).json(conversation?.messages)
//     }catch(error){
//      return res.status(500).json({message:"internal server error"})
//     }
// }

// import cloudinaryFunction from "../config/cloudinary.js";
// import Conversation from "../model/conversationModel.js";  // capitalized for clarity
// import Message from "../model/message.js";

export const sendmessage = async (req, res) => {
  try {
    let sender = req.userId;
    let { receiver } = req.params;
    console.log("receiver id from send controller:",receiver)
    let { message } = req.body;
    let image;

    if (req.file) {
      image = await cloudinaryFunction(req.file.path);
    }

    let existingConversation = await Conversation.findOne({
      participants: { $all: [sender,receiver] }
    });

    let newMessage = await Message.create({
      sender,
      receiver,
      message,
      image
    });

    if (!existingConversation) {
      existingConversation = await Conversation.create({
        participants: [sender, receiver],
        messages: [newMessage._id]
      });
    } else {
      existingConversation.messages.push(newMessage._id);
      await existingConversation.save();
    }
     const receiversocketid=getreceiversocketid(receiver);
     if(receiversocketid){
      io.to(receiversocketid).emit("newmessage",newMessage)
     }
    return res.status(201).json(newMessage);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "server error" });
  }
};

export const getMessage = async (req, res) => {
  try {
    let sender = req.userId;
    let { receiver } = req.params;
   
    let existingConversation = await Conversation.findOne({
      participants: { $all: [
              sender,receiver
      ] }
    }).populate("messages");

    if (!existingConversation) {
      return res.status(200).json([]);
    }

    return res.status(200).json(existingConversation.messages);
  } catch (error) {
   
console.log(error.message)
    return res.status(500).json({ message: "internal server error" });
  }
};

export const searchUser= async (req,res)=>{
  try{
    const {query}=req.query;
    if(!query){
      return res.status(401).json({message:"query is required"})
    }

    let user=await User.find({
      $or:[
        {name:{$regex:query,$options:"i"}},
        {userName:{$regex:query,$options:"i"}}
      ]
    })

    return res.status(201).json(user)

  }
  catch(error){
    console.log(error.message)
     return res.status(500).json({message:"search error"});
  }
}
