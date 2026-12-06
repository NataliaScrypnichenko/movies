//Окрема картка одного фільму.
import type {IMovie} from "../../models/IMovie.ts";
import type {IGenre} from "../../models/IGenre.ts";
import {type FC, useEffect, useState} from "react";
import MovieInfo from "../movieInfo/MovieInfo.tsx";
import StarsRating from "../starsRating/StarsRating.tsx";
import PosterPreview from "../posterPreview/PosterPreview.tsx";

type MoviePropsType={
    movie:IMovie;
    genres: IGenre[];
};

// movie — отримуємо інформацію про фільм.genres — отримуємо масив усіх жанрів.genres
const MoviesListCard:FC<MoviePropsType> = ({movie, }) => {
    //useState<string | null>(null) — створює стан для постера
    const [poster, setPoster] = useState< string | null>(null);

    //передаю рейтинг фільму в глядачів
    const [rating, setRating] = useState<number | null>(null);

    // передаю опис фільму про що він
    const [overview, setOverview] = useState<string >();

    //useEffect() — запускається після першого рендерингу.
    useEffect(() => {

        setPoster(movie.poster_path)//записує шлях до постера у стан.
        setOverview(movie.overview)
        setRating(movie.vote_average)

    }, [movie.poster_path,movie.overview,movie.vote_average]);// міняється адрес картинки


    return (
        <div className="movie-card">
            {
                poster && <PosterPreview poster_path={poster} id={movie.id} />

            }
            <h3>{movie.title}</h3>
            {/*{poster && ...} — перевіряє, чи є постер.
             <PosterPreview poster_path={poster}/> — передає постер дочірньому компоненту.*/}

            {
                overview &&  <MovieInfo overview={overview}/>
            }


            {
                rating !== null && <StarsRating vote_average={rating}/>
            }
            {
                // movie.genre_ids — ID жанрів конкретного фільму.
                // genres — список усіх жанрів із їхніми назвами.
                // <GenreBadge genre_ids={movie.genre_ids} genres={genres}/>
            }
        </div>
    );
};

export default MoviesListCard;
