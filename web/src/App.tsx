import { Routes, Route, useLocation } from 'react-router-dom';
import { Suspense, useEffect } from 'react';
import { BackToTop } from '@/components/shared/BackToTop';
import { useAuthStore } from './store/authStore';
import LoadingSpinner from './components/ui/loading-spinner';
import NotFoundPage from './pages/shared/NotFoundPage';
import ErrorPage from './pages/shared/ErrorPage';
import AboutPage from './pages/shared/AboutPage';
import TermsPage from './pages/shared/TermsPage';
import PrivacyPage from './pages/shared/PrivacyPage';
import ProtectedRoute from './middleware/ProtectedRoute';
import RoleGuard from './middleware/RoleGuard';

// Auth
import AuthLayout from './components/layout/AuthLayout';
import LoginPage from './pages/auth/LoginPage';
import AdminLoginPage from './pages/auth/AdminLoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import OtpPage from './pages/auth/OtpPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

// Customer Layout
import CustomerLayout from './components/layout/CustomerLayout';
import HomePage from './pages/customer/HomePage';
import ServicesPage from './pages/customer/ServicesPage';
import CategoriesPage from './pages/customer/CategoriesPage';
import ServiceDetailsPage from './pages/customer/ServiceDetailsPage';
import BookingPage from './pages/customer/BookingPage';
import CheckoutPage from './pages/customer/CheckoutPage';
import BookingConfirmationPage from './pages/customer/BookingConfirmationPage';
import TrackBookingPage from './pages/customer/TrackBookingPage';
import BookingHistoryPage from './pages/customer/BookingHistoryPage';
import BookingDetailsPage from './pages/customer/BookingDetailsPage';
import InvoicesPage from './pages/customer/InvoicesPage';
import WalletPage from './pages/customer/WalletPage';
import CouponsPage from './pages/customer/CouponsPage';
import NotificationsPage from './pages/customer/NotificationsPage';
import WishlistPage from './pages/customer/WishlistPage';
import CartPage from './pages/customer/CartPage';
import ReviewsPage from './pages/customer/ReviewsPage';
import OffersPage from './pages/customer/OffersPage';
import SupportPage from './pages/customer/SupportPage';
import ProfilePage from './pages/customer/ProfilePage';
import SettingsPage from './pages/customer/SettingsPage';

// Seller Layout
import SellerLayout from './components/layout/SellerLayout';
import SellerDashboard from './pages/seller/DashboardPage';
import SellerCalendar from './pages/seller/CalendarPage';
import SellerBookings from './pages/seller/BookingsPage';
import SellerBookingDetails from './pages/seller/BookingDetailsPage';
import SellerEarnings from './pages/seller/EarningsPage';
import SellerWallet from './pages/seller/WalletPage';
import SellerWithdraw from './pages/seller/WithdrawPage';
import SellerMessages from './pages/seller/MessagesPage';
import SellerRoute from './pages/seller/RoutePage';
import SellerProfile from './pages/seller/ProfilePage';

