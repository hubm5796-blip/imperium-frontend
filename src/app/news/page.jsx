'use client';

import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function NewsPage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const posts = [];

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, maxWidth: '1000px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: isMobile ? '1.75rem' : '3rem', fontWeight: 900, color: c.gold, marginBottom: '1rem' }}>News & Guides</h1>
          <p style={{ fontSize: '1rem', color: c.cream, opacity: 0.8 }}>
            Launch guides, economy breakdowns, and server updates.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {posts.map((post, idx) => (
            <div key={idx} style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2.5rem', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 15px 40px ${c.gold}22`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ fontSize: '0.85rem', color: c.gold, marginBottom: '0.75rem', fontWeight: 600 }}>
                📅 {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: c.gold, marginBottom: '1rem', margin: '0 0 1rem 0' }}>
                {post.title}
              </h2>
              <p style={{ fontSize: '0.95rem', color: c.cream, opacity: 0.8, lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {post.excerpt}
              </p>
              <div style={{ fontSize: '0.9rem', color: c.gold, fontWeight: 600, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.opacity = '0.7'; }} onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}>
                Read More →
              </div>
              <div style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.6, marginTop: '1rem', paddingTop: '1rem', borderTop: `1px solid ${c.gold}33`, lineHeight: 1.7 }}>
                {post.full}
              </div>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '3rem', marginTop: '4rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: c.gold, marginBottom: '1rem' }}>Stay Updated</h2>
          <p style={{ color: c.cream, opacity: 0.8, marginBottom: '2rem', fontSize: '0.95rem' }}>
            Join our Discord for launch announcements, balance updates, and community events.
          </p>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '0.875rem 2rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: theme.transitions.normal, display: 'inline-block', border: 'none', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 10px 30px ${c.gold}44`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
            Join Discord
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}

