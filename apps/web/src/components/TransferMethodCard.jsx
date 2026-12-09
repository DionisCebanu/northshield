import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';

function TransferMethodCard({ title, description, icon: Icon, onClick, recommended }) {
  return (
    <Card 
      className={`ft-card-hover overflow-hidden relative ${recommended ? 'border-primary ring-1 ring-primary/20' : ''}`}
      onClick={onClick}
    >
      {recommended && (
        <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-bl-lg uppercase tracking-wider">
          Recommended
        </div>
      )}
      <CardContent className="p-6 flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${recommended ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground leading-snug">{description}</p>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
      </CardContent>
    </Card>
  );
}

export default TransferMethodCard;