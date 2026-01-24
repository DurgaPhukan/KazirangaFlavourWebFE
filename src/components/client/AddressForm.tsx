import React, { useState } from 'react';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { FiHome, FiBriefcase, FiMapPin, FiAlertCircle } from 'react-icons/fi';
import type { Address } from '@/types';

interface AddressFormProps {
  address?: Partial<Address>;
  onSubmit: (address: Omit<Address, 'id' | 'userId'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const AddressForm: React.FC<AddressFormProps> = ({
  address,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState({
    name: address?.name || '',
    phoneNumber: address?.phoneNumber || '',
    postalCode: address?.postalCode || '',
    addressLine1: address?.addressLine1 || '',
    addressLine2: address?.addressLine2 || '',
    landmark: address?.landmark || '',
    city: address?.city || '',
    state: address?.state || '',
    country: address?.country || 'India',
    type: (address?.type || 'home') as 'home' | 'office' | 'other',
    isDefault: address?.isDefault || false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isPincodeLoading, setIsPincodeLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const newValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData(prev => ({ ...prev, [name]: newValue }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }

    // Auto-fill city/state based on pincode (India Post API)
    if (name === 'postalCode' && value.length === 6 && /^\d{6}$/.test(value)) {
      fetchLocationByPincode(value);
    }
  };

  const fetchLocationByPincode = async (pincode: string) => {
    setIsPincodeLoading(true);
    try {
      const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
      const data = await response.json();
      
      if (data && data[0]?.Status === 'Success' && data[0]?.PostOffice?.length > 0) {
        const location = data[0].PostOffice[0];
        setFormData((prev) => ({
          ...prev,
          city: location.District || prev.city,
          state: location.State || prev.state,
        }));
        setErrors((prev) => ({ ...prev, postalCode: '' }));
      } else {
        setErrors((prev) => ({ ...prev, postalCode: 'Invalid pincode or location not found' }));
      }
    } catch (error) {
      console.error('Error fetching location:', error);
    } finally {
      setIsPincodeLoading(false);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Enter valid 10-digit mobile number';
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.postalCode)) {
      newErrors.postalCode = 'Enter valid 6-digit pincode';
    }

    if (!formData.addressLine1.trim()) {
      newErrors.addressLine1 = 'Address is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Step 1: Contact Details */}
      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">1</span>
          Contact Details
        </h3>
        
        <div className="grid grid-cols-1 gap-4">
          <Input
            label="Full Name (Required) *"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="Enter full name"
            required
          />
          
          <Input
            label="Mobile Number (Required) *"
            name="phoneNumber"
            type="tel"
            value={formData.phoneNumber}
            onChange={handleChange}
            error={errors.phoneNumber}
            placeholder="10-digit mobile number"
            maxLength={10}
            required
          />
        </div>
      </div>

      {/* Step 2: Pincode */}
      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">2</span>
          Pincode
        </h3>
        
        <div className="relative">
          <Input
            label="Pincode (Required) *"
            name="postalCode"
            type="text"
            maxLength={6}
            value={formData.postalCode}
            onChange={handleChange}
            error={errors.postalCode}
            placeholder="6-digit pincode"
            required
          />
          {isPincodeLoading && (
            <div className="absolute right-3 top-9 text-primary">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent"></div>
            </div>
          )}
        </div>
        
        {formData.postalCode && formData.postalCode.length === 6 && !errors.postalCode && (
          <div className="flex items-start gap-2 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-sm">
            <FiAlertCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
            <span className="text-green-700 dark:text-green-300">
              City and State will be auto-filled based on pincode
            </span>
          </div>
        )}
      </div>

      {/* Step 3: Address */}
      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">3</span>
          Address
        </h3>
        
        <Input
          label="Flat, House no., Building, Company, Apartment *"
          name="addressLine1"
          value={formData.addressLine1}
          onChange={handleChange}
          error={errors.addressLine1}
          placeholder="Enter address line 1"
          required
        />
        
        <Input
          label="Area, Street, Sector, Village"
          name="addressLine2"
          value={formData.addressLine2}
          onChange={handleChange}
          placeholder="Enter address line 2 (Optional)"
        />
        
        <Input
          label="Landmark"
          name="landmark"
          value={formData.landmark}
          onChange={handleChange}
          placeholder="E.g. Near Apollo Hospital (Optional)"
        />
      </div>

      {/* Step 4: City & State */}
      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">4</span>
          City & State
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="City / District *"
            name="city"
            value={formData.city}
            onChange={handleChange}
            error={errors.city}
            placeholder="City"
            required
          />
          
          <Input
            label="State *"
            name="state"
            value={formData.state}
            onChange={handleChange}
            error={errors.state}
            placeholder="State"
            required
          />
        </div>
      </div>

      {/* Step 5: Address Type & Default */}
      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h3 className="text-base font-semibold text-foreground">Save Address As</h3>
        
        <div className="flex flex-wrap gap-3">
          <label className={`flex items-center gap-3 px-5 py-3 rounded-lg border-2 cursor-pointer transition-all ${
            formData.type === 'home' 
              ? 'border-primary bg-primary/5 text-primary' 
              : 'border-border bg-background hover:border-primary/40'
          }`}>
            <input
              type="radio"
              name="type"
              value="home"
              checked={formData.type === 'home'}
              onChange={handleChange}
              className="sr-only"
            />
            <FiHome className="w-5 h-5" />
            <span className="font-medium">Home</span>
          </label>
          
          <label className={`flex items-center gap-3 px-5 py-3 rounded-lg border-2 cursor-pointer transition-all ${
            formData.type === 'office' 
              ? 'border-primary bg-primary/5 text-primary' 
              : 'border-border bg-background hover:border-primary/40'
          }`}>
            <input
              type="radio"
              name="type"
              value="office"
              checked={formData.type === 'office'}
              onChange={handleChange}
              className="sr-only"
            />
            <FiBriefcase className="w-5 h-5" />
            <span className="font-medium">Work</span>
          </label>
          
          <label className={`flex items-center gap-3 px-5 py-3 rounded-lg border-2 cursor-pointer transition-all ${
            formData.type === 'other' 
              ? 'border-primary bg-primary/5 text-primary' 
              : 'border-border bg-background hover:border-primary/40'
          }`}>
            <input
              type="radio"
              name="type"
              value="other"
              checked={formData.type === 'other'}
              onChange={handleChange}
              className="sr-only"
            />
            <FiMapPin className="w-5 h-5" />
            <span className="font-medium">Other</span>
          </label>
        </div>

        <label className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors">
          <input
            type="checkbox"
            id="isDefault"
            name="isDefault"
            checked={formData.isDefault}
            onChange={handleChange}
            className="w-4 h-4 text-primary focus:ring-2 focus:ring-primary rounded"
          />
          <span className="text-sm font-medium">Make this my default address</span>
        </label>
      </div>

      {/* Form Actions */}
      <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          className="w-full sm:w-auto px-8"
        >
          Cancel
        </Button>
        
        <Button
          type="submit"
          disabled={isLoading || isPincodeLoading}
          className="w-full sm:flex-1"
        >
          {isLoading ? 'Saving Address...' : address ? 'Update Address' : 'Save Address'}
        </Button>
      </div>
    </form>
  );
};

export default AddressForm;
