import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppNavbar from './components/AppNavbar';
import Dashboard from './pages/Dashboard';
import EmployeeForm from './pages/EmployeeForm';

function App() {
  return (
    <>
      <AppNavbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Dashboard />} />
          <Route path="/employees" element={<Dashboard />} />
          <Route path="/form" element={<EmployeeForm />} />
          <Route path="*" element={<h3>Page not found</h3>} />
        </Routes>
      </div>
    </>
  );
}

export default App;
