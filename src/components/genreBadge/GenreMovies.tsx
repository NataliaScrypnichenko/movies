import {useEffect, useState} from "react";
import {useParams, useSearchParams} from "react-router-dom";
import type {IMovie} from "../../models/IMovie.ts";
import PaginationComponent from "../../paginations/PaginationComponent.tsx";
import {getMoviesByGenre} from "../../services/api.service.tsx";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../../redus/hook/useAppDispatch.tsx";
import {genreSliceActions} from "../../redus/slices/genreSlice.ts";
import MoviesListCard from "../moviesListCard/MoviesListCard.tsx";
import SortMovies from "../sortMovies/SortMovies.tsx";
import "./GenreMovies.css"

const GenreMovies = () => {
    // отримаю параметри запиту з URL
    const [query] = useSearchParams({page: "1"});

    // Отримую параметри запиту з URL та встановлюю сторінку 1 за замовчуванням..
    const currentPage = Number(query.get("page") || 1);

    // Отримую ID жанру з адреси.
    const {id} = useParams();

    // Отримую жанри зі сховища Redux.
    const genres = useAppSelector(
        state => state.genreStoreSlice.genres
    );

   // Створюю типізований dispatch, за допомогою якого відправляю дії (actions) до Redux Store.
    const dispatch = useAppDispatch();

    // Якщо жанрів у сховищі немає, завантажую їх.
    useEffect(() => {
        if (genres.length === 0) {
            dispatch(genreSliceActions.loadGenre());
        }
    }, [genres.length, dispatch]);

    // Створюю стан movie для збереження отриманої інформації про фільм.
    const [movies, setMovies] = useState<IMovie[]>([]);

    // Створюю стан для кількості сторінок цього жанру.
    const [totalPages, setTotalPages] = useState<number>(0);

    // Знаходжу назву жанру за ID з адреси.
    const currentGenre = genres.find(
        genre => genre.id === Number(id)
    );

    // Завантажую фільми відповідно до ID жанру та номера сторінки.
    useEffect(() => {

        if (id) {
            getMoviesByGenre(Number(id), currentPage)
                .then(value => {
                    setMovies(value.results);
                    setTotalPages(Math.min(value.total_pages, 500));
                })
                .catch(error => {
                    console.log("Error loading movies:", error);
                });
        }

    }, [id, currentPage]);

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
            <h2 className="genre-title" >
                {/* Перевіряю, чи знайдено поточний жанр за його, кщо жанр знайден  то відображаю його назву та слово Movies.
                  Якщо жанр ще не завантажено або не знайдено то відображаю повідомлення Loading genre... */}
                {currentGenre ? currentGenre.name + " Movies" : "Loading genre..."}
            </h2>

            <div className="movies-grid" >
                {/* Перебираю масив відсортованих фільмів та для кожного створюю картку MoviesListCard.
                     Передаю унікальний ID фільму як key та об'єкт фільму через prop movie. */}
                {
                    sortedMovies.map(movie => (<MoviesListCard key={movie.id} movie={movie}/>))
                }
            </div>

            <div className="pagination-container" >
                {/* Відображаю компонент PaginationComponent та передаю йому через prop totalPages
                   загальну кількість сторінок та отриману з Redux Store. */}
                <PaginationComponent totalPages={totalPages}/>
            </div>

        </div>
    );
};

export default GenreMovies;

