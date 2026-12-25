import './MoviesList..css'
import type {IMovie} from "../../models/IMovie.ts";
import MoviesListCard from "../moviesListCard/MoviesListCard.tsx";

//створюю властивості які отримає компонент
type PropsType= {
    movies: IMovie[];
    loading: boolean;
    error: string | null;
};

export const MoviesList = ({movies,loading, error}:PropsType) => {
    //показую повідомлення про запуск,якщо запит ще виконується
    if (loading) {
        return (
            <p className="loading-message">
                Loading movies...
            </p>
        );
    };
    // показую повідомлення якщо запит завершився помилкою,
    if (error) {
        return (
            <p className="error-message" role="alert">
                {error}
            </p>
        );
    };
    // повідомляю,про те що фільми не знайдені.
    if (movies.length === 0) {
        return (
            <p className="empty-message">
                No movies found.
            </p>
        );
    };

    return (
        <div>
            <div className="sort-container">
                {
                    // Перебираю масив фільмів та створюю картку для кожного фільму.
                    movies.map(movie =>
                        <MoviesListCard key={movie.id} movie={movie}/>
                    )
                }
            </div>
        </div>
    );
};

export default MoviesList;
