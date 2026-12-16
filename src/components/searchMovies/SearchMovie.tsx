import type {FC} from "react";
import type {IMovie} from "../../models/IMovie.ts";
import MoviesListCard from "../moviesListCard/MoviesListCard.tsx";

// Описую властивості (props), які повинен отримати компонент.
type PropsType = {
    movies: IMovie[];
};

// Отримую через props масив знайдених фільмів і передаю кожен фільм у MoviesListCard
const SearchMovie: FC<PropsType> = ({movies}) => {
    return (
        <div>
            {/* Перебираю масив фільмів та для кожного створюю картку MoviesListCard.
                Передаю унікальний ID фільму як key та об'єкт фільму через prop movie. */}
            {movies.map((movie) =>
                <MoviesListCard key={movie.id} movie={movie}/>
            )}
        </div>
    );
};

export default SearchMovie;

