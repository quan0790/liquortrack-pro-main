// src/components/Footer.jsx
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-2xl font-bold text-white mb-2">LiquorMIS</div>
        <p className="text-sm">&copy; {new Date().getFullYear()} LiquorMIS. All rights reserved.</p>
      </div>
    </footer>
  );
}
