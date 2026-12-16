import {useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";
import PaginationComponent from "../../paginations/PaginationComponent.tsx";
import MoviesListCard from "../moviesListCard/MoviesListCard.tsx";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../../redus/hook/useAppDispatch.tsx";
import {movieSliceActions} from "../../redus/slices/movieSlice.ts";
import SortMovies from "../sortMovies/SortMovies.tsx";
import './MoviesList..css'

export const MoviesList = () => {

    //Отримую параметри запиту з URL
    const [query] = useSearchParams({page:'1'});

    // Отримую номер поточної сторінки з URL та перетворюю його на число..
    const currentPage = Number(query.get('page') || 1);

    //отримаю загальну кількість сторінок, щоб користувач не міг перейти за межі доступних сторінок.
    const totalPages = useAppSelector(state => state.movieStoreSlice.totalPages);

    // отримаю масив фільмів із Redux для відображення.
    const movies = useAppSelector(state => state.movieStoreSlice.movies);

    //  Створюю типізований dispatch, за допомогою якого відправляю дії (actions) до Redux Store.
    const dispatch = useAppDispatch();

    // Зберігаю вибраний напрямок сортування
    const [sortOrderMovies, setSortOrderMovies] = useState<string>("");

    // Зберігаю напрямок сортування фільмів: desc, asc або початковий порядок.
    const [sort, setSort] = useState<boolean>(false);

    // При зміні номера сторінки завантажую відповідні фільми через Redux
    useEffect(() => {
        dispatch(movieSliceActions.loadMovies(currentPage))
    }, [currentPage]);

    // Створюю копію масиву фільмів для сортування для того, щоб не змінювати початковий масив у Redux.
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

            <div className="sort-container">

                {/* Відображаю компонент SortMovies та передаю йому три props для керування сортуванням. */}
                <SortMovies

                    // Передаю поточний стан меню сортування:
                    // false — меню закрите, true — меню відкрите.
                    sort={sort}

                    // Передаю функцію, яка змінює стан меню на протилежний:
                    // якщо меню закрите — відкриває його, якщо відкрите — закриває.
                    onToggleSort={() => setSort(!sort)}

                    // Передаю функцію, яка отримує вибраний напрямок сортування.
                    onSortChange={(order) => {

                        // Зберігаю вибраний напрямок сортування у стані sortOrderMovies.
                        setSortOrderMovies(order);

                        // Закриваю меню після вибору напрямку сортування.
                        setSort(false);
                    }}
                />

            </div>

            <div className="movies-grid" >
                {/* Перебираю масив відсортованих фільмів та для кожного створюю картку MoviesListCard.
                     Передаю унікальний ID фільму як key та об'єкт фільму через prop movie. */}
                 {
                    sortedMovies.map((movie) =>
                         <MoviesListCard key={movie.id} movie={movie}/>
                    )
                 }
            </div>

            <div className="pagination-container">

                {/* Відображаю компонент PaginationComponent та передаю йому через prop totalPages
                   загальну кількість сторінок, отриману з Redux Store. */}
            <PaginationComponent totalPages={totalPages}/>

            </div>

        </div>
    );
};

export default MoviesList;

