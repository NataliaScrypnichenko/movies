import {configureStore} from "@reduxjs/toolkit";
import {movieSlice} from "../slices/movieSlice.ts";


export const store = configureStore({
    reducer: {
        movieStoreSlice: movieSlice.reducer, //movieSlice — весь об'єкт, створений через createSlice.movieSlice.reducer — функція, яка змінює стан сховища відповідно до дій.
        // genreStoreSlice:generSlice.reducer,
        // searchStoreSlice:searchSlise.reducer,
    }
})
