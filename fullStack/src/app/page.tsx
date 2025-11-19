"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto pt-10">

      {/* Hero Section */}
      <section className="text-center py-28 relative overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-6xl font-extrabold leading-tight text-white drop-shadow-md"
        >
          Automate Your Entire Job Search
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-gray-300 text-lg max-w-2xl mx-auto"
        >
          AutoHire Pro helps you find jobs, match your skills, and auto-apply across platforms like LinkedIn, Indeed, and Naukri — saving hours of time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex justify-center gap-5"
        >
          <Link href="/sign-up" className="px-8 py-3 bg-blue-600 rounded-lg font-semibold shadow-lg hover:bg-blue-700 transition-all">
            Start Free
          </Link>

          <Link href="/sign-in" className="px-8 py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-all">
            Sign In
          </Link>
        </motion.div>

        {/* floating animated card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-20 w-full flex justify-center"
        >
          <div className="w-[90%] md:w-[70%] lg:w-[55%] rounded-3xl bg-gray-900/40 backdrop-blur-xl border border-gray-700 shadow-xl p-10 animate-pulse" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <h2 className="text-4xl font-bold text-center mb-16 text-white">Key Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[ 
            { title: "Auto Job Fetching", desc: "Fetches jobs automatically from multiple job platforms.", icon:"🔎"},
            { title: "AI Skill Matching", desc: "Matches jobs to your skills and experience with precision.", icon:"🤖"},
            { title: "Auto Apply Bot", desc: "Applies to jobs on your behalf with stored details.", icon:"⚡"},
            { title: "Resume Optimization", desc: "Improves your resume for better job matching.", icon:"📄"},
            { title: "Daily Job Summary", desc: "Get a daily list of matched and applied jobs.", icon:"📬"},
            { title: "Application Tracking", desc: "Track all your job applications in one place.", icon:"📊"},
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="p-6 bg-gray-900 rounded-xl border border-gray-800 shadow-md hover:shadow-xl hover:-translate-y-1 transition"
            >
              <div className="text-4xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-xl text-white">{f.title}</h3>
              <p className="text-gray-400 text-sm mt-2">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-24">
        <h2 className="text-4xl font-bold text-center mb-14 text-white">How It Works</h2>

        <div className="grid gap-8 max-w-xl mx-auto text-center">
          {[
            "Create your AutoHire Pro account",
            "Add skills, details, and upload resume",
            "Connect job portals (LinkedIn, Indeed, Naukri)",
            "Our bot auto-applies and sends updates",
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-gray-300 text-lg bg-gray-900 p-4 rounded-lg border border-gray-700"
            >
              <strong className="text-white mr-2">{i + 1}.</strong> {step}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Expanded CTA Section */}
      <section className="py-28 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-10 py-5 bg-blue-600 rounded-xl text-lg font-semibold shadow-xl hover:bg-blue-700 transition cursor-pointer"
        >
          <Link href="/sign-up">Start Automating Your Job Search</Link>
        </motion.div>

        <p className="mt-6 text-gray-400 max-w-xl mx-auto text-sm">
          Join thousands of job seekers who use AutoHire Pro to save time, increase visibility, and boost hiring chances.
        </p>
      </section>
    </div>
  );
}