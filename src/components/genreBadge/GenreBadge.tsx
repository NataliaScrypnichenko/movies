import {Link} from "react-router-dom";
import {useEffect} from "react";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../../redus/hook/useAppDispatch.tsx";
import {genreSliceActions} from "../../redus/slices/genreSlice.ts";
import "./GenreBadge.css"

// Описую властивості (props), які повинен отримати компонент.
type PropsType = {
    genre_ids?: number[];
};


const GenreBadge = ({genre_ids}: PropsType) => {

    // Отримую масив жанрів із Redux.
    const genres = useAppSelector(
        state => state.genreStoreSlice.genres
    );

    // Створюю типізований dispatch, за допомогою якого відправляю дії (actions) до Redux Store.
    const dispatch = useAppDispatch();

    // Перевіряю чи є жанри у сховищі.
    useEffect(() => {
        // Якщо масив порожній, то завантажуються жанри з API.
        if (genres.length === 0) {
            dispatch(genreSliceActions.loadGenre());
        }

    }, [genres.length, dispatch]);

    // Створюю змінну для жанрів.
    let currentGenres = genres;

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
                              : <Link key={genre.id} to={"/genre/" + genre.id}> {genre.name} </Link>
                ))
            }

        </div>
    );
};

export default GenreBadge;
