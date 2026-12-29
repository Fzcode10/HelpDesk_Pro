import { useState } from 'react';
import type { UserSummary } from '../../types';
import axios from 'axios';
import { CustomerLayout } from '../../layouts';
import { useLogout } from '../../hooks/useLogout';

interface Ticket {  // At time of backend development add details like status, ticketid, createdAt, updatedAt, SLA Due, source, Assignment Team, Assigned Agent, Priority, Impact, Request Type, Product, Description, Attachments, Preferred Contact Method
    subject: string;
    requestTypeId: string;
    productId?: string;
    description: string;
    attachments?: File[];
    impact?: 'low' | 'medium' | 'high';
    preferredContactMethod?: 'email' | 'phone';
}

export function CustomerPage() {

    const { logout } = useLogout();

    const [user, setUser] = useState<UserSummary>({
        id: "1",
        fullName: "John Doe",
        email: "john.doe@example.com",
        role: "customer"
    });

    const[error, setError] = useState<string | null>(null);

    const [token, setToken] = useState<string>('');

    const [myTickets, setMyTickets] = useState([]);

    const fetchUserData = async ({ email, token }: { email: string, token: string }) => {
        try {
            const response = await axios.get(`/api/user`, {
                headers: {
                    email:email,
                    Authorization: `Bearer ${token}`
                }
            });
            setUser(response.data);
        }catch(error){
            console.log("error : ", error);
            setError('Failed to fetch user data. Please try again later.');
        }
    }

    const handleLoguot = () => {
        logout();
    }

    const myTicket = async () => {

        try {
            setToken(localStorage.getItem('token') || '');

            const fetchTickets = await axios.get(`/api/tickets`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setMyTickets(fetchTickets.data);
        } catch (error) {
            console.log("error : ", error);
            setError('Failed to fetch tickets. Please try again later.');
        }

    }

    const createTicket = async ()  => {
        try{
            const newTicket: Ticket = {
                subject: 'Sample Ticket',
                requestTypeId: '1',
                description: 'This is a sample ticket description.',
                impact: 'medium',
                preferredContactMethod: 'email'
            };

            const createTicketResponse = await axios.post(`/api/tickets`, newTicket, {
                headers: {
                    email: user.email,
                    ticket: JSON.stringify(newTicket),
                    Authorization: `Bearer ${token}`
                }
            });

            console.log('Ticket created successfully:', createTicketResponse.data);
        }catch(error){
            console.log("error : ", error);
            setError('Failed to create ticket. Please try again later.');
        }
    }
 
    return (
        <>
            <CustomerLayout user={user} pageTitle="Customer Dashboard" onLogoutClick={handleLoguot}>
                <div className="p-4">
                    <h2>Welcome, {user?.fullName}</h2>
                    <p>Email: {user?.email}</p>
                    <p>Role: {user?.role}</p>


                    {error && <p className="text-red-500">{error}</p>}

                </div>
            </CustomerLayout>
        </>
    );
}