import {useSearchParams} from "react-router-dom";
import { useEffect, useState} from "react";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../../redus/hook/useAppDispatch.tsx";
import {searchSliceActions} from "../../redus/slices/searchSlise.ts";
import SearchMovie from "./SearchMovie.tsx";
import PaginationComponent from "../../paginations/PaginationComponent.tsx";
import SortMovies from "../sortMovies/SortMovies.tsx";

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

    // Зберігаю вибраний напрямок сортування
    const [sortOrderMovies, setSortOrderMovies] = useState<string>("");

    // Зберігаю напрямок сортування фільмів: desc, asc або початковий порядок.
    const [sort, setSort] = useState<boolean>(false);

    // Створюю копію масиву фільмів для сортування для того, щоб не змінювати початковий масив у Redux
        const sortedMovies = [...movies].sort((a, b) => {

            if (sortOrderMovies === "desc") {
                return b.vote_average - a.vote_average;
            }

            if (sortOrderMovies === "asc") {
                return a.vote_average - b.vote_average;
            }

            return 0;
        });


    return (
        <div>
                 <div className="sort-container">

                 <SortMovies
                     sort={sort}
                     onToggleSort={() => setSort(!sort)}
                     onSortChange={(order) => {
                    setSortOrderMovies(order);
                    setSort(false);
                }}
                 />
                 </div>

            <div className="movies-grid" >

            <SearchMovie movies={sortedMovies}/>

            </div>

            <div className="pagination-container" >

            <PaginationComponent totalPages={totalPages}/>

            </div>

        </div>
    );
};

export default SearchMovies;
