import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReferralCard = ({ referralData, onShare }) => {
  const handleCopyCode = () => {
    navigator.clipboard?.writeText(referralData?.code);
  };

  return (
    <div className="bg-gradient-to-br from-accent to-primary rounded-xl shadow-lg p-6 text-primary-foreground">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="font-display text-2xl font-bold mb-1">Do'stlaringizni taklif qiling</h3>
          <p className="text-primary-foreground/80 text-sm">Har bir do'stingiz uchun {referralData?.bonusAmount} ball oling</p>
        </div>
        <div className="w-12 h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center">
          <Icon name="Users" size={24} color="white" />
        </div>
      </div>
      <div className="bg-primary-foreground/10 rounded-lg p-4 mb-6">
        <p className="text-xs text-primary-foreground/80 mb-2">Sizning taklif kodingiz</p>
        <div className="flex items-center justify-between">
          <span className="font-mono text-2xl font-bold tracking-wider">{referralData?.code}</span>
          <Button variant="secondary" size="sm" iconName="Copy" onClick={handleCopyCode}>
            Nusxalash
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <p className="text-3xl font-bold mb-1">{referralData?.totalReferrals}</p>
          <p className="text-xs text-primary-foreground/80">Taklif qilingan</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-bold mb-1">{referralData?.successfulReferrals}</p>
          <p className="text-xs text-primary-foreground/80">Faol</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-bold mb-1">{referralData?.earnedPoints}</p>
          <p className="text-xs text-primary-foreground/80">Ball toplandi</p>
        </div>
      </div>
      <Button variant="secondary" fullWidth iconName="Share2" iconPosition="left" onClick={onShare}>
        Ulashish
      </Button>
    </div>
  );
};

export default ReferralCard;