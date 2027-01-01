import axios from 'axios';
import { fetchCurrentUser } from './auth';
import type { UserSummary } from '../types';

export interface Ticket {
  subject: string;
  requestTypeId: string;
  productId?: string;
  description: string;
  attachments?: File[];
  impact?: 'low' | 'medium' | 'high';
  preferredContactMethod?: 'email' | 'phone';
}

export async function fetchCustomer(
  email: string,
  token: string
): Promise<UserSummary> {
  return fetchCurrentUser(token, email);
}

export async function fetchCustomerTickets(token: string): Promise<unknown> {
  const response = await axios.get('/api/tickets', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
}

export async function createCustomerTicket(
  email: string,
  token: string,
  ticket: Ticket
): Promise<unknown> {
  const response = await axios.post('/api/tickets', ticket, {
    headers: {
      email,
      ticket: JSON.stringify(ticket),
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
}
