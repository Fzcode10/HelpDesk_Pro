import axios from 'axios';
import type { UserRole, UserSummary } from '../types';

const userRoles: UserRole[] = ['customer', 'agent', 'manager', 'admin'];

function isUserRole(value: unknown): value is UserRole {
  return userRoles.some((role) => role === value);
}

function isUserSummary(value: unknown): value is UserSummary {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const user = value as Record<string, unknown>;
  return (
    typeof user.id === 'string' &&
    typeof user.fullName === 'string' &&
    typeof user.email === 'string' &&
    isUserRole(user.role)
  );
}

export async function fetchCurrentUser(
  token: string,
  email: string
): Promise<UserSummary> {
  const response = await axios.get<unknown>('/api/user', {
    headers: {
      email,
      Authorization: `Bearer ${token}`,
    },
  });

  if (!isUserSummary(response.data)) {
    throw new Error('The user profile response was invalid.');
  }

  return response.data;
}

export function getRoleHomePath(role: UserRole): string {
  return `/${role}/dashboard`;
}
