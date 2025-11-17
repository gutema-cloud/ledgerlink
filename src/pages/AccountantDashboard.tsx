// src/pages/AccountantDashboard.tsx

import { useEffect, useState } from "react";
import { auth } from "../firebase/auth";
import { db } from "../firebase/db";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function AccountantDashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Protect route + load profile
  useEffect(() => {
    auth.onAuthStateChanged(async (user) => {
      if (!user) {
        navigate("/login");
        return;
      }

      const ref = doc(db, "accountants", user.uid);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setProfile(snap.data());
      } else {
        console.warn("No accountant profile found");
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
        <h1 className="text-3xl font-semibold">Accountant Dashboard</h1>
        <button
          onClick={logout}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* PROFILE SECTION */}
      <div className="bg-white p-6 rounded-lg shadow mb-10">
        <h2 className="text-xl font-semibold mb-4">Your Profile</h2>

        <div className="space-y-2">
          <p><strong>Name:</strong> {profile?.fullName}</p>
          <p><strong>Email:</strong> {profile?.email}</p>
          <p><strong>Phone:</strong> {profile?.phone}</p>

          <p>
            <strong>Credentials:</strong>{" "}
            {profile?.credentials?.join(", ") || "None listed"}
          </p>

          {profile?.licenseNumber && (
            <>
              <p><strong>CPA License State:</strong> {profile.licenseState}</p>
              <p><strong>CPA License #:</strong> {profile.licenseNumber}</p>
              <p><strong>Expires:</strong> {profile.licenseExpiration}</p>
            </>
          )}

          <p><strong>Experience Level:</strong> {profile?.experienceLevel}</p>
          <p><strong>Years of Experience:</strong> {profile?.yearsExperience}</p>

          <p><strong>Hourly Rate:</strong> ${profile?.hourlyRate}/hr</p>

          <p>
            <strong>Availability:</strong>{" "}
            {profile?.availability?.join(", ") || "Not provided"}
          </p>

          <p>
            <strong>Skills:</strong>{" "}
            {profile?.skills?.join(", ") || "None listed"}
          </p>

          <p className="mt-4">
            <strong>Bio:</strong><br /> {profile?.bio || "No bio provided"}
          </p>
        </div>
      </div>

      {/* ASSIGNED CLIENTS (Placeholder) */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Your Clients</h2>

        <p className="text-gray-600">
          Once the matching system is live, your assigned clients will appear here.
        </p>

        {/* Placeholder sample cards */}
        <div className="mt-4 space-y-4">
          <div className="p-4 border rounded shadow-sm">
            <p className="font-medium">Sample Client 1</p>
            <p className="text-sm text-gray-600">Requested: Monthly Close</p>
          </div>

          <div className="p-4 border rounded shadow-sm">
            <p className="font-medium">Sample Client 2</p>
            <p className="text-sm text-gray-600">Requested: Tax Strategy</p>
          </div>
        </div>
      </div>
    </div>
  );
}
