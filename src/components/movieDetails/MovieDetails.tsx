import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import type {IMovieDetails} from "../../models/IMovieDetails.ts";
import {getMovieById} from "../../services/api.service.tsx";
import PosterPreview from "../posterPreview/PosterPreview.tsx";
import "./MovieDetails.css"

const MovieDetailsComponent = () => {
    // Отримую параметр id з URL за допомогою useParams
    const {id}= useParams();
    console.log(id);

    // Створюю стан movie для збереження отриманої інформації про фільм.
    const [movie, setMovie] = useState<IMovieDetails>();

    //створюю стан для постера то б то зберігаю шлях до постера.
    const [poster, setPoster] = useState< string | null>(null);

    //Отримую детальну інформацію про фільм за його id за допомогою API-запиту
    useEffect(() => {
        if (id){
            getMovieById(+id)
                .then(value => {
                    setMovie(value)
                    setPoster(value.poster_path)//записує шлях до постера у стан.
                })
        }
    }, [id]);

    // Перевіряю, чи отримані дані. Якщо ні — показую повідомлення про завантаження.
    if (!movie) {
        return <p>Loading...</p>;
    };

    return (
        <div className="movie-details">
            <div className="details-poster" >
                {
                  poster && <PosterPreview poster_path={poster} id={movie.id}/>
                }
            </div>

            <div  className="details-info" >
                <h2 className="details-title">{movie.title}</h2>

                <p>
                    <strong>Original title:</strong> {movie.original_title}
                </p>

                {movie.tagline && (
                    <p>
                        <strong>Tagline:</strong> {movie.tagline}
                    </p>
                )}

                <p>
                    <strong>Release date:</strong> {movie.release_date || "Unknown"}
                </p>

                <p>
                    <strong>Language:</strong> {movie.original_language}
                </p>

                <p>
                    <strong>Rating:</strong> {movie.vote_average} / 10
                </p>

                <p>
                    <strong>Votes:</strong> {movie.vote_count}
                </p>

                <p>
                    <strong>Overview:</strong> {movie.overview || "No description available"}
                </p>

                <p>
                    <strong>Genres:</strong>{" "}
                    {movie.genres.map(genre => genre.name).join(", ")}
                </p>

                <p>
                    <strong>Runtime:</strong>{" "}
                    {movie.runtime !== null
                        ? `${Math.floor(movie.runtime / 60)} h ${movie.runtime % 60} min`
                        : "Unknown"}
                </p>

                <p>
                    <strong>Status:</strong> {movie.status}
                </p>


            </div>
        </div>
    );
};

export default MovieDetailsComponent;
