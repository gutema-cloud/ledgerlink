// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Business from "./pages/Business";
import Accountant from "./pages/Accountant";
import Login from "./pages/Login";
import Pricing from "./pages/Pricing";

import BusinessDashboard from "./pages/BusinessDashboard";
import AccountantDashboard from "./pages/AccountantDashboard";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
        {/* NAVBAR */}
        <nav className="bg-white shadow px-4 flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-semibold text-blue-600">
            LedgerLink
          </Link>

          <div className="space-x-6">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/business" className="hover:text-blue-600">Business</Link>
            <Link to="/accountant" className="hover:text-blue-600">Accountants</Link>
            <Link to="/pricing" className="hover:text-blue-600">Pricing</Link>
          </div>

          <Link
            to="/login"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Login
          </Link>
        </nav>

        {/* ROUTES */}
        <div className="flex-grow">
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/business" element={<Business />} />
            <Route path="/accountant" element={<Accountant />} />
            <Route path="/login" element={<Login />} />
            <Route path="/pricing" element={<Pricing />} />

            {/* Protected Dashboards */}
            <Route
              path="/business/dashboard"
              element={
                <ProtectedRoute>
                  <BusinessDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/accountant/dashboard"
              element={
                <ProtectedRoute>
                  <AccountantDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
