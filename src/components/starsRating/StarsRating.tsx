import type {FC} from "react";
import "./StarsRating.css"

// Описую властивості (props), які отримує компонент
type PropsTypeMovieRating = {
    vote_average: number | null;
};

const StarsRating: FC<PropsTypeMovieRating> = ({vote_average}) => {
    //створюю змінну, у якій зберігатиму кількість заповнених зірок.
    let starsCount;
    // перевіряю рейтинг якщо відсутній, то встановлю 0 заповнених зірок
    if (vote_average === null) {
        starsCount = 0;
    } else {
        //ділю рейтинг на 2, тому що TMDB використовує шкалу від 0 до 10, а я показую 5 зірок.
        starsCount = Math.round(vote_average / 2);
    };

    return (
        <div className="stars-rating">

            {
                /// Створюю масив із 5 чисел та за допомогою map перебираю його,
                // створюючи 5 елементів span для відображення зірок.
                [1, 2, 3, 4, 5].map((star, index) => (
                    <span className="star" key={star}>
                        {/* якщо index менший за кількість зірок — показуємо заповнену зірку, інакше — порожню зірку */}
                        {index < starsCount ? "★" : "☆"}
                    </span>
                ))
            }

        </div>
    );
};

export default StarsRating;
