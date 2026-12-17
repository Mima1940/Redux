import {createSlice} from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name:"contador",
    initialState: 0,
    reducers:{
        incrementar: (state) => state + 1,
        decrementer: (state) => state - 1,
        reset : () =>  0
    }

})
export  const {incrementar,decrementern, Reset} = counterSlice.actions;
export default counterSlice.reducer;