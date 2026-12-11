//Окрема картка одного фільму.
// import {type FC, useEffect, useState} from "react";
// import type {IMovie} from "../../models/IMovie.ts";
// import './MoviesListCard.css'
// import GenreBadge from "../genreBadge/GenreBadge.tsx";
// import StarsRating from "../starsRating/StarsRating.tsx";
// import MovieInfo from "../movieInfo/MovieInfo.tsx";
// import PosterPreview from "../posterPreview/PosterPreview.tsx";
//
//
// type MoviePropsType={
//     movie:IMovie;
//
// };
// // movie — отримуємо інформацію про фільм.genres — отримуємо масив усіх жанрів.
// const MoviesListCard:FC<MoviePropsType> = ({movie}) => {
//     //useState<string | null>(null) — створює стан для постера
//     const [poster, setPoster] = useState< string | null>(null);
//     //передаю рейтинг фільму в глядачів
//     const [rating, setRating] = useState<number | null>(null);
//     // передаю опис фільму про що він
//     const [overview, setOverview] = useState<string >();
//     //useEffect() — запускається після першого рендерингу.
//     useEffect(() => {
//
//         setPoster(movie.poster_path)//записує шлях до постера у стан.
//         setOverview(movie.overview)
//         setRating(movie.vote_average)
//
//     }, [movie.poster_path,movie.overview,movie.vote_average]);// міняється адрес картинки
//
//
//     return (
//         <div className="movie-card">
//             {
//                 poster && <PosterPreview poster_path={poster} id={movie.id} />
//
//             }
//             <h3>{movie.title}</h3>
//             {/*{poster && ...} — перевіряє, чи є постер.
//              <PosterPreview poster_path={poster}/> — передає постер дочірньому компоненту.*/}
//
//             {
//                 overview &&  <MovieInfo overview={overview}/>
//             }
//
//
//             {
//                 rating !== null && <StarsRating vote_average={rating}/>
//             }
//             {
//
//                 <GenreBadge genre_ids={movie.genre_ids}/>
//             }
//         </div>
//     );
// };
//
// export default MoviesListCard;


// Окрема картка одного фільму.
import type {FC} from "react";
import type {IMovie} from "../../models/IMovie.ts";
import './MoviesListCard.css';

import GenreBadge from "../genreBadge/GenreBadge.tsx";
import StarsRating from "../starsRating/StarsRating.tsx";
import MovieInfo from "../movieInfo/MovieInfo.tsx";
import PosterPreview from "../posterPreview/PosterPreview.tsx";

// Описую властивості, які отримує картка.
type MoviePropsType = {
    movie: IMovie;
};

// movie — отримує інформацію про фільм.
const MoviesListCard: FC<MoviePropsType> = ({movie}) => {

    return (
        <div>

            {
                // Отримую шлях до постера безпосередньо з movie.
                movie.poster_path &&
                <PosterPreview
                    poster_path={movie.poster_path}
                    id={movie.id}
                />
            }

            <h3>{movie.title}</h3>

            {
                // Виводжу опис фільму.
                movie.overview &&
                <MovieInfo overview={movie.overview}/>
            }

            {
                // Передаю рейтинг у компонент зірок.
                <StarsRating vote_average={movie.vote_average}/>
            }

            {
                // Передаю ID жанрів конкретного фільму.
                <GenreBadge genre_ids={movie.genre_ids}/>
            }

        </div>
    );
};

export default MoviesListCard;
