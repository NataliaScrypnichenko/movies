import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import type {IMovie} from "../../models/IMovie.ts";
import {getMoviesByGenre, getMoviesPage} from "../../services/api.service.tsx";

// Описую тип параметрів, які передаю в асинхронну дію loadMovies.
type MovieParamsType = {
    page: number; // Передаю номер сторінки, яку потрібно завантажити.
    genreId?: number; // Передаю ID жанру, якщо потрібно отримати
};

// Описую тип даних, які будуть зберігатися у стані movieSlice.
type movieSliceType = {
    movies: IMovie[]; // Зберігаю масив отриманих фільмів.
    totalPages: number; // Зберігаю загальну кількість доступних сторінок.
    currentPage: number; // Зберігаю номер сторінки.
    loading: boolean; // Зберігаю стан завантаження фільмів то б то очікується початкове завантаження
    error: string | null;  // Зберігаю повідомлення про помилку.
    requestId: string | null;  // Зберігаю унікальний ідентифікатор останнього активного запиту.
};

// створюю початковий стан
 const initMovieState:movieSliceType = {
     movies: [],// спочатку фільмів немає.
     totalPages: 0,// кількість сторінок ще невідома
     currentPage: 1,// починаємо з першої сторінки
     loading: true,// для того, щоб користувач бачив повідомлення про завантаження.
     error: null, // Встановлюю null, оскільки помилки ще немає.
     requestId: null  // Встановлюю null, оскільки запит ще не був відправлений
 };

//Створюю асинхронну дію loadMovies за допомогою
export const loadMovies=createAsyncThunk(
    "movieSlice/loadMovies",//
    // За допомогою деструктуризації дістаю page та genreIdToolkit.
    async ({page, genreId}: MovieParamsType, thunkAPI) => {
        // За допомогою try намагаюся виконати запит до сервера.
        try {
            // Перевіряю, чи отримала ID жанру.
            if (genreId !== undefined) {
                // передаю функцію для отримання ID жанру та номер сторінки.
                const movies = await getMoviesByGenre(genreId, page);
                // Повертаю успішно отриману відповідь сервера.
                return thunkAPI.fulfillWithValue(movies);
            }
            // Якщо ID жанру не передано,завантажую основний список фільмів.
            const movies = await getMoviesPage(page);
            // Повертаю успішно отриману відповідь сервера.
            return thunkAPI.fulfillWithValue(movies);
        }
        catch   // Якщо під час виконання запиту виникла помилка,
        {
            // Повертаю повідомлення про невдалий запит.
            return thunkAPI.rejectWithValue(
                "Failed to load movies. Please try again."
            );
        }
    }
);

// створюю movieSlice який відповідає і зберігає дані
export const movieSlice = createSlice({
    name: "movieSlice",
    initialState: initMovieState,//початковий стан
    reducers: {},
    //записую результат у сховище.
    extraReducers: builder =>{
        builder
            // Обробляю початковий стан асинхронного запиту коли відбувається завантаження.
            .addCase(loadMovies.pending, (state, action) => {
                state.loading = true;  // Встановлюю true, повідомлення що фільми завантажуються
                state.error = null;  // Очищаю попереднє повідомлення про помилку.
                state.movies = []; // Очищаю попередній список фільмів,
                state.totalPages = 0; // Обнуляю кількість сторінок, тому що ще не отримала нову відповідь сервера.
                state.requestId = action.meta.requestId; // Отримую унікальний ідентифікатор нового запиту,action.meta - зберігаю його в Redux.
            })
            // Обробляю успішне завершення асинхронного запиту.
            .addCase(loadMovies.fulfilled, (state, action) => {
                // Порівнюю ID активного запиту, який зберігається в Redux,
                if (state.requestId !== action.meta.requestId) {
                    // Якщо ідентифікатори не збігаються,завершую виконання reducer та не змінюю стан.
                    return;
                }
                state.loading = false; // Встановлюю false, оскільки завантаження завершилося
                state.movies = action.payload.results;   // Отримую масив фільмів та записую його у Redux Store.
                // Отримую загальну кількість сторінок. та за допомогою Math.min обмежую її числом 500.
                state.totalPages = Math.min(action.payload.total_pages, 500);
                state.currentPage = action.payload.page; // Записую номер сторінки, яку повернув сервер.
                state.requestId = null;  // Очищаю ідентифікатор запиту,оскільки його виконання вже завершилося.
            })
            // Обробляю невдале завершення асинхронного запиту.
            .addCase(loadMovies.rejected, (state, action) => {
                // Перевіряю, чи належить отримана помилка до останнього активного запиту.
                if (state.requestId !== action.meta.requestId) {
                    return;
                }
                // Встановлюю false, оскільки завантаження, завершилося, хоча й виникла помилка
                state.loading = false;

                // Перевіряю тип отриманого повідомлення.
                if (typeof action.payload === "string") {
                    state.error = action.payload;// Записую отримане повідомлення.
                } else {
                    state.error = "Failed to load movies."; // Записую повідомлення за замовчуванням.8
                }
                state.requestId = null; // Очищаю ідентифікатор запиту,оскільки його виконання завершилося.
            });
    }
});

// Об'єдную actions зі Slice та асинхронну дію loadMovie
export const movieSliceActions={
    ...movieSlice.actions,loadMovies
};

