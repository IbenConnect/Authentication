import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import ClerkSignInMount from "./pages/ClerkSignInMount";
import Footer from "../components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-t to-blue-200">
      <header className="p-4  bg-blue-500 mb-6">
        <nav className="max-w-4xl mx-auto flex items-center justify-between ">
          <Link to="/" className="font-semibold text-lg text-white">
            Iben Connect
          </Link>
          <div className="space-x-3">
            <Link to="/sign-in" className="font-semibold text-lg text-white">
              Sign in
            </Link>
          </div>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <Routes>
          <Route index element={<LoginPage />} />
          {/* Clerk's <SignIn/> component is mounted on a dedicated route */}
          <Route path="/sign-in" element={<ClerkSignInMount />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
