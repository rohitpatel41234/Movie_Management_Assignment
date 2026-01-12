
import { createSlice } from "@reduxjs/toolkit";


const initialAuthState = {
  movies : []
}

const authSlice = createSlice({
    name: 'movies',
    initialState: initialAuthState,
    reducers: {
      addMovies(state, action) {
        state.movies = action.payload;
      }
    }
})


export const moviesActions = authSlice.actions;

export default authSlice.reducer;