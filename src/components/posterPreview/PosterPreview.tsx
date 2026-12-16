import  {type FC} from "react";
import {getPosterUrl} from "../../services/api.service.tsx";
import {Link} from "react-router-dom";
import "./PosterPreview.css"

// Описую властивості (props), які отримує компонент.
type PropsTypeMovie={
    poster_path: string | null,
    id: number,
};

const PosterPreview:FC<PropsTypeMovie> = ({ id,poster_path}) => {

    // Перевіряю, чи є шлях до постера.Якщо є — отримую повну URL-адресу зображення якщо немає — записую null
    const poster =poster_path ? getPosterUrl(poster_path): null

    return (
        <div className="movie-poster" >

            {/*// Перевіряю, чи є постер, і відображаю його.*/}
            {

              poster &&
                <Link to={`/movie/${id}`}>

                   <img src={poster}  alt="Movie poster"/>

                </Link>
            }
       </div>
    );
};

export default PosterPreview;

