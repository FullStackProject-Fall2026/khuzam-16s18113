import mongoose from 'mongoose';

const BuildingSchema=mongoose.Schema({
    name:{type:String,required:true,unique:true},
    code:{type:String,required:true},
    floors:{type:Number,required:true},
    hasLabs:{type:Boolean,default:false},
    },
    {timestamps:{createdAt:true,updatedAt:false}}
);

const BuildingModel=mongoose.model("Buildings",BuildingSchema,"Buildings");
export default BuildingModel;
