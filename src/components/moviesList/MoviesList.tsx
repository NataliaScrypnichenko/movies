import {useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";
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

    // Зберігаю вибраний напрямок сортування
    const [sortOrderMovies, setSortOrderMovies] = useState<string>(" ");

    // Зберігаю стан відкриття списку сортування
    const [sort, setSort] = useState<boolean>(false);

    // Завантажую фільми відповідно до номера сторінки
    useEffect(() => {
        dispatch(movieSliceActions.loadMovies(currentPage))

    }, [currentPage]);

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
        <div>

            <div>

                {/* Кнопка відкриття та закриття списку */}
                <button onClick={() => setSort(!sort)}>
                    Sort
                </button>

                {/* Показую варіанти сортування, якщо список відкритий */}
                {
                    sort &&
                    <div>

                        <button onClick={() => {
                            setSortOrderMovies("desc");
                            setSort(false);
                        }}>
                            Rating ↓
                        </button>

                        <button onClick={() => {
                            setSortOrderMovies("asc");
                            setSort(false);
                        }}>
                            Rating ↑
                        </button>

                    </div>
                }

            </div>

            {
                sortedMovies.map((movie) =>
                    <MoviesListCard key={movie.id} movie={movie}/>
                )
            }

            <PaginationComponent totalPages={totalPages}/>

        </div>
    );
};

export default MoviesList;
