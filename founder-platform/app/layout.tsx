'use client';

import { ReactNode } from 'react';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>FounderHub - Connect, Build, Fund</title>
        <meta name="description" content="Platform for founders, investors, and students to connect and collaborate" />
      </head>
      <body className="bg-gray-50">
        {children}
      </body>
    </html>
  );
}
