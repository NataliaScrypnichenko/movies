import {Link} from "react-router-dom";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import "./GenreBadge.css"

// Описую властивості (props), які повинен отримати компонент.
type PropsType = {
    genre_ids?: number[];
};

const GenreBadge = ({genre_ids}: PropsType) => {

    // Отримую список жанрів та стани запиту з Redux
    const {genres,loading,error} = useAppSelector(
        state => state.genreStoreSlice
    );

    // Показую стан завантаження у загальному списку жанрів.
    if (loading) {
        return genre_ids ? null : <p>Loading genres...</p>;
    }

    // Показую повідомлення про помилку.
    if (error) {
        return genre_ids ? null : <p>{error}</p>;
    }
    //створюю зміну для жанрів
    let currentGenres=genres

    // Якщо є genre_ids, знаходжу тільки потрібні жанри.filter() — відбирає елементи за умовою.
    // includes() — перевіряє наявність значення
    if (genre_ids) {
        currentGenres = genres.filter(genre =>
            genre_ids.includes(genre.id)
        );
    };

    return (
        <div className={genre_ids ? "movie-genres" : "genres-list"}>

            {
                currentGenres.map(genre => (
                    // Якщо є genre_ids, показую назву жанру.
                    genre_ids ? <span key={genre.id}> {genre.name} </span>

                                // Якщо genre_ids немає, створюю посилання.
                              : <Link  className="genre-link" key={genre.id} to={"/genre/" + genre.id}> {genre.name} </Link>
                ))
            }

        </div>
    );
};

export default GenreBadge;
