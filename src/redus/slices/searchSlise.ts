import type {IMovie} from "../../models/IMovie.ts";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {searchMovie} from "../../services/api.service.tsx";

// Описую параметри, які отримує функція пошуку фільмів.
type SearchParamsType = {
    query: string; // Передаю назву або частину назви фільму.
    page: number;  // Передаю номер сторінки результатів пошуку.
};

// Описую тип даних, які будуть зберігатися у стані searchSlice.
type searchSliceType = {
    movies: IMovie[];// Зберігаю масив отриманих фільмів.
    totalPages: number; // Зберігаю загальну кількість сторінок
    currentPage: number;  // Зберігаю номер сторінки,яку повернув сервер
    loading: boolean; // Зберігаю стан завантаження результатів пошуку.
    error: string | null; // Зберігаю повідомлення про помилку.
    requestId: string | null;//Зберігаю унікальний id останнього активного пошукового запиту.
};

// Створюю початковий стан пошуку.
const initMovieState: searchSliceType = {
    movies: [],
    totalPages: 0,
    currentPage: 1,
    loading:false,
    error:null,
    requestId: null,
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
        catch // Якщо під час виконання запиту виникла помилка, то переходжу до блоку catch.
        {
            // Повідомляю Redux про невдале завершення запиту.
            return thunkAPI.rejectWithValue( "Failed to search movies. Please try again.");
        }
    }
);

// Створюю slice searchSlice, який керує станом пошуку фільмів
export const searchSlice = createSlice({
    name: "searchSlice",
    initialState: initMovieState,
    reducers: {
        // Створюю синхронну дію clearSearch,за допомогою якої повертаю весь стан пошуку
        // до початкових значень.
        clearSearch: () => initMovieState
    },
    extraReducers: builder => {
        // За допомогою builder та addCase визначаю як змінюю стан при отриманні відповідних дій.
        builder
            // Обробляю початок виконання пошукового запиту.
            .addCase(loadSearch.pending, (state, action) => {
                state.loading = true;  // Встановлюю true,для того щоб повідомити компонентам про початок пошуку.

                state.error = null; // Очищаю попереднє повідомлення про помилку.

                state.movies = [];   // Очищаю попередні результати пошуку.

                state.totalPages = 0;  // Обнуляю попередню кількість сторінок

                state.requestId = action.meta.requestId;  // Отримую унікальний id нового запиту
            })
            // Обробляю успішне завершення асинхронного запиту..
            .addCase(loadSearch.fulfilled, (state, action) => {
                // Порівнюю ID останнього активного запиту в Redux з ID запиту, відповідь якого отримала.
                if (state.requestId !== action.meta.requestId) {
                    // Якщо ідентифікатори не збігаються,ігнорую застарілу відповідь
                    //та завершую виконання reducer.
                    return;
                }
                state.loading = false; // Встановлюю false,оскільки завантаження результатів завершилося.

                state.movies = action.payload.results;// Записую знайдені фільми.

                state.totalPages = Math.min(action.payload.total_pages, 500);// Записую кількість сторінок, але не більше 500.

                state.currentPage = action.payload.page;// Записую номер поточної сторінки.

                state.requestId = null;  // Очищаю ідентифікатор завершеного запиту.
            })
            // Обробляю невдале завершення пошукового запиту.
            .addCase(loadSearch.rejected, (state, action) => {

                // Перевіряю, чи належить отримана помилка
                // до останнього активного пошукового запиту.
                if (state.requestId !== action.meta.requestId) {

                    // Якщо помилка належить застарілому запиту,
                    // ігнорую її та не змінюю стан Redux.
                    return;
                }
                // Встановлюю false,оскільки пошуковий запит завершився помилкою.
                state.loading = false;

                // Перевіряю, чи має отримане повідомлення тип string.
                state.error = typeof action.payload === "string" ? action.payload : "Failed to search movies.";

                // Очищаю ідентифікатор запиту
                state.requestId = null;
            });
    }
});

//Об'єдную синхронні actions зі Slice та асинхронну дію loadSearch.
export const searchSliceActions = {...searchSlice.actions, loadSearch};

