//Маленьке коло з іменем користувача

import type {FC} from "react";

type PropsType = {
    username: string;
};

const UserInfo: FC<PropsType> = ({username}) => {
    return (
        <div>
            {username.charAt(0).toUpperCase()}
        </div>
    );
};

export default UserInfo;
