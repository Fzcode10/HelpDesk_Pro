import { RoleLayout } from './RoleLayout';
import { adminNavigation } from '../navigation/adminNavigation';

export function AdminLayout() {
  return (
    <RoleLayout
      portalLabel="Admin Console"
      sections={adminNavigation}
      notificationPath="/admin/notifications"
      settingsPath="/admin/settings"
    />
  );
}
