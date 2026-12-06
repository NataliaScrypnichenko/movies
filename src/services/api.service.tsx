import  axios from "axios";
import type {IResponseMovieBases} from "../models/IResponseMovieBases.ts";
import type {IMovieDetails} from "../models/IMovieDetails.ts";
import type {IResponseGenreBases} from "../models/IResponseGenreBases.ts";

export const token=import.meta.env.VITE_TMDB_TOKEN;

export const baseUrl='https://api.themoviedb.org/3'

//вивести постери, тому що вони беруться з іншої адреса
export const basePosterUrl="https://image.tmdb.org/t/p/w500"


export const apiService = axios.create({
    baseURL:baseUrl,
    headers:{
        'accept':'application/json',
        'Authorization': `Bearer ${token}`,
    },
});

//отримаємо всі фільми
export const getMovie = async (): Promise<IResponseMovieBases> => {
    const {data} = await apiService.get<IResponseMovieBases>(`/discover/movie/`);
    return data;
};

//Отримаю фільми з конкретної сторінки  //{data:{results}}
export const getMoviesPage = async (page: number): Promise<IResponseMovieBases>  => {
    const {data} = await apiService.get<IResponseMovieBases>(`/discover/movie?page=${page}`);
    return data
};

// вивести постери то бто картини
export const getPosterUrl =  (poster_path: string)=> {
    return  basePosterUrl + poster_path;
};

// получити окремий фільм
export const getMovieById = async (id:number):Promise<IMovieDetails> => {
    const {data} =await apiService.get<IMovieDetails>(`/movie/${id}`);
    return data;

};

//отримати жари
export const getGenresMovie = async (): Promise<IResponseGenreBases> => {

    // Робимо GET-запит до сервера та чекаємо на відповідь
    const {data} = await apiService.get<IResponseGenreBases>('/genre/movie/list');

    // Повертаємо отримані дані
    return data;
};

// Отримати фільми за конкретним жанром
export const getMoviesByGenre = async (id: number,page:number):
    Promise<IResponseMovieBases> => {

    // Робимо запит до сервера, передаючи ID жанру і сторінку
    const {data} = await apiService.get<IResponseMovieBases>
    (`/discover/movie?with_genres=${id}&page=${page}`)
    // Повертаємо отримані фільми
    return data;
};

//Тут Axios сам формує URL
export const searchMovie = async (query: string, page:number): Promise<IResponseMovieBases> => {
    const {data} = await apiService.get<IResponseMovieBases>
    ( `/search/movie?query=${query}&page=${page}`);
    return data;
};
