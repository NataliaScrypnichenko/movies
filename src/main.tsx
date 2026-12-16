import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider} from "react-router-dom";
import {routes} from "./routers/routes.tsx";
import {Provider} from "react-redux";
import {store} from "./redus/store/store.ts";

// За допомогою createRoot знаходжу HTML-елемент з id="root",
// у якому буде відображатися весь React-застосунок
createRoot(document.getElementById('root')!).render(

         //Provider підключає Redux Store і робить його доступним для всіх дочірніх компонентів
         // Підключає Redux Store до React-застосунку.
         // Лівий store — це назва властивості компонента Provider.
         // Правий store — це змінна, яку імпортувала з файлу store.ts
    <Provider store={store}>

            {/*// RouterProvider підключає маршрути, за якими відбувається перехід між сторінками
             він отримує інформацію про всі маршрути та визначає,
             який компонент потрібно показати користувачу залежно від адреси сторінки
             router зліва — назва властивості компонента RouterProvider.
             routes справа — змінна, яку імпортую з файлу routes.tsx.*/}
               <RouterProvider router={routes}/>

           </Provider>
    );