// Admin Layout
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/DashboardPage';
import AdminCategories from './pages/admin/services/CategoriesPage';
import AdminSubCategories from './pages/admin/services/SubCategoriesPage';
import AdminServices from './pages/admin/services/ServicesPage';
import AdminBookings from './pages/admin/bookings/BookingsPage';
import AdminBookingDetails from './pages/admin/bookings/BookingDetailsPage';
import AdminNewBooking from './pages/admin/bookings/NewBookingPage';
import AdminCustomers from './pages/admin/customers/CustomersPage';
import AdminCustomerDetails from './pages/admin/customers/CustomerDetailsPage';
import AdminEmployees from './pages/admin/employees/EmployeesPage';
import AdminEmployeeDetails from './pages/admin/employees/EmployeeDetailsPage';
import AdminAttendance from './pages/admin/employees/AttendancePage';
import AdminSalary from './pages/admin/employees/SalaryPage';
import AdminCities from './pages/admin/areas/CitiesPage';
import AdminZones from './pages/admin/areas/ZonesPage';
import AdminCoverage from './pages/admin/areas/CoveragePage';
import AdminCoupons from './pages/admin/coupons/CouponsPage';
import AdminOffers from './pages/admin/offers/OffersPage';
import AdminSubscriptions from './pages/admin/subscriptions/SubscriptionsPage';
import AdminWallet from './pages/admin/wallet/WalletPage';
import AdminPayments from './pages/admin/payments/PaymentsPage';
import AdminReports from './pages/admin/reports/ReportsPage';
import AdminInvoices from './pages/admin/invoices/InvoicesPage';
import AdminReviews from './pages/admin/reviews/ReviewsPage';
import AdminNotifications from './pages/admin/notifications/NotificationsPage';
import AdminBlogs from './pages/admin/cms/BlogsPage';
import AdminHeroSlides from './pages/admin/cms/HeroSlidesPage';
import AdminFaq from './pages/admin/cms/FaqPage';
import AdminTestimonials from './pages/admin/cms/TestimonialsPage';
import AdminContacts from './pages/admin/cms/ContactsPage';
import AdminRoles from './pages/admin/roles/RolesPage';
import AdminActivityLogs from './pages/admin/logs/ActivityLogsPage';
import AdminSettings from './pages/admin/settings/SettingsPage';

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <Suspense fallback={<LoadingSpinner fullScreen />}>
      <Routes>
        {/* Admin Login (standalone, secure entry) */}
        <Route path="/adminbastin/login" element={<AdminLoginPage />} />

        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/otp" element={<OtpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>

        {/* Customer Routes */}
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:id" element={<ServiceDetailsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route
            path="/booking/:serviceId"
            element={
              <ProtectedRoute>
                <BookingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout/:bookingId"
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/booking-confirmation/:id"
            element={
              <ProtectedRoute>
                <BookingConfirmationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/track/:id"
            element={
              <ProtectedRoute>
                <TrackBookingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <BookingHistoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookings/:id"
            element={
              <ProtectedRoute>
                <BookingDetailsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/invoices"
            element={
              <ProtectedRoute>
                <InvoicesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wallet"
            element={
              <ProtectedRoute>
                <WalletPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/coupons"
            element={
              <ProtectedRoute>
                <CouponsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <WishlistPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reviews"
            element={
              <ProtectedRoute>
                <ReviewsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/offers"
            element={
              <ProtectedRoute>
                <OffersPage />
              </ProtectedRoute>
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route
            path="/support"
            element={
              <ProtectedRoute>
                <SupportPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Seller Routes */}
        <Route
          element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={['seller']}>
                <SellerLayout />
              </RoleGuard>
            </ProtectedRoute>
          }
        >
          <Route path="/seller" element={<SellerDashboard />} />
          <Route path="/seller/calendar" element={<SellerCalendar />} />
          <Route path="/seller/bookings" element={<SellerBookings />} />
          <Route path="/seller/bookings/:id" element={<SellerBookingDetails />} />
          <Route path="/seller/earnings" element={<SellerEarnings />} />
          <Route path="/seller/wallet" element={<SellerWallet />} />
          <Route path="/seller/withdraw" element={<SellerWithdraw />} />
          <Route path="/seller/messages" element={<SellerMessages />} />
          <Route path="/seller/route" element={<SellerRoute />} />
          <Route path="/seller/profile" element={<SellerProfile />} />
        </Route>

        {/* Admin Routes */}
        <Route
          element={
            <ProtectedRoute redirectTo="/adminbastin/login">
              <RoleGuard allowedRoles={['admin']}>
                <AdminLayout />
              </RoleGuard>
            </ProtectedRoute>
          }
        >
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/categories" element={<AdminCategories />} />
          <Route path="/admin/sub-categories" element={<AdminSubCategories />} />
          <Route path="/admin/services" element={<AdminServices />} />
          <Route path="/admin/bookings" element={<AdminBookings />} />
          <Route path="/admin/bookings/new" element={<AdminNewBooking />} />
          <Route path="/admin/bookings/:id" element={<AdminBookingDetails />} />
          <Route path="/admin/customers" element={<AdminCustomers />} />
          <Route path="/admin/customers/:id" element={<AdminCustomerDetails />} />
          <Route path="/admin/employees" element={<AdminEmployees />} />
          <Route path="/admin/employees/:id" element={<AdminEmployeeDetails />} />
          <Route path="/admin/employees/attendance" element={<AdminAttendance />} />
          <Route path="/admin/employees/salary" element={<AdminSalary />} />
          <Route path="/admin/cities" element={<AdminCities />} />
          <Route path="/admin/zones" element={<AdminZones />} />
          <Route path="/admin/coverage" element={<AdminCoverage />} />
          <Route path="/admin/coupons" element={<AdminCoupons />} />
          <Route path="/admin/offers" element={<AdminOffers />} />
          <Route path="/admin/subscriptions" element={<AdminSubscriptions />} />
          <Route path="/admin/wallet" element={<AdminWallet />} />
          <Route path="/admin/payments" element={<AdminPayments />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/invoices" element={<AdminInvoices />} />
          <Route path="/admin/reviews" element={<AdminReviews />} />
          <Route path="/admin/notifications" element={<AdminNotifications />} />
          <Route path="/admin/hero-slides" element={<AdminHeroSlides />} />
          <Route path="/admin/blogs" element={<AdminBlogs />} />
          <Route path="/admin/faq" element={<AdminFaq />} />
          <Route path="/admin/testimonials" element={<AdminTestimonials />} />
          <Route path="/admin/contacts" element={<AdminContacts />} />
          <Route path="/admin/roles" element={<AdminRoles />} />
          <Route path="/admin/logs" element={<AdminActivityLogs />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Route>

        {/* Error Routes */}
        <Route path="/error" element={<ErrorPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <BackToTop />
    </Suspense>
  );
}