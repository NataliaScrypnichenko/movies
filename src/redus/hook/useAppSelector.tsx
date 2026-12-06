import {useSelector} from "react-redux";
import {store} from "../store/store.ts";


// Створюю власний типізований хук useAppSelector.
// за допомогою стандартному хуку useSelector,який дозволяє React-компоненту отримувати
// (читати) потрібні дані зі спільного сховища тобто читати дані
export const useAppSelector =

    // withTypes дозволяє створити типізовану версію стандартного useSelector.
    // typeof store.getState отримує тип функції, яка повертає весь стан Store.
    // ReturnType отримує тип значення, яке повертає ця функція.
    // У результаті TypeScript знає структуру всього Redux Store.
    useSelector.withTypes<ReturnType<typeof store.getState>>();
