import React from 'react';
import Image from '../../../components/AppImage';

import Button from '../../../components/ui/Button';

const FamilyMembersCard = ({ members, onAddMember, onEditMember }) => {
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-xl font-bold text-foreground">Oila a'zolari</h3>
        <Button variant="outline" size="sm" iconName="UserPlus" iconPosition="left" onClick={onAddMember}>
          A'zo qo'shish
        </Button>
      </div>
      <div className="space-y-4">
        {members?.map((member) => (
          <div key={member?.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary/50 transition-colors duration-300">
            <div className="flex items-center space-x-4">
              <Image
                src={member?.avatar}
                alt={member?.avatarAlt}
                className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
              />
              <div>
                <h4 className="font-semibold text-foreground">{member?.name}</h4>
                <p className="text-sm text-muted-foreground">{member?.relation}</p>
                <div className="flex items-center space-x-2 mt-1">
                  {member?.preferences?.map((pref, index) => (
                    <span key={index} className="px-2 py-0.5 bg-surface rounded-full text-xs text-muted-foreground">
                      {pref}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <Button variant="ghost" size="sm" iconName="Edit" onClick={() => onEditMember(member?.id)} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FamilyMembersCard;