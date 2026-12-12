import type {FC} from "react";

// вказую дані які повинні бути
type PropsType = {
    username: string;
};

//Я створюю компонент і отримую з props ім'я користувача.
const UserInfo: FC<PropsType> = ({username}) => {

    return (
        <div>
            {/*charAt(0) — отримує перший символ імені.toUpperCase() — перетворює його на велику літеру.*/}
            {username.charAt(0).toUpperCase()}

        </div>
    );
};

export default UserInfo;
