import { createSlice } from "@reduxjs/toolkit";

const ConnectionsSlice = createSlice({
    name : "connection",
    initialState : null,
    reducers :{
        addConnections :(state,action) =>
            action.payload,
        removeConnections : () => null,
    },
});

export const { addConnections, removeConnections } = ConnectionsSlice.actions;

export default ConnectionsSlice.reducer;