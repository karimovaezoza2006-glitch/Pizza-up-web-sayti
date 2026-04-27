import React from 'react';
import Icon from '../../../components/AppIcon';

const MapView = ({ locations, selectedLocation, onLocationSelect }) => {
  const centerLat = selectedLocation ? selectedLocation?.lat : 41.2995;
  const centerLng = selectedLocation ? selectedLocation?.lng : 69.2401;

  return (
    <div className="bg-card rounded-xl shadow-lg overflow-hidden border border-border">
      <div className="bg-surface border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Map" size={20} color="var(--color-primary)" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Restoran xaritasi
              </h3>
              <p className="text-sm text-muted-foreground">
                {locations?.length} ta filial mavjud
              </p>
            </div>
          </div>
          {selectedLocation && (
            <button
              onClick={() => onLocationSelect(null)}
              className="text-sm text-primary hover:text-primary/80 transition-colors duration-300 flex items-center space-x-1"
            >
              <Icon name="X" size={16} />
              <span>Tozalash</span>
            </button>
          )}
        </div>
      </div>
      <div className="relative h-[500px] bg-surface">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Pizza Up Restoranlar Xaritasi"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${centerLat},${centerLng}&z=12&output=embed`}
          className="border-0"
        />
        
        <div className="absolute bottom-4 left-4 right-4 bg-background/95 backdrop-blur-sm rounded-lg border border-border p-4 shadow-lg">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground mb-1">
                Yetkazib berish zonalari
              </p>
              <p className="text-xs text-muted-foreground">
                Har bir restoran o'z atrofida 5-7 km radiusda yetkazib berish xizmatini taqdim etadi. Aniq ma'lumot uchun restoran bilan bog'laning.
              </p>
            </div>
          </div>
        </div>
      </div>
      {selectedLocation && (
        <div className="bg-surface border-t border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="MapPin" size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">{selectedLocation?.name}</h4>
                <p className="text-sm text-muted-foreground">{selectedLocation?.address}</p>
              </div>
            </div>
            <button
              onClick={() => window.open(`https://www.google.com/maps?q=${selectedLocation?.lat},${selectedLocation?.lng}`, '_blank')}
              className="text-primary hover:text-primary/80 transition-colors duration-300 flex items-center space-x-2"
            >
              <Icon name="ExternalLink" size={18} />
              <span className="text-sm font-medium">Ochish</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;