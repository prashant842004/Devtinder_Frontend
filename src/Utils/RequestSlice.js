import { createSlice } from "@reduxjs/toolkit";

const RequestSlice = createSlice({
    name : "requests",
    initialState: null,
    reducers :{ 
      addRequests : (state,action) => action.payload,
      removerequest : (state, action) =>
      {
        const NewArray = state.filter((req) => req._id !== action.payload);
        return NewArray;
      }
    }
});

export const {addRequests,removerequest} = RequestSlice.actions;

export default RequestSlice.reducer;