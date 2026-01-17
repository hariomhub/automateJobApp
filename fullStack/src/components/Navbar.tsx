"use client";

import { useState } from "react";
import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full py-4 px-6 border-b border-gray-800 bg-gray-950">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-xl font-semibold">
          AutoHire Pro
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/">Home</Link>
          <Link href="/#features">Features</Link>
          <Link href="/profile">Profile</Link>
          <Link href="/credentials">Manage credentials</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>

          <SignedOut>
            <Link href="/sign-in">Sign In</Link>
            <Link href="/sign-up" className="px-3 py-1 bg-blue-600 rounded-lg">
              Sign Up
            </Link>
          </SignedOut>

          <SignedIn>
            <Link href="/dashboard">Dashboard</Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 mt-4 text-sm border-t border-gray-800 pt-4">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/#features" onClick={() => setOpen(false)}>Features</Link>
          <Link href="/profile" onClick={() => setOpen(false)}>Profile</Link>
          <Link href="/credentials" onClick={() => setOpen(false)}>Manage credentials</Link>
          <Link href="/about" onClick={() => setOpen(false)}>About</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>

          <SignedOut>
            <Link href="/sign-in" onClick={() => setOpen(false)}>Sign In</Link>
            <Link
              href="/sign-up"
              className="px-3 py-1 bg-blue-600 rounded-lg w-fit"
              onClick={() => setOpen(false)}
            >
              Sign Up
            </Link>
          </SignedOut>

          <SignedIn>
            <Link href="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      )}
    </nav>
  );
}
