import { RoleLayout } from './RoleLayout';
import { customerNavigation } from '../navigation/customerNavigation';

export function CustomerLayout() {
  return (
    <RoleLayout
      portalLabel="Customer Portal"
      sections={customerNavigation}
      profilePath="/customer/profile"
    />
  );
}
