import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Edit2, Trash2 } from 'lucide-react';

function RecipientListItem({ recipient, onEdit, onRemove }) {
  return (
    <Card className="overflow-hidden transition-all duration-200 hover:shadow-md">
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <User className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-lg truncate">
                {recipient.nickname || recipient.fullName}
              </div>
              {recipient.nickname && (
                <div className="text-sm text-muted-foreground truncate">
                  {recipient.fullName}
                </div>
              )}
              <div className="text-sm text-muted-foreground truncate mt-0.5">
                {recipient.email || recipient.phone}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:flex-shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-border">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onEdit(recipient)}
              className="text-muted-foreground hover:text-foreground"
            >
              <Edit2 className="w-4 h-4 mr-2 sm:mr-0" />
              <span className="sm:hidden">Edit</span>
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onRemove(recipient)}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4 mr-2 sm:mr-0" />
              <span className="sm:hidden">Remove</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default RecipientListItem;