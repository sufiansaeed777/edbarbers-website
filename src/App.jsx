import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';

import NavBar from "./components/NavBarBlinds";
import Footer from "./components/Footer";
import Breadcrumb from "./components/Breadcrumb";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Location from "./pages/Location";
import Gallery from "./pages/Gallery";
import AboutUs from "./pages/AboutUs";
import Northfleet from "./pages/locations/Northfleet";
import Chalk from "./pages/locations/Chalk";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <NavBar />
        <Breadcrumb />
        <Routes>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="location" element={<Location />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="locations/northfleet" element={<Northfleet />} />
          <Route path="locations/chalk" element={<Chalk />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </HelmetProvider>
  );
}
