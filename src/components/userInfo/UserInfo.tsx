import type {FC} from "react";
import './UserInfo.css'

// Описую властивості (props), які повинен отримати компонент.
type PropsType = {
    username: string;
};

//Я створюю компонент і отримую з props ім'я користувача.
const UserInfo: FC<PropsType> = ({username}) => {

    return (
        <div className="user-info" >
            {/*charAt(0) — отримує перший символ імені.toUpperCase() — перетворює його на велику літеру.*/}
           <div className="user-avatar">
              {
                username.charAt(0).toUpperCase()
              }
           </div>
            {/* Відображаю повне ім'я користувача. */}
            <span className="user-name">
                {username}
            </span>
        </div>
    );
};

export default UserInfo;

