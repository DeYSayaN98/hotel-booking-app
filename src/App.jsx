import { useEffect, useMemo, useState } from 'react';
import { DEMO_ADMIN } from './config/constants';
import { DEFAULT_SETTINGS } from './data/seed';
import { useLodgeData } from './hooks/useLodgeData';
import { hashPassword } from './lib/auth';
import { getAvailability } from './lib/availability';
import { addDays, isISODate, todayISO } from './lib/dates';
import { can, permissionsFor } from './lib/permissions';

import Loader from './components/layout/Loader';
import Toast from './components/layout/Toast';
import PublicHeader from './components/layout/PublicHeader';
import Footer from './components/layout/Footer';
import Hero from './components/public/Hero';
import AvailabilityResults from './components/public/AvailabilityResults';
import StorySection from './components/public/StorySection';
import RoomsSection from './components/public/RoomsSection';
import OffersAndServices from './components/public/OffersAndServices';
import DiningSection from './components/public/DiningSection';
import DiscoverSection from './components/public/DiscoverSection';
import GallerySection from './components/public/GallerySection';
import ReviewsSection from './components/public/ReviewsSection';
import EnquirySection from './components/public/EnquirySection';
import AdminHeader from './components/admin/AdminHeader';
import AdminTabs, { ADMIN_TABS } from './components/admin/AdminTabs';
import OverviewTab from './components/admin/OverviewTab';
import EnquiriesTab from './components/admin/EnquiriesTab';
import BookingsTab from './components/admin/BookingsTab';
import InventoryTab from './components/admin/InventoryTab';
import OffersTab from './components/admin/OffersTab';
import ServicesTab from './components/admin/ServicesTab';
import MenuTab from './components/admin/MenuTab';
import DiscoverTab from './components/admin/DiscoverTab';
import GalleryTab from './components/admin/GalleryTab';
import FeedbackTab from './components/admin/FeedbackTab';
import SettingsTab from './components/admin/SettingsTab';
import UsersTab from './components/admin/UsersTab';
import RolesTab from './components/admin/RolesTab';
import IntegrationsTab from './components/admin/IntegrationsTab';
import RoomModal from './components/modals/RoomModal';
import DishModal from './components/modals/DishModal';
import LoginModal from './components/modals/LoginModal';
import LightboxModal from './components/modals/LightboxModal';
import EnquiryNotesModal from './components/modals/EnquiryNotesModal';
import LegalModal from './components/modals/LegalModal';

const emptyEnquiry = {
  name: '',
  phone: '',
  email: '',
  checkIn: '',
  checkOut: '',
  guests: 2,
  roomCategory: '',
  message: '',
  source: 'Direct Website Enquiry',
};
const idNumber = (id) => Number(String(id).split('-')[1]) || 0;
const bySort = (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0);

