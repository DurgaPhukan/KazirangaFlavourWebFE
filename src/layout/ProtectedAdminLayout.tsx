import { ProtectedRoute } from '@/components/common';
import AdminLayout from './AdminLayout';

export default function ProtectedAdminLayout() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminLayout />
    </ProtectedRoute>
  );
}
