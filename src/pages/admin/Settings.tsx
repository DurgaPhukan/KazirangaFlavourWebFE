import { Input, Button } from '@/components/common';
import { useState } from 'react';

export default function AdminSettings() {
  const [platformSettings, setPlatformSettings] = useState({
    platformName: 'Kaziranga Flavours',
    platformEmail: 'support@kaziranga.com',
    supportPhone: '+91 361-XXX-XXXX',
    address: '123 Brahmaputra Street, Guwahati, Assam',
    maintenanceMode: false,
  });

  const [commissionSettings, setCommissionSettings] = useState({
    vendorCommission: 10,
    platformFee: 2,
    paymentGatewayFee: 2.5,
  });

  const [policySettings, setPolicySettings] = useState({
    returnDays: 7,
    maxRefundAmount: 100000,
    minimumOrderValue: 0,
    shippingCharge: 50,
  });

  const handleSave = (category: string) => {
    alert(`${category} settings saved successfully!`);
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 dark:from-red-800 dark:to-red-900 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Platform Settings</h1>
        <p className="text-red-100">Configure your platform's core settings and policies</p>
      </div>

      {/* Platform Settings */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-blue-400 rounded"></div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Platform Information
          </h2>
        </div>
        <div className="space-y-4">
          <Input
            label="Platform Name"
            value={platformSettings.platformName}
            onChange={(e) => setPlatformSettings(prev => ({
              ...prev,
              platformName: e.target.value
            }))}
            className="border-2 border-gray-300 dark:border-gray-600 rounded-lg"
          />
          <Input
            label="Support Email"
            type="email"
            value={platformSettings.platformEmail}
            onChange={(e) => setPlatformSettings(prev => ({
              ...prev,
              platformEmail: e.target.value
            }))}
            className="border-2 border-gray-300 dark:border-gray-600 rounded-lg"
          />
          <Input
            label="Support Phone"
            value={platformSettings.supportPhone}
            onChange={(e) => setPlatformSettings(prev => ({
              ...prev,
              supportPhone: e.target.value
            }))}
            className="border-2 border-gray-300 dark:border-gray-600 rounded-lg"
          />
          <Input
            label="Address"
            value={platformSettings.address}
            onChange={(e) => setPlatformSettings(prev => ({
              ...prev,
              address: e.target.value
            }))}
            className="border-2 border-gray-300 dark:border-gray-600 rounded-lg"
          />
          <label className="flex items-center gap-3 cursor-pointer p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <input
              type="checkbox"
              checked={platformSettings.maintenanceMode}
              onChange={(e) => setPlatformSettings(prev => ({
                ...prev,
                maintenanceMode: e.target.checked
              }))}
              className="w-4 h-4 rounded"
            />
            <span className="text-gray-800 dark:text-white font-semibold">Enable Maintenance Mode</span>
          </label>
        </div>
        <Button onClick={() => handleSave('Platform')} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3">
          💾 Save Platform Settings
        </Button>
      </div>

      {/* Commission Settings */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-green-600 to-green-400 rounded"></div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Commission & Fees
          </h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 dark:text-white mb-2">
              Vendor Commission (%)
            </label>
            <input
              type="number"
              value={commissionSettings.vendorCommission}
              onChange={(e) => setCommissionSettings(prev => ({
                ...prev,
                vendorCommission: parseFloat(e.target.value)
              }))}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:border-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 dark:text-white mb-2">
              Platform Fee (%)
            </label>
            <input
              type="number"
              value={commissionSettings.platformFee}
              onChange={(e) => setCommissionSettings(prev => ({
                ...prev,
                platformFee: parseFloat(e.target.value)
              }))}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:border-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 dark:text-white mb-2">
              Payment Gateway Fee (%)
            </label>
            <input
              type="number"
              value={commissionSettings.paymentGatewayFee}
              onChange={(e) => setCommissionSettings(prev => ({
                ...prev,
                paymentGatewayFee: parseFloat(e.target.value)
              }))}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:border-green-500"
            />
          </div>
        </div>
        <Button onClick={() => handleSave('Commission')} className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3">
          💾 Save Commission Settings
        </Button>
      </div>

      {/* Policy Settings */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-purple-600 to-purple-400 rounded"></div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Policy Settings
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-800 dark:text-white mb-2">
              Return Policy Days
            </label>
            <input
              type="number"
              value={policySettings.returnDays}
              onChange={(e) => setPolicySettings(prev => ({
                ...prev,
                returnDays: parseInt(e.target.value)
              }))}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 dark:text-white mb-2">
              Max Refund Amount (₹)
            </label>
            <input
              type="number"
              value={policySettings.maxRefundAmount}
              onChange={(e) => setPolicySettings(prev => ({
                ...prev,
                maxRefundAmount: parseInt(e.target.value)
              }))}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 dark:text-white mb-2">
              Min Order Value (₹)
            </label>
            <input
              type="number"
              value={policySettings.minimumOrderValue}
              onChange={(e) => setPolicySettings(prev => ({
                ...prev,
                minimumOrderValue: parseInt(e.target.value)
              }))}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 dark:text-white mb-2">
              Base Shipping Charge (₹)
            </label>
            <input
              type="number"
              value={policySettings.shippingCharge}
              onChange={(e) => setPolicySettings(prev => ({
                ...prev,
                shippingCharge: parseInt(e.target.value)
              }))}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>
        <Button onClick={() => handleSave('Policy')} className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3">
          💾 Save Policy Settings
        </Button>
      </div>
    </div>
  );
}