export default function App() {
  const lodge = useLodgeData();
  const { categories: roomCategories, rooms: physicalRooms, bookings, enquiries, offers, services } = lodge;
  const { menuCategories, dishes, attractions, gallery, feedback, policies, roles, users } = lodge;
  const settings = useMemo(
    () => ({ ...DEFAULT_SETTINGS, ...lodge.settings.find((s) => s.id === 'site') }),
    [lodge.settings],
  );

  // --- UI state ---
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [loaderRemoved, setLoaderRemoved] = useState(false);
  const [viewMode, setViewMode] = useState('public');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [roomFilter, setRoomFilter] = useState('all');
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [activeRoomModal, setActiveRoomModal] = useState(null);
  const [selectedDish, setSelectedDish] = useState(null);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [legalModal, setLegalModal] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [enquiryForm, setEnquiryForm] = useState(emptyEnquiry);
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState(DEMO_ADMIN.email);
  const [loginPassword, setLoginPassword] = useState(DEMO_ADMIN.password);
  const [loginError, setLoginError] = useState('');
  const [currentUserId, setCurrentUserId] = useState(null);
  const [adminSubTab, setAdminSubTab] = useState('overview');
  const [crmStatusFilter, setCrmStatusFilter] = useState('All');
  const [crmSearch, setCrmSearch] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [phase2Enabled, setPhase2Enabled] = useState(false);

  // --- Who is signed in and what may they do? (looked up live, so permission changes apply at once) ---
  const currentUser = users.find((u) => u.id === currentUserId && u.isActive);
  const role = currentUser && roles.find((r) => r.id === currentUser.roleId);
  const isAuthenticated = !!(currentUser && role);
  const allow = (moduleId, action = 'read') => can(role, moduleId, action);
  const perms = (moduleId) => permissionsFor(role, moduleId);
  const visibleTabs = ADMIN_TABS.filter((t) => t.modules.some((m) => allow(m)));
  const activeTab = visibleTabs.some((t) => t.id === adminSubTab) ? adminSubTab : visibleTabs[0]?.id;

  useEffect(() => {
    const t1 = setTimeout(() => setCurtainOpen(true), 650);
    const t2 = setTimeout(() => setLoaderRemoved(true), 1450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.title = `${settings.brandName} | ${settings.tagline}`;
  }, [settings.brandName, settings.tagline]);
  useEffect(() => {
    if (viewMode === 'admin' && !isAuthenticated) setViewMode('public');
  }, [viewMode, isAuthenticated]);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4200);
  };
  const scrollToSection = (id, prefillCategory) => {
    setMobileMenuOpen(false);
    if (prefillCategory) setEnquiryForm((p) => ({ ...p, roomCategory: prefillCategory }));
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // --- Availability (single source of truth: lib/availability.js) ---
  const activeCategories = useMemo(() => roomCategories.filter((c) => c.isActive), [roomCategories]);
  const datesChosen = isISODate(enquiryForm.checkIn) && enquiryForm.checkOut > enquiryForm.checkIn;
  const publicRange = datesChosen
    ? { checkIn: enquiryForm.checkIn, checkOut: enquiryForm.checkOut }
    : { checkIn: todayISO(), checkOut: addDays(todayISO(), 1) };
  const publicAvailability = useMemo(
    () => getAvailability({ categories: roomCategories, rooms: physicalRooms, bookings, ...publicRange }),
    [roomCategories, physicalRooms, bookings, publicRange.checkIn, publicRange.checkOut], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const todayAvailability = useMemo(
    () =>
      getAvailability({
        categories: roomCategories,
        rooms: physicalRooms,
        bookings,
        checkIn: todayISO(),
        checkOut: addDays(todayISO(), 1),
      }),
    [roomCategories, physicalRooms, bookings],
  );
  const totals = Object.values(todayAvailability).reduce(
    (s, a) => ({
      total: s.total + a.total,
      booked: s.booked + a.booked,
      free: s.free + a.available,
      maint: s.maint + a.maintenance,
    }),
    { total: 0, booked: 0, free: 0, maint: 0 },
  );
  const onCheckAvailability = () => {
    setAvailabilityChecked(true);
    setTimeout(() => scrollToSection('availability-results'), 50);
  };

  // --- Public actions ---
  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    const f = enquiryForm;
    if (!f.name.trim() || !f.phone.trim()) return;
    if (f.checkIn && f.checkOut && f.checkOut <= f.checkIn)
      return triggerToast('Check-out must be after check-in.');
    try {
      const saved = await lodge.create('enquiries', {
        name: f.name.trim(),
        phone: f.phone.trim(),
        email: f.email.trim() || 'Not provided',
        checkIn: f.checkIn || 'Flexible',
        checkOut: f.checkOut || 'Flexible',
        guests: Number(f.guests) || 2,
        roomCategory: f.roomCategory || activeCategories[0]?.name || '',
        status: 'New',
        source: f.source,
        notes: f.message.trim() || `Submitted via ${settings.brandName} website.`,
        createdAt: new Date().toLocaleString('en-IN', {
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        }),
      });
      triggerToast(`Thank you, ${saved.name}. Your stay enquiry (${saved.id}) has been registered.`);
      setEnquiryForm(emptyEnquiry);
    } catch (err) {
      triggerToast(err.message);
    }
  };

  // New reviews are saved hidden; staff publish them from Admin > Guest Feedback.
  const handleFeedbackSubmit = (f) =>
    lodge.create('feedback', {
      guestName: f.guestName.trim(),
      location: f.location.trim(),
      rating: Number(f.rating),
      comment: f.comment.trim(),
      isActive: false,
      createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    });

  // --- Staff sign-in ---
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    try {
      const hash = await hashPassword(loginPassword);
      const user = users.find(
        (u) =>
          u.isActive && u.email.toLowerCase() === loginEmail.trim().toLowerCase() && u.passwordHash === hash,
      );
      const userRole = user && roles.find((r) => r.id === user.roleId);
      if (!user || !userRole) return setLoginError('Invalid email or password.');
      const first = ADMIN_TABS.find((t) => t.modules.some((m) => can(userRole, m)));
      if (!first)
        return setLoginError('Your role has no access yet. Ask the Owner to update your permissions.');
      setCurrentUserId(user.id);
      setAdminSubTab(first.id);
      setShowLoginModal(false);
      setLoginError('');
      setViewMode('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setLoginError(err.message);
    }
  };

  // --- Admin actions (permission is checked here as well as hidden in the UI) ---
  const updateEnquiryStatus = async (id, status) => {
    if (!allow('enquiries', 'update')) return;
    try {
      await lodge.update('enquiries', id, { status });
    } catch (err) {
      return triggerToast(err.message);
    }
    setSelectedEnquiry((p) => (p?.id === id ? { ...p, status } : p));
  };
  const updateEnquiryNotes = async (id, notes) => {
    if (!allow('enquiries', 'update')) return;
    setSelectedEnquiry((p) => (p?.id === id ? { ...p, notes } : p));
    try {
      await lodge.update('enquiries', id, { notes });
    } catch (err) {
      triggerToast(err.message);
    }
  };

  // --- Derived lists for the public site ---
  const sortedEnquiries = useMemo(
    () => [...enquiries].sort((a, b) => idNumber(b.id) - idNumber(a.id)),
    [enquiries],
  );
  const filteredEnquiries = sortedEnquiries.filter((e) => {
    const q = crmSearch.toLowerCase();
    return (
      (crmStatusFilter === 'All' || e.status === crmStatusFilter) &&
      (!q || [e.name, e.id, e.phone, e.roomCategory].some((v) => String(v).toLowerCase().includes(q)))
    );
  });
  const displayedCategories = activeCategories.filter((c) =>
    roomFilter === 'deluxe'
      ? c.id === 'cat-deluxe'
      : roomFilter === 'ac'
        ? c.isAc
        : roomFilter === 'non-ac'
          ? !c.isAc
          : true,
  );
  const activeGallery = gallery.filter((g) => g.isActive).sort(bySort);
  const galleryCategories = ['All', ...new Set(activeGallery.map((g) => g.category))];
  const effectiveGalleryFilter = galleryCategories.includes(galleryFilter) ? galleryFilter : 'All';
  const filteredGallery =
    effectiveGalleryFilter === 'All'
      ? activeGallery
      : activeGallery.filter((g) => g.category === effectiveGalleryFilter);
  const activePolicies = policies.filter((p) => p.isActive).sort(bySort);
  const publicTotalRooms = physicalRooms.filter(
    (r) => r.isActive && activeCategories.some((c) => c.id === r.categoryId),
  ).length;
  const crud = { create: lodge.create, update: lodge.update, remove: lodge.remove };
  const newEnquiries = enquiries.filter((e) => e.status === 'New').length;

  if (!lodge.ready) return <Loader curtainOpen={false} loaderRemoved={false} />;

  return (
    <div className="min-h-screen bg-[#FCFAF6] text-[#1C1917] font-sans antialiased selection:bg-[#9A7B4F] selection:text-white">
      <Loader curtainOpen={curtainOpen} loaderRemoved={loaderRemoved} />
      <Toast toastMessage={toastMessage} setToastMessage={setToastMessage} />

      {viewMode === 'public' ? (
        <>
          <PublicHeader
            {...{
              scrolled,
              mobileMenuOpen,
              setMobileMenuOpen,
              scrollToSection,
              isAuthenticated,
              setViewMode,
              setShowLoginModal,
              settings,
            }}
          />
          <Hero
            {...{ enquiryForm, setEnquiryForm, onCheckAvailability, settings }}
            roomCategories={activeCategories}
          />
          {availabilityChecked && (
            <AvailabilityResults
              checkIn={enquiryForm.checkIn}
              checkOut={enquiryForm.checkOut}
              roomCategories={activeCategories}
              availability={publicAvailability}
              offers={offers}
              onClose={() => setAvailabilityChecked(false)}
              onEnquire={(cat) => {
                setEnquiryForm((p) => ({ ...p, roomCategory: cat.name, source: 'Availability Check' }));
                scrollToSection('direct-enquiry');
              }}
            />
          )}
          <StorySection />
          <RoomsSection
            {...{
              roomFilter,
              setRoomFilter,
              displayedCategories,
              setActiveRoomModal,
              setEnquiryForm,
              scrollToSection,
            }}
            availability={publicAvailability}
            totalRooms={publicTotalRooms}
            availabilityLabel={datesChosen ? 'Available For Your Dates' : 'Available Today'}
          />
          <OffersAndServices offers={offers} services={services} />
          <DiningSection
            settings={settings}
            menuCategories={menuCategories}
            dishes={dishes}
            onSelectDish={setSelectedDish}
          />
          <DiscoverSection attractions={attractions} />
          <GallerySection
            {...{ setGalleryFilter, filteredGallery, galleryCategories, setLightboxItem }}
            galleryFilter={effectiveGalleryFilter}
          />
          <ReviewsSection feedback={feedback} onSubmit={handleFeedbackSubmit} />
          <EnquirySection
            {...{ enquiryForm, setEnquiryForm, handleEnquirySubmit, settings }}
            roomCategories={activeCategories}
          />
          <Footer
            {...{ scrollToSection, setLegalModal, isAuthenticated, setViewMode, setShowLoginModal, settings }}
            policies={activePolicies}
          />
        </>
      ) : (
        <div className="min-h-screen bg-[#F7F5F0] text-[#1C1917] flex flex-col">
          <AdminHeader setViewMode={setViewMode} setIsAuthenticated={() => setCurrentUserId(null)} />
          <AdminTabs
            tabs={visibleTabs}
            active={activeTab}
            onChange={setAdminSubTab}
            badges={{ enquiries: newEnquiries, feedback: feedback.filter((f) => !f.isActive).length }}
            userName={currentUser?.name}
            roleName={role?.name}
            onReset={role?.isSystem ? lodge.resetDemo : undefined}
          />
          <div className="max-w-7xl mx-auto w-full px-6 py-10 flex-1">
            {!activeTab && <p className="text-sm text-[#78716C]">Your role has no access to any section.</p>}
            {activeTab === 'overview' && (
              <OverviewTab
                occupancyRate={totals.total ? Math.round((totals.booked / totals.total) * 100) : 0}
                occupiedCount={totals.booked}
                availableCount={totals.free}
                maintenanceCount={totals.maint}
                totalRooms={totals.total}
                enquiries={enquiries}
                newEnquiriesCount={newEnquiries}
                roomCategories={roomCategories}
                availability={todayAvailability}
              />
            )}
            {activeTab === 'enquiries' && (
              <EnquiriesTab
                {...{
                  filteredEnquiries,
                  crmSearch,
                  setCrmSearch,
                  crmStatusFilter,
                  setCrmStatusFilter,
                  updateEnquiryStatus,
                  setSelectedEnquiry,
                  roomCategories,
                  physicalRooms,
                  bookings,
                }}
                canUpdate={allow('enquiries', 'update')}
              />
            )}
            {activeTab === 'bookings' && (
              <BookingsTab
                {...{ roomCategories, physicalRooms, bookings }}
                {...crud}
                perms={perms('bookings')}
              />
            )}
            {activeTab === 'inventory' && (
              <InventoryTab {...{ roomCategories, physicalRooms }} {...crud} perms={perms('rooms')} />
            )}
            {activeTab === 'offers' && (
              <OffersTab {...{ offers, roomCategories }} {...crud} perms={perms('offers')} />
            )}
            {activeTab === 'services' && (
              <ServicesTab services={services} {...crud} perms={perms('services')} />
            )}
            {activeTab === 'menu' && (
              <MenuTab {...{ menuCategories, dishes }} {...crud} perms={perms('menu')} />
            )}
            {activeTab === 'discover' && (
              <DiscoverTab attractions={attractions} {...crud} perms={perms('discover')} />
            )}
            {activeTab === 'gallery' && <GalleryTab gallery={gallery} {...crud} perms={perms('gallery')} />}
            {activeTab === 'feedback' && (
              <FeedbackTab feedback={feedback} {...crud} perms={perms('feedback')} />
            )}
            {activeTab === 'site' && (
              <SettingsTab {...{ settings, policies }} {...crud} perms={perms('settings')} />
            )}
            {activeTab === 'team' && (
              <div className="space-y-8">
                {allow('users') && (
                  <UsersTab
                    {...{ users, roles }}
                    currentUserId={currentUserId}
                    {...crud}
                    perms={perms('users')}
                  />
                )}
                {allow('roles') && <RolesTab {...{ roles, users }} {...crud} perms={perms('roles')} />}
              </div>
            )}
            {activeTab === 'integrations' && (
              <IntegrationsTab {...{ phase2Enabled, setPhase2Enabled, triggerToast }} />
            )}
          </div>
        </div>
      )}

      <RoomModal {...{ activeRoomModal, setActiveRoomModal, setEnquiryForm, scrollToSection }} />
      <DishModal
        dish={selectedDish}
        categoryName={menuCategories.find((c) => c.id === selectedDish?.categoryId)?.name}
        onClose={() => setSelectedDish(null)}
      />
      <LoginModal
        {...{
          showLoginModal,
          setShowLoginModal,
          loginEmail,
          setLoginEmail,
          loginPassword,
          setLoginPassword,
          loginError,
          handleAdminLogin,
        }}
      />
      <LightboxModal {...{ lightboxItem, setLightboxItem }} />
      <EnquiryNotesModal
        {...{ selectedEnquiry, setSelectedEnquiry, updateEnquiryNotes }}
        canUpdate={allow('enquiries', 'update')}
      />
      <LegalModal {...{ legalModal, setLegalModal }} />
    </div>
  );
}
