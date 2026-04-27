import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const LocationDetails = ({ location, onClose }) => {
  if (!location) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm">
      <div className="bg-background rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-background border-b border-border px-6 py-4 flex items-center justify-between z-10">
          <h2 className="font-display text-2xl font-bold text-foreground">{location?.name}</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-lg hover:bg-surface transition-colors duration-300 flex items-center justify-center"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative h-64 rounded-xl overflow-hidden">
              <Image
                src={location?.image}
                alt={location?.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title={location?.name}
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${location?.lat},${location?.lng}&z=15&output=embed`}
                className="border-0 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-surface rounded-lg p-4 border border-border">
                <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="MapPin" size={18} color="var(--color-primary)" />
                  <span>Manzil</span>
                </h3>
                <p className="text-sm text-muted-foreground">{location?.address}</p>
                <p className="text-xs text-muted-foreground mt-2">{location?.landmark}</p>
              </div>

              <div className="bg-surface rounded-lg p-4 border border-border">
                <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="Phone" size={18} color="var(--color-primary)" />
                  <span>Aloqa</span>
                </h3>
                <a href={`tel:${location?.phone}`} className="text-sm text-primary hover:text-primary/80 transition-colors duration-300">
                  {location?.phone}
                </a>
              </div>

              {location?.parking && (
                <div className="bg-surface rounded-lg p-4 border border-border">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                    <Icon name="Car" size={18} color="var(--color-primary)" />
                    <span>Avtoturargoh</span>
                  </h3>
                  <p className="text-sm text-muted-foreground">{location?.parking}</p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="bg-surface rounded-lg p-4 border border-border">
                <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="Clock" size={18} color="var(--color-primary)" />
                  <span>Ish vaqti</span>
                </h3>
                <div className="space-y-2">
                  {location?.hours?.map((hour, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{hour?.day}</span>
                      <span className="text-foreground font-medium">{hour?.open} - {hour?.close}</span>
                    </div>
                  ))}
                </div>
                {location?.prayerTimeNote && (
                  <p className="text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
                    {location?.prayerTimeNote}
                  </p>
                )}
              </div>
            </div>
          </div>

          {location?.specialties && location?.specialties?.length > 0 && (
            <div className="bg-surface rounded-lg p-4 border border-border">
              <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                <Icon name="Star" size={18} color="var(--color-primary)" />
                <span>Maxsus taomlar</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {location?.specialties?.map((specialty, index) => (
                  <span key={index} className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-sm font-medium">
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          )}

          {location?.communityEvents && location?.communityEvents?.length > 0 && (
            <div className="bg-surface rounded-lg p-4 border border-border">
              <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                <Icon name="Users" size={18} color="var(--color-primary)" />
                <span>Jamoa tadbirlari</span>
              </h3>
              <div className="space-y-2">
                {location?.communityEvents?.map((event, index) => (
                  <div key={index} className="flex items-start space-x-3 text-sm">
                    <Icon name="CheckCircle" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{event}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              variant="default"
              fullWidth
              iconName="Navigation"
              iconPosition="left"
              onClick={() => window.open(`https://www.google.com/maps?q=${location?.lat},${location?.lng}`, '_blank')}
            >
              Yo'nalish olish
            </Button>
            <Button
              variant="outline"
              fullWidth
              iconName="Phone"
              iconPosition="left"
              onClick={() => window.location.href = `tel:${location?.phone}`}
            >
              Qo'ng'iroq qilish
            </Button>
            <Button
              variant="secondary"
              fullWidth
              iconName="ShoppingCart"
              iconPosition="left"
            >
              Buyurtma berish
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationDetails;