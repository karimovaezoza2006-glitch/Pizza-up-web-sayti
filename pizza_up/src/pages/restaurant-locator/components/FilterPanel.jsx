import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFilterChange, onSearch }) => {
  const districtOptions = [
    { value: 'all', label: 'Barcha tumanlar' },
    { value: 'yunusabad', label: 'Yunusobod' },
    { value: 'chilonzor', label: 'Chilonzor' },
    { value: 'mirzo-ulugbek', label: 'Mirzo Ulug\'bek' },
    { value: 'yakkasaray', label: 'Yakkasaroy' },
    { value: 'sergeli', label: 'Sergeli' }
  ];

  const sortOptions = [
    { value: 'nearest', label: 'Eng yaqin' },
    { value: 'name', label: 'Nomi bo\'yicha' },
    { value: 'rating', label: 'Reyting bo\'yicha' }
  ];

  return (
    <div className="bg-card rounded-xl shadow-md border border-border p-6 space-y-6">
      <div className="flex items-center space-x-3 pb-4 border-b border-border">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Filter" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">Filtrlar</h3>
          <p className="text-sm text-muted-foreground">Qidiruv sozlamalari</p>
        </div>
      </div>
      <div className="space-y-4">
        <Input
          type="search"
          placeholder="Restoran yoki manzil qidirish..."
          value={filters?.searchQuery}
          onChange={(e) => onSearch(e?.target?.value)}
          className="w-full"
        />

        <Select
          label="Tuman"
          options={districtOptions}
          value={filters?.district}
          onChange={(value) => onFilterChange('district', value)}
        />

        <Select
          label="Saralash"
          options={sortOptions}
          value={filters?.sortBy}
          onChange={(value) => onFilterChange('sortBy', value)}
        />

        <div className="space-y-3 pt-2">
          <p className="text-sm font-medium text-foreground">Xususiyatlar</p>
          
          <Checkbox
            label="Faqat ochiq restoranlar"
            checked={filters?.openOnly}
            onChange={(e) => onFilterChange('openOnly', e?.target?.checked)}
          />

          <Checkbox
            label="Yetkazib berish mavjud"
            checked={filters?.deliveryAvailable}
            onChange={(e) => onFilterChange('deliveryAvailable', e?.target?.checked)}
          />

          <Checkbox
            label="Halol sertifikatlangan"
            checked={filters?.halalOnly}
            onChange={(e) => onFilterChange('halalOnly', e?.target?.checked)}
          />

          <Checkbox
            label="Yangi filiallar"
            checked={filters?.newOnly}
            onChange={(e) => onFilterChange('newOnly', e?.target?.checked)}
          />
        </div>
      </div>
      <button
        onClick={() => onFilterChange('reset', true)}
        className="w-full py-2.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-300 flex items-center justify-center space-x-2 border border-border rounded-lg hover:bg-surface"
      >
        <Icon name="RotateCcw" size={16} />
        <span>Filtrlarni tozalash</span>
      </button>
    </div>
  );
};

export default FilterPanel;