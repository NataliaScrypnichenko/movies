import {useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";
import type {IGenre} from "../../models/IGenre.ts";
import {getGenresMovie } from "../../services/api.service.tsx";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../../redus/hook/useAppDispatch.tsx";
import {searchSliceActions} from "../../redus/slices/searchSlise.ts";
import SearchMovie from "./SearchMovie.tsx";
import PaginationComponent from "../../paginations/PaginationComponent.tsx";

const SearchMovies = () => {

    // Отримую параметри з URL
    const [searchParams] = useSearchParams();

    // Отримую пошуковий запит
    const query = searchParams.get("query") || "";

    // Отримую номер сторінки з URL
    const currentPage = Number(searchParams.get("page") || 1);

    // Отримую кількість сторінок із Redux
    const totalPages = useAppSelector(state => state.searchStoreSlice.totalPages);

    // Отримаю знайдені фільми з Redux
    const movies = useAppSelector(state => state.searchStoreSlice.movies);
    const dispatch = useAppDispatch();

    const [genres, setGenres] = useState<IGenre[]>([]);


    // Завантажую жанри один раз
    useEffect(() => {
        getGenresMovie().then(value => {
            setGenres(value.genres);
        });
    }, []);

    // Виконую пошук, коли змінюється запит або сторінка
    useEffect(() => {

        // Якщо пошукового запиту немає, очищаємо результати
        if (!query) {
            dispatch(searchSliceActions.clearSearch());
            return;
        }

        // Передаємо в thunk пошуковий запит і номер сторінки
        dispatch(searchSliceActions.loadSearch({
            query: query,
            page: currentPage
        }));

    }, [query, currentPage, dispatch]);

    return (
        <div>
            <SearchMovie movies={movies} genres={genres}/>

            <PaginationComponent totalPages={totalPages}/>
        </div>
    );
};

export default SearchMovies;
