import {useState} from "react";
import type {IMovie} from "../../models/IMovie.ts";

// Створюю власний хук для сортування фільмів та отримую масив фільмів через параметр movies.
export const useSortMovies = (movies: IMovie[]) => {

    // Зберігаю вибраний напрямок сортування.
    const [sortOrderMovies, setSortOrderMovies] = useState<string>("");

    // Зберігаю стан відкриття меню сортування.
    const [sort, setSort] = useState<boolean>(false);

    // Створюю копію масиву,щоб не змінювати початкові дані.
    const sortedMovies = [...movies].sort((a, b) => {
        // Сортую від більшого рейтингу до меншого.
        if (sortOrderMovies === "desc") {
            return b.vote_average - a.vote_average;
        }
        // Сортую від меншого рейтингу до більшого.
        if (sortOrderMovies === "asc") {
            return a.vote_average - b.vote_average;
        }
        // Якщо сортування не вибрано,залишаю початковий порядок.
        return 0;
    });

    // Створюю функцію відкриття та закриття меню.
    const onToggleSort = () => {
        setSort(!sort);
    };

    // Створюю функцію вибору напрямку сортування.
    const onSortChange = (order: string) => {
        setSortOrderMovies(order);
        // Закриваю меню після вибору.
        setSort(false);
    };

    // Повертаю дані та функції, які використовую в компонентах.
    return {sortedMovies, sort, onToggleSort, onSortChange};
};
