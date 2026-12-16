import type {IMovie} from "./IMovie.ts";

// Описую структуру відповіді сервера зі списком фільмів.
export interface IResponseMovieBases {
    page: number;
    results: IMovie[];
    total_pages: number;
    total_results: number;
};

