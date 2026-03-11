import { configureStore } from "@reduxjs/toolkit";
import  CurdSlice  from "./Slices/CurdSlice";
import UserAuthSlice from "./Slices/UserAuthSlice";


const curdStore = configureStore({
    reducer:{
        allCurd : CurdSlice,
        allAuth : UserAuthSlice
    }
});

export default curdStore;