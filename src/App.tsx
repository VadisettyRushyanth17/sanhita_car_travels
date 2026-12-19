import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { TripProvider } from './context/TripContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { WhatsAppButton } from './components/WhatsAppAction';
import { MobileStickyBar } from './components/MobileStickyBar';
import { buildGeneralWhatsAppMessage } from './utils/whatsapp';
import { HomePage } from './pages/HomePage';
import { VehiclesPage } from './pages/VehiclesPage';
import { PackagesPage } from './pages/PackagesPage';
import { BookingPage } from './pages/BookingPage';
import { AboutPage } from './pages/AboutPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  return (
    <TripProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#F7F9FC] text-[#172B4D]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/vehicles" element={<VehiclesPage />} />
              <Route path="/packages" element={<PackagesPage />} />
              <Route path="/book" element={<BookingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <MobileStickyBar />
          <WhatsAppButton
            message={buildGeneralWhatsAppMessage()}
            label="WhatsApp"
            variant="floating"
            ariaLabel="Contact Sanhita Car Travels on WhatsApp"
            className="hidden lg:inline-flex"
          />
        </div>
      </BrowserRouter>
    </TripProvider>
  );
}

export default App;
