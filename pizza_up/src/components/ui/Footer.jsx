import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const quickLinks = [
    { path: '/interactive-menu', label: 'Menu' },
    { path: '/order-tracking', label: 'Track Order' },
    { path: '/restaurant-locator', label: 'Locations' },
    { path: '/about-our-story', label: 'Our Story' }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: 'Facebook', url: '#' },
    { name: 'Instagram', icon: 'Instagram', url: '#' },
    { name: 'Twitter', icon: 'Twitter', url: '#' }
  ];

  const contactInfo = [
    { icon: 'Phone', text: '+998 71 123 4567' },
    { icon: 'Mail', text: 'hello@pizzaup.uz' },
    { icon: 'MapPin', text: 'Tashkent, Uzbekistan' }
  ];

  return (
    <footer className="bg-surface border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/homepage" className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-300">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Pizza" size={24} color="var(--color-primary)" />
              </div>
              <span className="font-display text-2xl font-bold text-primary">Pizza Up</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Authentic Italian craftsmanship meets Uzbek hospitality. Premium pizza delivered with cultural respect and family values.
            </p>
            <div className="flex items-center space-x-3">
              {socialLinks?.map((social) => (
                <a
                  key={social?.name}
                  href={social?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-primary/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all duration-300"
                  aria-label={social?.name}
                >
                  <Icon name={social?.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks?.map((link) => (
                <li key={link?.path}>
                  <Link
                    to={link?.path}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center space-x-2"
                  >
                    <Icon name="ChevronRight" size={16} />
                    <span>{link?.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3">
              {contactInfo?.map((info, index) => (
                <li key={index} className="flex items-start space-x-3 text-muted-foreground">
                  <Icon name={info?.icon} size={18} className="mt-0.5 flex-shrink-0" color="var(--color-primary)" />
                  <span className="text-sm">{info?.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Opening Hours</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span className="font-medium text-foreground">10:00 - 23:00</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday - Sunday</span>
                <span className="font-medium text-foreground">09:00 - 00:00</span>
              </div>
              <div className="mt-4 p-3 bg-success/10 rounded-lg border border-success/20">
                <div className="flex items-center space-x-2">
                  <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                  <span className="text-success font-medium text-xs">Halal Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {currentYear} Pizza Up. All rights reserved. Made with <Icon name="Heart" size={14} className="inline mx-1" color="var(--color-error)" /> in Uzbekistan
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <Link to="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                Terms of Service
              </Link>
              <Link to="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;