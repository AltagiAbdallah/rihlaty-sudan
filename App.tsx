
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import MyTrips from './pages/MyTrips';
import Booking from './pages/Booking';
import Admin from './pages/Admin';
import Tracking from './pages/Tracking';
import Contact from './pages/Contact';
import Trips from './pages/Trips';
import TicketView from './pages/TicketView';
import { AuthProvider, useAuth } from './context/AuthContext';

// Public Layout (Navbar + Footer)
const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  // Hide Navbar/Footer on Login page
  const hideHeaderFooter = location.pathname === '/login';

  return (
    <div className="flex flex-col min-h-screen">
      {!hideHeaderFooter && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {!hideHeaderFooter && <Footer />}
    </div>
  );
};

// Legacy protected route for compatibility
const LegacyProtectedRoute: React.FC<{ children: React.ReactElement, requireAdmin?: boolean }> = ({ children, requireAdmin }) => {
  const { isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login, but save the current location they were trying to access
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireAdmin && !isAdmin) {
    // If user tries to access admin but isn't admin, go home
    return <Navigate to="/" replace />;
  }

  return children;
};

// Home page wrapper that redirects admins to dashboard
const HomePageWrapper: React.FC = () => {
  const { isAdmin, loading } = useAuth();

  if (loading) {
    return null; // or a loading spinner
  }

  if (isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  return <Home />;
};

const AppRoutes: React.FC = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  // If we are on an admin route, we don't render the PublicLayout (Navbar/Footer)
  // The Admin page handles its own full-screen layout.
  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin" element={
          <ProtectedRoute requireAdmin={true}>
            <Admin />
          </ProtectedRoute>
        } />
      </Routes>
    );
  }

  return (
    <PublicLayout>
      <Routes>
        <Route path="/" element={<HomePageWrapper />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ticket/:bookingId" element={<TicketView />} />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
        <Route path="/profile/edit" element={
          <ProtectedRoute>
            <EditProfile />
          </ProtectedRoute>
        } />
        <Route path="/my-trips" element={
          <ProtectedRoute>
            <MyTrips />
          </ProtectedRoute>
        } />
        <Route path="/booking/:id" element={
          <Booking />
        } />
        <Route path="/tracking/:id" element={
          <ProtectedRoute>
            <Tracking />
          </ProtectedRoute>
        } />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </PublicLayout>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;
