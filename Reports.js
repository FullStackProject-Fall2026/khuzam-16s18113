import mongoose from 'mongoose';

const ReportSchema=mongoose.Schema({
    reportNo:{type:Number,required:true},
    email:{type:String,required:true},
    title:{type:String,required:true},
    type:{type:String,required:true},
    department:{type:String,required:true},
    building:{type:String,required:true},
    room:{type:String},
    incidentDate:{type:Date},
    description:{type:String,required:true},
    anonymous:{type:Boolean,default:false},
    lat:{type:Number, default:null},
    lng:{type:Number, default:null},
    status:{type:String,default:"Received"},
    },
    {timestamps:{createdAt:true,updatedAt:false}}
);

const ReportModel=mongoose.model("Reports",ReportSchema,"Reports");
export default ReportModel;
