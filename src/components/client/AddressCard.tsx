import React from 'react';
import { FiHome, FiBriefcase, FiMapPin, FiEdit2, FiTrash2, FiCheck } from 'react-icons/fi';
import { Button } from '@/components/common/Button';
import type { Address } from '@/types';

interface AddressCardProps {
  address: Address;
  isSelected?: boolean;
  onSelect?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  selectable?: boolean;
  showActions?: boolean;
}

const AddressCard: React.FC<AddressCardProps> = ({
  address,
  isSelected = false,
  onSelect,
  onEdit,
  onDelete,
  selectable = false,
  showActions = false,
}) => {
  const getTypeIcon = () => {
    switch (address.type) {
      case 'home':
        return <FiHome className="w-5 h-5" />;
      case 'office':
        return <FiBriefcase className="w-5 h-5" />;
      default:
        return <FiMapPin className="w-5 h-5" />;
    }
  };

  return (
    <div
      className={`relative border-2 rounded-lg transition-all duration-200 ${
        isSelected
          ? 'border-primary bg-primary/5 shadow-md'
          : 'border-border bg-card hover:border-primary/40'
      }`}
    >
      {/* Card Content */}
      <div className="p-5">
        {/* Header with Type Badge */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-lg ${
              isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'
            }`}>
              {getTypeIcon()}
            </div>
            <div>
              <h4 className="font-semibold text-base capitalize flex items-center gap-2">
                {address.type}
                {address.isDefault && (
                  <span className="px-2 py-0.5 text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded">
                    Default
                  </span>
                )}
              </h4>
            </div>
          </div>

          {/* Actions (Edit/Delete) */}
          {showActions && (
            <div className="flex gap-1">
              {onEdit && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit();
                  }}
                  className="p-2 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label="Edit address"
                >
                  <FiEdit2 className="w-4 h-4" />
                </button>
              )}
              {onDelete && !address.isDefault && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                  }}
                  className="p-2 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                  aria-label="Delete address"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Address Details */}
        <div className="space-y-2 text-sm">
          <p className="font-semibold text-foreground">{address.name}</p>
          <p className="text-muted-foreground">{address.phoneNumber}</p>
          <div className="pt-1 text-muted-foreground leading-relaxed">
            <p>{address.addressLine1}</p>
            {address.addressLine2 && <p>{address.addressLine2}</p>}
            {address.landmark && <p className="text-primary/70">Near: {address.landmark}</p>}
            <p className="pt-1">
              {address.city}, {address.state} - {address.postalCode}
            </p>
            {address.country && address.country !== 'India' && (
              <p className="font-medium">{address.country}</p>
            )}
          </div>
        </div>
      </div>

      {/* Action Footer - Only show for selectable addresses */}
      {selectable && onSelect && (
        <div className={`border-t ${isSelected ? 'border-primary/20' : 'border-border'} p-4`}>
          <Button
            onClick={onSelect}
            variant={isSelected ? 'default' : 'outline'}
            className="w-full"
            size="sm"
          >
            {isSelected ? (
              <>
                <FiCheck className="w-4 h-4 mr-2" />
                Delivering Here
              </>
            ) : (
              'Deliver Here'
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

export default AddressCard;
