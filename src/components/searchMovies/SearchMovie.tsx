import type {FC} from "react";
import type {IMovie} from "../../models/IMovie.ts";
import MoviesListCard from "../moviesListCard/MoviesListCard.tsx";

// Описую props, які отримую від батьківського компонента.
type PropsType = {
    movies: IMovie[];
};

// Отримую через props масив знайдених фільмів і передаю кожен фільм у MoviesListCard
const SearchMovie: FC<PropsType> = ({movies}) => {
    return (
        <div>
            {movies.map((movie) =>
                <MoviesListCard key={movie.id} movie={movie}/>
            )}
        </div>
    );
};

export default SearchMovie;
