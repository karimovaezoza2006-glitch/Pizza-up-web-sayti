import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { path: '/homepage', label: 'Home', icon: 'Home' },
    { path: '/interactive-menu', label: 'Menu', icon: 'UtensilsCrossed' },
    { path: '/order-tracking', label: 'Track Order', icon: 'MapPin' },
    { path: '/restaurant-locator', label: 'Locations', icon: 'Store' },
    { path: '/about-our-story', label: 'Our Story', icon: 'Heart' }
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/homepage" className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-300">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Pizza" size={24} color="var(--color-primary)" />
              </div>
              <span className="font-display text-2xl font-bold text-primary">Pizza Up</span>
            </Link>

            <nav className="hidden lg:flex items-center space-x-1">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'text-foreground hover:bg-surface hover:text-primary'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span className="font-medium">{item?.label}</span>
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center space-x-3">
              <Link to="/account-dashboard">
                <Button variant="ghost" iconName="User" iconPosition="left">
                  Account
                </Button>
              </Link>
              <Button variant="default" iconName="ShoppingCart" iconPosition="left">
                Order Now
              </Button>
            </div>

            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg hover:bg-surface transition-colors duration-300"
              aria-label="Toggle mobile menu"
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
            </button>
          </div>
        </div>
      </header>
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
            onClick={toggleMobileMenu}
          />
          <nav className="absolute top-16 left-0 right-0 bg-background border-b border-border shadow-lg animate-slide-in-from-top">
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={toggleMobileMenu}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'text-foreground hover:bg-surface'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <span className="font-medium">{item?.label}</span>
                </Link>
              ))}
              <div className="pt-4 border-t border-border space-y-2">
                <Link to="/account-dashboard" onClick={toggleMobileMenu}>
                  <Button variant="ghost" fullWidth iconName="User" iconPosition="left">
                    Account
                  </Button>
                </Link>
                <Button variant="default" fullWidth iconName="ShoppingCart" iconPosition="left">
                  Order Now
                </Button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;