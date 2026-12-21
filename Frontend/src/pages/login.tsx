import { useState } from "react"
import {UserRegistration} from "./signup"

export function Login() {

    const[username, setUsername] = useState<string>("");
    const[password, setPassword] = useState<string>("");
    const[isRegister, setIsRegister] = useState<boolean>(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        console.log(`Handle submit called with ${username} and ${password}`);
    }


    const forgetPass = () => {
        console.log("Forget Passward clicked");
    }

    const newUser = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsRegister(true);
        console.log(`new User Click : ${isRegister}`);
    }

    const oldUser = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsRegister(false);
    }

    return(
       <>
       <label htmlFor="">
                    <h1>HelpDesk Pro</h1>
                </label>

       {
        (isRegister) ? 
            <div>
                <UserRegistration/> 
                <button onClick={oldUser}>Old User</button>
            </div> :

        <div>
         <label htmlFor=""></label>
        <form onSubmit={handleSubmit} className="">
            <label htmlFor="">Username</label>
            <input 
            type="text" 
            name="username" 
            onChange={(e) => setUsername(e.target.value)} 
            placeholder="Enter your username"
            required
            className="border-2 border-black-500 rounded m-4 p-4"
            />

            <label htmlFor="">Password</label>
            <input
            type="password"
            name="password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="border-2 border-black-500 rounded m-4 p-4"
            />

            <button 
            type="submit"
            className="border-2 border-black-500 rounded m-4 p-1"
            >Submit</button>
        </form>

        <button 
        onClick={forgetPass}
        >Forget Password</button>

        <div 
        onClick={newUser}
        className="border-2 block"
        >New User</div>

        </div>
       }
       </>
    )
}