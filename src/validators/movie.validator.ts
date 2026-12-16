import * as Joi from "joi";

// Створюю валідатор для перевірки назви фільму.
const movieValidator=Joi.object({

// Перевіряю, щоб поле було рядком, містило мінімум 2 дозволені символи та було обов'язковим.
    query : Joi.string().pattern(/^[a-zA-Z0-9\s'’-]{2,}$/).required().messages({

        // Повідомлення, якщо введені символи не відповідають заданому шаблону.
        "string.pattern.base": "Please enter a movie title using English",

        //// Повідомлення, якщо поле залишилося порожнім.
        "string.empty": "Movie title is required"
    }),

});
export default movieValidator;

