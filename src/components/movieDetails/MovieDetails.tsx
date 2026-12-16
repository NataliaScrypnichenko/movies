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

            <div className="details-poster">

                {/* Перевіряю, чи є шлях до постера, якщо він є то відображаю компонент PosterPreview
                та передаю йому шлях до постера і ID фільму. */}
                {
                    poster && <PosterPreview poster_path={poster} id={movie.id}/>
                }

            </div>


            <div className="details-info">

                {/* Відображаю назву фільму. */}
                <h2 className="details-title">{movie.title}</h2>

                {/* Відображаю оригінальну назву фільму. */}
                <p>
                    <strong>Original title:</strong> {movie.original_title}
                </p>

                {/* Перевіряю, чи є слоган фільм , якщо він є відображаю його. */}
                {movie.tagline && (
                    <p>
                        <strong>Tagline:</strong> {movie.tagline}
                    </p>
                )}

                {/* Відображаю дату виходу фільму, якщо дата відсутня, показую повідомлення Unknown. */}
                <p>
                    <strong>Release date:</strong> {movie.release_date || "Unknown"}
                </p>

                {/* Відображаю мову оригіналу фільму. */}
                <p>
                    <strong>Language:</strong> {movie.original_language}
                </p>

                {/* Відображаю середній рейтинг фільму за 10 шкалою. */}
                <p>
                    <strong>Rating:</strong> {movie.vote_average} / 10
                </p>

                {/* Відображаю кількість голосів користувачів за фільм. */}
                <p>
                    <strong>Votes:</strong> {movie.vote_count}
                </p>

                {/* Відображаю опис фільму, якщо опис відсутній, показую повідомлення No description available. */}
                <p>
                    <strong>Overview:</strong> {movie.overview || "No description available"}
                </p>

                {/* Отримую назви всіх жанрів за допомогою map()
                і об'єдную їх в один рядок через кому за допомогою join(). */}
                <p>
                    <strong>Genres:</strong>{" "}
                    {movie.genres.map(genre => genre.name).join(", ")}
                </p>

                {/* Перевіряю, чи відома тривалість ,я кщо так, перетворюю хвилини на години та хвилини.
                Якщо ні, відображаю повідомлення Unknown. */}
                <p>
                    <strong>Runtime:</strong>{" "}
                    {movie.runtime !== null
                        ? `${Math.floor(movie.runtime / 60)} h ${movie.runtime % 60} min`
                        : "Unknown"}
                </p>

                {/* Відображаю поточний статус фільму. */}
                <p>
                    <strong>Status:</strong> {movie.status}
                </p>

            </div>
        </div>
    );
};

export default MovieDetailsComponent;

