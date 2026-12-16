import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import type {IGenre} from "../../models/IGenre.ts";
import {getGenresMovie} from "../../services/api.service.tsx";

// Описую тип даних, які будуть зберігатися у стані genreSlice.
type initGenreStateType = {
    genres: IGenre[];
};

// Створюю початковий стан сховища.
const initGenreState: initGenreStateType = {
    genres: []
};

// Створюю асинхронну дію для завантаження жанрів.
export const loadGenre = createAsyncThunk(
    "genreSlice/loadGenre",
    // отримую всі жанри. _ не передаю параметри, оскільки для отримання жанрів вони не потрібні.
    async (_, thunkAPI) => {
        try {
            // Отримую список жанрів із сервера.
            const genres = await getGenresMovie();

            // Повертаю отримані дані.
            return thunkAPI.fulfillWithValue(genres);

        } catch (error) {
            // Якщо виникла помилка, вивожу її в консоль.
            console.log(error);

            // Повідомляю Redux, що запит завершився помилкою.
            return thunkAPI.rejectWithValue("some error");
        }
    }
);

// Створюю genreSlice для жанрів.
export const genreSlice = createSlice({
    name: "genreSlice",
    initialState: initGenreState,
    reducers: {},
    extraReducers: builder => {
        builder
           // Записую отриманий масив жанрів у сховище..
            .addCase(loadGenre.fulfilled, (state, action) => {
                state.genres = action.payload.genres;
            })
            // обробляю якщо запит завершився помилкою.
            .addCase(loadGenre.rejected, (state, action) => {
                 console.log(state);
                console.log(action.payload);

            });
    }
});

// об'єдную звичайні дії зі Slice та асинхронну дію loadGenre
export const genreSliceActions = {...genreSlice.actions, loadGenre};

