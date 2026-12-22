import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || "http://localhost:3003";

export const saveReply=createAsyncThunk("reply/saveReply",async(rdata,{rejectWithValue})=>{
    try{
        const response=await axios.post(`${API}/saveReply`,rdata);
            return response.data.message;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to save the changes");
    }
});
const initialState={
    isSaving:false,
    isSucess:false,
    isError:false,
    message:""
}
export const ReplySlice=createSlice({
    name:"reply",
    initialState,
    reducers:{
        resetReplyStatus:(state)=>{
            state.isSaving=false;
            state.isSucess=false;
            state.isError=false;
            state.message="";
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(saveReply.pending,(state)=>{
            state.isSaving=true;
        })
        .addCase(saveReply.fulfilled,(state,action)=>{
            state.isSaving=false;
            state.message=action.payload;
            state.isSucess=true;
        })
        .addCase(saveReply.rejected,(state,action)=>{
            state.isSaving=false;
            state.isError=true;
            state.message=action.payload;
        })
    }
});
export const {resetReplyStatus}=ReplySlice.actions;
export default ReplySlice.reducer;
