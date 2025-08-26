import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import VirtualOfficeKochi from "./pages/VirtualOfficeKochi";
import VirtualOfficeKakkanad from "./pages/VirtualOfficeKakkanad";
import VirtualOfficeStartups from "./pages/VirtualOfficeStartups";
import CompanyRegistrationVirtualOffice from "./pages/CompanyRegistrationVirtualOffice";
import GSTRegistrationVirtualOffice from "./pages/GSTRegistrationVirtualOffice";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import ManagedOffice from "./pages/ManagedOffice";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import RefundPolicy from "./pages/RefundPolicy";
import ShippingPolicy from "./pages/ShippingPolicy";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/virtual-office-kochi" element={<VirtualOfficeKochi />} />
          <Route path="/virtual-office-kakkanad" element={<VirtualOfficeKakkanad />} />
          <Route path="/virtual-office-for-startups-kochi" element={<VirtualOfficeStartups />} />
          <Route path="/company-registration-virtual-office-kochi" element={<CompanyRegistrationVirtualOffice />} />
          <Route path="/gst-registration-virtual-office-kochi" element={<GSTRegistrationVirtualOffice />} />
          <Route path="/managed-office" element={<ManagedOffice />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/shipping-policy" element={<ShippingPolicy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

