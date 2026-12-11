//Показує рейтинг фільму у вигляді зірок.
import type {FC} from "react";

type PropsTypeMovieRating = {
    vote_average: number | null;
};

const StarsRating: FC<PropsTypeMovieRating> = ({vote_average}) => {

    let starsCount;

    if (vote_average === null) {
        starsCount = 0;
    } else {
        starsCount = Math.round(vote_average / 2);
    }

    return (
        <div>

            {
                //створюю масив зірок.перебираю масив з 5 чисел створюю 5 елементів
                [1, 2, 3, 4, 5].map((star, index) => (
                    <span key={star}>
                        {/*//якщо index менший за кількість зірок — показуємо заповнену ★
                        інакше — порожню ☆
                        */}
                        {index < starsCount ? "★" : "☆"}
                    </span>
                ))
            }
        </div>
    );
};

export default StarsRating;
