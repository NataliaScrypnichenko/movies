import {useEffect, } from "react";
import {useParams, useSearchParams} from "react-router-dom";
import PaginationComponent from "../../paginations/PaginationComponent.tsx";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../../redus/hook/useAppDispatch.tsx";
import SortMovies from "../sortMovies/SortMovies.tsx";
import "./GenreMovies.css";
import {movieSliceActions} from "../../redus/slices/movieSlice.ts";
import {useSortMovies} from "../../redus/hook/useSortMovies.tsx";
import MoviesList from "../moviesList/MoviesList.tsx";

const GenreMovies = () => {
    // отримаю параметри запиту з URL
    const [query] = useSearchParams({page: "1"});

    // Отримую параметри запиту з URL та встановлюю сторінку 1 за замовчуванням..
    const currentPage = Number(query.get("page") || 1);

    // Отримую ID жанру з адреси.
    const {id} = useParams();

    // Отримую список жанрів та стани їх завантаження.
    const {genres, loading: genresLoading, error: genresError} =
        useAppSelector(state => state.genreStoreSlice);

    // Отримую фільми вибраного жанру з Redux Store.
    const {movies, totalPages, loading, error} =
        useAppSelector(state => state.movieStoreSlice);

    // Створюю dispatch для відправлення дій.
    const dispatch = useAppDispatch();

    // Знаходжу назву вибраного жанру за його ID.
    const currentGenre = genres.find(
        genre => genre.id === Number(id)
    );

    // Завантажую фільми при зміні жанру або сторінки.
    useEffect(() => {
        if (id) {
            // Передаю номер сторінки та ID жанру.
            dispatch(movieSliceActions.loadMovies({
                page: currentPage,
                genreId: Number(id)
            }));
        }
    }, [id, currentPage, dispatch]);

    // Використовую спільний хук для сортування.
    const {sortedMovies, sort, onToggleSort, onSortChange} = useSortMovies(movies);

    // Створюю змінну для збереження заголовка сторінки.
    let genreTitle: string;
   // Перевіряю, чи завантажуються жанри.
    if (genresLoading) {
        // Записую повідомлення про завантаження.
        genreTitle = "Loading genre...";
    } else if (currentGenre) {
        // Записую назву знайденого жанру та додаю слово Movies.
        genreTitle = currentGenre.name + " Movies";
    } else {
        // Записую заголовок за замовчуванням, якщо то жанр не знайдено.
        genreTitle = "Movies by genre";
    }


    return (
        <div>
            <div className="sort-container">
                {/* Відображаю компонент SortMovies та передаю йому три props для керування сортуванням. */}
                <SortMovies sort={sort} onToggleSort={onToggleSort} onSortChange={onSortChange}/>
            </div>

            <h2 className="genre-title"> {genreTitle} </h2>

            {/* Повідомляю про помилку завантаження жанрів. */}
            {
                genresError && <p className="error-message"> {genresError} </p>
            }

            {/* Передаю отримані з Redux фільми. */}
            <MoviesList movies={sortedMovies} loading={loading} error={error}/>

            {
                !loading && !error && totalPages > 0 &&
                <PaginationComponent totalPages={totalPages}/>
            }

        </div>
    );
};

export default GenreMovies;

