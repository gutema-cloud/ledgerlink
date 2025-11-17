// src/pages/Accountant.tsx

import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase/auth";
import { saveAccountantProfile } from "../firebase/db";

export default function Accountant() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  const [credentials, setCredentials] = useState<string[]>([]);
  const [licenseState, setLicenseState] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [licenseExpiration, setLicenseExpiration] = useState("");

  const [hourlyRate, setHourlyRate] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("");
  const [yearsExperience, setYearsExperience] = useState("");

  const [availability, setAvailability] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [bio, setBio] = useState("");

  const credentialOptions = [
    "CPA",
    "EA",
    "CMA",
    "MBA",
    "Bookkeeper (ProAdvisor)",
    "Controller",
    "CFO Advisory",
    "Other",
  ];

  const skillOptions = [
    "Bookkeeping",
    "GAAP Accounting",
    "Financial Statements",
    "Tax Prep",
    "Payroll",
    "AP/AR",
    "Month-End Close",
    "Reconciliations",
    "Job Costing",
    "QuickBooks",
    "NetSuite",
    "Microsoft Dynamics",
    "Other",
  ];

  const availabilityOptions = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ];

  const toggle = (item: string, setFn: any, arr: string[]) => {
    setFn(arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item]);
  };

  /** 1️⃣ EMAIL SIGNUP */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const user = await createUserWithEmailAndPassword(auth, email, password);
      const uid = user.user.uid;

      await saveAccountantProfile(uid, {
        fullName,
        email,
        phone,
        credentials,
        licenseState,
        licenseNumber,
        licenseExpiration,
        hourlyRate,
        experienceLevel,
        yearsExperience,
        availability,
        skills,
        bio,
        createdAt: new Date(),
      });

      alert("Accountant profile created!");
    } catch (err: any) {
      console.error(err);
      alert("Error: " + err.message);
    }
  };

  /** 2️⃣ GOOGLE SIGNUP */
  const handleGoogleSignup = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      const uid = result.user.uid;

      await saveAccountantProfile(uid, {
        fullName,
        email: result.user.email || "",
        phone,
        credentials,
        licenseState,
        licenseNumber,
        licenseExpiration,
        hourlyRate,
        experienceLevel,
        yearsExperience,
        availability,
        skills,
        bio,
        createdAt: new Date(),
      });

      alert("Accountant account created with Google!");
    } catch (error: any) {
      console.error(error);
      alert("Google signup error: " + error.message);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 mt-10 rounded shadow">
      <h1 className="text-3xl font-semibold text-blue-600 mb-6">
        Accountant / CPA Signup
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Full Name */}
        <div>
          <label className="block text-gray-700 mb-1">Full Name</label>
          <input
            className="w-full border px-3 py-2 rounded"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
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
          <label className="block text-gray-700 mb-1">Phone Number</label>
          <input
            className="w-full border px-3 py-2 rounded"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {/* Credentials */}
        <div>
          <label className="block text-gray-700 mb-2">
            Professional Credentials
          </label>
          <div className="grid grid-cols-2 gap-2">
            {credentialOptions.map((c) => (
              <label key={c} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={credentials.includes(c)}
                  onChange={() =>
                    toggle(c, setCredentials, credentials)
                  }
                />
                <span>{c}</span>
              </label>
            ))}
          </div>
        </div>

        {/* CPA License Section */}
        <div className="border p-4 rounded bg-gray-50">
          <h2 className="text-lg font-semibold mb-2">CPA License (if applicable)</h2>

          <label className="block text-gray-700 mb-1">State Issued</label>
          <input
            className="w-full border px-3 py-2 rounded mb-3"
            value={licenseState}
            onChange={(e) => setLicenseState(e.target.value)}
          />

          <label className="block text-gray-700 mb-1">License Number</label>
          <input
            className="w-full border px-3 py-2 rounded mb-3"
            value={licenseNumber}
            onChange={(e) => setLicenseNumber(e.target.value)}
          />

          <label className="block text-gray-700 mb-1">Expiration Date</label>
          <input
            type="date"
            className="w-full border px-3 py-2 rounded"
            value={licenseExpiration}
            onChange={(e) => setLicenseExpiration(e.target.value)}
          />
        </div>

        {/* Experience */}
        <div>
          <label className="block text-gray-700 mb-1">Experience Level</label>
          <select
            className="w-full border px-3 py-2 rounded"
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
          >
            <option value="">Select Level</option>
            <option>Staff Accountant</option>
            <option>Senior Accountant</option>
            <option>Accounting Manager</option>
            <option>Controller</option>
            <option>Fractional CFO</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Years of Experience</label>
          <input
            type="number"
            className="w-full border px-3 py-2 rounded"
            value={yearsExperience}
            onChange={(e) => setYearsExperience(e.target.value)}
          />
        </div>

        {/* Hourly Rate */}
        <div>
          <label className="block text-gray-700 mb-1">Hourly Rate ($)</label>
          <input
            type="number"
            className="w-full border px-3 py-2 rounded"
            value={hourlyRate}
            onChange={(e) => setHourlyRate(e.target.value)}
            required
          />
        </div>

        {/* Availability */}
        <div>
          <label className="block text-gray-700 mb-2">Weekly Availability</label>

          <div className="grid grid-cols-4 gap-2">
            {availabilityOptions.map((day) => (
              <label key={day} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={availability.includes(day)}
                  onChange={() =>
                    toggle(day, setAvailability, availability)
                  }
                />
                <span>{day}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <label className="block text-gray-700 mb-2">Skills</label>

          <div className="grid grid-cols-2 gap-2">
            {skillOptions.map((s) => (
              <label key={s} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={skills.includes(s)}
                  onChange={() => toggle(s, setSkills, skills)}
                />
                <span>{s}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Bio */}
        <div>
          <label className="block text-gray-700 mb-1">Short Bio</label>
          <textarea
            className="w-full border px-3 py-2 rounded h-28"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Describe your experience, specialties, and what types of clients you help..."
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Create Accountant Account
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
