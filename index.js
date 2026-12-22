import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import UserModel from './models/Users.js';
import 'dotenv/config';
import bcrypt from 'bcrypt';
import ReportModel from './models/Reports.js';
import ReplyModel from './models/Replies.js';
import BuildingModel from './models/Buildings.js';

const app=express();

app.use(cors());
app.use(express.json());
const PORT=process.env.PORT || 3003;

const conStr="mongodb+srv://36j1870_db_user:aThTXIoE57UvliQE@studentvoice-cluster.7crnjbs.mongodb.net/StudentVoice?appName=StudentVoice-Cluster";
mongoose.connect(conStr)
        .then(()=>console.log("Database connected.."))
        .catch(err=>console.log(err));

app.listen(PORT,()=>{
    console.log("Server connected at port no "+PORT)
});

app.get("/users",async(req,res)=>{
    try{
        const users=await UserModel.find({},{password:0});
        res.send(users);
    }
    catch(error){
        res.send(error);
    }
})

app.get("/getBuildings",async(req,res)=>{
    try{
        const buildings=await BuildingModel.find().sort({name:1});
        res.send({buildings:buildings});
    }
    catch(error){
        res.send(error);
    }
})

app.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).send({message:"Email and password are required"});
        }
        const user=await UserModel.findOne({email:email});
        if(user){
            const match=await bcrypt.compare(password,user.password);
            if(match)
                res.send({user:user,message:"success"})
            else
                res.send({message:"Invalid Credentials"})
        }
        else
            res.send({message:"User not found"});
    }
    catch(error){
        res.send(error);
    }
})

app.post("/register",async(req,res)=>{
    try{
        const {email,uname,uid,password,profile}=req.body;
        if(!email || !uname || !uid || !password){
            return res.status(400).send({message:"All fields are required"});
        }
        if(!email.endsWith("@utas.edu.om")){
            return res.status(400).send({message:"Use your UTAS email (@utas.edu.om)"});
        }
        if(password.length<6){
            return res.status(400).send({message:"Password must be 6 chars"});
        }
        const user=await UserModel.findOne({email:email});
        if(user){
            return res.status(400).send({message:"User already exists.."});
        }
        else{
            const hpass=await bcrypt.hash(password,10);
            const role=email=="admin@utas.edu.om"?"admin":"student";
            const newuser=new UserModel({email,password:hpass,uname,uid,profile,role});
            await newuser.save();
            res.send({message:"User Registered"});
        }
    }
    catch(error){
        res.send(error);
    }
})

app.put("/resetPassword",async(req,res)=>{
    try{
        const {email,uid,password}=req.body;
        if(!email || !uid || !password){
            return res.status(400).send({message:"All fields are required"});
        }
        if(password.length<6){
            return res.status(400).send({message:"Password must be 6 chars"});
        }
        const user=await UserModel.findOne({email:email});
        if(!user || user.uid!=uid){
            return res.status(400).send({message:"Email or University ID is wrong"});
        }
        user.password=await bcrypt.hash(password,10);
        await user.save();
        res.send({message:"Password updated. You can log in now."});
    }
    catch(error){
        res.send(error);
    }
})

app.get("/getReports",async(req,res)=>{
    try{
        const reportswithUser=await ReportModel.aggregate([
            {
                $lookup:{
                    from:"Users",
                    localField:"email",
                    foreignField:"email",
                    as:"user"
                }
            },
            {
                $lookup:{
                    from:"Replies",
                    localField:"_id",
                    foreignField:"reportId",
                    as:"replies"
                }
            },
            {
                $sort:{createdAt:-1}
            },
            {
                $project:{"user.password":0,"user.email":0,"user._id":0,"user.__v":0,"user.uid":0}
            }
        ])
        res.send({reports:reportswithUser});
    }
    catch(error){
        res.send(error);
    }
})

