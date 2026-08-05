'use client';

import { useEffect, useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { apiFetch } from '@/lib/api';

interface Listing {
  id: string;
  seller_uuid: string;
  seller_name?: string;
  item_nbt: string;
  quantity: number;
  price_each: number;
  category: string | null;
  created_at: string;
  expires_at?: string;
}

const CATEGORIES = ['all', 'tools', 'armor', 'weapons', 'blocks', 'misc'] as const;

export default function MarketplacePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>('all');
  const [sort, setSort] = useState<string>('recent');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [view, setView] = useState<'browse' | 'mine'>('browse');
  const [myListings, setMyListings] = useState<Listing[]>([]);

  async function loadBrowse() {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), sort });
      if (category !== 'all') params.set('category', category);
      const data = await apiFetch<{ listings: Listing[]; total: number }>(`/api/marketplace/listings?${params}`);
      setListings(data.listings ?? []);
      setTotal(data.total ?? 0);
    } catch { setListings([]); }
    setLoading(false);
  }

  async function loadMine() {
    setLoading(true);
    try {
      const data = await apiFetch<{ listings: Listing[] }>('/api/marketplace/mine');
      setMyListings(data.listings ?? []);
    } catch { setMyListings([]); }
    setLoading(false);
  }

  useEffect(() => {
    if (view === 'browse') loadBrowse();
    else loadMine();
  }, [view, category, sort, page]);

  return (
    <DashboardShell>
      <div className="overview">
        <header className="page-header">
          <div>
            <span className="eyebrow">Economy</span>
            <h1>Player <span className="text-gradient-gold">Marketplace</span></h1>
            <p>Browse items listed by other players. Buy what you need, or list your own items in-game with the /marketplace command.</p>
          </div>
        </header>

        {/* View toggle */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <button onClick={() => setView('browse')} className={`btn btn-sm ${view === 'browse' ? 'btn-gold' : 'btn-outline'}`}>Browse</button>
          <button onClick={() => setView('mine')} className={`btn btn-sm ${view === 'mine' ? 'btn-gold' : 'btn-outline'}`}>My Listings</button>
        </div>

        {view === 'browse' && (
          <>
            {/* Filters */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              {CATEGORIES.map((cat) => (
                <button key={cat} onClick={() => { setCategory(cat); setPage(1); }}
                  style={{
                    padding: '0.3rem 0.7rem', fontSize: '0.8rem', borderRadius: '6px', cursor: 'pointer',
                    background: category === cat ? 'rgba(212,175,55,0.15)' : 'transparent',
                    color: category === cat ? 'var(--imperium-gold)' : 'var(--text-muted)',
                    border: `1px solid ${category === cat ? 'rgba(212,175,55,0.4)' : 'var(--border)'}`,
                  }}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
              <select value={sort} onChange={(e) => setSort(e.target.value)}
                style={{ padding: '0.3rem 0.5rem', fontSize: '0.8rem', background: 'var(--bg-card)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: '6px' }}>
                <option value="recent">Newest</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
              </select>
            </div>

            {loading ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Loading listings...</p>
            ) : listings.length === 0 ? (
              <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>No listings found.</p>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>List items in-game with the /marketplace command. They will appear here for other players to browse and buy.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '0.75rem' }}>
                {listings.map((l) => (
                  <div key={l.id} className="card" style={{ padding: '1rem 1.1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <div>
                        <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Item #{l.id.slice(-6)}</span>
                        {l.category && (
                          <span style={{ marginLeft: '0.4rem', fontSize: '0.65rem', fontWeight: 600, padding: '0.1rem 0.3rem', borderRadius: '4px', background: 'rgba(212,175,55,0.12)', color: 'var(--imperium-gold)' }}>
                            {l.category}
                          </span>
                        )}
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>x{l.quantity}</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                      Seller: {l.seller_name ?? 'Unknown'}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 800, color: 'var(--imperium-gold)', fontSize: '1.1rem' }}>
                        {l.price_each.toLocaleString()} <span style={{ fontSize: '0.75rem' }}>Denarius each</span>
                      </span>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '0.4rem' }}>
                      Listed {new Date(l.created_at).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {total > 20 && (
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', justifyContent: 'center' }}>
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn btn-outline btn-sm">Prev</button>
                <span style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Page {page}</span>
                <button onClick={() => setPage(p => p + 1)} disabled={listings.length < 20} className="btn btn-outline btn-sm">Next</button>
              </div>
            )}
          </>
        )}

        {view === 'mine' && (
          <>
            {loading ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Loading...</p>
            ) : myListings.length === 0 ? (
              <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>You have no active listings.</p>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>List items in-game with /marketplace. Active listings will appear here.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {myListings.map((l) => (
                  <div key={l.id} className="card" style={{ padding: '0.85rem 1.1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Item #{l.id.slice(-6)}</span>
                      <span style={{ marginLeft: '0.4rem', fontSize: '0.75rem', color: 'var(--text-dim)' }}>x{l.quantity}</span>
                    </div>
                    <span style={{ fontWeight: 700, color: 'var(--imperium-gold)' }}>{l.price_each.toLocaleString()} Denarius</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </DashboardShell>
  );
}
