import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import type {IGenre} from "../../models/IGenre.ts";
import {getGenresMovie} from "../../services/api.service.tsx";

//описую, які дані будуть зберігатися в сховищі.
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
    // отримую всі жанри.
    async (_, thunkAPI) => {
        try {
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
            // коли API успішно повернув жанри.
            .addCase(loadGenre.fulfilled, (state, action) => {
                state.genres = action.payload.genres;
            })
            // якщо запит завершився помилкою.
            .addCase(loadGenre.rejected, (state, action) => {
                 console.log(state);
                console.log(action.payload);

            });
    }
});

// Експортую дії genreSlice.
export const genreSliceActions = {...genreSlice.actions, loadGenre};
