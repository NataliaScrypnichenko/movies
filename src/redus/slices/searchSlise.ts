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
            // Обробляю успішне завершення асинхронного запиту.
            .addCase(loadSearch.fulfilled, (state, action: PayloadAction<IResponseMovieBases>) => {
                state.movies = action.payload.results;
                state.totalPages = Math.min(action.payload.total_pages, 500);
                state.currentPage = action.payload.page;
            })
            // Обробляю невдале завершення асинхронного запиту.
            .addCase(loadSearch.rejected, (state, action) => {
                console.log(state);
                console.log(action.payload);
            });
    }
});

// Об'єдную actions зі Slice та асинхронну дію loadSearch
export const searchSliceActions = {...searchSlice.actions, loadSearch};
