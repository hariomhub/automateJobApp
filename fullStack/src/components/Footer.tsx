// components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-10 border-t border-gray-800 mt-10 text-center text-gray-400">
      <p className="font-semibold text-white">AutoHire Pro</p>

      <div className="flex justify-center gap-6 text-sm mt-4">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>

      <p className="mt-6 text-xs text-gray-500">
        © {new Date().getFullYear()} AutoHire Pro. All rights reserved.
      </p>
    </footer>
  );
}
