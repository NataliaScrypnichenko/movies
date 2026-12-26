import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {getMovieById} from "../../services/api.service.tsx";
import PosterPreview from "../posterPreview/PosterPreview.tsx";
import type {IMovieDetails} from "../../models/IMovieDetails.ts";
import "./MovieDetails.css";

const MovieDetailsComponent = () => {
    // Отримую параметр id з URL за допомогою useParams
    const {id}= useParams();

    //Створюю стан для детальної інформації про фільм.
    const [movie, setMovie] = useState<IMovieDetails>();

    // Створюю стан для повідомлення про помилку.
    const [error, setError] = useState<string | null>(null);

    // Завантажую детальну інформацію при зміні ID.
    useEffect(() => {

        // Очищаю попередні дані та помилку.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMovie(undefined);
        setError(null);
        // Створюю змінну для ігнорування застарілої відповіді.
        let ignore = false;

        if (id) {

            getMovieById(Number(id))

                .then(value => {

                    if (!ignore) {
                        setMovie(value);
                    }
                })

                .catch(() => {

                    if (!ignore) {
                        setError(
                            "Failed to load movie details."
                        );
                    }
                });

        } else {
            setError("Movie ID is missing.");
        }

        // При зміні ID або виході зі сторінки то ігнорую відповідь попереднього запиту.
        return () => {
            ignore = true;
        };

    }, [id]);
    // Якщо виникла помилка, відображаю повідомлення.
    if (error) {
        return (
            <p className="error-message" role="alert">
                {error}
            </p>
        );
    };

    // Якщо дані ще не отримані,то показую повідомлення про завантаження.
    if (!movie) {
        return (
            <p className="loading-message">
                Loading movie details...
            </p>
        );
    };

    return (
        <div className="movie-details">

            <div className="details-poster">
                {/* Отримую шлях до постера безпосередньо з movie. */}
                {
                   <PosterPreview poster_path={movie.poster_path}/>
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
                {/* Перевіряю значення властивості video та відображаю його текстом. */}
                <p>
                    <strong>Video:</strong> {movie.video ? "Yes" : "No"}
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

