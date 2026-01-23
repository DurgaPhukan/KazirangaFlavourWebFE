import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/common';

interface VendorVerificationCardProps {
  vendorName: string;
  businessName?: string;
  storeName?: string;
  status: 'pending' | 'approved' | 'rejected' | 'reviewing';
  documents?: string[];
  onApprove?: () => void;
  onReject?: () => void;
}

export const VendorVerificationCard: React.FC<VendorVerificationCardProps> = ({
  vendorName,
  businessName,
  storeName,
  status,
  documents = [],
  onApprove,
  onReject,
}) => {
  const displayName = businessName || storeName || 'Business';
  const statusColor = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    reviewing: 'bg-blue-100 text-blue-800',
  }[status];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{vendorName}</CardTitle>
            <p className="text-sm text-gray-600">{displayName}</p>
          </div>
          <Badge className={statusColor}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {documents.length > 0 && (
          <div>
            <h4 className="font-semibold text-sm mb-2">Documents</h4>
            <ul className="space-y-1">
              {documents.map((doc, idx) => (
                <li key={idx} className="text-sm text-gray-600">
                  • {doc}
                </li>
              ))}
            </ul>
          </div>
        )}
        {status === 'pending' && (
          <div className="flex gap-2 pt-4">
            {onApprove && (
              <Button variant="default" size="sm" onClick={onApprove}>
                Approve
              </Button>
            )}
            {onReject && (
              <Button variant="destructive" size="sm" onClick={onReject}>
                Reject
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default VendorVerificationCard;
