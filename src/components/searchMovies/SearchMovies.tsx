import {useSearchParams} from "react-router-dom";
import { useEffect} from "react";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../../redus/hook/useAppDispatch.tsx";
import {searchSliceActions} from "../../redus/slices/searchSlise.ts";
import SearchMovie from "./SearchMovie.tsx";
import PaginationComponent from "../../paginations/PaginationComponent.tsx";
import SortMovies from "../sortMovies/SortMovies.tsx";
import {useSortMovies} from "../../redus/hook/useSortMovies.tsx";
import MoviesList from "../moviesList/MoviesList.tsx";

const SearchMovies = () => {

    // Отримую параметри пошуку з URL
    const [searchParams] = useSearchParams();

    // Отримую пошуковий запит-слово
    const query =( searchParams.get("query") || "").trim();

    // Отримую номер сторінки з URL
    const currentPage = Number(searchParams.get("page") || 1);

    // Отримую результати пошуку та стани запиту з Redux.
        const {movies, totalPages, loading, error} =
            useAppSelector(state => state.searchStoreSlice);

    // Створюю dispatch для відправлення дій до Redux Store.
    const dispatch = useAppDispatch();

    // Виконую пошук, коли змінюється запит або сторінка
    useEffect(() => {

        // Якщо пошукового запиту немає, очищаю результа
        if (!query) {
            dispatch(searchSliceActions.clearSearch());
            return;
        }
        // Передаю пошукове слово та номер сторінки в асинхронну дію.
        dispatch(searchSliceActions.loadSearch({
            query: query,
            page: currentPage
        }));

    }, [query, currentPage, dispatch]);

    // Використовую хук useSortMovies для сортування.
    const {sortedMovies, sort, onToggleSort, onSortChange} = useSortMovies(movies);

    // Якщо пошукового слова немає, то пропоную користувачу ввести назву фільму.
    if (!query) {
        return (
            <p className="empty-message">
                Please enter a movie title.
            </p>
        );
    };

    return (
        <div>
                 <div className="sort-container">
                     <SortMovies sort={sort} onToggleSort={onToggleSort} onSortChange={onSortChange}/>
                 </div>

                <div className="movies-grid" >
                  <SearchMovie movies={sortedMovies}/>
                 </div>

                <MoviesList movies={sortedMovies} loading={loading} error={error}/>

                <div className="pagination-container" >
                   {
                    !loading && !error && totalPages > 0 &&
                    <PaginationComponent totalPages={totalPages}/>
                   }

                 </div>
        </div>
    );
};

export default SearchMovies;

