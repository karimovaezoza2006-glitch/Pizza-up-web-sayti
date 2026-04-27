import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MenuFilters = ({ 
  activeCategory, 
  onCategoryChange, 
  searchQuery, 
  onSearchChange,
  activeDietaryFilters,
  onDietaryFilterToggle,
  activeSpiceLevel,
  onSpiceLevelChange
}) => {
  const categories = [
    { id: 'all', label: 'Hammasi', icon: 'Pizza' },
    { id: 'classic', label: 'Klassik', icon: 'Crown' },
    { id: 'uzbek-fusion', label: "O\'zbek Fusion", icon: 'Sparkles' },
    { id: 'family', label: 'Oilaviy', icon: 'Users' },
    { id: 'vegetarian', label: 'Vegetarian', icon: 'Leaf' }
  ];

  const dietaryFilters = [
    { id: 'halal', label: 'Halal', icon: 'CheckCircle' },
    { id: 'vegetarian', label: 'Vegetarian', icon: 'Leaf' },
    { id: 'spicy', label: 'Achchiq', icon: 'Flame' },
    { id: 'new', label: 'Yangi', icon: 'Sparkles' }
  ];

  const spiceLevels = [
    { id: 'none', label: 'Achchiqsiz', icon: 'Circle' },
    { id: 'mild', label: 'Engil', icon: 'Flame' },
    { id: 'medium', label: "O\'rtacha", icon: 'Flame' },
    { id: 'hot', label: 'Achchiq', icon: 'Flame' }
  ];

  return (
    <div className="space-y-6">
      <div className="relative">
        <Icon 
          name="Search" 
          size={20} 
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="text"
          placeholder="Pitsa, ingredient yoki taom nomini qidiring..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e?.target?.value)}
          className="w-full pl-12 pr-4 py-3 bg-surface border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
        />
      </div>
      <div className="bg-surface rounded-xl p-4 border border-border">
        <h3 className="font-display text-lg font-semibold text-foreground mb-3 flex items-center space-x-2">
          <Icon name="Filter" size={20} color="var(--color-primary)" />
          <span>Kategoriyalar</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => onCategoryChange(category?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                activeCategory === category?.id
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-background hover:bg-primary/10 text-foreground'
              }`}
            >
              <Icon name={category?.icon} size={18} />
              <span className="font-medium text-sm">{category?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="bg-surface rounded-xl p-4 border border-border">
        <h3 className="font-display text-lg font-semibold text-foreground mb-3 flex items-center space-x-2">
          <Icon name="Utensils" size={20} color="var(--color-primary)" />
          <span>Ovqatlanish turlari</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {dietaryFilters?.map((filter) => (
            <button
              key={filter?.id}
              onClick={() => onDietaryFilterToggle(filter?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                activeDietaryFilters?.includes(filter?.id)
                  ? 'bg-success text-success-foreground shadow-md'
                  : 'bg-background hover:bg-success/10 text-foreground'
              }`}
            >
              <Icon name={filter?.icon} size={18} />
              <span className="font-medium text-sm">{filter?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="bg-surface rounded-xl p-4 border border-border">
        <h3 className="font-display text-lg font-semibold text-foreground mb-3 flex items-center space-x-2">
          <Icon name="Flame" size={20} color="var(--color-primary)" />
          <span>Achchiqlik darajasi</span>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {spiceLevels?.map((level) => (
            <button
              key={level?.id}
              onClick={() => onSpiceLevelChange(level?.id)}
              className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                activeSpiceLevel === level?.id
                  ? 'bg-warning text-warning-foreground shadow-md'
                  : 'bg-background hover:bg-warning/10 text-foreground'
              }`}
            >
              <Icon name={level?.icon} size={16} />
              <span className="font-medium text-xs">{level?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <Button 
        variant="outline" 
        fullWidth 
        iconName="RotateCcw" 
        iconPosition="left"
        onClick={() => {
          onCategoryChange('all');
          onSearchChange('');
          onSpiceLevelChange('none');
        }}
      >
        Filtrlarni tozalash
      </Button>
    </div>
  );
};

export default MenuFilters;