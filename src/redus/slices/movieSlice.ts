import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {IMovie} from "../../models/IMovie.ts";
import { getMoviesPage} from "../../services/api.service.tsx";
import type {IResponseMovieBases} from "../../models/IResponseMovieBases.ts";

type movieSliceType={
    movies: IMovie[];
    totalPages: number;
    currentPage: number;
    sortOrder: string;
};

 const initMovieState:movieSliceType = {
     movies: [],// спочатку фільмів немає.
     totalPages: 0,// кількість сторінок ще невідома
     currentPage: 1,// починаємо з першої сторінки
     sortOrder: ""// сортування ще не вибране.
 };
//Створюю асинхронну дію loadUsers за допомогою createAsyncThunk.-яка виконує запити до сервера,формує стани pending, fulfilled, rejected та повертає отримані дані або помилку

export const loadMovies=createAsyncThunk(
    "movieSlice/loadMovies",//
    async (page: number, thunkAPI) => {
        try{
            const movies= await getMoviesPage(page);

            return thunkAPI.fulfillWithValue(movies);
        }
        catch(error){
            console.log(error);
            return thunkAPI.rejectWithValue('some error ');
        }
    }
);

export const movieSlice = createSlice({
    name: "movieSlice",
    initialState: initMovieState,//початковий стан
    reducers: {},
    //записує результат у сховище.
    extraReducers: builder =>{
        builder
            .addCase(loadMovies.fulfilled, (state, action: PayloadAction<IResponseMovieBases>) => {
                state.movies = action.payload.results; //записуємо фільми;
                state.totalPages = Math.min(action.payload.total_pages, 500);;//записуємо загальну кількість сторінок;
                state.currentPage = action.payload.page;//записуємо поточну сторінку.
            })
            .addCase(loadMovies.rejected,(state,action)=>{
                console.log(state);
                console.log(action.payload);
            })

    }
});

// Об'єдную actions зі Slice та асинхронну дію loadMovie
export const movieSliceActions={
    ...movieSlice.actions,loadMovies
};
