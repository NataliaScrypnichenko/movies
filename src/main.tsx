    import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider} from "react-router-dom";
import {routes} from "./routers/routes.tsx";
    import {Provider} from "react-redux";
    import {store} from "./redus/store/store.ts";

createRoot(document.getElementById('root')!)
    .render(
        <Provider store={store}>

        <RouterProvider router={routes}/>

          </Provider>
    );
