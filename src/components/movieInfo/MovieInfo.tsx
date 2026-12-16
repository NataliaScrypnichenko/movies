import type {FC} from "react"
import GenreBadge from "../genreBadge/GenreBadge.tsx";
import "./MovieInfo.css"

// Описую властивості (props), які отримує компонент.
type PropsTypeMovieOverview = {
    overview: string | null;// оОпис фільму або null, якщо опис відсутній.
    label: string;//Назва заголовка, який відображається над інформацією.
    genre_ids?: number[];// Необов'язковий масив ID жанрів фільму.
};

// Отримую через props опис, заголовок та ID жанрів фільму.
const MovieInfo:FC< PropsTypeMovieOverview> = ({genre_ids,overview,label}) => {

    return (
        <div  className="movie-info">
            <h3  className="movie-title" >{label}</h3>

            {/*Перевіряю, чи є опис фільму. Якщо є — відображаю його*/}
            {
                overview &&  <p className="movie-overview" >{overview}</p>
            }

            <GenreBadge genre_ids={genre_ids}/>
        </div>
    );
};

export default MovieInfo;

