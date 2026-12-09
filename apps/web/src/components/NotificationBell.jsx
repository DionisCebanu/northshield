
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, AlertTriangle, Tag, Calendar, CheckCircle2, Info } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useNotifications } from '@/contexts/NotificationContext.jsx';
import { useTranslation } from '@/hooks/useTranslation.js';

export default function NotificationBell() {
  const { key } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [key]);
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearAll } = useNotifications();
  const { t } = useTranslation();

  const getIcon = (type) => {
    switch (type) {
      case 'alert': return <AlertTriangle className="w-4 h-4 text-destructive" />;
      case 'offer': return <Tag className="w-4 h-4 text-primary" />;
      case 'reminder': return <Calendar className="w-4 h-4 text-warning" />;
      case 'success': return <CheckCircle2 className="w-4 h-4 text-success" />;
      default: return <Info className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(date);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-full transition-all duration-200 active:scale-[0.98]">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-destructive rounded-full border-2 border-background"></span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 sm:w-96 p-0 mr-4 sm:mr-8 mt-2" align="end">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold">{t('notifications.title')}</h3>
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" className="h-auto py-1 px-2 text-xs" onClick={markAllAsRead}>
                {t('notifications.markAllAsRead')}
              </Button>
            )}
            {notifications.length > 0 && (
              <Button variant="ghost" size="sm" className="h-auto py-1 px-2 text-xs text-muted-foreground" onClick={clearAll}>
                {t('notifications.clearAll')}
              </Button>
            )}
          </div>
        </div>
        <ScrollArea className="h-[300px] sm:h-[400px]">
          {notifications.length > 0 ? (
            <div className="divide-y divide-border">
              {notifications.map((notification) => (
                <div 
                  key={notification.id} 
                  className={`p-4 flex gap-3 cursor-pointer transition-colors hover:bg-muted/50 ${!notification.read ? 'bg-primary/5' : ''}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="mt-0.5 flex-shrink-0">
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <p className={`text-sm font-medium truncate ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {t(`notifications.${notification.title}`) || notification.title}
                      </p>
                      {!notification.read && (
                        <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1.5 ml-2"></span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-1">
                      {notification.description}
                    </p>
                    <p className="text-[10px] text-muted-foreground/70">
                      {formatDate(notification.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-muted-foreground flex flex-col items-center justify-center h-full">
              <Bell className="w-8 h-8 mb-3 opacity-20" />
              <p>{t('notifications.noNotifications')}</p>
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
