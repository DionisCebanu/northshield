import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

function RecipientForm({ onSubmit, onCancel, initialData = {} }) {
  const [formData, setFormData] = useState({
    fullName: initialData.fullName || '',
    email: initialData.email || '',
    phone: initialData.phone || '',
    nickname: initialData.nickname || ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim() && !formData.phone.trim()) {
      newErrors.contact = 'Either email or phone is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2 ft-form-field">
        <Label htmlFor="fullName">Full Name <span className="text-destructive">*</span></Label>
        <Input 
          id="fullName" 
          name="fullName" 
          value={formData.fullName} 
          onChange={handleChange} 
          placeholder="e.g. Maya Chen"
          className={errors.fullName ? 'border-destructive' : ''}
        />
        {errors.fullName && <p className="text-sm text-destructive">{errors.fullName}</p>}
      </div>

      <div className="space-y-2 ft-form-field">
        <Label htmlFor="email">Email Address</Label>
        <Input 
          id="email" 
          name="email" 
          type="email"
          value={formData.email} 
          onChange={handleChange} 
          placeholder="maya@example.com"
        />
      </div>

      <div className="space-y-2 ft-form-field">
        <Label htmlFor="phone">Phone Number</Label>
        <Input 
          id="phone" 
          name="phone" 
          type="tel"
          value={formData.phone} 
          onChange={handleChange} 
          placeholder="(555) 123-4567"
        />
        {errors.contact && <p className="text-sm text-destructive">{errors.contact}</p>}
      </div>

      <div className="space-y-2 ft-form-field">
        <Label htmlFor="nickname">Nickname (Optional)</Label>
        <Input 
          id="nickname" 
          name="nickname" 
          value={formData.nickname} 
          onChange={handleChange} 
          placeholder="e.g. Roommate"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          Continue
        </Button>
      </div>
    </form>
  );
}

export default RecipientForm;