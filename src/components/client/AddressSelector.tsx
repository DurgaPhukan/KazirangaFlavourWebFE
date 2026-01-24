import React, { useState, useEffect } from 'react';
import { FiPlus } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import AddressCard from './AddressCard';
import AddressForm from './AddressForm';
import { Button } from '@/components/common/Button';
import { Loader } from '@/components/common';
import { userApi } from '@/services/api/userApi';
import { addToast } from '@/store/slices/toastSlice';
import type { Address } from '@/types';

interface AddressSelectorProps {
  selectedAddressId?: string;
  onSelectAddress: (address: Address) => void;
  title?: string;
}

const AddressSelector: React.FC<AddressSelectorProps> = ({
  selectedAddressId,
  onSelectAddress,
  title = 'Select Delivery Address',
}) => {
  const dispatch = useDispatch();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    try {
      setIsLoading(true);
      const data = await userApi.getAddresses();
      console.log('Loaded addresses:', data);
      setAddresses(data);
      
      // Auto-select default address if no address is selected
      if (!selectedAddressId && data.length > 0) {
        const defaultAddr = data.find(addr => addr.isDefault) || data[0];
        onSelectAddress(defaultAddr);
      }
    } catch (error) {
      console.error('Failed to load addresses:', error);
      dispatch(addToast({
        type: 'error',
        message: 'Failed to load addresses. Please try again.',
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddAddress = async (addressData: Omit<Address, 'id' | 'userId'>) => {
    try {
      setIsSaving(true);
      const newAddress = await userApi.addAddress(addressData);
      
      console.log('New address received:', newAddress);
      
      if (!newAddress || !newAddress.id) {
        throw new Error('Invalid address data received from server');
      }
      
      setAddresses(prev => [...prev, newAddress]);
      setShowForm(false);
      onSelectAddress(newAddress);
      
      dispatch(addToast({
        type: 'success',
        message: 'Address added successfully!',
      }));
    } catch (error: any) {
      console.error('Failed to add address:', error);
      dispatch(addToast({
        type: 'error',
        message: error.message || 'Failed to add address. Please try again.',
      }));
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdateAddress = async (addressData: Omit<Address, 'id' | 'userId'>) => {
    if (!editingAddress?.id) return;
    
    try {
      setIsSaving(true);
      const updated = await userApi.updateAddress(editingAddress.id, addressData);
      setAddresses(prev =>
        prev.map(addr => (addr.id === updated.id ? updated : addr))
      );
      setEditingAddress(null);
      setShowForm(false);
      
      if (selectedAddressId === updated.id) {
        onSelectAddress(updated);
      }
      
      dispatch(addToast({
        type: 'success',
        message: 'Address updated successfully!',
      }));
    } catch (error: any) {
      console.error('Failed to update address:', error);
      dispatch(addToast({
        type: 'error',
        message: error.message || 'Failed to update address. Please try again.',
      }));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAddress = async (id: string | undefined) => {
    if (!id) {
      dispatch(addToast({
        type: 'error',
        message: 'Invalid address ID',
      }));
      return;
    }

    if (!confirm('Are you sure you want to delete this address?')) return;

    try {
      await userApi.deleteAddress(id);
      const remainingAddresses = addresses.filter(addr => addr.id !== id);
      setAddresses(remainingAddresses);
      
      // If deleted address was selected, select another one
      if (selectedAddressId === id && remainingAddresses.length > 0) {
        const nextAddress = remainingAddresses.find(addr => addr.isDefault) || remainingAddresses[0];
        onSelectAddress(nextAddress);
      }
      
      dispatch(addToast({
        type: 'success',
        message: 'Address deleted successfully!',
      }));
    } catch (error: any) {
      console.error('Failed to delete address:', error);
      dispatch(addToast({
        type: 'error',
        message: error.message || 'Failed to delete address. Please try again.',
      }));
    }
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingAddress(null);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader />
      </div>
    );
  }

  if (showForm) {
    return (
      <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
        <h3 className="text-xl font-bold mb-5">
          {editingAddress ? 'Edit Address' : 'Add New Address'}
        </h3>
        <AddressForm
          address={editingAddress || undefined}
          onSubmit={editingAddress ? handleUpdateAddress : handleAddAddress}
          onCancel={handleCancelForm}
          isLoading={isSaving}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">
          {title}
        </h2>
      </div>

      {addresses.length === 0 ? (
        <div className="text-center py-16 bg-muted/30 rounded-xl border-2 border-dashed border-border">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <FiPlus className="w-8 h-8 text-primary" />
          </div>
          <p className="text-muted-foreground mb-4 text-lg">
            No saved addresses yet
          </p>
          <Button onClick={() => setShowForm(true)} size="lg">
            Add Your First Address
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-4"
            role="radiogroup"
            aria-label="Select delivery address"
          >
            {addresses.map(address => (
              <AddressCard
                key={address.id}
                address={address}
                isSelected={address.id === selectedAddressId}
                onSelect={() => onSelectAddress(address)}
                onEdit={() => handleEditAddress(address)}
                onDelete={() => handleDeleteAddress(address.id)}
                selectable
                showActions
              />
            ))}
          </div>

          {/* Add New Address Button */}
          <button
            onClick={() => setShowForm(true)}
            className="w-full p-6 rounded-lg border-2 border-dashed border-primary/30 hover:border-primary bg-background hover:bg-primary/5 transition-all duration-200 group"
          >
            <div className="flex items-center justify-center gap-3 text-primary">
              <div className="w-10 h-10 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                <FiPlus className="w-5 h-5" />
              </div>
              <span className="font-semibold text-base">Add New Address</span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default AddressSelector;
