import {useDispatch} from "react-redux";
import {store} from "../store/store.ts";


// Створюю власний типізований хук useAppDispatch,
// який базується на стандартному хуку useDispatch-то бто він відправляє дії в store
// Він автоматично використовує тип dispatch із мого Redux Store.
// то б то у компонентах використовую useAppDispatch замість стандартного useDispatch, щоб не повторювати типізацію.
export const useAppDispatch =
    useDispatch.withTypes<typeof store.dispatch>();

