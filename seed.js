import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import UserModel from './models/Users.js';
import ReportModel from './models/Reports.js';
import ReplyModel from './models/Replies.js';
import BuildingModel from './models/Buildings.js';

const conStr="mongodb+srv://36j1870_db_user:aThTXIoE57UvliQE@studentvoice-cluster.7crnjbs.mongodb.net/StudentVoice?appName=StudentVoice-Cluster";

const days=(n)=>new Date(Date.now()-n*24*60*60*1000);

const seed=async()=>{
    await mongoose.connect(conStr);
    console.log("Database connected..");

    if(await BuildingModel.countDocuments()<5){
        const buildings=[
            {name:"Science Building",code:"SCI",floors:3,hasLabs:true},
            {name:"IT Building",code:"IT",floors:3,hasLabs:true},
            {name:"Engineering Building",code:"ENG",floors:4,hasLabs:true},
            {name:"Business Building",code:"BUS",floors:2,hasLabs:false},
            {name:"SP Building",code:"SP",floors:2,hasLabs:false},
        ];
        for(const b of buildings){
            const found=await BuildingModel.findOne({name:b.name});
            if(!found) await new BuildingModel(b).save();
        }
    }

    const hpass=await bcrypt.hash("123456",10);
    const users=[
        {email:"admin@utas.edu.om",uname:"Admin",uid:"ADMIN1",password:await bcrypt.hash("admin123",10),role:"admin"},
        {email:"maha@utas.edu.om",uname:"Maha",uid:"36J1001",password:hpass,role:"student"},
        {email:"noor@utas.edu.om",uname:"Noor",uid:"36J1002",password:hpass,role:"student"},
        {email:"ahmed@utas.edu.om",uname:"Ahmed",uid:"36J1003",password:hpass,role:"student"},
    ];
    for(const u of users){
        const found=await UserModel.findOne({email:u.email});
        if(!found) await new UserModel(u).save();
    }

    if(await ReportModel.countDocuments()<5){
        const last=await ReportModel.findOne().sort({reportNo:-1});
        let no=last?last.reportNo+1:101;
        const reports=[
            {email:"maha@utas.edu.om",title:"Computer not working in lab",type:"Complaint",department:"IT",building:"IT Building",room:"Lab 1",incidentDate:days(6),description:"Computer number 12 in Lab 1 does not turn on.",anonymous:false,lat:23.5821,lng:58.4330,status:"Resolved"},
            {email:"noor@utas.edu.om",title:"More study spaces in the SP building",type:"Suggestion",department:"Student Services",building:"SP Building",room:"S12",incidentDate:days(5),description:"Please add more tables and chairs for studying.",anonymous:false,status:"Under review"},
            {email:"ahmed@utas.edu.om",title:"Air conditioning too cold",type:"Complaint",department:"Engineering",building:"Engineering Building",room:"N231",incidentDate:days(4),description:"The AC in N231 is too cold during morning classes.",anonymous:true,lat:23.5823,lng:58.4327,status:"Resolved"},
            {email:"maha@utas.edu.om",title:"Add water coolers near labs",type:"Suggestion",department:"Engineering",building:"Science Building",room:"L05",incidentDate:days(3),description:"There is no water cooler near the labs.",anonymous:false,status:"Received"},
            {email:"noor@utas.edu.om",title:"More charging points in classrooms",type:"Suggestion",department:"Student Services",building:"Business Building",room:"B110",incidentDate:days(2),description:"Students need more power sockets for laptops.",anonymous:true,status:"Under review"},
            {email:"ahmed@utas.edu.om",title:"Projector broken in S105",type:"Complaint",department:"Business",building:"Business Building",room:"S105",incidentDate:days(1),description:"The projector shows no image.",anonymous:false,lat:23.5819,lng:58.4334,status:"Received"},
        ];
        for(const r of reports){
            await new ReportModel({...r,reportNo:no}).save();
            no++;
        }
    }

    if(await ReplyModel.countDocuments()<5){
        const reports=await ReportModel.find().sort({reportNo:1}).limit(5);
        const msgs=["IT team fixed the computer.","We are reviewing options.","The AC temperature was changed.","Thank you, we will check this.","We will add more sockets next semester."];
        for(let i=0;i<reports.length;i++){
            await new ReplyModel({reportId:reports[i]._id,reportNo:reports[i].reportNo,email:"admin@utas.edu.om",replyMsg:msgs[i],resolved:reports[i].status=="Resolved"}).save();
        }
    }

    console.log("Users:",await UserModel.countDocuments(),"Buildings:",await BuildingModel.countDocuments(),"Reports:",await ReportModel.countDocuments(),"Replies:",await ReplyModel.countDocuments());
    await mongoose.disconnect();
}

seed().catch((err)=>{
    console.log(err);
    mongoose.disconnect();
});