app.post("/saveReport",async(req,res)=>{
    try{
        const {email,title,type,department,building,description}=req.body;
        if(!email || !title || !type || !department || !building || !description){
            return res.status(400).send({message:"Fill all the required fields.."});
        }
        if(type!="Complaint" && type!="Suggestion"){
            return res.status(400).send({message:"Type must be Complaint or Suggestion"});
        }
        if(description.length>500){
            return res.status(400).send({message:"Description must be less than 500 chars"});
        }
        if(req.body.incidentDate && new Date(req.body.incidentDate)>new Date()){
            return res.status(400).send({message:"Incident date can not be in the future"});
        }
        const place=await BuildingModel.findOne({name:building});
        if(!place){
            return res.status(400).send({message:"Choose a valid building"});
        }
        if(req.body.room && req.body.room.length>10){
            return res.status(400).send({message:"Class number must be less than 10 chars"});
        }
        const last=await ReportModel.findOne().sort({reportNo:-1});
        const reportNo=last?last.reportNo+1:101;
        const newreport=new ReportModel({...req.body,reportNo:reportNo,status:"Received"});
        await newreport.save();
        res.send({report:newreport,message:"Report Sent"});
    }
    catch(error){
        res.send(error);
    }
})

app.put("/updateReport",async(req,res)=>{
    try{
        const {_id,title,type,department,building,room,incidentDate,description,anonymous,lat,lng}=req.body;
        if(!title || !type || !department || !building || !description){
            return res.status(400).send({message:"Fill all the required fields.."});
        }
        if(type!="Complaint" && type!="Suggestion"){
            return res.status(400).send({message:"Type must be Complaint or Suggestion"});
        }
        if(description.length>500){
            return res.status(400).send({message:"Description must be less than 500 chars"});
        }
        const place=await BuildingModel.findOne({name:building});
        if(!place){
            return res.status(400).send({message:"Choose a valid building"});
        }
        if(room && room.length>10){
            return res.status(400).send({message:"Class number must be less than 10 chars"});
        }
        const report=await ReportModel.findOne({_id:_id});
        if(report.status === "Resolved"){
            return res.status(400).send({message:"Resolved report cannot be altered"});
         }
        if(report.status!="Received"){
            return res.status(400).send({message:"You can edit a report only while its status is Received"});
        }
        report.title=title;
        report.type=type;
        report.department=department;
        report.building=building;
        report.room=room;
        report.incidentDate=incidentDate;
        report.description=description;
        report.anonymous=anonymous;
        report.lat=lat;
        report.lng=lng;
        await report.save();
        res.send({report:report,message:"Report #"+report.reportNo+" updated successfully"});
    }
    catch(error){
        res.send(error);
    }
})

app.delete("/deleteReport",async(req,res)=>{
    try{
        const {_id,email}=req.body;
        const user=await UserModel.findOne({email:email});
        const report=await ReportModel.findOne({_id:_id});
        if(report.status === "Resolved"){
            return res.status(400).send({message:"Resolved report cannot be deleted"});
         }
        if(user.role!="admin" && report.status!="Received"){
            return res.status(400).send({message:"You can delete a report only while its status is Received"});
        }
        await ReportModel.deleteOne({_id:_id});
        await ReplyModel.deleteMany({reportId:_id});
        res.send({_id:_id,message:"Report #"+report.reportNo+" deleted successfully"});
    }
    catch(error){
        res.send(error);
    }
})

app.post("/saveReply",async(req,res)=>{
    try{
        const {reportId,email,replyMsg,status}=req.body;
        const admin=await UserModel.findOne({email:email});
        if(!admin || admin.role!="admin"){
            return res.status(400).send({message:"Only admin can change the status"});
        }
        if(status!="Received" && status!="Under review" && status!="Resolved"){
            return res.status(400).send({message:"Choose a valid status"});
        }
        const report=await ReportModel.findOne({_id:reportId});
        report.status=status;
        await report.save();
        if(replyMsg && replyMsg.trim()){
            const newreply=new ReplyModel({reportId,reportNo:report.reportNo,email,replyMsg,resolved:status=="Resolved"});
            await newreply.save();
        }
        res.send({message:"Report #"+report.reportNo+" updated successfully"});
    }
    catch(error){
        res.send(error);
    }
})
