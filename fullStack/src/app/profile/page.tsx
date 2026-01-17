"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ProfilePage() {
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState<any>(null);
    const [file, setFile] = useState<File | null>(null);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        skills: "",
        experience: 0,
        role: "",
        location: "",
        salary: "",
    });

    useEffect(() => {
        async function load() {
            const res = await fetch("/api/profile/me");
            const data = await res.json();

            if (data.user) {
                setProfile(data.user);
                setForm({
                    name: data.user.name || "",
                    email: data.user.email || "",
                    phone: data.user.phone || "",
                    skills: (data.user.skills || []).join(", "),
                    experience: data.user.experience || 0,
                    role: data.user.preferences?.role || "",
                    location: data.user.preferences?.location || "",
                    salary: data.user.preferences?.salary || "",
                });
            }
            setLoading(false);
        }
        load();
    }, []);


    const saveProfile = async () => {
        const res = await fetch("/api/profile/save", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: form.name,
                email: form.email,
                phone: form.phone,
                skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
                experience: Number(form.experience),
                preferences: {
                    role: form.role,
                    location: form.location,
                    salary: form.salary,
                },
            }),
        });

        const data = await res.json();

        if (data.error) {
            alert("Error: " + data.error);
            return;
        }

        setProfile(data.user);
        alert("Profile saved!");
    };


    const uploadResume = async () => {
        if (!file) return alert("Select a PDF first");

        const fd = new FormData();
        fd.append("file", file);

        const res = await fetch("/api/profile/upload-resume", {
            method: "POST",
            body: fd,
            headers: { "Accept": "application/json" },
        });

        const data = await res.json();

        if (data.error) {
            alert("Upload failed: " + data.error);
            return;
        }

        setProfile(data.user);
        alert("Resume uploaded!");
    };


    if (loading)
        return (
            <div className="w-full h-screen flex items-center justify-center text-gray-300 text-lg">
                Loading profile...
            </div>
        );

    return (
        <div className="max-w-4xl mx-auto py-16 px-6 text-white">
            <motion.h1
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-bold mb-10 text-center"
            >
                Your Profile
            </motion.h1>

            {/* Profile Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-gray-900/60 backdrop-blur-xl border border-gray-700 rounded-2xl p-8 shadow-xl mb-12"
            >
                <h2 className="text-2xl font-semibold mb-6">General Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                        { label: "Name", field: "name" },
                        { label: "Email", field: "email" },
                        { label: "Phone", field: "phone" },
                        { label: "Skills (comma separated)", field: "skills" },
                    ].map((i, idx) => (
                        <div key={idx}>
                            <label className="text-gray-300 text-sm">{i.label}</label>
                            <input
                                className="mt-1 w-full p-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
                                value={(form as any)[i.field]}
                                onChange={(e) =>
                                    setForm({ ...form, [i.field]: e.target.value })
                                }
                            />
                        </div>
                    ))}

                    <div>
                        <label className="text-gray-300 text-sm">Experience (years)</label>
                        <input
                            type="number"
                            className="mt-1 w-full p-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
                            value={form.experience}
                            onChange={(e) =>
                                setForm({ ...form, experience: Number(e.target.value) })
                            }
                        />
                    </div>
                </div>

                <h2 className="text-2xl font-semibold mt-10 mb-6">Job Preferences</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                        { label: "Preferred Role", field: "role" },
                        { label: "Location", field: "location" },
                        { label: "Expected Salary", field: "salary" },
                    ].map((i, idx) => (
                        <div key={idx}>
                            <label className="text-gray-300 text-sm">{i.label}</label>
                            <input
                                className="mt-1 w-full p-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
                                value={(form as any)[i.field]}
                                onChange={(e) =>
                                    setForm({ ...form, [i.field]: e.target.value })
                                }
                            />
                        </div>
                    ))}
                </div>

                <button
                    onClick={saveProfile}
                    className="mt-8 w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-xl font-semibold shadow-lg"
                >
                    Save Profile
                </button>
            </motion.div>

            {/* Resume Upload */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-gray-900/60 backdrop-blur-xl border border-gray-700 rounded-2xl p-8 shadow-xl"
            >
                <h2 className="text-2xl font-semibold mb-6">Resume Upload</h2>

                <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="block w-full text-gray-300 file:mr-4 file:px-4 file:py-2 file:bg-blue-600 file:text-white file:rounded-lg hover:file:bg-blue-700"
                />

                <button
                    onClick={uploadResume}
                    className="mt-6 w-full bg-green-600 hover:bg-green-700 transition p-3 rounded-xl font-semibold shadow-lg"
                >
                    Upload Resume
                </button>

                {profile?.resumeURL && (
                    <p className="mt-5 text-blue-400 underline text-sm">
                        <a href={profile.resumeURL} target="_blank">
                            View Uploaded Resume
                        </a>
                    </p>
                )}
            </motion.div>
        </div>
    );
}
