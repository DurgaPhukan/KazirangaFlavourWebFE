import React, { useState, useEffect } from 'react';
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

  const loadAddresses = async () => {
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
  };

  const handleAddAddress = async (addressData: Omit<Address, 'id' | 'userId'>) => {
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
  };

  const handleDeleteAddress = async (id: string) => {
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
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h1 className="text-4xl font-bold">
                My Addresses
              </h1>
              {!showForm && (
                <Button
                  onClick={() => setShowForm(true)}
                  size="lg"
                  className="flex items-center gap-2"
                >
                  <FiPlus className="w-5 h-5" />
                  Add New Address
                </Button>
              )}
            </div>
            <p className="text-muted-foreground text-lg">
              Manage your saved delivery addresses
            </p>
          </div>

          {showForm && (
            <div className="mb-8 bg-card rounded-xl p-6 border border-border shadow-lg">
              <h2 className="text-2xl font-bold mb-5">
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
            <div className="text-center py-20 bg-muted/30 rounded-xl border-2 border-dashed border-border">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <FiPlus className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">
                No addresses saved yet
              </h2>
              <p className="text-muted-foreground mb-6 text-lg">
                Add your first delivery address to get started
              </p>
              <Button onClick={() => setShowForm(true)} size="lg">
                Add Your First Address
              </Button>
            </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                {addresses.length} {addresses.length === 1 ? 'address' : 'addresses'} saved
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
