'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { theme } from '@/utils/theme';

const c = theme.colors;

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

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (loading) return <div style={{ backgroundColor: c.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: c.charcoal }}>Loading...</p></div>;
  if (!user) return null;

  return (
    <div style={{ backgroundColor: c.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: c.white, borderBottom: `1px solid ${c.border}`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ color: c.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/player/dashboard" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Dashboard</Link>
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: c.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500, minHeight: '44px' }}>Logout</button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '2rem 1.5rem' }}>
        <h1 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 700, fontFamily: 'Georgia, serif', color: c.darkCharcoal, marginBottom: '0.5rem', marginTop: 0 }}>Account Settings</h1>
        <p style={{ color: c.charcoal, fontSize: '1rem', marginBottom: '2rem' }}>Manage your account information and security settings.</p>

        {/* Account Info */}
        <div style={{ backgroundColor: c.white, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', marginBottom: '2rem', boxShadow: theme.shadows.md }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: c.darkCharcoal, marginTop: 0, marginBottom: '1.5rem' }}>Account Information</h2>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: c.charcoal, marginBottom: '0.5rem' }}>Username</label>
              <p style={{ backgroundColor: `${c.border}14`, border: `1px solid ${c.borderLight}`, borderRadius: theme.radius.md, padding: '0.75rem 1rem', color: c.charcoal, margin: 0, fontSize: '0.95rem' }}>{user.username}</p>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: c.charcoal, marginBottom: '0.5rem' }}>Email</label>
              <p style={{ backgroundColor: `${c.border}14`, border: `1px solid ${c.borderLight}`, borderRadius: theme.radius.md, padding: '0.75rem 1rem', color: c.charcoal, margin: 0, fontSize: '0.95rem' }}>{user.email}</p>
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div style={{ backgroundColor: c.white, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', marginBottom: '2rem', boxShadow: theme.shadows.md }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: c.darkCharcoal, marginTop: 0, marginBottom: '1.5rem' }}>Change Password</h2>

          {message && (
            <div style={{ backgroundColor: `${c.border}20`, color: '#059669', padding: '0.75rem 1rem', borderRadius: theme.radius.md, marginBottom: '1rem', fontSize: '0.9rem' }}>
              {message}
            </div>
          )}

          {error && (
            <div style={{ backgroundColor: `${c.status.error}20`, color: c.status.error, padding: '0.75rem 1rem', borderRadius: theme.radius.md, marginBottom: '1rem', fontSize: '0.9rem' }}>
              {error}
            </div>
          )}

          <form onSubmit={handlePasswordChange}>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: c.charcoal, marginBottom: '0.5rem' }}>Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  style={{ width: '100%', padding: '0.75rem 1rem', border: `1px solid ${c.borderLight}`, borderRadius: theme.radius.md, fontSize: '0.95rem', boxSizing: 'border-box', minHeight: '44px' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: c.charcoal, marginBottom: '0.5rem' }}>New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  style={{ width: '100%', padding: '0.75rem 1rem', border: `1px solid ${c.borderLight}`, borderRadius: theme.radius.md, fontSize: '0.95rem', boxSizing: 'border-box', minHeight: '44px' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: c.charcoal, marginBottom: '0.5rem' }}>Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  style={{ width: '100%', padding: '0.75rem 1rem', border: `1px solid ${c.borderLight}`, borderRadius: theme.radius.md, fontSize: '0.95rem', boxSizing: 'border-box', minHeight: '44px' }}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={changingPassword}
                style={{
                  backgroundColor: c.gold,
                  color: c.white,
                  padding: '0.75rem 1.5rem',
                  border: 'none',
                  borderRadius: theme.radius.md,
                  cursor: changingPassword ? 'not-allowed' : 'pointer',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  opacity: changingPassword ? 0.6 : 1,
                  transition: theme.transitions.normal,
                  minHeight: '44px',
                }}
                onMouseEnter={(e) => !changingPassword && (e.target.style.backgroundColor = c.burgundy)}
                onMouseLeave={(e) => !changingPassword && (e.target.style.backgroundColor = c.gold)}
              >
                {changingPassword ? 'Changing...' : 'Change Password'}
              </button>
            </div>
          </form>
        </div>

        {/* Linked Accounts */}
        <div style={{ backgroundColor: c.white, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', boxShadow: theme.shadows.md }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: c.darkCharcoal, marginTop: 0, marginBottom: '1.5rem' }}>Connected Accounts</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <Link href="/account/link-minecraft" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem',
              border: `1px solid ${c.border}`,
              borderRadius: theme.radius.md,
              textDecoration: 'none',
              color: c.charcoal,
              transition: theme.transitions.normal,
              minHeight: '44px',
            }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = `${c.border}14`}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, margin: 0, color: c.charcoal }}>Minecraft Account</p>
                <p style={{ fontSize: '0.8rem', color: c.charcoal, margin: '0.25rem 0 0 0' }}>Link your Minecraft UUID</p>
              </div>
              <div style={{ color: user.minecraftUUID ? '#10b981' : c.gold, fontWeight: 600, fontSize: '0.9rem' }}>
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
              color: c.charcoal,
              transition: 'all 200ms ease-out',
            }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(212, 165, 79, 0.05)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, margin: 0, color: c.charcoal }}>Discord Account</p>
                <p style={{ fontSize: '0.8rem', color: c.charcoal, margin: '0.25rem 0 0 0' }}>Connect Discord for in-game integration</p>
              </div>
              <div style={{ color: user.discordId ? '#10b981' : c.gold, fontWeight: 600, fontSize: '0.9rem' }}>
                {user.discordId ? '✓ Linked' : 'Link'}
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}




