import type {IGenre} from "./IGenre.ts";

// Описую структуру детальної інформації про окремий фільм, яку отримую з API за його ID.
export interface IMovieDetails {
    adult: boolean;
    backdrop_path: string | null;
    genres: IGenre[];
    id: number;
    title: string;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string | null;
    release_date: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
    runtime: number | null;
    tagline: string;
    status: string;
}

