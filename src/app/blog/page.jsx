'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { theme } from '@/utils/theme';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const c = theme.colors;

export default function BlogPage() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const posts = [
    { title: 'Economy Mastery: 10 Tips to Multiply Your Wealth', excerpt: 'Strategies used by top players.', date: 'Jun 26, 2026', category: 'Strategy', readTime: '5 min' },
    { title: 'From Level 1 to Level 25: The Complete Guide', excerpt: 'Understanding the 25-level progression system.', date: 'Jun 25, 2026', category: 'Guide', readTime: '8 min' },
    { title: 'Getting Started: Your First Hours', excerpt: 'Everything you need to know.', date: 'Jun 24, 2026', category: 'Guide', readTime: '5 min' },
    { title: 'Community Spotlight: Player Stories', excerpt: 'Celebrating incredible players.', date: 'Jun 23, 2026', category: 'Community', readTime: '4 min' },
  ];

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '3rem 1.5rem', width: '100%' }}>
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: isMobile ? '1.75rem' : '2.5rem', fontWeight: 900, color: c.gold, marginBottom: '0.5rem', letterSpacing: '1px' }}>IMPERIUM BLOG</h1>
          <p style={{ color: c.cream, opacity: 0.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>Strategies, guides, and community stories.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {posts.map((post, idx) => (
            <article key={idx} style={{ backgroundColor: c.border, border: `1px solid ${c.border}`, borderRadius: theme.radius.md, padding: '1.5rem', cursor: 'pointer', transition: `all ${theme.transitions.normal}`, display: 'flex', flexDirection: 'column' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.backgroundColor = c.borderLight; e.currentTarget.style.transform = 'translateY(-8px)'; }} onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.backgroundColor = c.border; e.currentTarget.style.transform = 'none'; }}>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.75rem' }}>
                <span style={{ backgroundColor: c.border, color: c.gold, padding: '0.25rem 0.5rem', borderRadius: theme.radius.sm, fontWeight: 600 }}>{post.category}</span>
                <span style={{ color: c.cream, opacity: 0.7 }}>{post.readTime}</span>
              </div>
              <h2 style={{ fontSize: isMobile ? '1rem' : '1.125rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', lineHeight: 1.3 }}>{post.title}</h2>
              <p style={{ fontSize: isMobile ? '0.9rem' : '0.95rem', color: c.cream, opacity: 0.8, marginBottom: '1rem', flex: 1 }}>{post.excerpt}</p>
              <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', paddingTop: '1rem', borderTop: `1px solid ${c.border}`, fontSize: '0.875rem', color: c.cream, opacity: 0.7, gap: '0.5rem' }}>
                <time>{post.date}</time>
                <span style={{ color: c.gold, fontWeight: 600 }}>Read More →</span>
              </div>
            </article>
          ))}
        </div>

        <div style={{ backgroundColor: c.border, border: `1px solid ${c.border}`, borderRadius: theme.radius.md, padding: isMobile ? '1.5rem 1rem' : '2rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: isMobile ? '1.25rem' : '1.5rem', fontWeight: 900, color: c.gold, marginBottom: '0.5rem', letterSpacing: '1px' }}>Want to Share Your Story?</h2>
          <p style={{ color: c.cream, opacity: 0.7, marginBottom: '1.5rem', maxWidth: '600px', margin: '0 auto 1.5rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>
            We feature community stories, tips, and achievements.
          </p>
          <a href="#" style={{ backgroundColor: c.gold, color: c.charcoal, padding: isMobile ? '0.75rem 1rem' : '0.75rem 1.5rem', borderRadius: theme.radius.sm, textDecoration: 'none', fontWeight: 700, cursor: 'pointer', fontSize: isMobile ? '0.9rem' : '0.95rem', transition: `all ${theme.transitions.normal}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: '44px', border: 'none' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = theme.shadows.gold; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
            Submit Your Story
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}


