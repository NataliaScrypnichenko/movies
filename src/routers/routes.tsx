import {createBrowserRouter} from "react-router-dom";
import App from "../App.tsx";
import MoviesPage from "../containers/MoviesPage.tsx";
import MovieDetailsPage from "../containers/MovieDetailsPage.tsx";
import GenreMoviesPage from "../containers/GenreMoviesPage.tsx";
import SearchPage from "../containers/SearchPage.tsx";


 export const routes =createBrowserRouter([
     {
         path:"/",element:<App/>,children:[
             {index:true,element:<MoviesPage/>},
             {path:'movie', element:<MoviesPage/>},//всі фільми в картках
             {path:'movie/:id', element:<MovieDetailsPage />},// пере ход на детальну інформацію про фільм
             {path: 'genre/:id', element: <GenreMoviesPage/>},
             {path:'search', element:<SearchPage/>}
         ]
     },
])
