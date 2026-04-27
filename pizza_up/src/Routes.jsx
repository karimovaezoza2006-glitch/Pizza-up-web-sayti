import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AboutOurStory from './pages/about-our-story';
import RestaurantLocator from './pages/restaurant-locator';
import InteractiveMenu from './pages/interactive-menu';
import AccountDashboard from './pages/account-dashboard';
import OrderTracking from './pages/order-tracking';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Homepage />} />
        <Route path="/about-our-story" element={<AboutOurStory />} />
        <Route path="/restaurant-locator" element={<RestaurantLocator />} />
        <Route path="/interactive-menu" element={<InteractiveMenu />} />
        <Route path="/account-dashboard" element={<AccountDashboard />} />
        <Route path="/order-tracking" element={<OrderTracking />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
