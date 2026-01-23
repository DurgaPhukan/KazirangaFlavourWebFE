import { useState } from 'react';
import { Input, Button } from '@/components/common';

export default function VendorSettings() {
  const [storeInfo, setStoreInfo] = useState({
    storeName: 'Assam Foods Co.',
    email: 'contact@assamfoods.com',
    phone: '+91 9876543210',
    address: '123 Brahmaputra Street, Guwahati, Assam',
    description: 'Authentic Assamese spices and traditional products',
    website: 'https://assamfoods.com',
  });

  const [policies, setPolicies] = useState({
    returnPolicy: '7 days easy returns for unopened products',
    shippingPolicy: 'Free shipping on orders above ₹500',
    refundPolicy: 'Full refund within 14 days of return',
  });

  const [bankInfo, setBankInfo] = useState({
    accountHolder: 'Assam Foods Co.',
    accountNumber: '••••••••••••1234',
    ifscCode: 'SBIN0001234',
    bankName: 'State Bank of India',
  });

  const [activeTab, setActiveTab] = useState<'store' | 'policies' | 'bank'>('store');

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Settings</h1>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-light-border dark:border-dark-border">
        {['store', 'policies', 'bank'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as typeof activeTab)}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-primary text-primary'
                : 'border-transparent text-light-text-secondary dark:text-dark-text-secondary'
            }`}
          >
            {tab === 'store' ? 'Store Information' : tab === 'policies' ? 'Policies' : 'Bank Details'}
          </button>
        ))}
      </div>

      {/* Store Information */}
      {activeTab === 'store' && (
        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-8 space-y-6">
          <Input
            label="Store Name"
            value={storeInfo.storeName}
            onChange={(e) => setStoreInfo(prev => ({ ...prev, storeName: e.target.value }))}
          />
          <Input
            label="Email Address"
            type="email"
            value={storeInfo.email}
            onChange={(e) => setStoreInfo(prev => ({ ...prev, email: e.target.value }))}
          />
          <Input
            label="Phone Number"
            value={storeInfo.phone}
            onChange={(e) => setStoreInfo(prev => ({ ...prev, phone: e.target.value }))}
          />
          <Input
            label="Address"
            value={storeInfo.address}
            onChange={(e) => setStoreInfo(prev => ({ ...prev, address: e.target.value }))}
          />
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Store Description
            </label>
            <textarea
              value={storeInfo.description}
              onChange={(e) => setStoreInfo(prev => ({ ...prev, description: e.target.value }))}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text resize-none focus:outline-none focus:border-primary"
            />
          </div>
          <Input
            label="Website"
            type="url"
            value={storeInfo.website}
            onChange={(e) => setStoreInfo(prev => ({ ...prev, website: e.target.value }))}
          />
          <Button onClick={handleSave} className="w-full">Save Changes</Button>
        </div>
      )}

      {/* Policies */}
      {activeTab === 'policies' && (
        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Return Policy
            </label>
            <textarea
              value={policies.returnPolicy}
              onChange={(e) => setPolicies(prev => ({ ...prev, returnPolicy: e.target.value }))}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text resize-none focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Shipping Policy
            </label>
            <textarea
              value={policies.shippingPolicy}
              onChange={(e) => setPolicies(prev => ({ ...prev, shippingPolicy: e.target.value }))}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text resize-none focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Refund Policy
            </label>
            <textarea
              value={policies.refundPolicy}
              onChange={(e) => setPolicies(prev => ({ ...prev, refundPolicy: e.target.value }))}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text resize-none focus:outline-none focus:border-primary"
            />
          </div>

          <Button onClick={handleSave} className="w-full">Save Policies</Button>
        </div>
      )}

      {/* Bank Details */}
      {activeTab === 'bank' && (
        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-8 space-y-6">
          <div className="bg-info bg-opacity-10 text-info px-4 py-3 rounded-lg text-sm">
            ℹ️ Bank details are encrypted and securely stored
          </div>

          <Input
            label="Account Holder Name"
            value={bankInfo.accountHolder}
            onChange={(e) => setBankInfo(prev => ({ ...prev, accountHolder: e.target.value }))}
          />
          <Input
            label="Account Number"
            value={bankInfo.accountNumber}
            onChange={(e) => setBankInfo(prev => ({ ...prev, accountNumber: e.target.value }))}
          />
          <Input
            label="IFSC Code"
            value={bankInfo.ifscCode}
            onChange={(e) => setBankInfo(prev => ({ ...prev, ifscCode: e.target.value }))}
          />
          <Input
            label="Bank Name"
            value={bankInfo.bankName}
            onChange={(e) => setBankInfo(prev => ({ ...prev, bankName: e.target.value }))}
          />

          <Button onClick={handleSave} className="w-full">Update Bank Details</Button>
        </div>
      )}
    </div>
  );
}
