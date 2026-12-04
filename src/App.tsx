import React, { useState } from 'react';
import { GYMS, INITIAL_DEMO_PASSES } from './data/gyms';
import {
  GymFilterState,
  GymPass,
  InfoTopic,
  PageRoute,
  PassPlanType,
  RefundRequest,
  UserProfile,
} from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { GymListPage } from './components/GymListPage';
import { ComparePage } from './components/ComparePage';
import { GymProfilePage } from './components/GymProfilePage';
import { CheckoutPage } from './components/CheckoutPage';
import { ConfirmationPage } from './components/ConfirmationPage';
import { AccountPage } from './components/AccountPage';
import {
  AreaGuidePage,
  ForGymsPage,
  HowItWorksPage,
  InfoTopicPage,
  PartnerDashboardPage,
  PartnerScannerPage,
} from './components/InfoAndGuidePages';
import { AreaNotifyModal, WhatsAppDrawer } from './components/WhatsAppDrawer';

const DEFAULT_FILTERS: GymFilterState = {
  searchQuery: '',
  maxOnlinePrice: null,
  under3000: false,
  ladiesHoursOnly: false,
  womenOnly: false,
  noAdmissionFee: true,
  facilities: [],
  opensBefore7am: false,
  openAfter10pm: false,
  maxDistanceKm: null,
};

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [infoTopic, setInfoTopic] = useState<InfoTopic>('about');
  const [filters, setFilters] = useState<GymFilterState>(DEFAULT_FILTERS);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [selectedGymId, setSelectedGymId] = useState<string>('lakeview-fitness');
  const [checkoutPlan, setCheckoutPlan] = useState<PassPlanType>('trial');
  const [passes, setPasses] = useState<GymPass[]>(INITIAL_DEMO_PASSES);
  const [latestPass, setLatestPass] = useState<GymPass>(INITIAL_DEMO_PASSES[0]);
  const [refunds, setRefunds] = useState<RefundRequest[]>([]);
  const [user, setUser] = useState<UserProfile>({
    isLoggedIn: false,
    name: 'Faizuddin Fardin',
    phone: '01876271xxx',
    email: 'faizuddin.fardin@example.com',
    preferredArea: 'Dhanmondi',
  });

  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [whatsAppContext, setWhatsAppContext] = useState('GymHub BD Support');
  const [comingSoonArea, setComingSoonArea] = useState<'Uttara' | 'Wari' | null>(null);

  const navigate = (nextRoute: PageRoute, topic?: InfoTopic) => {
    if (topic) setInfoTopic(topic);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSearchSubmit = (query: string) => {
    setFilters({ ...DEFAULT_FILTERS, searchQuery: query });
    navigate('gyms');
  };

  const handleQuickFilter = (patch: Partial<GymFilterState>) => {
    setFilters({
      ...DEFAULT_FILTERS,
      ...patch,
    });
    navigate('gyms');
  };

  const handleToggleCompare = (gymId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(gymId)) {
        return prev.filter((id) => id !== gymId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), gymId];
      }
      return [...prev, gymId];
    });
  };

  const handleSelectGym = (gymId: string) => {
    setSelectedGymId(gymId);
    navigate('gym-profile');
  };

  const handleStartCheckout = (gymId: string, plan: PassPlanType) => {
    setSelectedGymId(gymId);
    setCheckoutPlan(plan);
    navigate('checkout');
  };

  const handleCompletePayment = (newPass: GymPass) => {
    setPasses((prev) => {
      const withoutSameId = prev.filter((p) => p.bookingId !== newPass.bookingId);
      return [newPass, ...withoutSameId];
    });
    setLatestPass(newPass);
    navigate('confirmation');
  };

  const handleOpenWhatsApp = (context?: string) => {
    setWhatsAppContext(context || 'GymHub BD Support');
    setWhatsAppOpen(true);
  };

  const selectedGym = GYMS.find((g) => g.id === selectedGymId) || GYMS[0];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111315]">
      <Navbar currentRoute={route} onNavigate={navigate} user={user} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            gyms={GYMS}
            onSearchSubmit={handleSearchSubmit}
            onQuickFilter={handleQuickFilter}
            onOpenComingSoon={(area) => setComingSoonArea(area)}
            onSelectGym={handleSelectGym}
            onStartCheckout={handleStartCheckout}
            onNavigate={navigate}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}

        {route === 'gyms' && (
          <GymListPage
            gyms={GYMS}
            filters={filters}
            compareIds={compareIds}
            onChangeFilters={setFilters}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
            onToggleCompare={handleToggleCompare}
            onSelectGym={handleSelectGym}
            onStartCheckout={handleStartCheckout}
            onNavigate={navigate}
          />
        )}

        {route === 'compare' && (
          <ComparePage
            allGyms={GYMS}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
            onSetCompareIds={setCompareIds}
            onSelectGym={handleSelectGym}
            onStartCheckout={handleStartCheckout}
            onNavigate={navigate}
          />
        )}

        {route === 'gym-profile' && (
          <GymProfilePage
            gym={selectedGym}
            onBack={() => navigate('gyms')}
            onStartCheckout={handleStartCheckout}
            onOpenWhatsApp={handleOpenWhatsApp}
            onNavigate={navigate}
          />
        )}

        {route === 'checkout' && (
          <CheckoutPage
            gym={selectedGym}
            planType={checkoutPlan}
            user={user}
            existingPassCount={passes.length}
            onChangePlan={setCheckoutPlan}
            onBack={() => navigate('gym-profile')}
            onCompletePayment={handleCompletePayment}
            onNavigateInfo={navigate}
          />
        )}

        {route === 'confirmation' && (
          <ConfirmationPage
            pass={latestPass}
            onNavigate={navigate}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}

        {route === 'account' && (
          <AccountPage
            user={user}
            passes={passes}
            refunds={refunds}
            onUpdateUser={setUser}
            onSubmitRefund={(req) => setRefunds((prev) => [req, ...prev])}
          />
        )}

        {route === 'how-it-works' && (
          <HowItWorksPage onNavigate={navigate} onOpenWhatsApp={handleOpenWhatsApp} />
        )}

        {route === 'for-gyms' && (
          <ForGymsPage onNavigate={navigate} onOpenWhatsApp={handleOpenWhatsApp} />
        )}

        {route === 'partner-scanner' && <PartnerScannerPage onNavigate={navigate} />}

        {route === 'partner-dashboard' && <PartnerDashboardPage onNavigate={navigate} />}

        {route === 'area-guide' && <AreaGuidePage onNavigate={navigate} />}

        {route === 'info' && (
          <InfoTopicPage
            topic={infoTopic}
            onNavigate={navigate}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onOpenWhatsApp={handleOpenWhatsApp} />

      <WhatsAppDrawer
        isOpen={whatsAppOpen}
        contextText={whatsAppContext}
        onClose={() => setWhatsAppOpen(false)}
      />

      <AreaNotifyModal
        area={comingSoonArea}
        onClose={() => setComingSoonArea(null)}
      />
    </div>
  );
}
