import type {IMovie} from "../../models/IMovie.ts";
import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {searchMovie} from "../../services/api.service.tsx";
import type {IResponseMovieBases} from "../../models/IResponseMovieBases.ts";

// Описую параметри, які отримує функція пошуку фільмів.
type SearchParamsType = {
    query: string;
    page: number;
};

// Описую тип даних, які будуть зберігатися у стані searchSlice.
type searchSliceType = {
    movies: IMovie[];
    totalPages: number;
    currentPage: number;
    sortOrder: string;
};

// Створюю початковий стан пошуку.
const initMovieState: searchSliceType = {
    movies: [],
    totalPages: 0,
    currentPage: 1,
    sortOrder: ""
};

// Створюю асинхронну дію loadSearch за допомогою createAsyncThunk, яка виконує запит до сервера для пошуку фільмів.
export const loadSearch = createAsyncThunk(
    "searchSlice/loadSearch",
    async ({query, page}: SearchParamsType, thunkAPI) => {
        try {
            // Отримую результати пошуку з сервера.
            const movies = await searchMovie(query, page);
            // Повертаю успішно отримані дані.
            return thunkAPI.fulfillWithValue(movies);
        }
        catch (error) {
            // Виводжу помилку в консоль.
            console.log(error);
            return thunkAPI.rejectWithValue('some error');
        }
    }
);

// Створюю slice searchSlice, який керує станом пошуку фільмів
export const searchSlice = createSlice({
    name: "searchSlice/loadSearch",
    initialState: initMovieState,
        reducers: {
            clearSearch: (state) => {
                state.movies = [];  //Очищаю список попередніх результатів пошуку.
                state.totalPages = 0;  // Обнуляю загальну кількість сторінок
                state.currentPage = 1;//  Повертаю номер сторінки до початкового значення.
            }
        },
    extraReducers: builder => {
        builder
            // Обробляю успішне завершення асинхронного запиту..
            .addCase(loadSearch.fulfilled, (state, action: PayloadAction<IResponseMovieBases>) => {
                state.movies = action.payload.results;// Записую знайдені фільми.
                state.totalPages = Math.min(action.payload.total_pages, 500);// Записую кількість сторінок, але не більше 500.
                state.currentPage = action.payload.page;// Записую номер поточної сторінки.
            })
            // Обробляю невдале завершення асинхронного запиту.
            .addCase(loadSearch.rejected, (state, action) => {
                console.log(state);
                console.log(action.payload);
            });
    }
});

//Об'єдную синхронні actions зі Slice та асинхронну дію loadSearch.
export const searchSliceActions = {...searchSlice.actions, loadSearch};

