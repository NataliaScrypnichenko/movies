import type {FC} from "react";
import type {IMovie} from "../../models/IMovie.ts";
import PosterPreview from "../posterPreview/PosterPreview.tsx";
import MovieInfo from "../movieInfo/MovieInfo.tsx";
import StarsRating from "../starsRating/StarsRating.tsx";
import "./MoviesListCard.css"
import {Link} from "react-router-dom";

//// Описую властивості компонента.
type MoviePropsType = {
    movie: IMovie;
};

// передаю дані через props
const MoviesListCard: FC<MoviePropsType> = ({movie}) => {

    return (
        // Створюю посилання на сторінку детальної інформації про фільм.
        <Link className="movie-card" to={`/movie/${movie.id}`}>

            {/* Відображаю постер або повідомлення про його відсутність. */}
            <PosterPreview poster_path={movie.poster_path}/>

            {/* Передаю рейтинг фільму в компонент зірок. */}
            <StarsRating vote_average={movie.vote_average}/>

            {/* Передаю назву, опис та жанри фільму. */}
            <MovieInfo overview={movie.overview} label={movie.title} genre_ids={movie.genre_ids}/>

        </Link>
    );
};

export default MoviesListCard;

