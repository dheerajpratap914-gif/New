import { ReactNode } from 'react';
import Navigation from './Navigation';
import SignupMenu from './SignupMenu';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <Navigation />
        <SignupMenu />
        <main className="ml-64 pt-6">
          {children}
        </main>
      </body>
    </html>
  );
}
