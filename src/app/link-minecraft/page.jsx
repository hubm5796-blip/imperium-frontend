'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function LinkMinecraftPage() {
  const [minecraftUsername, setMinecraftUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('https://api.imperiummc.net/api/auth/me');
        const data = await res.json();
        if (!data.user) {
          router.push('/login');
        } else {
          setUser(data.user);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        router.push('/login');
      }
    };

    checkAuth();
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('https://api.imperiummc.net/api/auth/link-minecraft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ minecraftUsername }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => router.push('/dashboard'), 2000);
      } else {
        setError(data.error || 'Failed to link Minecraft account');
      }
    } catch (err) {
      setError('Server error');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
        <div style={{ width: '100%', maxWidth: '450px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: colors.gold, marginBottom: '1rem', letterSpacing: '0.5px' }}>
              Link Minecraft
            </h1>
            <p style={{ fontSize: '1rem', color: colors.cream, opacity: 0.85 }}>
              Connect your Minecraft username to your Discord account.
            </p>
            <p style={{ fontSize: '0.9rem', color: colors.cream, opacity: 0.6, marginTop: '0.5rem' }}>
              Logged in as <strong>{user.username}</strong>
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {error && (
              <div style={{ backgroundColor: '#7f1d1d', color: '#fca5a5', padding: '1rem', borderRadius: '8px', fontSize: '0.9rem' }}>
                {error}
              </div>
            )}

            {success && (
              <div style={{ backgroundColor: '#166534', color: '#86efac', padding: '1rem', borderRadius: '8px', fontSize: '0.9rem' }}>
                Success! Redirecting to dashboard...
              </div>
            )}

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: colors.gold }}>
                Minecraft Username
              </label>
              <input
                type="text"
                value={minecraftUsername}
                onChange={(e) => setMinecraftUsername(e.target.value)}
                placeholder="e.g., NotchEnjoyer"
                required
                disabled={loading || success}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  backgroundColor: colors.charcoal,
                  border: `1px solid ${colors.gold}33`,
                  borderRadius: '8px',
                  color: colors.cream,
                  fontSize: '0.95rem',
                  boxSizing: 'border-box',
                  opacity: loading || success ? 0.6 : 1,
                  cursor: loading || success ? 'not-allowed' : 'text',
                }}
              />
              <p style={{ fontSize: '0.8rem', color: colors.cream, opacity: 0.6, marginTop: '0.5rem' }}>
                Your Java Edition username. This can't be changed later.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || success || !minecraftUsername.trim()}
              style={{
                backgroundColor: colors.gold,
                color: colors.charcoal,
                padding: '0.9rem 1.5rem',
                borderRadius: '8px',
                border: 'none',
                fontWeight: 700,
                fontSize: '1rem',
                cursor: loading || success ? 'not-allowed' : 'pointer',
                opacity: loading || success ? 0.6 : 1,
                transition: 'all 0.3s',
              }}
            >
              {loading ? 'Linking...' : success ? 'Linked!' : 'Link Account'}
            </button>

            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '0.85rem', color: colors.cream, opacity: 0.6 }}>
                You can change this later in account settings.
              </p>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
