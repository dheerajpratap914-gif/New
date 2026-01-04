'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Ideas', href: '/ideas' },
    { label: 'News', href: '/news' },
  ];

  return (
    <nav className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white p-6 shadow-lg">
      <div className="mb-12">
        <h1 className="text-2xl font-bold text-blue-200">FounderHub</h1>
        <p className="text-xs text-blue-300 mt-1">Connect. Build. Fund.</p>
      </div>

      <ul className="space-y-2">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-12 pt-8 border-t border-blue-700">
        <p className="text-xs text-blue-300 mb-4">For Students</p>
        <Link
          href="/student-jobs"
          className="block px-4 py-3 rounded-lg bg-green-600 hover:bg-green-700 transition-colors text-center font-medium text-sm"
        >
          Find Jobs
        </Link>
      </div>
    </nav>
  );
}
