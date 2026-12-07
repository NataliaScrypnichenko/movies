//тільки відображатиме картки знайдених фільмів.

import type {FC} from "react";
import type {IMovie} from "../../models/IMovie.ts";
import type {IGenre} from "../../models/IGenre.ts";
import MoviesListCard from "../moviesListCard/MoviesListCard.tsx";

type PropsType = {
    movies: IMovie[];
    genres: IGenre[];
};

const SearchMovie: FC<PropsType> = ({movies, genres}) => {
    return (
        <div className="movies-list">
            {movies.map((movie) =>
                <MoviesListCard key={movie.id} movie={movie} genres={genres}/>
            )}
        </div>
    );
};

export default SearchMovie;
