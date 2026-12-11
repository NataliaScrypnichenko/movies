// Показує жанр у вигляді невеликої позначки.
import {Link} from "react-router-dom";
import {useEffect} from "react";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../../redus/hook/useAppDispatch.tsx";
import {genreSliceActions} from "../../redus/slices/genreSlice.ts";

// Описую властивості компонента.
type PropsType = {
    genre_ids?: number[];
};

const GenreBadge = ({genre_ids}: PropsType) => {

    // Отримую масив жанрів із Redux.
    const genres = useAppSelector(
        state => state.genreStoreSlice.genres
    );

    // Створюю dispatch для відправлення дій у Redux.
    const dispatch = useAppDispatch();

    // Перевіряємо, чи є жанри у сховищі.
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
    }

    return (
        <div>

            {
                currentGenres.map(genre => (

                    // Якщо є genre_ids, показуємо назву жанру.
                    genre_ids

                        ? <span key={genre.id}>{genre.name}</span>

                        // Якщо genre_ids немає, створюємо посилання.
                        : <Link key={genre.id} to={"/genre/" + genre.id}>{genre.name}</Link>
                ))
            }

        </div>
    );
};

export default GenreBadge;
