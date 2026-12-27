// Описую структуру фільму.
export interface IMovie {
    adult: boolean;
    backdrop_path: string | null;//Описую шлях до фонового зображення фільму,то якщо зображення відсутнє, отримую null.
    genre_ids: number[];
    id: number;
    title: string;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string | null; //Описую шлях до постера фільму, якщо постер відсутній, отримую null.
    release_date: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
};

