import {useEffect, useState} from "react";
import {useParams, useSearchParams} from "react-router-dom";
import type {IMovie} from "../../models/IMovie.ts";
import PaginationComponent from "../../paginations/PaginationComponent.tsx";
import {getMoviesByGenre} from "../../services/api.service.tsx";
import {useAppSelector} from "../../redus/hook/useAppSelector.tsx";
import {useAppDispatch} from "../../redus/hook/useAppDispatch.tsx";
import {genreSliceActions} from "../../redus/slices/genreSlice.ts";
import MoviesListCard from "../moviesListCard/MoviesListCard.tsx";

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

    return (
        <div>

            <h2>
                {currentGenre ? currentGenre.name + " Movies" : "Loading genre..."}
            </h2>

            <div>
                {
                    movies.map(movie => (<MoviesListCard key={movie.id} movie={movie}/>))
                }
            </div>

            <div>
                <PaginationComponent totalPages={totalPages}/>
            </div>

        </div>
    );
};

export default GenreMovies;
