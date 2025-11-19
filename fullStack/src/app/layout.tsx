// app/layout.tsx
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "AutoHire Pro",
  description: "Automate your job applications",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-gray-950 text-white">
          <Navbar />
          <main className="min-h-screen px-6 py-10">{children}</main>
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}
