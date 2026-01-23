
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

// Import your Pages/Components
import LoginPage from './pages/LoginPage';
import DataStewardDashboard from './pages/DataStewardDashboard';
import DataRegistrationPage from './pages/DataRegistrationPage';
import LineagePage from './pages/LineagePage'
import NotFoundPage from './pages/NotFoundPage';

// Import Compliance Pages
// ComplianceDashboard and Violations removed as they are unused
import GovernancePolicy from './pages/GovernancePolicy';
import DataQualityDashboard from './pages/DataQualityDashboard';


/**
 * ProtectedRoute Component
 * This component wraps any route that requires a user to be logged in.
 * If the user is not authenticated, it redirects them to the Login page.
 */
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // While checking the authentication status (localStorage/Axios), show a loader
  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-50 font-inter">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-900 font-black tracking-widest uppercase text-xs">Loading Datavista...</p>
        </div>
      </div>
    );
  }

  // If no user is logged in, redirect to the Login page
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // If user exists, render the requested page
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Route: Login Page */}
          <Route path="/" element={<LoginPage />} />

          {/* Protected Routes: 
              These will only open if a user from your users.json 
              successfully logs in via the AuthContext.
          */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DataStewardDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/register"
            element={
              <ProtectedRoute>
                <DataRegistrationPage />
              </ProtectedRoute>
            }
          />

          <Route path="/lineage"
            element={
              <ProtectedRoute>
                <LineagePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/governance"
            element={
              <ProtectedRoute>
                <GovernancePolicy />
              </ProtectedRoute>
            }
          />

          <Route
            path="/quality"
            element={
              <ProtectedRoute>
                <DataQualityDashboard />
              </ProtectedRoute>
            }
          />

          {/* 404 & Fallback Redirects */}
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Router>
    </AuthProvider >
  );
}

export default App;
