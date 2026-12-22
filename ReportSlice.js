import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || "http://localhost:3003";

export const saveReport=createAsyncThunk("report/saveReport",async(rdata,{rejectWithValue})=>{
    try{
        const response=await axios.post(`${API}/saveReport`,rdata);
            return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to send the report");
    }
});
export const getReports=createAsyncThunk("report/getReports",async(_,{rejectWithValue})=>{
    try{
        const response=await axios.get(`${API}/getReports`);
            return response.data.reports;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to load the reports");
    }
});
export const updateReport=createAsyncThunk("report/updateReport",async(rdata,{rejectWithValue})=>{
    try{
        const response=await axios.put(`${API}/updateReport`,rdata);
            return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to update the report");
    }
});
export const deleteReport=createAsyncThunk("report/deleteReport",async(rdata,{rejectWithValue})=>{
    try{
        const response=await axios.delete(`${API}/deleteReport`,{data:rdata});
            return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to delete the report");
    }
});
const initialState={
    reports:[],
    search:"",
    lastReportNo:null,
    isLoading:false,
    isSucess:false,
    isError:false,
    isSaving:false,
    message:""
}
export const ReportSlice=createSlice({
    name:"report",
    initialState,
    reducers:{
        resetReportStatus:(state)=>{
            state.isLoading=false;
            state.isSucess=false;
            state.isError=false;
            state.isSaving=false;
            state.message="";
        },
        setSearch:(state,action)=>{
            state.search=action.payload;
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(saveReport.pending,(state)=>{
            state.isSaving=true;
        })
        .addCase(saveReport.fulfilled,(state,action)=>{
            state.isSaving=false;
            state.message=action.payload.message;
            state.isSucess=true;
            state.lastReportNo=action.payload.report.reportNo;
        })
        .addCase(saveReport.rejected,(state,action)=>{
            state.isSaving=false;
            state.isError=true;
            state.message=action.payload;
        })
        .addCase(getReports.pending,(state)=>{
            state.isLoading=true;
        })
        .addCase(getReports.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.reports=action.payload;
        })
        .addCase(getReports.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })
        .addCase(updateReport.pending,(state)=>{
            state.isSaving=true;
        })
        .addCase(updateReport.fulfilled,(state,action)=>{
            state.isSaving=false;
            state.message=action.payload.message;
            state.isSucess=true;
            const report=state.reports.find((r)=>r._id==action.payload.report._id);
            if(report){
                Object.assign(report,action.payload.report);
            }
        })
        .addCase(updateReport.rejected,(state,action)=>{
            state.isSaving=false;
            state.isError=true;
            state.message=action.payload;
        })
        .addCase(deleteReport.pending,(state)=>{
            state.isSaving=true;
        })
        .addCase(deleteReport.fulfilled,(state,action)=>{
            state.isSaving=false;
            state.message=action.payload.message;
            state.isSucess=true;
            state.reports=state.reports.filter((r)=>r._id!=action.payload._id);
        })
        .addCase(deleteReport.rejected,(state,action)=>{
            state.isSaving=false;
            state.isError=true;
            state.message=action.payload;
        })
    }
});
export const {resetReportStatus,setSearch}=ReportSlice.actions;
export default ReportSlice.reducer;
