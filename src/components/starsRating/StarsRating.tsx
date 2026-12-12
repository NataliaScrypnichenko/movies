//Показує рейтинг фільму у вигляді зірок.
import type {FC} from "react";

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
        <div>
            {
                //створюю масив зірок.перебираю масив з 5 чисел створюю 5 елементів
                [1, 2, 3, 4, 5].map((star, index) => (
                    <span key={star}>
                        {/* якщо index менший за кількість зірок — показуємо заповнену ★, інакше — порожню ☆   */}
                        {index < starsCount ? "★" : "☆"}
                    </span>
                ))
            }
        </div>
    );
};

export default StarsRating;
