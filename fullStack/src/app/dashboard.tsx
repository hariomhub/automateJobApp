"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/profile/me");
      const data = await res.json();

      // If no user profile → redirect to /profile to complete setup
      if (!data.user) {
        router.push("/profile");
        return;
      }

      setProfile(data.user);
      setLoading(false);
    })();
  }, []);

  if (loading)
    return (
      <div className="w-full h-screen flex items-center justify-center text-gray-300">
        Loading dashboard...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto py-16 px-6 text-white">
      <motion.h1
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-10 text-center"
      >
        Your Dashboard
      </motion.h1>

      <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-700 rounded-2xl p-8 shadow-xl mb-12">
        <h2 className="text-2xl font-semibold mb-6">Profile Overview</h2>

        <div className="space-y-4 text-gray-300">
          <p><span className="font-semibold text-white">Name:</span> {profile.name}</p>
          <p><span className="font-semibold text-white">Email:</span> {profile.email}</p>
          <p><span className="font-semibold text-white">Phone:</span> {profile.phone}</p>

          <p>
            <span className="font-semibold text-white">Skills:</span>
            <span className="ml-2">
              {profile.skills?.length ? profile.skills.join(", ") : "Not added"}
            </span>
          </p>

          <p><span className="font-semibold text-white">Experience:</span> {profile.experience} years</p>

          <h3 className="text-xl mt-6 mb-3 text-white font-semibold">Job Preferences</h3>
          <p><span className="font-semibold text-white">Role:</span> {profile.preferences?.role}</p>
          <p><span className="font-semibold text-white">Location:</span> {profile.preferences?.location}</p>
          <p><span className="font-semibold text-white">Expected Salary:</span> {profile.preferences?.salary}</p>
        </div>

        {profile.resumeURL && (
          <div className="mt-8">
            <a
              href={profile.resumeURL}
              target="_blank"
              className="px-5 py-3 bg-blue-600 rounded-xl hover:bg-blue-700 transition text-white font-semibold shadow-lg"
            >
              Download Resume
            </a>
          </div>
        )}

        <button
          onClick={() => router.push("/profile")}
          className="mt-6 px-5 py-3 bg-gray-800 border border-gray-700 rounded-xl hover:bg-gray-700 transition text-white font-semibold"
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
}
