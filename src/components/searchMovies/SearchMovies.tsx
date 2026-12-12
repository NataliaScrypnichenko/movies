import {useSearchParams} from "react-router-dom";
import {useEffect} from "react";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../../redus/hook/useAppDispatch.tsx";
import {searchSliceActions} from "../../redus/slices/searchSlise.ts";
import SearchMovie from "./SearchMovie.tsx";
import PaginationComponent from "../../paginations/PaginationComponent.tsx";

const SearchMovies = () => {

    // Отримую параметри пошуку з URL
    const [searchParams] = useSearchParams();

    // Отримую пошуковий запит-слово
    const query = searchParams.get("query") || "";

    // Отримую номер сторінки з URL
    const currentPage = Number(searchParams.get("page") || 1);

    // Отримую кількість сторінок із Redux
    const totalPages = useAppSelector(state =>
        state.searchStoreSlice.totalPages);

    // Отримаю знайдені фільми з Redux
    const movies = useAppSelector(state =>
        state.searchStoreSlice.movies);

    // Створюю dispatch для відправлення дій до Redux Store.
    const dispatch = useAppDispatch();

    // Виконую пошук, коли змінюється запит або сторінка
    useEffect(() => {

        // Якщо пошукового запиту немає, очищаємо результати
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

    return (
        <div>

            <SearchMovie movies={movies}/>

            <PaginationComponent totalPages={totalPages}/>

        </div>
    );
};

export default SearchMovies;
