import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || "http://localhost:3003";

export const getBuildings=createAsyncThunk("building/getBuildings",async(_,{rejectWithValue})=>{
    try{
        const response=await axios.get(`${API}/getBuildings`);
            return response.data.buildings;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to load the buildings");
    }
});
const initialState={
    buildings:[],
    isLoading:false,
    isError:false,
    message:""
}
export const BuildingSlice=createSlice({
    name:"building",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(getBuildings.pending,(state)=>{
            state.isLoading=true;
        })
        .addCase(getBuildings.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.buildings=action.payload;
        })
        .addCase(getBuildings.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })
    }
});
export default BuildingSlice.reducer;
