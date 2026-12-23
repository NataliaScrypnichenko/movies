import  axios from "axios";
import type {IResponseMovieBases} from "../models/IResponseMovieBases.ts";
import type {IMovieDetails} from "../models/IMovieDetails.ts";
import type {IResponseGenreBases} from "../models/IResponseGenreBases.ts";

// Отримую токен доступу до TMDB API зі змінної середовища.
export const token=import.meta.env.VITE_TMDB_TOKEN;

// Вказую базову URL-адресу TMDB API.
export const baseUrl='https://api.themoviedb.org/3';

// Створюю базову адресу для отримання постерів фільмів.
export const basePosterUrl="https://image.tmdb.org/t/p/w500";

// Створюю екземпляр Axios для запитів до TMDB API з базовою адресою та заголовками авторизації.
export const apiService = axios.create({
    baseURL:baseUrl,
    headers:{
        'accept':'application/json',
        'Authorization': `Bearer ${token}`,
    },
});


// Створюю асинхронну функцію для отримання списку фільмів за номером сторінки.
export const getMoviesPage = async (page: number):
    Promise<IResponseMovieBases>  => {
    const {data} = await apiService.get<IResponseMovieBases>(`/discover/movie?page=${page}`);
    return data
};

// Створюю функцію для формування повної URL-адреси постера фільму.
export const getPosterUrl =  (poster_path: string)=> {
    return  basePosterUrl + poster_path;
};

// Створюю асинхронну функцію для отримання детальної інформації про фільм за його ID.
export const getMovieById = async (id:number):Promise<IMovieDetails> => {
    const {data} =await apiService.get<IMovieDetails>(`/movie/${id}`);
    return data;

};

// Створюю асинхронну функцію для отримання списку всіх жанрів фільмів.
export const getGenresMovie = async (): Promise<IResponseGenreBases> => {
    const {data} = await apiService.get<IResponseGenreBases>('/genre/movie/list');
    return data;
};

// Створюю асинхронну функцію для отримання списку фільмів за ID жанру та номером сторінки.
export const getMoviesByGenre = async (id: number,page:number):
    Promise<IResponseMovieBases> => {
    const {data} = await apiService.get<IResponseMovieBases>
    (`/discover/movie?with_genres=${id}&page=${page}`)
    return data;
};

// Створюю асинхронну функцію для пошуку фільмів за назвою та номером сторінки.
export const searchMovie = async (query: string, page:number):
    Promise<IResponseMovieBases> => {
    const {data} = await apiService.get<IResponseMovieBases>
        // Передаю параметри пошуку окремо через params тому що axios самостійно кодує спеціальні
        // символи в URL, ане самостійно міняти адресу.
    ( "/search/movie", {params:{query:query, page:page}});
    return data;
};

