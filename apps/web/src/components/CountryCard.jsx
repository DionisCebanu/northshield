import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';

function CountryCard({ country, onClick }) {
  return (
    <Card 
      className="ft-card-hover overflow-hidden"
      onClick={() => onClick(country)}
    >
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-3xl leading-none" aria-hidden="true">
            {country.flag}
          </div>
          <div>
            <div className="font-medium text-foreground">{country.name}</div>
            <div className="text-sm text-muted-foreground">
              {country.currency} • {country.phoneCode}
            </div>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground" />
      </CardContent>
    </Card>
  );
}

export default CountryCard;