import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import InteractiveMuseumMap from './pages/interactive-museum-map';
import TourDetails from './pages/tour-details';
import TourDiscovery from './pages/tour-discovery';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<InteractiveMuseumMap />} />
        <Route path="/interactive-museum-map" element={<InteractiveMuseumMap />} />
        <Route path="/tour-details" element={<TourDetails />} />
        <Route path="/tour-discovery" element={<TourDiscovery />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
