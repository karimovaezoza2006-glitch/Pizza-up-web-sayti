import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const NotificationPreferences = () => {
  const [preferences, setPreferences] = useState({
    sms: true,
    push: true,
    email: false
  });

  const handleToggle = (type) => {
    setPreferences(prev => ({
      ...prev,
      [type]: !prev?.[type]
    }));
  };

  const notificationTypes = [
    {
      id: 'sms',
      icon: 'MessageSquare',
      title: 'SMS xabarnomalar',
      description: 'Buyurtma holati haqida SMS orqali xabar oling'
    },
    {
      id: 'push',
      icon: 'Bell',
      title: 'Push xabarnomalar',
      description: 'Ilova orqali real vaqtda xabarnomalar'
    },
    {
      id: 'email',
      icon: 'Mail',
      title: 'Email xabarnomalar',
      description: 'Buyurtma tafsilotlarini emailga oling'
    }
  ];

  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
      <h3 className="font-display text-xl font-semibold text-foreground mb-4">Xabarnoma sozlamalari</h3>
      <div className="space-y-4">
        {notificationTypes?.map((type) => (
          <div key={type?.id} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-surface transition-colors duration-300">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name={type?.icon} size={20} color="var(--color-primary)" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-foreground mb-1">{type?.title}</h4>
              <p className="text-sm text-muted-foreground">{type?.description}</p>
            </div>
            <Checkbox
              checked={preferences?.[type?.id]}
              onChange={() => handleToggle(type?.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationPreferences;