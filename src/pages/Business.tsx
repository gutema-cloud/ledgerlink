// src/pages/Business.tsx

import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase/auth";
import { saveBusinessProfile } from "../firebase/db";

export default function Business() {
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [size, setSize] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [servicesNeeded, setServicesNeeded] = useState<string[]>([]);
  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [password, setPassword] = useState("");

  const serviceOptions = [
    "Bookkeeping",
    "Accounts Payable",
    "Payroll",
    "Financial Statements",
    "Tax Prep",
    "Monthly Close",
    "Cleanup Work",
    "CPA Advisory",
    "New Business Setup Consulting",
    "Other",
  ];

  // Handle checkbox clicks
  const toggleService = (service: string) => {
    setServicesNeeded((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  // 1️⃣ HANDLE EMAIL SIGNUP
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // 1. Create Firebase login
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const uid = userCredential.user.uid;

      // 2. Save business profile to Firestore
      await saveBusinessProfile(uid, {
        businessName,
        industry,
        size,
        contactName,
        email,
        phone,
        servicesNeeded,
        hoursPerWeek,
        createdAt: new Date(),
      });

      alert("Business account created successfully!");
    } catch (err: any) {
      console.error(err);
      alert("Error: " + err.message);
    }
  };

  // 2️⃣ GOOGLE SIGNUP (optional)
  const handleGoogleSignup = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      const uid = result.user.uid;
      const googleEmail = result.user.email || "";

      await saveBusinessProfile(uid, {
        businessName,
        industry,
        size,
        contactName,
        email: googleEmail,
        phone,
        servicesNeeded,
        hoursPerWeek,
        createdAt: new Date(),
      });

      alert("Business account created with Google!");
    } catch (error: any) {
      console.error(error);
      alert("Google signup error: " + error.message);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 mt-10 rounded shadow">
      <h1 className="text-3xl font-semibold text-blue-600 mb-6">
        Business Signup
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Business Name */}
        <div>
          <label className="block text-gray-700 mb-1">Business Name</label>
          <input
            className="w-full border px-3 py-2 rounded"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            required
          />
        </div>

        {/* Industry */}
        <div>
          <label className="block text-gray-700 mb-1">Industry</label>
          <select
            className="w-full border px-3 py-2 rounded"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            required
          >
            <option value="">Select Industry</option>
            <option>Manufacturing</option>
            <option>Hospitality</option>
            <option>Healthcare</option>
            <option>Retail</option>
            <option>Professional Services</option>
            <option>Real Estate</option>
            <option>Construction</option>
            <option>Non-Profit</option>
            <option>Other</option>
          </select>
        </div>

        {/* Size */}
        <div>
          <label className="block text-gray-700 mb-1">Business Size</label>
          <select
            className="w-full border px-3 py-2 rounded"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            required
          >
            <option value="">Select Size</option>
            <option>1–5 Employees</option>
            <option>6–20 Employees</option>
            <option>21–50 Employees</option>
            <option>51–200 Employees</option>
            <option>200+ Employees</option>
          </select>
        </div>

        {/* Contact Person */}
        <div>
          <label className="block text-gray-700 mb-1">
            Contact Person Name
          </label>
          <input
            className="w-full border px-3 py-2 rounded"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-700 mb-1">Email</label>
          <input
            type="email"
            className="w-full border px-3 py-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-gray-700 mb-1">Create Password</label>
          <input
            type="password"
            className="w-full border px-3 py-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-gray-700 mb-1">Phone</label>
          <input
            className="w-full border px-3 py-2 rounded"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {/* Services Needed */}
        <div>
          <label className="block text-gray-700 mb-2">
            What accounting help do you need?
          </label>

          <div className="grid grid-cols-2 gap-2">
            {serviceOptions.map((s) => (
              <label key={s} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={servicesNeeded.includes(s)}
                  onChange={() => toggleService(s)}
                />
                <span>{s}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Hours Per Week */}
        <div>
          <label className="block text-gray-700 mb-1">
            Hours Needed per Week
          </label>
          <input
            type="number"
            className="w-full border px-3 py-2 rounded"
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(e.target.value)}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Create Business Account
        </button>

        {/* Google Signup */}
        <button
          type="button"
          onClick={handleGoogleSignup}
          className="w-full bg-white border px-4 py-3 rounded-lg hover:bg-gray-50 flex items-center justify-center space-x-2"
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            className="w-5 h-5"
          />
          <span>Sign Up with Google</span>
        </button>
      </form>
    </div>
  );
}
