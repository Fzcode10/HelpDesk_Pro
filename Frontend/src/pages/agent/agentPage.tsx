import { useState } from "react";
import type { UserSummary } from "../../types";
import { useLogout } from "../../hooks/useLogout";
import {AgentLayout} from "../../layouts/AgentLayout";

export const AgentPage = () => {

    const {logout} = useLogout();

    const [user, setUser] = useState<UserSummary>({
        id: "1",
        fullName: "John Doe",
        email: "john.doe@example.com",
        role: "customer"
    });

    const handleLoguot = () => {
        logout();
    }


    return (
        <>
            <AgentLayout user={user} pageTitle="Agent Dashboard" onLogoutClick= {handleLoguot}>
                <div className="p-4">
                    <h2>Welcome, {user?.fullName}</h2>
                    <p>Email: {user?.email}</p>
                    <p>Role: {user?.role}</p>
                </div>
            </AgentLayout>
        </>
    )
}