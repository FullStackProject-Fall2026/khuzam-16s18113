import mongoose from 'mongoose';

const ReplySchema=mongoose.Schema({
    reportId:{type:mongoose.Schema.Types.ObjectId,required:true},
    reportNo:{type:Number,required:true},
    email:{type:String,required:true},
    replyMsg:{type:String,required:true},
    resolved:{type:Boolean,default:false},
    },
    {timestamps:{createdAt:true,updatedAt:false}}
);

const ReplyModel=mongoose.model("Replies",ReplySchema,"Replies");
export default ReplyModel;
