import {useNavigate, useSearchParams} from "react-router-dom";
import {useForm} from "react-hook-form";
import {joiResolver} from "@hookform/resolvers/joi";
import movieValidator from "../../validators/movie.validator.ts";
import UserInfo from "../userInfo/UserInfo.tsx";
import GenreBadge from "../genreBadge/GenreBadge.tsx";

// Описую властивості (props), які повинен отримати компонент.
interface IFromMovie {
    query: string;
};

const Header = () => {

     //Створюю функцію для переходу на іншу сторінку.
    const navigate = useNavigate();

    // Отримую параметри з адресного рядка браузера.
    const [searchParams] = useSearchParams();

     // Отримую пошукове слово з URL.
    const searchQuery = searchParams.get("query") || "";

    // Використовую хук для роботи з формою.
    const {register, handleSubmit, formState: {errors, isValid}} =
        useForm<IFromMovie>({
            mode: 'all', // Перевіряю введені дані під час введення.
            resolver: joiResolver(movieValidator), // Підключаю валідатор для перевірки введених даних
            defaultValues: {query: searchQuery} // Встановлюю початкове значення поля з URL.
        });

    // Створюю функцію для обробки пошукового запиту.
    const onSearchSubmit = (data: IFromMovie) => {

        /// Переводжу користувача на сторінку пошуку та передаю введене слово через URL.
        navigate(`/search?query=${encodeURIComponent(data.query)}`);
    };


    return (
        <div  className="header">
            <UserInfo username="Natalia"/>

            <h1>Discover Movies</h1>

            <div className="search-container">
                {/* Створюю форму пошуку та обробляю її відправлення. */}
                <form onSubmit={handleSubmit(onSearchSubmit)}>

                    {/* Реєструю поле введення пошукового слова. */}
                    <input type="text" placeholder="Search..." {...register("query")}/>

                    {/* Відображаю повідомлення, якщо введені дані неправильні. */}
                    {errors.query && <p>{errors.query.message}</p>}

                    {/* Створюю кнопку пошуку та блокую її, якщо форма не пройшла перевірку. */}
                    <button type="submit" disabled={!isValid}>
                        Search
                    </button>

                </form>

                <GenreBadge/>

            </div>
        </div>
    );
};

export default Header;
