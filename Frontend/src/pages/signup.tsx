import { useState } from "react";


export function UserRegistration() {

    const[username, setUsername] = useState<string>("");
    const[email, setEmail] = useState<string>("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(`Sumit form with username: ${username} and email : ${email}`);
    }

    return(
        <>
            <div>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="">Full Name</label>
                    <input 
                    type="text" 
                    placeholder="Full Name"
                    required
                    max={30}
                    name="username"
                    onChange={(e) => setUsername(e.target.value)}
                    className="border-2 border-gray-500 py-4 m-4"
                    />

                    <label htmlFor="">Email</label>
                    <input 
                    type="email" 
                    required
                    placeholder="Email"
                    name="email"
                    onChangeCapture={(e) => setEmail(e.target.value)}
                    className="border-2 border-gray=500 py-4 m-4"
                    />


                    <button 
                    type="submit"
                    >Submit</button>
                </form>

            </div>
        </>
    )
}