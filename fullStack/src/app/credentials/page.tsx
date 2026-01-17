"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, Mail, KeyRound, LockKeyhole } from "lucide-react";

export default function CredentialsPage() {
  const [loading, setLoading] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [saved, setSaved] = useState<any>({
    linkedin: {},
    naukri: {},
    indeed: {},
  });

  const [form, setForm] = useState({
    portal: "linkedin",
    email: "",
    password: "",
  });

  // Load saved credentials on mount
  useEffect(() => {
    async function load() {
      const res = await fetch("/api/credentials/get");
      const data = await res.json();

      if (data.credentials) {
        setSaved(data.credentials);

        // preload first portal (linkedin)
        const first = data.credentials["linkedin"] || {};
        setForm({
          portal: "linkedin",
          email: first.email || "",
          password: first.password || "",
        });
      }

      setLoading(false);
    }

    load();
  }, []);

  // When portal changes update form fields
  const handlePortalChange = (portal: string) => {
    const current = saved?.[portal] || {};
    setForm({
      portal,
      email: current.email || "",
      password: current.password || "",
    });
  };

  // Save credentials
  const save = async () => {
    const res = await fetch("/api/credentials/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Saved");
      setSaved(data.credentials); // update UI
    } else {
      alert("Failed to save");
    }
  };

  if (loading) return <div className="p-10 text-white">Loading…</div>;

  return (
    <div className="max-w-4xl mx-auto p-8 text-white space-y-10">

      <h1 className="text-3xl font-bold">Portal Credentials</h1>

      {/* SAVED CREDENTIALS */}
      <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6 shadow-xl backdrop-blur-lg">
        <h2 className="text-xl font-semibold mb-4">Saved Credentials</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {["linkedin", "naukri", "indeed"].map((p) => (
            <div
              key={p}
              className="bg-gray-800/70 border border-gray-700 p-4 rounded-xl shadow-md"
            >
              <h3 className="text-lg font-semibold capitalize mb-2">{p}</h3>

              <p className="text-sm flex items-center gap-2 text-gray-300">
                <Mail size={16} />
                {saved[p]?.email || "Not saved"}
              </p>

              <p className="text-sm flex items-center gap-2 text-gray-300 mt-1">
                <KeyRound size={16} />
                {saved[p]?.password ? "••••••••••" : "Not saved"}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FORM */}
      <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6 shadow-xl backdrop-blur-lg space-y-6">
        <h2 className="text-xl font-semibold">Add / Update Credentials</h2>

        {/* Portal SELECT */}
        <div>
          <label className="text-sm text-gray-300">Portal</label>
          <select
            className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 mt-1 outline-none"
            value={form.portal}
            onChange={(e) => handlePortalChange(e.target.value)}
          >
            <option value="linkedin">LinkedIn</option>
            <option value="naukri">Naukri</option>
            <option value="indeed">Indeed</option>
          </select>
        </div>

        {/* EMAIL */}
        <div>
          <label className="text-sm text-gray-300">Email</label>
          <div className="relative">
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 pl-11 mt-1 outline-none"
              placeholder="Enter email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Mail size={18} className="absolute left-3 top-4 text-gray-400" />
          </div>
        </div>

        {/* PASSWORD */}
        <div>
          <label className="text-sm text-gray-300">Password</label>
          <div className="relative">
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 pl-11 pr-12 mt-1 outline-none"
              placeholder="Enter password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <LockKeyhole size={18} className="absolute left-3 top-4 text-gray-400" />

            <button
              type="button"
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-200"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <button
          className="w-full cursor-pointer bg-blue-600 hover:bg-blue-700 p-3 rounded-xl font-semibold transition"
          onClick={save}
        >
          Save Credentials
        </button>
      </div>
    </div>
  );
}
