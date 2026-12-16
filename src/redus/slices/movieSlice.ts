import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {IMovie} from "../../models/IMovie.ts";
import { getMoviesPage} from "../../services/api.service.tsx";
import type {IResponseMovieBases} from "../../models/IResponseMovieBases.ts";

// Описую тип даних, які будуть зберігатися у стані movieSlice.
type movieSliceType={
    movies: IMovie[];
    totalPages: number;
    currentPage: number;
    sortOrder: string;
};
// створюю початковий стан
 const initMovieState:movieSliceType = {
     movies: [],// спочатку фільмів немає.
     totalPages: 0,// кількість сторінок ще невідома
     currentPage: 1,// починаємо з першої сторінки
     sortOrder: ""// сортування ще не вибране.
 };

//Створюю асинхронну дію loadMovies за допомогою createAsyncThunk - яка отримує список фільмів із сервера за номером сторінки.
export const loadMovies=createAsyncThunk(
    "movieSlice/loadMovies",//
    async (page: number, thunkAPI) => {
        try{
            // Отримую список фільмів із сервера.
            const movies= await getMoviesPage(page);
           // повертаю успішні отримані дані
            return thunkAPI.fulfillWithValue(movies);
        }
        catch(error){
            // вивожу помилку в консоль
            console.log(error);
            return thunkAPI.rejectWithValue('some error ');
        }
    }
);

// створюю  movieSlice який відповідає і зберігає дані
export const movieSlice = createSlice({
    name: "movieSlice",
    initialState: initMovieState,//початковий стан
    reducers: {},
    //записую результат у сховище.
    extraReducers: builder =>{
        builder
            // обробляю запит коли він пройшов успішно
            .addCase(loadMovies.fulfilled, (state, action: PayloadAction<IResponseMovieBases>) => {
                state.movies = action.payload.results; //записую фільми;
                state.totalPages = Math.min(action.payload.total_pages, 500);//Записую кількість сторінок, але не більше 500.
                state.currentPage = action.payload.page;//Записую номер поточної сторінки.
            })
            // обробляю помилку і вивожу її в консоль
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

