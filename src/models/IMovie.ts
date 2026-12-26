// Описую структуру фільму.
export interface IMovie {
    adult: boolean;
    backdrop_path: string | null;//допомагає правильно враховувати відсутність постера
    genre_ids: number[];
    id: number;
    title: string;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string | null; //допомагає правильно враховувати відсутність постера
    release_date: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
};

