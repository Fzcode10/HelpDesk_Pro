import axios from "axios";
import { useState } from "react"

export const useSignup = () => {
    const[error, setError] = useState<null | string>(null);
    const[loading, setLoading] = useState<boolean>(false);

    const signup = async ({name, email, password} : {name: string, email: string, password: string}) => {
        setLoading(true);
        setError(null);

        try{
            
            const response = await axios.post("/api/signup", {
                name, email, password
            })

            return response.data;
        }catch(error){
            const messsage = "Signup failed try again";
            setError(messsage);
            return null;
        }finally{
            setLoading(false);
        }
    };

    return {signup, error, loading};
}