import { useState } from 'react';
import { User, MapPin, LogOut, ChevronRight, Edit, Camera } from 'lucide-react';
import Header from '@/layout/Header';
import Footer from '@/layout/Footer';
import { dummyUser } from '@/constants/dummyData';
import { Button, Input } from '@/components/common';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar?: string;
}

interface Address {
  id: string;
  name: string;
  phone?: string;
  street: string;
  city: string;
  state: string;
  pincode?: string;
  postalCode?: string;
  isDefault: boolean;
}

export default function Profile() {
  const [activeTab, setActiveTab] = useState<'profile' | 'addresses' | 'settings'>('profile');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({
    name: dummyUser.name || `${dummyUser.firstName} ${dummyUser.lastName}`,
    email: dummyUser.email,
    phone: dummyUser.phoneNumber,
    avatar: dummyUser.avatar || 'https://via.placeholder.com/128',
  });

  const [addresses] = useState<Address[]>([
    {
      id: '1',
      name: 'Home',
      phone: '+91 9876543210',
      street: '123 Main Street, Apartment 4B',
      city: 'Guwahati',
      state: 'Assam',
      pincode: '781001',
      isDefault: true,
    },
    {
      id: '2',
      name: 'Office',
      phone: '+91 9876543210',
      street: '456 Park Avenue, Suite 200',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      isDefault: false,
    },
  ]);

  const stats = [
    { label: 'Total Orders', value: '12', icon: '📦' },
    { label: 'Wishlist Items', value: '8', icon: '❤️' },
    { label: 'Loyalty Points', value: '2,450', icon: '⭐' },
  ];

  const handleProfileChange = (field: keyof UserProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    setIsEditingProfile(false);
    // API call would go here
    console.log('Saving profile:', profile);
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Profile Card */}
            <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 text-center mb-6">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-full h-full rounded-full object-cover"
                />
                <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full hover:bg-primary-dark transition-colors">
                  <Camera size={16} />
                </button>
              </div>
              <h2 className="text-xl font-bold text-light-text dark:text-dark-text">{profile.name}</h2>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
                {profile.email}
              </p>
              <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-2">
                Member since January 2024
              </p>
            </div>

            {/* Stats */}
            <div className="space-y-3 mb-6">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-light-surface dark:bg-dark-surface rounded-lg p-4 flex items-center gap-4"
                >
                  <span className="text-2xl">{stat.icon}</span>
                  <div>
                    <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
                      {stat.label}
                    </p>
                    <p className="font-bold text-light-text dark:text-dark-text text-lg">
                      {stat.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div className="space-y-2">
              {[
                { id: 'profile', label: 'Profile Information', icon: User },
                { id: 'addresses', label: 'Addresses', icon: MapPin },
                { id: 'settings', label: 'Settings', icon: '⚙️' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as typeof activeTab)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg font-medium transition-colors ${
                    activeTab === item.id
                      ? 'bg-primary text-white'
                      : 'bg-light-surface dark:bg-dark-surface text-light-text dark:text-dark-text hover:bg-light-surface-hover dark:hover:bg-dark-surface-hover'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {typeof item.icon === 'string' ? (
                      <span>{item.icon}</span>
                    ) : (
                      <item.icon size={18} />
                    )}
                    {item.label}
                  </span>
                  <ChevronRight size={18} />
                </button>
              ))}
            </div>

            {/* Logout */}
            <Button variant="secondary" className="w-full mt-6">
              <LogOut size={18} />
              Logout
            </Button>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-light-text dark:text-dark-text">
                    Profile Information
                  </h2>
                  {!isEditingProfile && (
                    <Button
                      variant="secondary"
                      onClick={() => setIsEditingProfile(true)}
                    >
                      <Edit size={18} />
                      Edit Profile
                    </Button>
                  )}
                </div>

                {isEditingProfile ? (
                  <div className="space-y-6">
                    <Input
                      label="Full Name"
                      value={profile.name}
                      onChange={(e) => handleProfileChange('name', e.target.value)}
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      value={profile.email}
                      onChange={(e) => handleProfileChange('email', e.target.value)}
                    />
                    <Input
                      label="Phone Number"
                      value={profile.phone}
                      onChange={(e) => handleProfileChange('phone', e.target.value)}
                    />

                    <div className="space-y-3 pt-6 border-t border-light-border dark:border-dark-border">
                      <h3 className="font-semibold text-light-text dark:text-dark-text">Change Password</h3>
                      <Input
                        label="Current Password"
                        type="password"
                        placeholder="Enter your current password"
                      />
                      <Input
                        label="New Password"
                        type="password"
                        placeholder="Enter new password"
                      />
                      <Input
                        label="Confirm Password"
                        type="password"
                        placeholder="Confirm new password"
                      />
                    </div>

                    <div className="flex gap-3">
                      <Button
                        variant="secondary"
                        onClick={() => setIsEditingProfile(false)}
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleSaveProfile}
                        className="flex-1"
                      >
                        Save Changes
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                          Full Name
                        </label>
                        <p className="text-light-text dark:text-dark-text">{profile.name}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                          Email Address
                        </label>
                        <p className="text-light-text dark:text-dark-text">{profile.email}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                          Phone Number
                        </label>
                        <p className="text-light-text dark:text-dark-text">{profile.phone}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                          Account Type
                        </label>
                        <p className="text-light-text dark:text-dark-text">Customer</p>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-light-border dark:border-dark-border">
                      <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                        Member Since
                      </label>
                      <p className="text-light-text dark:text-dark-text">January 15, 2024</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-light-text dark:text-dark-text">
                    Saved Addresses
                  </h2>
                  <Button variant="secondary">+ Add New Address</Button>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {addresses.map(address => (
                    <div
                      key={address.id}
                      className={`bg-light-surface dark:bg-dark-surface rounded-lg p-6 border-2 relative ${
                        address.isDefault
                          ? 'border-primary'
                          : 'border-light-border dark:border-dark-border'
                      }`}
                    >
                      {address.isDefault && (
                        <span className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                          Default
                        </span>
                      )}

                      <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-3">
                        {address.name}
                      </h3>

                      <p className="text-light-text dark:text-dark-text">
                        {address.street}
                      </p>
                      <p className="text-light-text-secondary dark:text-dark-text-secondary">
                        {address.city}, {address.state} {address.pincode}
                      </p>
                      <p className="text-light-text-secondary dark:text-dark-text-secondary">
                        Phone: {address.phone}
                      </p>

                      <div className="flex gap-3 mt-4">
                        <Button variant="secondary" size="sm">
                          <Edit size={16} />
                          Edit
                        </Button>
                        <Button variant="secondary" size="sm">
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-8">
                <h2 className="text-2xl font-bold text-light-text dark:text-dark-text mb-6">
                  Settings & Preferences
                </h2>

                <div className="space-y-6">
                  {/* Notifications */}
                  <div className="pb-6 border-b border-light-border dark:border-dark-border">
                    <h3 className="font-semibold text-light-text dark:text-dark-text mb-4">
                      Notifications
                    </h3>
                    <div className="space-y-3">
                      {[
                        { label: 'Email Notifications', defaultChecked: true },
                        { label: 'SMS Updates', defaultChecked: true },
                        { label: 'Order Updates', defaultChecked: true },
                        { label: 'Promotional Emails', defaultChecked: false },
                      ].map((item, idx) => (
                        <label key={idx} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={item.defaultChecked}
                            className="w-4 h-4 rounded"
                          />
                          <span className="text-light-text dark:text-dark-text">{item.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Privacy */}
                  <div className="pb-6 border-b border-light-border dark:border-dark-border">
                    <h3 className="font-semibold text-light-text dark:text-dark-text mb-4">
                      Privacy & Security
                    </h3>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between">
                        <span className="text-light-text dark:text-dark-text">Profile Visibility</span>
                        <select className="bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded px-3 py-2">
                          <option>Private</option>
                          <option>Public</option>
                        </select>
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="text-light-text dark:text-dark-text">Allow Reviews from Others</span>
                        <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                      </label>
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div>
                    <h3 className="font-semibold text-error mb-4">Danger Zone</h3>
                    <Button variant="secondary" className="text-error border-error">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
