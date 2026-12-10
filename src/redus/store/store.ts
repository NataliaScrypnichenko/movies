import {configureStore} from "@reduxjs/toolkit";
import {movieSlice} from "../slices/movieSlice.ts";
import {searchSlice} from "../slices/searchSlise.ts";
import {genreSlice} from "../slices/genreSlice.ts";


export const store = configureStore({
    reducer: {
        movieStoreSlice: movieSlice.reducer, //movieSlice — весь об'єкт, створений через createSlice.movieSlice.reducer — функція, яка змінює стан сховища відповідно до дій.
        genreStoreSlice:genreSlice.reducer,
        searchStoreSlice:searchSlice.reducer,
    }
});
