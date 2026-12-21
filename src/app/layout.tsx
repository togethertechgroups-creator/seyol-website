import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Lato } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/layout/CartDrawer';
import { QuickEnquiryModal } from '../components/interactive/QuickEnquiryModal';
import { CartProvider } from '../context/CartContext';
import { VideoAuthProvider } from '../context/VideoAuthContext';
import { BookingModalProvider } from '../context/BookingModalContext';
import { QuickEnquiryProvider } from '../context/QuickEnquiryContext';
import { VisitorJourneyProvider } from '../context/VisitorJourneyContext';
import { AuthProvider } from '../context/AuthContext';
import { AdminDataProvider } from '../context/AdminDataContext';
import { CmsDynamicProvider } from '../context/CmsDynamicContext';
import { PortalDataProvider } from '../context/PortalDataContext';
import { AnnouncementTicker, StickyJourneyCTA, FloatingHelpWidget } from '../components/seyol';
import { BookingWizardModal } from '../components/booking/BookingWizardModal';
import { PortalAuthModal } from '../components/auth/PortalAuthModal';
import { ScrollObserver } from '../components/shared/ScrollObserver';
import { FifteenMinuteCallProvider } from '../context/FifteenMinuteCallContext';
import { FifteenMinuteCallModal } from '../components/booking/FifteenMinuteCallModal';
import { RequestPricingProvider } from '../context/RequestPricingContext';
import { RequestPricingModal } from '../components/interactive/RequestPricingModal';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  style: ['normal', 'italic'],
});

const lato = Lato({
  weight: ['300', '400', '700', '900'],
  subsets: ['latin'],
  variable: '--font-lato',
  display: 'swap',
  style: ['normal', 'italic'],
});

const garet = localFont({
  src: '../../public/fonts/Garet-Medium.otf',
  variable: '--font-garet',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SEYOL | Traditional Indian Mother & Baby Care',
  description:
    'Dedicated traditional Indian mother and newborn care serving modern families across pregnancy, birth, postpartum confinement, and infant bodywork.',
  keywords: [
    'postpartum massage Chennai',
    'confinement care Tamil Nadu',
    'infant massage classes',
    'traditional belly binding kattu',
    'birth doula Chennai',
    'SEY baby massage oil',
    'nalangu maavu bath powder',
  ],
  authors: [{ name: 'SEYOL Mother & Baby Care' }],
  openGraph: {
    title: 'SEYOL | Traditional Indian Mother & Baby Care',
    description:
      'Harmonising time-honoured postpartum traditions with evidence-informed clinical safety for mother and newborn.',
    url: 'https://seyolpregnancycare.com',
    siteName: 'SEYOL',
    locale: 'en_GB',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#7B1131',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${garet.variable} ${playfair.variable} ${lato.variable}` }>
      <body className="bg-cream text-brown min-h-screen flex flex-col antialiased selection:bg-maroon selection:text-cream-light">
        <AuthProvider>
          <VisitorJourneyProvider>
            <CartProvider>
              <VideoAuthProvider>
                <AdminDataProvider>
                  <CmsDynamicProvider>
                  <PortalDataProvider>
                  <BookingModalProvider>
                    <FifteenMinuteCallProvider>
                    <RequestPricingProvider>
                    <QuickEnquiryProvider>
                      <Header />
                      <ScrollObserver />
                      <main className="flex-1 w-full">{children}</main>
                      <Footer />
                      <CartDrawer />
                      <QuickEnquiryModal />
                      <RequestPricingModal />
                      <BookingWizardModal />
                      <PortalAuthModal />
                      <StickyJourneyCTA />
                      <FloatingHelpWidget />
                      <FifteenMinuteCallModal />
                    </QuickEnquiryProvider>
                    </RequestPricingProvider>
                  </FifteenMinuteCallProvider>
                  </BookingModalProvider>
                  </PortalDataProvider>
                  </CmsDynamicProvider>
                </AdminDataProvider>
              </VideoAuthProvider>
            </CartProvider>
          </VisitorJourneyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
