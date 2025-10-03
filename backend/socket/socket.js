import http from 'http'
import express from 'express'
import { Server } from 'socket.io'
import { disconnect } from 'process'
const app=express()
const server=http.createServer(app)

const io=new Server(server,{
    cors:{
        origin:" http://localhost:5173"
    }
})

 const socketMap={}
 export const getreceiversocketid=(receiver)=>{
    return socketMap[receiver]
 }
io.on("connection",(socket)=>{
  const userid =socket.handshake.query.userId;
  if(userid!==undefined){
    socketMap[userid]=socket.id
  }
  io.emit("getOnlineUsers",Object.keys(socketMap))
  socket.on("disconnect",()=>{
    delete socketMap[userid]
     io.emit("getOnlineUsers",Object.keys(socketMap))
  })
})
export {app,server,io}