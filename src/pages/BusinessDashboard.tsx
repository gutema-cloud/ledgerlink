// src/pages/BusinessDashboard.tsx

import { useEffect, useState } from "react";
import { auth } from "../firebase/auth";
import { db } from "../firebase/db";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function BusinessDashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Redirect if user is NOT logged in
  useEffect(() => {
    auth.onAuthStateChanged(async (user) => {
      if (!user) {
        navigate("/login");
        return;
      }

      // Load business profile
      const ref = doc(db, "businesses", user.uid);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setProfile(snap.data());
      }

      setLoading(false);
    });
  }, []);

  const logout = () => {
    auth.signOut();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-xl">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-semibold">Business Dashboard</h1>
        <button
          onClick={logout}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Business Info */}
      <div className="bg-white p-6 rounded-lg shadow mb-10">
        <h2 className="text-xl font-medium mb-4">Your Business Profile</h2>

        <p><strong>Name:</strong> {profile?.businessName}</p>
        <p><strong>Industry:</strong> {profile?.industry}</p>
        <p><strong>Business Size:</strong> {profile?.businessSize}</p>
        <p><strong>Contact:</strong> {profile?.contactName}</p>
        <p><strong>Email:</strong> {profile?.email}</p>
        <p><strong>Phone:</strong> {profile?.phone}</p>

        <p className="mt-4">
          <strong>Needs:</strong> {profile?.services?.join(", ")}
        </p>

        <p>
          <strong>Hours Needed / Week:</strong> {profile?.hoursPerWeek}
        </p>
      </div>

      {/* Recommended Accountants */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-medium mb-4">Recommended Accountants</h2>

        <p className="text-gray-600">
          Your recommended matches will appear here once we build the matching engine.
        </p>

        {/* Placeholder cards */}
        <div className="mt-4 space-y-4">
          <div className="p-4 border rounded shadow-sm">
            <p className="font-medium">Sample Accountant 1</p>
            <p className="text-sm text-gray-600">CPA • 10 years experience</p>
          </div>

          <div className="p-4 border rounded shadow-sm">
            <p className="font-medium">Sample Accountant 2</p>
            <p className="text-sm text-gray-600">Senior Accountant • QuickBooks Expert</p>
          </div>
        </div>
      </div>
    </div>
  );
}
