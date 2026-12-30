import { useState } from "react"

export const useLogout = () => {
    const[error, setError] = useState<string>("");
    const[isLoading, setIsLoading] = useState(false);

    const logout = () => {
        setError("");
        setIsLoading(true);
        
        try{
            console.log("Logging out...");
            localStorage.removeItem("token");
            localStorage.removeItem("email");
            setIsLoading(false);
            return;
        }catch(error){
            console.error("Logout error:", error);
            const message = "Logout failed";
            setError(message);
        }finally{
            setIsLoading(false);
        }
    }

    return {logout, error, isLoading};
}