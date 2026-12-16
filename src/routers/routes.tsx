import {createBrowserRouter} from "react-router-dom";
import App from "../App.tsx";
import MoviesPage from "../containers/MoviesPage.tsx";
import MovieDetailsPage from "../containers/MovieDetailsPage.tsx";
import GenreMoviesPage from "../containers/GenreMoviesPage.tsx";
import SearchPage from "../containers/SearchPage.tsx";

// Створила маршрутизатор і налаштувала маршрути для переходу між сторінками
 export const routes =createBrowserRouter([
     {
         path:"/",element:<App/>,children:[// головна сторінка
             {index:true,element:<MoviesPage/>},
             {path:'movie', element:<MoviesPage/>},// всі фільми
             {path:'movie/:id', element:<MovieDetailsPage />},// сторінка фільму детальна
             {path: 'genre/:id', element: <GenreMoviesPage/>},//сторінка жанрів
             {path:'search', element:<SearchPage/>}// сторінка пошуку
         ]
     },
]);

