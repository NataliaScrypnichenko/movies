import type {IGenre} from "./IGenre.ts";

// Описую структуру відповіді сервера зі списком жанрів.
export interface IResponseGenreBases {
    genres: IGenre[];
}

