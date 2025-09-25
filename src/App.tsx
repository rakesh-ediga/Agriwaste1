import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import SellerCreateListing from './pages/SellerCreateListing';
import BuyerSearchResults from './pages/BuyerSearchResults';
import AIDashboard from './pages/AIChatBox';
import About from './pages/About';
import RegisterPage from './pages/auth/RegisterPage';
import LoginPage from './pages/auth/LoginPage';
import AIChatBox from './pages/AIChatBox';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './components/ProtectedRoute'; // ✅ Added

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Toaster position="top-center" reverseOrder={false} />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route
            path="/seller/create-listing"
            element={
              <ProtectedRoute>
                <SellerCreateListing />
              </ProtectedRoute>
            }
          />
          <Route
            path="/buyer/search"
            element={
              <ProtectedRoute>
                <BuyerSearchResults />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ai-dashboard"
            element={
              <ProtectedRoute>
                <AIDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/ai-chat" element={<AIChatBox />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
