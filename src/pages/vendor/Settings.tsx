import { useState } from 'react';
import { Input, Button } from '@/components/common';
import { Store, FileText, CreditCard, User, Bell, Shield, Eye, EyeOff } from 'lucide-react';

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

  const [notifications, setNotifications] = useState({
    emailOrders: true,
    emailReviews: true,
    emailPromotions: false,
    smsOrders: true,
    smsLowStock: true,
  });

  const [showAccountNumber, setShowAccountNumber] = useState(false);

  const [activeTab, setActiveTab] = useState<'store' | 'policies' | 'bank' | 'notifications'>('store');

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  const tabs = [
    { id: 'store', label: 'Store Info', icon: <Store size={18} /> },
    { id: 'policies', label: 'Policies', icon: <FileText size={18} /> },
    { id: 'bank', label: 'Bank Details', icon: <CreditCard size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Settings</h1>
        <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
          Manage your store settings and preferences
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-2 border border-light-border dark:border-dark-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-md'
                  : 'text-light-text dark:text-dark-text hover:bg-light-bg dark:hover:bg-dark-bg'
              }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Store Information */}
      {activeTab === 'store' && (
        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-8 space-y-6 border border-light-border dark:border-dark-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-primary bg-opacity-10 p-3 rounded-lg">
              <Store className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-light-text dark:text-dark-text">Store Information</h2>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Update your store details and contact information
              </p>
            </div>
          </div>

          <Input
            label="Store Name"
            value={storeInfo.storeName}
            onChange={(e) => setStoreInfo(prev => ({ ...prev, storeName: e.target.value }))}
            placeholder="Enter your store name"
          />
          <Input
            label="Email Address"
            type="email"
            value={storeInfo.email}
            onChange={(e) => setStoreInfo(prev => ({ ...prev, email: e.target.value }))}
            placeholder="store@example.com"
          />
          <Input
            label="Phone Number"
            value={storeInfo.phone}
            onChange={(e) => setStoreInfo(prev => ({ ...prev, phone: e.target.value }))}
            placeholder="+91 XXXXXXXXXX"
          />
          <Input
            label="Address"
            value={storeInfo.address}
            onChange={(e) => setStoreInfo(prev => ({ ...prev, address: e.target.value }))}
            placeholder="Full address"
          />
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Store Description
            </label>
            <textarea
              value={storeInfo.description}
              onChange={(e) => setStoreInfo(prev => ({ ...prev, description: e.target.value }))}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Tell customers about your store..."
            />
          </div>
          <Input
            label="Website"
            type="url"
            value={storeInfo.website}
            onChange={(e) => setStoreInfo(prev => ({ ...prev, website: e.target.value }))}
            placeholder="https://yourstore.com"
          />
          <Button onClick={handleSave} className="w-full">
            Save Changes
          </Button>
        </div>
      )}

      {/* Policies */}
      {activeTab === 'policies' && (
        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-8 space-y-6 border border-light-border dark:border-dark-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-info bg-opacity-10 p-3 rounded-lg">
              <FileText className="w-6 h-6 text-info" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-light-text dark:text-dark-text">Store Policies</h2>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Define your return, shipping, and refund policies
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Return Policy
            </label>
            <textarea
              value={policies.returnPolicy}
              onChange={(e) => setPolicies(prev => ({ ...prev, returnPolicy: e.target.value }))}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Describe your return policy..."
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
              className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Describe your shipping policy..."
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
              className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Describe your refund policy..."
            />
          </div>

          <Button onClick={handleSave} className="w-full">Save Policies</Button>
        </div>
      )}

      {/* Bank Details */}
      {activeTab === 'bank' && (
        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-8 space-y-6 border border-light-border dark:border-dark-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-success bg-opacity-10 p-3 rounded-lg">
              <CreditCard className="w-6 h-6 text-success" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-light-text dark:text-dark-text">Bank Details</h2>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Manage your payment information
              </p>
            </div>
          </div>

          <div className="bg-info bg-opacity-10 border border-info rounded-lg p-4 flex items-start gap-3">
            <Shield className="w-5 h-5 text-info flex-shrink-0 mt-0.5" />
            <p className="text-sm text-info">
              All bank details are encrypted and securely stored. We never share your financial information.
            </p>
          </div>

          <Input
            label="Account Holder Name"
            value={bankInfo.accountHolder}
            onChange={(e) => setBankInfo(prev => ({ ...prev, accountHolder: e.target.value }))}
            placeholder="Full name as per bank account"
          />
          
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Account Number
            </label>
            <div className="relative">
              <input
                type={showAccountNumber ? 'text' : 'password'}
                value={bankInfo.accountNumber}
                onChange={(e) => setBankInfo(prev => ({ ...prev, accountNumber: e.target.value }))}
                placeholder="Enter account number"
                className="w-full px-4 py-3 pr-12 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowAccountNumber(!showAccountNumber)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-light-text-secondary dark:text-dark-text-secondary hover:text-primary"
              >
                {showAccountNumber ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <Input
            label="IFSC Code"
            value={bankInfo.ifscCode}
            onChange={(e) => setBankInfo(prev => ({ ...prev, ifscCode: e.target.value }))}
            placeholder="Bank IFSC code"
          />
          <Input
            label="Bank Name"
            value={bankInfo.bankName}
            onChange={(e) => setBankInfo(prev => ({ ...prev, bankName: e.target.value }))}
            placeholder="Name of your bank"
          />

          <Button onClick={handleSave} className="w-full">Update Bank Details</Button>
        </div>
      )}

      {/* Notifications */}
      {activeTab === 'notifications' && (
        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-8 space-y-6 border border-light-border dark:border-dark-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-warning bg-opacity-10 p-3 rounded-lg">
              <Bell className="w-6 h-6 text-warning" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-light-text dark:text-dark-text">Notification Preferences</h2>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Choose how you want to be notified
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border-b border-light-border dark:border-dark-border pb-4">
              <h3 className="font-semibold text-light-text dark:text-dark-text mb-3">Email Notifications</h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 bg-light-bg dark:bg-dark-bg rounded-lg cursor-pointer">
                  <span className="text-light-text dark:text-dark-text">New Orders</span>
                  <input
                    type="checkbox"
                    checked={notifications.emailOrders}
                    onChange={(e) => setNotifications(prev => ({ ...prev, emailOrders: e.target.checked }))}
                    className="w-5 h-5 text-primary rounded focus:ring-2 focus:ring-primary"
                  />
                </label>
                <label className="flex items-center justify-between p-3 bg-light-bg dark:bg-dark-bg rounded-lg cursor-pointer">
                  <span className="text-light-text dark:text-dark-text">Customer Reviews</span>
                  <input
                    type="checkbox"
                    checked={notifications.emailReviews}
                    onChange={(e) => setNotifications(prev => ({ ...prev, emailReviews: e.target.checked }))}
                    className="w-5 h-5 text-primary rounded focus:ring-2 focus:ring-primary"
                  />
                </label>
                <label className="flex items-center justify-between p-3 bg-light-bg dark:bg-dark-bg rounded-lg cursor-pointer">
                  <span className="text-light-text dark:text-dark-text">Promotional Updates</span>
                  <input
                    type="checkbox"
                    checked={notifications.emailPromotions}
                    onChange={(e) => setNotifications(prev => ({ ...prev, emailPromotions: e.target.checked }))}
                    className="w-5 h-5 text-primary rounded focus:ring-2 focus:ring-primary"
                  />
                </label>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-light-text dark:text-dark-text mb-3">SMS Notifications</h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 bg-light-bg dark:bg-dark-bg rounded-lg cursor-pointer">
                  <span className="text-light-text dark:text-dark-text">Order Updates</span>
                  <input
                    type="checkbox"
                    checked={notifications.smsOrders}
                    onChange={(e) => setNotifications(prev => ({ ...prev, smsOrders: e.target.checked }))}
                    className="w-5 h-5 text-primary rounded focus:ring-2 focus:ring-primary"
                  />
                </label>
                <label className="flex items-center justify-between p-3 bg-light-bg dark:bg-dark-bg rounded-lg cursor-pointer">
                  <span className="text-light-text dark:text-dark-text">Low Stock Alerts</span>
                  <input
                    type="checkbox"
                    checked={notifications.smsLowStock}
                    onChange={(e) => setNotifications(prev => ({ ...prev, smsLowStock: e.target.checked }))}
                    className="w-5 h-5 text-primary rounded focus:ring-2 focus:ring-primary"
                  />
                </label>
              </div>
            </div>
          </div>

          <Button onClick={handleSave} className="w-full">Save Preferences</Button>
        </div>
      )}
    </div>
  );
}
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
