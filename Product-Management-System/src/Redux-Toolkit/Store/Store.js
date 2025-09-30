import { configureStore } from "@reduxjs/toolkit";

import ProductReducer from "../Slices/ProductSlice";



export const Store = configureStore({
    reducer:{
        products:ProductReducer
    }
})
