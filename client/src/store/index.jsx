import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./AuthSlice";
import moviesReducer from "./MoviesSlice";




const store = configureStore({
    reducer : {auth : authReducer, movies: moviesReducer}
});

export default store;