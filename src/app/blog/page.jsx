'use client';

import Link from 'next/link';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function BlogPage() {

  const posts = [
    { title: 'Economy Mastery: 10 Tips to Multiply Your Wealth', excerpt: 'Strategies used by top players.', date: 'Jun 26, 2026', category: 'Strategy', readTime: '5 min' },
    { title: 'From Level 1 to Level 25: The Complete Guide', excerpt: 'Understanding the 25-level progression system.', date: 'Jun 25, 2026', category: 'Guide', readTime: '8 min' },
    { title: 'Getting Started: Your First Hours', excerpt: 'Everything you need to know.', date: 'Jun 24, 2026', category: 'Guide', readTime: '5 min' },
    { title: 'Community Spotlight: Player Stories', excerpt: 'Celebrating incredible players.', date: 'Jun 23, 2026', category: 'Community', readTime: '4 min' },
  ];

  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh' }}>
      {/* Nav */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: colors.dark, borderBottom: `1px solid ${colors.gold}33`, padding: '1rem 1.5rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: colors.cream }}>
            <img src="/logo.png" alt="IMPERIUM" style={{ height: '40px', width: 'auto' }} />
            <span style={{ fontSize: '1.125rem', fontWeight: 700, color: colors.gold, letterSpacing: '1px' }}>IMPERIUM</span>
          </Link>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '0.875rem' }}>
            <Link href="/" style={{ color: colors.cream, textDecoration: 'none' }}>Home</Link>
            <span style={{ color: colors.gold }}>Blog</span>
          </div>
        </div>
      </nav>

      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: colors.gold, marginBottom: '0.5rem', letterSpacing: '1px' }}>IMPERIUM BLOG</h1>
          <p style={{ color: colors.cream, opacity: 0.7, fontSize: '1rem' }}>Strategies, guides, and community stories.</p>
        </div>

        {/* Posts */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {posts.map((post, idx) => (
            <article key={idx} style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '8px', padding: '1.5rem', cursor: 'pointer', transition: 'all 300ms', display: 'flex', flexDirection: 'column' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; e.currentTarget.style.transform = 'translateY(-8px)'; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.backgroundColor = `${colors.gold}08`; e.currentTarget.style.transform = 'none'; }}>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.75rem' }}>
                <span style={{ backgroundColor: `${colors.gold}33`, color: colors.gold, padding: '0.25rem 0.5rem', borderRadius: '4px', fontWeight: 600 }}>{post.category}</span>
                <span style={{ color: colors.cream, opacity: 0.7 }}>{post.readTime}</span>
              </div>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem', lineHeight: 1.3 }}>{post.title}</h2>
              <p style={{ fontSize: '0.95rem', color: colors.cream, opacity: 0.8, marginBottom: '1rem', flex: 1 }}>{post.excerpt}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '1rem', borderTop: `1px solid ${colors.gold}33`, fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>
                <time>{post.date}</time>
                <span style={{ color: colors.gold, fontWeight: 600 }}>Read More →</span>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '8px', padding: '2rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: colors.gold, marginBottom: '0.5rem', letterSpacing: '1px' }}>Want to Share Your Story?</h2>
          <p style={{ color: colors.cream, opacity: 0.7, marginBottom: '1.5rem', maxWidth: '600px', margin: '0 auto 1.5rem' }}>
            We feature community stories, tips, and achievements.
          </p>
          <a href="#" style={{ backgroundColor: colors.gold, color: colors.charcoal, padding: '0.5rem 1.5rem', borderRadius: '4px', textDecoration: 'none', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem', transition: 'all 300ms', display: 'inline-block', border: 'none' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(212, 165, 79, 0.3)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
            Submit Your Story
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: colors.dark, borderTop: `1px solid ${colors.gold}33`, padding: '2rem 1.5rem', textAlign: 'center', marginTop: '3rem' }}>
        <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>
          <p style={{ margin: '0 0 0.25rem 0' }}>© 2026 Imperium MC</p>
          <p style={{ margin: 0 }}>Building legends through gameplay and community</p>
        </div>
      </footer>
    </div>
  );
}


