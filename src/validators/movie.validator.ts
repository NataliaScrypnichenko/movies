import * as Joi from "joi";

// Створюю валідатор для перевірки назви фільму.
const movieValidator=Joi.object({

 // Перевіряю, щоб значення було рядком.Видаляю зайві пробіли на початку та в кінці та роблю поле обов'язковим.
   query: Joi.string().trim().required()
    .messages({

        // Повідомляю, якщо користувач не ввів назву фільму.
        "string.empty": "Movie title is required",

        "any.required": "Movie title is required"
    })

});
export default movieValidator;

