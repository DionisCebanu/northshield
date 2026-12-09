import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, User } from 'lucide-react';

function RecipientSelector({ recipients, onSelect, onAddNew }) {
  return (
    <div className="space-y-4">
      <Button 
        variant="outline" 
        className="w-full py-8 border-dashed border-2 hover:bg-muted/50 transition-all duration-200"
        onClick={onAddNew}
      >
        <Plus className="w-5 h-5 mr-2 text-primary" />
        <span className="font-medium">Add New Recipient</span>
      </Button>

      {recipients.length > 0 && (
        <div className="space-y-3 mt-6">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Saved Recipients</h3>
          <div className="grid gap-3">
            {recipients.map(recipient => (
              <Card 
                key={recipient.id} 
                className="ft-card-hover"
                onClick={() => onSelect(recipient)}
              >
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{recipient.nickname || recipient.fullName}</div>
                    <div className="text-sm text-muted-foreground truncate">{recipient.email || recipient.phone}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default RecipientSelector;