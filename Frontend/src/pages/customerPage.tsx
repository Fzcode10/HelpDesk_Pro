import { useState } from 'react';
import type {UserSummary} from '../types';
import axios from 'axios';
import { CustomerLayout } from '../layouts';
import { useLogout } from '../hooks/useLogout';


export function CustomerPage() {

    const {logout} = useLogout();

    const [user, setUser] = useState<UserSummary>({
        id: "1",
        fullName: "John Doe",
        email: "john.doe@example.com",
        role: "customer"
    });

    const fetchUserData = async ({email, token}: {email: string, token: string}) => {
        try{
            const response = await axios.get(`/api/user`, {
                headers: {
                    email:email,
                    Authorization: `Bearer ${token}`
                }
            });
            setUser(response.data);
        }catch(error){
            console.log("error : ", error);
        }
    }

    const handleLoguot = () => {
        logout();
    }

    return (
        <>
            <CustomerLayout user={user} pageTitle="Customer Dashboard" onLogoutClick= {handleLoguot}>
                <div className="p-4">
                    <h2>Welcome, {user?.fullName}</h2>
                    <p>Email: {user?.email}</p>
                    <p>Role: {user?.role}</p>

                    
                </div>
            </CustomerLayout>
        </>
    );
}