import { ProtectedRoute } from '@/components/common';
import VendorLayout from './VendorLayout';

export default function ProtectedVendorLayout() {
  return (
    <ProtectedRoute requiredRole="vendor">
      <VendorLayout />
    </ProtectedRoute>
  );
}
