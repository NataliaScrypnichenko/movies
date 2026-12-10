import type {IMovie} from "../../models/IMovie.ts";
import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {searchMovie} from "../../services/api.service.tsx";
import type {IResponseMovieBases} from "../../models/IResponseMovieBases.ts";

// Параметри для пошуку фільмів
type SearchParamsType = {
    query: string;
    page: number;
};

// Тип стану пошуку
type searchSliceType = {
    movies: IMovie[];
    totalPages: number;
    currentPage: number;
    sortOrder: string;
};

// Початковий стан
const initMovieState: searchSliceType = {
    movies: [],
    totalPages: 0,
    currentPage: 1,
    sortOrder: ""
};

// формую асинхронну дію loadSearch за допомогою createAsyncThunk - формує запит до сервера
export const loadSearch = createAsyncThunk(
    "searchSlice/loadSearch",
    async ({query, page}: SearchParamsType, thunkAPI) => {
        try {
            const movies = await searchMovie(query, page);

            return thunkAPI.fulfillWithValue(movies);
        }
        catch (error) {
            console.log(error);
            return thunkAPI.rejectWithValue('some error');
        }
    }
);

// створюю  slice searchSlice
export const searchSlice = createSlice({
    name: "searchSlice/loadSearch",
    initialState: initMovieState,
        reducers: {
            clearSearch: (state) => {
                state.movies = [];  //очищаю картки старого пошуку
                state.totalPages = 0;  // обнуляю кількість сторінок.
                state.currentPage = 1;//  повертаю початкову сторінку.
            }
        },
    extraReducers: builder => {
        builder
            .addCase(loadSearch.fulfilled, (state, action: PayloadAction<IResponseMovieBases>) => {
                state.movies = action.payload.results;
                state.totalPages = Math.min(action.payload.total_pages, 500);
                state.currentPage = action.payload.page;
            })
            .addCase(loadSearch.rejected, (state, action) => {
                console.log(state);
                console.log(action.payload);
            });
    }
});

// // Об'єдную actions зі Slice та асинхронну дію loadMovie
export const searchSliceActions = {...searchSlice.actions, loadSearch};
