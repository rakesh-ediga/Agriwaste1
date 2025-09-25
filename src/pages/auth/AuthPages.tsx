import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';

const AuthPages: React.FC = () => {
  return (
    <>
      {/* Toast container for success/error messages */}
      <Toaster position="top-center" reverseOrder={false} />

      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        {/* Default redirect to login */}
        <Route path="*" element={<Navigate to="login" replace />} />
      </Routes>
    </>
  );
};

export default AuthPages;
