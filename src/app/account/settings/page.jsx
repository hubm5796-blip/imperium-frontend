'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { colors } from '@/lib/gamedata';

export default function AccountSettings() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [changingPassword, setChangingPassword] = useState(false);

  useEffect(() => {
    fetch('https://api.imperiummc.net/api/auth/user', { credentials: 'include' })
      .then(r => !r.ok ? Promise.reject() : r.json())
      .then(setUser)
      .catch(() => router.push('/login'))
      .finally(() => setLoading(false));
  }, []);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setChangingPassword(true);
    try {
      const res = await fetch('https://api.imperiummc.net/api/account/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.message || 'Failed to change password');
        return;
      }

      setMessage('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError('Error changing password');
    } finally {
      setChangingPassword(false);
    }
  };

  if (loading) return <div style={{ backgroundColor: colors.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: colors.charcoal }}>Loading...</p></div>;
  if (!user) return null;

  return (
    <div style={{ backgroundColor: colors.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: colors.white, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ color: colors.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/player/dashboard" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Dashboard</Link>
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: colors.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}>Logout</button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Georgia, serif', color: colors.darkCharcoal, marginBottom: '0.5rem', marginTop: 0 }}>Account Settings</h1>
        <p style={{ color: colors.charcoal, fontSize: '1rem', marginBottom: '2rem' }}>Manage your account information and security settings.</p>

        {/* Account Info */}
        <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', marginBottom: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: 0, marginBottom: '1.5rem' }}>Account Information</h2>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: colors.charcoal, marginBottom: '0.5rem' }}>Username</label>
              <p style={{ backgroundColor: 'rgba(212, 165, 79, 0.05)', border: `1px solid rgba(212, 165, 79, 0.1)`, borderRadius: '0.5rem', padding: '0.75rem 1rem', color: colors.charcoal, margin: 0, fontSize: '0.95rem' }}>{user.username}</p>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: colors.charcoal, marginBottom: '0.5rem' }}>Email</label>
              <p style={{ backgroundColor: 'rgba(212, 165, 79, 0.05)', border: `1px solid rgba(212, 165, 79, 0.1)`, borderRadius: '0.5rem', padding: '0.75rem 1rem', color: colors.charcoal, margin: 0, fontSize: '0.95rem' }}>{user.email}</p>
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', marginBottom: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: 0, marginBottom: '1.5rem' }}>Change Password</h2>

          {message && (
            <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#059669', padding: '0.75rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
              {message}
            </div>
          )}

          {error && (
            <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: colors.error, padding: '0.75rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
              {error}
            </div>
          )}

          <form onSubmit={handlePasswordChange}>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: colors.charcoal, marginBottom: '0.5rem' }}>Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  style={{ width: '100%', padding: '0.75rem 1rem', border: `1px solid rgba(212, 165, 79, 0.3)`, borderRadius: '0.5rem', fontSize: '0.95rem', boxSizing: 'border-box' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: colors.charcoal, marginBottom: '0.5rem' }}>New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  style={{ width: '100%', padding: '0.75rem 1rem', border: `1px solid rgba(212, 165, 79, 0.3)`, borderRadius: '0.5rem', fontSize: '0.95rem', boxSizing: 'border-box' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: colors.charcoal, marginBottom: '0.5rem' }}>Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  style={{ width: '100%', padding: '0.75rem 1rem', border: `1px solid rgba(212, 165, 79, 0.3)`, borderRadius: '0.5rem', fontSize: '0.95rem', boxSizing: 'border-box' }}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={changingPassword}
                style={{
                  backgroundColor: colors.gold,
                  color: colors.white,
                  padding: '0.75rem 1.5rem',
                  border: 'none',
                  borderRadius: '0.5rem',
                  cursor: changingPassword ? 'not-allowed' : 'pointer',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  opacity: changingPassword ? 0.6 : 1,
                  transition: 'all 200ms ease-out',
                }}
                onMouseEnter={(e) => !changingPassword && (e.target.style.backgroundColor = colors.burgundy)}
                onMouseLeave={(e) => !changingPassword && (e.target.style.backgroundColor = colors.gold)}
              >
                {changingPassword ? 'Changing...' : 'Change Password'}
              </button>
            </div>
          </form>
        </div>

        {/* Linked Accounts */}
        <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: 0, marginBottom: '1.5rem' }}>Connected Accounts</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <Link href="/account/link-minecraft" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem',
              border: `1px solid rgba(212, 165, 79, 0.2)`,
              borderRadius: '0.5rem',
              textDecoration: 'none',
              color: colors.charcoal,
              transition: 'all 200ms ease-out',
            }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(212, 165, 79, 0.05)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, margin: 0, color: colors.charcoal }}>Minecraft Account</p>
                <p style={{ fontSize: '0.8rem', color: colors.charcoal, margin: '0.25rem 0 0 0' }}>Link your Minecraft UUID</p>
              </div>
              <div style={{ color: user.minecraftUUID ? '#10b981' : colors.gold, fontWeight: 600, fontSize: '0.9rem' }}>
                {user.minecraftUUID ? '✓ Linked' : 'Link'}
              </div>
            </Link>

            <Link href="/account/link-discord" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem',
              border: `1px solid rgba(212, 165, 79, 0.2)`,
              borderRadius: '0.5rem',
              textDecoration: 'none',
              color: colors.charcoal,
              transition: 'all 200ms ease-out',
            }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(212, 165, 79, 0.05)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, margin: 0, color: colors.charcoal }}>Discord Account</p>
                <p style={{ fontSize: '0.8rem', color: colors.charcoal, margin: '0.25rem 0 0 0' }}>Connect Discord for in-game integration</p>
              </div>
              <div style={{ color: user.discordId ? '#10b981' : colors.gold, fontWeight: 600, fontSize: '0.9rem' }}>
                {user.discordId ? '✓ Linked' : 'Link'}
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}


