import type {FC} from "react";
import './UserInfo.css'

// Описую властивості (props), які повинен отримати компонент.
type PropsType = {
    username: string;
};

//Я створюю компонент і отримую з props ім'я користувача.
const UserInfo: FC<PropsType> = ({username}) => {

    return (
        <div className="user-avatar" >
            {/*charAt(0) — отримує перший символ імені.toUpperCase() — перетворює його на велику літеру.*/}
            {
                username.charAt(0).toUpperCase()
            }

        </div>
    );
};

export default UserInfo;

