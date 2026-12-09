import React from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

function CountrySearchInput({ value, onChange }) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      <Input
        type="text"
        placeholder="Search countries..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 py-6 text-lg bg-background"
      />
    </div>
  );
}

export default CountrySearchInput;