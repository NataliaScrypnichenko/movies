import  axios from "axios";
import type {IMovie} from "../models/IMovie.ts";
import type {IResponseMovieBases} from "../models/IResponseMovieBases.ts";

export const token=import.meta.env.VITE_TMDB_TOKEN;

export const baseUrl='https://api.themoviedb.org/3'

export const apiService = axios.create({
    baseURL:baseUrl,
    headers:{
        'accept':'application/json',
        'Authorization': `Bearer ${token}`,
    },
});

//отримаємо всі фільми
 export const getMovie= async (): Promise<IMovie[]> => {
    const {data:{results}} = await apiService.get<IResponseMovieBases>(`/discover/movie/`);
    return  results
 };

