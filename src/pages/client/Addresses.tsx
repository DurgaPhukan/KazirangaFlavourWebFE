import React, { useState, useEffect, useCallback } from 'react';
import { FiPlus } from 'react-icons/fi';
import SEO from '@/components/common/SEO';
import { Button } from '@/components/common/Button';
import { Loader } from '@/components/common';
import { AddressCard, AddressForm } from '@/components/client';
import { userApi } from '@/services/api/userApi';
import { useDispatch } from 'react-redux';
import { addToast } from '@/store/slices/toastSlice';
import type { Address } from '@/types';

const Addresses: React.FC = () => {
  const dispatch = useDispatch();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await userApi.getAddresses();
      setAddresses(data);
    } catch (error) {
      dispatch(addToast({
        type: 'error',
        message: 'Failed to load addresses',
      }));
    } finally {
      setIsLoading(false);
    }
  }, [dispatch]);

  const handleAddAddress = useCallback(async (addressData: Omit<Address, 'id' | 'userId'>) => {
    try {
      setIsSaving(true);
      const newAddress = await userApi.addAddress(addressData as any);
      setAddresses(prev => [...prev, newAddress]);
      setShowForm(false);
      dispatch(addToast({
        type: 'success',
        message: 'Address added successfully',
      }));
    } catch (error) {
      dispatch(addToast({
        type: 'error',
        message: 'Failed to add address',
      }));
    } finally {
      setIsSaving(false);
    }
  }, [dispatch]);

  const handleUpdateAddress = useCallback(async (addressData: Omit<Address, 'id' | 'userId'>) => {
    if (!editingAddress?.id) return;

    try {
      setIsSaving(true);
      const updated = await userApi.updateAddress(editingAddress.id, addressData);
      setAddresses(prev =>
        prev.map(addr => (addr.id === updated.id ? updated : addr))
      );
      setEditingAddress(null);
      setShowForm(false);
      dispatch(addToast({
        type: 'success',
        message: 'Address updated successfully',
      }));
    } catch (error) {
      dispatch(addToast({
        type: 'error',
        message: 'Failed to update address',
      }));
    } finally {
      setIsSaving(false);
    }
  }, [editingAddress?.id, dispatch]);

  const handleDeleteAddress = useCallback(async (id: string) => {
    if (!confirm('Are you sure you want to delete this address?')) return;

    try {
      await userApi.deleteAddress(id);
      setAddresses(prev => prev.filter(addr => addr.id !== id));
      dispatch(addToast({
        type: 'success',
        message: 'Address deleted successfully',
      }));
    } catch (error) {
      dispatch(addToast({
        type: 'error',
        message: 'Failed to delete address',
      }));
    }
  }, [dispatch]);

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
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-center">
          <Loader />
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title="My Addresses"
        description="Manage your delivery addresses"
      />
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 max-w-6xl">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-3 mb-3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                My Addresses
              </h1>
              {!showForm && (
                <Button
                  onClick={() => setShowForm(true)}
                  size="lg"
                  className="flex items-center justify-center gap-2 w-full xs:w-auto h-12 sm:h-auto touch-manipulation"
                >
                  <FiPlus className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-sm sm:text-base">Add New Address</span>
                </Button>
              )}
            </div>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg">
              Manage your saved delivery addresses
            </p>
          </div>

          {showForm && (
            <div className="mb-6 sm:mb-8 bg-card dark:bg-card rounded-xl p-4 sm:p-6 border border-border dark:border-border/50 shadow-lg">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-5">
                {editingAddress ? 'Edit Address' : 'Add New Address'}
              </h2>
              <AddressForm
                address={editingAddress || undefined}
                onSubmit={editingAddress ? handleUpdateAddress : handleAddAddress}
                onCancel={handleCancelForm}
                isLoading={isSaving}
              />
            </div>
          )}

          {addresses.length === 0 && !showForm ? (
            <div className="text-center py-12 sm:py-16 lg:py-20 bg-muted/30 dark:bg-muted/10 rounded-xl border-2 border-dashed border-border dark:border-border/50">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                <FiPlus className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                No addresses saved yet
              </h2>
              <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base lg:text-lg px-4">
                Add your first delivery address to get started
              </p>
              <Button onClick={() => setShowForm(true)} size="lg" className="h-12 sm:h-auto touch-manipulation">
                Add Your First Address
              </Button>
            </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <p className="text-sm sm:text-base text-muted-foreground">
                {addresses.length} {addresses.length === 1 ? 'address' : 'addresses'} saved
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
              {addresses.map(address => (
                <AddressCard
                  key={address.id}
                  address={address}
                  onEdit={() => handleEditAddress(address)}
                  onDelete={() => handleDeleteAddress(address.id!)}
                />
              ))}
            </div>
          </div>
        )}
        </div>
      </div>
    </>
  );
};

export default Addresses;
