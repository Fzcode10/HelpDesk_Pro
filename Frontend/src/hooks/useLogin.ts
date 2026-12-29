import axios from 'axios';
import {useState} from 'react'

// interface LoginCredententials {
//     token: string;
//     user : {
//         name: string;
//         email: string;
//     }
// }

export const useLogin = () => {
    const[error, setError] = useState<null | String>(null);
    const[isLoading, setIsLoading] = useState(false);

    const login = async ({email, password}:{email: string, password : string}) => {
        setError(null);
        setIsLoading(true);
        
        try{
            const res = await axios.post("/auth/login", {
                email, password
            })

            const {token} = res.data;
            localStorage.setItem("token", token);

            return res.data;

        }catch(error : unknown) {
            const message = "Login failed please try again";
            setError(message);
            return null;
        }finally{
            setIsLoading(false);
        }
    };

    return {login, error, isLoading};
}