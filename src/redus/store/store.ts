import {configureStore} from "@reduxjs/toolkit";
import {movieSlice} from "../slices/movieSlice.ts";
import {searchSlice} from "../slices/searchSlise.ts";
import {genreSlice} from "../slices/genreSlice.ts";

// Створюю головне спільне сховище Redux Store.
// У ньому об'єдную три окремі частини стану (Slices): фільми, жанри та пошук.
export const store = configureStore({
    reducer: {
        movieStoreSlice: movieSlice.reducer,
        genreStoreSlice:genreSlice.reducer,
        searchStoreSlice:searchSlice.reducer,
    }
});
