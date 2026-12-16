import './App.css'
import {Outlet} from "react-router-dom";
import Header from "./components/header/Header.tsx";

// Створила кореневий функціональний компонент App, який визначає загальну структуру сторінок проєкту.
function App() {

  return (
      <>
          {/*Відображаю Header, який присутній на кожній сторінці проєкту*/}
          <Header/>
          {/*Відображаю компонент відповідно до поточного дочірнього маршруту.*/}
         <Outlet/>
      </>
  )
}

export default App;


