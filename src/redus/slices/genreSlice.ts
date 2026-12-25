import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import type {IGenre} from "../../models/IGenre.ts";
import {getGenresMovie} from "../../services/api.service.tsx";

// Описую тип даних, які будуть зберігатися у стані genreSlice.
type initGenreStateType = {
    genres: IGenre[]; // Зберігаю масив жанрів,
    loading: boolean; // Зберігаю стан завантаження жанрів.
    error: string | null; // Зберігаю повідомлення про помилку.
};

// Створюю початковий стан сховища.
const initGenreState: initGenreStateType = {
    genres: [], // Створюю порожній масив жанрів.
    loading: true, // Очікую початкове завантаження жанрів.
    error: null,// Спочатку повідомлення про помилку відсутнє
};

// Створюю асинхронну дію loadGenre, за допомогою createAsyncThunk для отримання всіх жанрів фільмів із сервера.
export const loadGenre = createAsyncThunk(
    "genreSlice/loadGenre",
    // отримую всі жанри. _ не передаю параметри, оскільки для отримання жанрів вони не потрібні.
    async (_, thunkAPI) => {
        // Намагаюся виконати запит до сервера.
        try {
            // Отримую список жанрів із сервера.
            const genres = await getGenresMovie();
            // Повертаю отримані дані, та ці дані будуть доступні в action.payload при обробці стану fulfilled.
            return thunkAPI.fulfillWithValue(genres);

        }
        catch  // Якщо під час виконання запиту виникла помилка, то я переходжу до блоку catch.
        {
            // Повідомляю Redux, що запит завершився помилкою, яке буде доступним в action.payload стану rejected.
            return thunkAPI.rejectWithValue( "Failed to load genres.");
        }
    }
);

// Створюю genreSlice для збереження жанрів.
export const genreSlice = createSlice({
    name: "genreSlice",
    initialState: initGenreState,
    reducers: {},
    extraReducers: builder => {
        builder
                // Обробляю початок виконання асинхронного запиту.
            .addCase(loadGenre.pending, state => {
                // Встановлюю true, для того щоб повідомити що почалося завантаження жанрів.
                state.loading = true;
                // Очищаю попереднє повідомлення про помилку,
                state.error = null;
            })
               // Обробляю успішне завершення асинхронного запиту.
            .addCase(loadGenre.fulfilled, (state, action) => {
                // Встановлюю false, оскільки завантаження жанрів завершилося.
                state.loading = false;
                // Отримую масив жанрів із відповіді сервера та записую його
                state.genres = action.payload.genres;
            })
            // обробляю якщо запит завершився помилкою.
            .addCase(loadGenre.rejected, (state, action) => {
                // Встановлюю false, оскільки запит завершився,хоча й не вдалося отримати жанри.
                state.loading = false;
                // Перевіряю, чи отримане повідомлення має тип string.
                if (typeof action.payload === "string") {
                    // Записую отримане повідомлення про помилку.
                    state.error = action.payload;
                } else {
                    // Записую повідомлення за замовчуванням.
                    state.error = "Failed to load genres.";
                }
            });
    }
});

// об'єдную звичайні дії зі Slice та асинхронну дію loadGenre
export const genreSliceActions = {...genreSlice.actions, loadGenre};

