import  {type FC} from "react";
import {getPosterUrl} from "../../services/api.service.tsx";
import {Link} from "react-router-dom";



type PropsTypeMovie={
    poster_path: string | null,
    id: number,
};


const PosterPreview:FC<PropsTypeMovie> = ({ id,poster_path}) => {

    // Отримую повну адресу постера за його шляхом.
    const poster =poster_path ? getPosterUrl(poster_path): null

    return (
        <div>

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
