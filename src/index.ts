import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { ContentModel, UserModel } from "./db";
import {JWT_PASSWORD} from "./config";
import { userMiddleware } from "./middleware";

const app = express();
app.use(express.json());

app.post("/api/v1/signup",async (req,res)=>{
  //zod validation //hashing
  const username = req.body.username;
  const password = req.body.password;
  try{
 await UserModel.create({
  username:username,
  password:password
 })
 res.json({
  message:"user signedUP"
 })
  }catch(e){
    res.status(411).json({
      message:"User already exist"
    })
  }
})
//IF WE PUT IT IN TRY CATCH THE BACKEND DONT CRASH ANY MORE

app.post("/api/v1/signin", async(req,res)=>{
    const username=req.body.username;
    const password=req.body.password;
    const existingUser = await UserModel.findOne({
      username,
      password
    })
    if(existingUser){
      const token = jwt.sign({
        id: existingUser._id
      },JWT_PASSWORD)
      res.json({
        token
      })
    }else{
      res.status(403).json({
        message:"incorrect creds"
      })
    }
})

app.post("/api/v1/content",userMiddleware,async (req,res)=>{
  //@ts-ignore
  const link = req.body.link;
  const type = req.body.type;
   await ContentModel.create({
    link,
    type,
    //@ts-ignore
    userId:req.userId,
    tags:[]
  })
   res.json({
    message:"Content Added"
  })

})

app.get("/api/v1/content",userMiddleware,(req,res)=>{
  //@ts-ignore
  const userId=req.userId;
  const content = ContentModel.find({
    userId:userId
  }).populate("userId","username")
  res.json({
    content
  })
})

app.delete("/api/v1/content",async (req,res)=>{
  const contentId = req.body.contentId;

  await ContentModel.deleteMany({
    contentId,
    //@ts-ignore
     userId:req.userId

  })
  res.json({
    message:"delete"
  })
})

app.post("/api/v1/brain/share",(req,res)=>{
  
})

app.get("/api/v1/brain:shareLink",(req,res)=>{
  
})
app.listen(3000);



//load web page,fetch user profile,product list,search results
// app.get('/',(req,res)=>{
//   res.send('hello world')
// })

// //user registration,form submissin,file upload,      create new blogs
// app.post('/',(req,res)=>{
//   res.send('got a post request')
// })

// //update,edit,modify,change
// app.put('/user',(req,res)=>{
//   res.send('got a put request at /user')
// })

// //PATCH-->PARTIAL UPDATE

// /*Deleting user accounts

// Removing products from inventory

// Erasing blog comments

// Canceling orders*/

// app.delete('/user',(req,res)=>{
//   res.send('got a delete request at /user')
// })