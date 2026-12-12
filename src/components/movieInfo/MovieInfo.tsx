import type {FC} from "react"
import GenreBadge from "../genreBadge/GenreBadge.tsx";

// Описую властивості компонента.
type PropsTypeMovieOverview = {
    overview: string | null;// отримую опис фільму.
    label: string;//отримую підпис інформації.
    genre_ids?: number[];// отримаю жанри
};

// Отримую через props назву, опис та жанри фільму
const MovieInfo:FC< PropsTypeMovieOverview> = ({genre_ids,overview,label}) => {

    return (
        <div>
            <h3>{label}</h3>

            { overview &&  <p>{overview}</p> }

            <GenreBadge genre_ids={genre_ids}/>
        </div>
    );
};

export default MovieInfo;
