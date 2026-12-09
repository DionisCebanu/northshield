import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { accounts } from '@/data/mockData.js';

function TransferDetailsForm({ recipient, onSubmit, onBack }) {
  const [formData, setFormData] = useState({
    accountId: accounts[0]?.id || '',
    amount: '',
    message: '',
    securityQuestion: '',
    securityAnswer: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSelectChange = (value) => {
    setFormData(prev => ({ ...prev, accountId: value }));
  };

  const validate = () => {
    const newErrors = {};
    const amountNum = parseFloat(formData.amount);
    
    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (isNaN(amountNum) || amountNum <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }

    if (formData.securityQuestion && !formData.securityAnswer) {
      newErrors.securityAnswer = 'Answer is required if question is provided';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const selectedAccount = accounts.find(a => a.id === formData.accountId);
      onSubmit({ ...formData, account: selectedAccount });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-muted/50 p-4 rounded-xl mb-6">
        <div className="text-sm text-muted-foreground mb-1">Sending to</div>
        <div className="font-medium text-lg">{recipient.nickname || recipient.fullName}</div>
        <div className="text-sm text-muted-foreground">{recipient.email || recipient.phone}</div>
      </div>

      <div className="space-y-2 ft-form-field">
        <Label htmlFor="accountId">From Account</Label>
        <Select value={formData.accountId} onValueChange={handleSelectChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select account" />
          </SelectTrigger>
          <SelectContent>
            {accounts.map(acc => (
              <SelectItem key={acc.id} value={acc.id}>
                {acc.accountType} ({acc.accountNumber}) - ${acc.availableBalance.toFixed(2)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2 ft-form-field">
        <Label htmlFor="amount">Amount ($) <span className="text-destructive">*</span></Label>
        <Input 
          id="amount" 
          name="amount" 
          type="number"
          step="0.01"
          value={formData.amount} 
          onChange={handleChange} 
          placeholder="0.00"
          className={`text-lg ${errors.amount ? 'border-destructive' : ''}`}
          style={{ fontVariantNumeric: 'tabular-nums' }}
        />
        {errors.amount && <p className="text-sm text-destructive">{errors.amount}</p>}
      </div>

      <div className="space-y-2 ft-form-field">
        <Label htmlFor="message">Message (Optional)</Label>
        <Input 
          id="message" 
          name="message" 
          value={formData.message} 
          onChange={handleChange} 
          placeholder="What's this for?"
        />
      </div>

      <div className="pt-4 border-t border-border space-y-4">
        <h4 className="font-medium">Security (Optional)</h4>
        <p className="text-sm text-muted-foreground">Add a security question if the recipient doesn't have auto-deposit enabled.</p>
        
        <div className="space-y-2 ft-form-field">
          <Label htmlFor="securityQuestion">Security Question</Label>
          <Input 
            id="securityQuestion" 
            name="securityQuestion" 
            value={formData.securityQuestion} 
            onChange={handleChange} 
            placeholder="e.g. What city did we meet in?"
          />
        </div>

        <div className="space-y-2 ft-form-field">
          <Label htmlFor="securityAnswer">Security Answer</Label>
          <Input 
            id="securityAnswer" 
            name="securityAnswer" 
            value={formData.securityAnswer} 
            onChange={handleChange} 
            placeholder="Answer"
            className={errors.securityAnswer ? 'border-destructive' : ''}
          />
          {errors.securityAnswer && <p className="text-sm text-destructive">{errors.securityAnswer}</p>}
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="button" variant="outline" className="flex-1" onClick={onBack}>
          Back
        </Button>
        <Button type="submit" className="flex-1">
          Review Transfer
        </Button>
      </div>
    </form>
  );
}

export default TransferDetailsForm;