import { useLocation } from 'react-router-dom';
import { EmptyState } from '../components/ui/EmptyState';

export function UnavailablePage() {
  const location = useLocation();

  return (
    <EmptyState
      title="Page not available yet"
      description={`There is no screen configured for ${location.pathname}.`}
    />
  );
}
