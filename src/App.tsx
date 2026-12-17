import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from 'react';
import ScrollToTop from "./components/ScrollToTop";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

// Lazy load all page components
const Index = lazy(() => import('./pages/Index'));
const VirtualOfficeKochi = lazy(() => import('./pages/VirtualOfficeKochi'));
const VirtualOfficeAddress = lazy(() => import('./pages/VirtualOfficeAddress'));
const VirtualOfficeKakkanad = lazy(() => import('./pages/VirtualOfficeKakkanad'));
const VirtualOfficeStartups = lazy(() => import('./pages/VirtualOfficeStartups'));
const CompanyRegistrationVirtualOffice = lazy(() => import('./pages/CompanyRegistrationVirtualOffice'));
const GSTRegistrationVirtualOffice = lazy(() => import('./pages/GSTRegistrationVirtualOffice'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Contact = lazy(() => import('./pages/Contact'));
const ManagedOffice = lazy(() => import('./pages/ManagedOffice'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Pay = lazy(() => import('./pages/Pay'));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy'));
const ShippingPolicy = lazy(() => import('./pages/ShippingPolicy'));

// Loading component
const Loading = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
  </div>
);


const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/virtual-office-kochi" element={<VirtualOfficeKochi />} />
        <Route path="/virtual-office-kochi-address" element={<VirtualOfficeAddress />} />
        <Route path="/virtual-office-kakkanad" element={<VirtualOfficeKakkanad />} />
        <Route path="/virtual-office-for-startups-kochi" element={<VirtualOfficeStartups />} />
        <Route path="/company-registration-virtual-office-kochi" element={<CompanyRegistrationVirtualOffice />} />
        <Route path="/gst-registration-virtual-office-kochi" element={<GSTRegistrationVirtualOffice />} />
        <Route path="/managed-office" element={<ManagedOffice />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pay" element={<Pay />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
    <FloatingWhatsApp />
  </BrowserRouter>
);

export default App;

