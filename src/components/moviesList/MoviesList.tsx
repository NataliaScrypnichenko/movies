import {useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";
import type {IGenre} from "../../models/IGenre.ts";
import {getGenresMovie} from "../../services/api.service.tsx";
import PaginationComponent from "../../paginations/PaginationComponent.tsx";
import MoviesListCard from "../moviesListCard/MoviesListCard.tsx";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../../redus/hook/useAppDispatch.tsx";
import {movieSliceActions} from "../../redus/slices/movieSlice.ts";

export const MoviesList = () => {

    // Отримую параметри сторінки з URL
    const [query] = useSearchParams({page:'1'});

    // Отримую номер поточної сторінки з URL
    const currentPage = Number(query.get('page') || 1);

    //отримаю загальну кількість сторінок, щоб користувач не міг перейти за межі доступних сторінок.
    const totalPages = useAppSelector(state => state.movieStoreSlice.totalPages);

    // отримаю масив фільмів із Redux
    const movies = useAppSelector(state => state.movieStoreSlice.movies);

    // За допомогою useAppDispatch отримую функцію dispatch.
    // Вона дозволяє відправляти звичайні та асинхронні дії до Redux Store.
    const dispatch = useAppDispatch();

    // Зберігаю масив жанрів
    const [genres, setGenres] = useState<IGenre[]>([]);

    // Зберігаю вибраний напрямок сортування
    const [sortOrderMovies, setSortOrderMovies] = useState<string>(" ");

    // Зберігаю стан відкриття списку сортування
    const [showSort, setShowSort] = useState<boolean>(false);

    // Завантажую фільми відповідно до номера сторінки
    useEffect(() => {
        dispatch(movieSliceActions.loadMovies(currentPage))

    }, [currentPage]);

    // Завантажую жанри фільмів
    useEffect(() => {
        getGenresMovie().then(value => {
            setGenres(value.genres);
        });
    }, []);

    // Створюю копію масиву фільмів для сортування
    const sortedMovies = [...movies].sort((a, b) => {

        // Сортую від більшого рейтингу до меншого
        if (sortOrderMovies === 'desc') {
            return b.vote_average - a.vote_average;
        }

        // Сортую від меншого рейтингу до більшого
        if (sortOrderMovies === 'asc') {
            return a.vote_average - b.vote_average;
        }

        // Якщо сортування не вибрано, залишаю початковий порядок
        return 0;
    });

    return (
        <div className="movies-list">

            <div className="sort-buttons">

                {/* Кнопка відкриття та закриття списку */}
                <button onClick={() => setShowSort(!showSort)}>
                    Sort
                </button>

                {/* Показую варіанти сортування, якщо список відкритий */}
                {
                    showSort &&
                    <div className="sort-options">

                        <button onClick={() => {
                            setSortOrderMovies("desc");
                            setShowSort(false);
                        }}>
                            Rating ↓
                        </button>

                        <button onClick={() => {
                            setSortOrderMovies("asc");
                            setShowSort(false);
                        }}>
                            Rating ↑
                        </button>

                    </div>
                }

            </div>

            {
                sortedMovies.map((movie) =>
                    <MoviesListCard
                        key={movie.id}
                        movie={movie}
                        genres={genres}
                    />
                )
            }

            <PaginationComponent totalPages={totalPages}/>

        </div>
    );
};

export default MoviesList;
