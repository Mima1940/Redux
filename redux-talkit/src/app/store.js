import { configureStore } from "@reduxjs/toolkit";
import contador from "../features/counter/counterSlice"

const store = configureStore({
    reducer : {

        conteur: contador

    }
})
export default store