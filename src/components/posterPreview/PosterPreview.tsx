import  {type FC} from "react";
import {getPosterUrl} from "../../services/api.service.tsx";
import "./PosterPreview.css"

// Описую властивості (props), які отримує компонент.
type PropsTypeMovie={
    poster_path: string | null,
};

const PosterPreview:FC<PropsTypeMovie> = ({poster_path}) => {

    // Перевіряю, чи є шлях до постера.Якщо є — отримую повну URL-адресу зображення якщо немає — записую null
    const poster =poster_path ? getPosterUrl(poster_path): null

    return (
        <div className="movie-poster" >

            {/*// Перевіряю, чи є постер, і відображаю його.*/}
            {
                // Якщо постер існує, відображаю зображення.
                poster ?
                    <img src={poster} alt="Movie poster"/>
                    // Якщо постер відсутній, показую повідомлення.
                    : <div className="no-poster">
                        No poster available
                    </div>
            }
        </div>
    );
};

export default PosterPreview;

