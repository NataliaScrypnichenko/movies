import type {FC} from "react";
import type {IMovie} from "../../models/IMovie.ts";
import PosterPreview from "../posterPreview/PosterPreview.tsx";
import MovieInfo from "../movieInfo/MovieInfo.tsx";
import StarsRating from "../starsRating/StarsRating.tsx";
import "./MoviesListCard.css"

//// Описую властивості компонента.
type MoviePropsType = {
    // id: number,
    movie: IMovie;
};

// передаю дані через props
const MoviesListCard: FC<MoviePropsType> = ({movie}) => {

    return (
           <div className="movie-card" >
            {
                // Отримую шлях до постера безпосередньо з movie.
                movie.poster_path &&
                <PosterPreview poster_path={movie.poster_path} id={movie.id}/>
            }

            {
                // Передаю рейтинг у компонент зірок.
                <StarsRating vote_average={movie.vote_average}/>
            }

            {
                // Виводжу опис і назву та жанри фільму.
                <MovieInfo overview={movie.overview} label={movie.title} genre_ids={movie.genre_ids}/>
            }

           </div>
    );
};

export default MoviesListCard;
