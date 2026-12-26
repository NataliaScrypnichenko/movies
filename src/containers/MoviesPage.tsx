
// Створюю головний контейнер сторінки фільмів.
import {useSearchParams} from "react-router-dom";
import {useAppSelector} from "../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../redus/hook/useAppDispatch.tsx";
import {useEffect} from "react";
import {movieSliceActions} from "../redus/slices/movieSlice.ts";
import {useSortMovies} from "../redus/hook/useSortMovies.tsx";
import SortMovies from "../components/sortMovies/SortMovies.tsx";
import MoviesList from "../components/moviesList/MoviesList.tsx";
import PaginationComponent from "../paginations/PaginationComponent.tsx";

const MoviesPage = () => {

    // Отримую параметри з URL.
    const [query] = useSearchParams({page: "1"});

    // Отримую номер поточної сторінки.
    const currentPage = Number(query.get("page") || 1);

    // Отримую фільми, кількість сторінок та стани завантаження і помилки з Redux.
    const {movies, totalPages, loading, error} = useAppSelector(state => state.movieStoreSlice);

    // Створюю dispatch для відправлення дій у Redux.
    const dispatch = useAppDispatch();

    // Завантажую фільми при зміні номера сторінки.
    useEffect(() => {
        dispatch(movieSliceActions.loadMovies({
            page: currentPage
        }));

    }, [currentPage, dispatch]);

    // Використовую хук useSortMovies для сортування фільмів.
    const {sortedMovies, sort, onToggleSort, onSortChange} = useSortMovies(movies);

    return (
        <div>

            {/* Відображаю кнопки сортування. */}
            <SortMovies sort={sort} onToggleSort={onToggleSort} onSortChange={onSortChange}/>

            {/* Передаю фільми та стани запиту в MoviesList. */}
            <MoviesList movies={sortedMovies} loading={loading} error={error}/>

            {/* Показую пагінацію після успішного завантаження. */}
            {
                !loading && !error && totalPages > 0 &&
                <PaginationComponent totalPages={totalPages}/>
            }

        </div>
    );
};

export default MoviesPage;
