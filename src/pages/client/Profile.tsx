import { useState, useEffect } from 'react';
import { User, MapPin, LogOut, ChevronRight, Edit, Camera, Plus, Trash2, Check, X } from 'lucide-react';
import { Button, Input, SEO, Loader } from '@/components/common';
import { userApi } from '@/services/api/userApi';
import type { Address as AddressType } from '@/types';
import { useDispatch, useSelector } from 'react-redux';
import { logout, setUser } from '@/store/slices/authSlice';
import { addToast } from '@/store/slices/toastSlice';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants';
import type { RootState } from '@/store';

interface ProfileFormData {
  firstName: string;
  lastName: string;
  phoneNumber: string;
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
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);
  
  const [formData, setFormData] = useState<ProfileFormData>({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    avatar: '',
  });

  const [addresses, setAddresses] = useState<AddressType[]>([]);

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phoneNumber: user.phoneNumber || '',
        avatar: user.avatar || '',
      });
    }
  }, [user]);

  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        setIsLoading(true);
        const addressesResponse = await userApi.getAddresses();
        setAddresses(addressesResponse);
      } catch (error) {
        console.error('Error fetching addresses:', error);
        dispatch(addToast({
          type: 'error',
          message: 'Failed to load addresses',
        }));
      } finally {
        setIsLoading(false);
      }
    };

    fetchAddresses();
  }, [dispatch]);

  const stats = [
    { label: 'Total Orders', value: '12', icon: '📦' },
    { label: 'Wishlist Items', value: '8', icon: '❤️' },
    { label: 'Loyalty Points', value: '2,450', icon: '⭐' },
  ];

  const handleProfileChange = (field: keyof ProfileFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = async () => {
    try {
      setIsSaving(true);
      const updatedUser = await userApi.updateProfile(formData);
      dispatch(setUser(updatedUser));
      setIsEditingProfile(false);
      dispatch(addToast({
        type: 'success',
        message: 'Profile updated successfully!',
      }));
    } catch (error: any) {
      dispatch(addToast({
        type: 'error',
        message: error.message || 'Failed to update profile',
      }));
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      dispatch(logout());
      navigate(ROUTES.LOGIN);
    }
  };

  const handleDeleteAddress = async (id: string) => {
    if (confirm('Are you sure you want to delete this address?')) {
      try {
        await userApi.deleteAddress(id);
        setAddresses(prev => prev.filter(addr => addr.id !== id));
        dispatch(addToast({
          type: 'success',
          message: 'Address deleted successfully!',
        }));
      } catch (error: any) {
        dispatch(addToast({
          type: 'error',
          message: error.message || 'Failed to delete address',
        }));
      }
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <p className="text-light-text dark:text-dark-text mb-4">Please log in to view your profile</p>
          <Button onClick={() => navigate(ROUTES.LOGIN)}>Go to Login</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      <SEO 
        title="My Profile"
        description="Manage your profile, addresses, and account settings"
      />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Profile Card */}
            <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 text-center mb-6">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <img
                  src={user.avatar || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(`${user.firstName} ${user.lastName}`)}
                  alt={`${user.firstName} ${user.lastName}`}
                  className="w-full h-full rounded-full object-cover"
                />
                <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full hover:bg-primary-dark transition-colors">
                  <Camera size={16} />
                </button>
              </div>
              <h2 className="text-xl font-bold text-light-text dark:text-dark-text">
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
                {user.email}
              </p>
              <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-2">
                Member since {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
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
            <Button 
              variant="secondary" 
              className="w-full mt-6"
              onClick={handleLogout}
            >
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
                      label="First Name"
                      value={formData.firstName}
                      onChange={(e) => handleProfileChange('firstName', e.target.value)}
                    />
                    <Input
                      label="Last Name"
                      value={formData.lastName}
                      onChange={(e) => handleProfileChange('lastName', e.target.value)}
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      value={user.email}
                      disabled
                      className="opacity-60 cursor-not-allowed"
                    />
                    <Input
                      label="Phone Number"
                      value={formData.phoneNumber}
                      onChange={(e) => handleProfileChange('phoneNumber', e.target.value)}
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
                        onClick={() => {
                          setIsEditingProfile(false);
                          if (user) {
                            setFormData({
                              firstName: user.firstName || '',
                              lastName: user.lastName || '',
                              phoneNumber: user.phoneNumber || '',
                              avatar: user.avatar || '',
                            });
                          }
                        }}
                        className="flex-1"
                        disabled={isSaving}
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleSaveProfile}
                        className="flex-1"
                        disabled={isSaving}
                      >
                        {isSaving ? 'Saving...' : 'Save Changes'}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                          First Name
                        </label>
                        <p className="text-light-text dark:text-dark-text">{user.firstName}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                          Last Name
                        </label>
                        <p className="text-light-text dark:text-dark-text">{user.lastName}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                          Email Address
                        </label>
                        <p className="text-light-text dark:text-dark-text">{user.email}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                          Phone Number
                        </label>
                        <p className="text-light-text dark:text-dark-text">{user.phoneNumber || 'Not provided'}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                          Account Type
                        </label>
                        <p className="text-light-text dark:text-dark-text capitalize">{user.role}</p>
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
                  <Button 
                    variant="secondary"
                    onClick={() => navigate(ROUTES.ADDRESSES)}
                  >
                    <Plus size={18} />
                    Manage Addresses
                  </Button>
                </div>

                {isLoading ? (
                  <div className="flex justify-center py-12">
                    <Loader />
                  </div>
                ) : addresses.length === 0 ? (
                  <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-12 text-center">
                    <MapPin size={48} className="mx-auto text-light-text-secondary dark:text-dark-text-secondary mb-4" />
                    <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-2">
                      No Addresses Saved
                    </h3>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6">
                      Add your first address to make checkout faster
                    </p>
                    <Button onClick={() => navigate(ROUTES.ADDRESSES)}>
                      <Plus size={18} />
                      Add Address
                    </Button>
                  </div>
                ) : (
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
                          {address.addressLine1}
                          {address.addressLine2 && `, ${address.addressLine2}`}
                        </p>
                        <p className="text-light-text-secondary dark:text-dark-text-secondary">
                          {address.city}, {address.state} - {address.postalCode}
                        </p>
                        {address.phoneNumber && (
                          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-2">
                            Phone: {address.phoneNumber}
                          </p>
                        )}

                        <div className="flex gap-3 mt-4">
                          <Button 
                            variant="secondary" 
                            size="sm"
                            onClick={() => navigate(ROUTES.ADDRESSES)}
                          >
                            <Edit size={16} />
                            Edit
                          </Button>
                          {!address.isDefault && (
                            <Button 
                              variant="secondary" 
                              size="sm"
                              onClick={() => handleDeleteAddress(address.id!)}
                              className="text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 size={16} />
                              Delete
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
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
    </div>
  );
}
