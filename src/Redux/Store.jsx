import { configureStore } from "@reduxjs/toolkit";
import  CurdSlice  from "./Slices/CurdSlice";


const curdStore = configureStore({
    reducer:{
        allCurd : CurdSlice
    }
});

export default curdStore;