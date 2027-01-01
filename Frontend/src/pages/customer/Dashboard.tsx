import { useOutletContext } from 'react-router-dom';
import type { UserSummary } from '../../types';

export function Dashboard() {
  const user = useOutletContext<UserSummary>();

  return (
    <section className="p-4">
      {/* <h2>Welcome, {user.fullName}</h2>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p> */}
    </section>
  );
}