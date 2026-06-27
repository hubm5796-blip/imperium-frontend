'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function RegisterPage() {
  const router = useRouter();

  useEffect(() => {
    router.push('/login');
  }, [router]);

  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 900, color: colors.gold, marginBottom: '1rem' }}>
            Redirecting...
          </h1>
          <p style={{ color: colors.cream, opacity: 0.75 }}>
            Discord OAuth handles registration automatically. Redirecting to login.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
