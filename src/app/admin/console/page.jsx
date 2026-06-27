'use client';

import { useEffect, useState } from 'react';
import { RomeLayout } from '@/components/RomeLayout';
import { RomeCard } from '@/components/RomeCard';
import { RomeButton } from '@/components/RomeButton';
import { colors, typography } from '@/theme/design-system';

export default function AdminConsole() {
  const [stats, setStats] = useState(null);
  const [logs, setLogs] = useState([]);
  const [activeTab, setActiveTab] = useState('stats');

  useEffect(() => {
    Promise.all([
      fetch(`/api/admin/stats`, { method: 'GET', credentials: 'include' }),
      fetch(`/api/admin/audit-log`, { method: 'GET', credentials: 'include' })
    ])
      .then(async (responses) => {
        if (responses[0].status === 401 || responses[1].status === 401) {
          window.location.href = '/login';
          return;
        }
        const statsData = await responses[0].json();
        const logsData = await responses[1].json();
        setStats(statsData.stats);
        setLogs(logsData.logs || []);
      })
      .catch(err => console.error('Failed to load admin data:', err));
  }, []);

  return (
    <RomeLayout user={null}>
      <div className="space-y-8">
        <h1 className="text-4xl font-bold" style={{ color: colors.charcoal[900], fontFamily: typography.fontFamily.serif }}>
          Admin Console
        </h1>

        <div className="flex gap-2 mb-6">
          {['stats', 'users', 'config', 'logs'].map(tab => (
            <RomeButton
              key={tab}
              variant={activeTab === tab ? 'primary' : 'secondary'}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </RomeButton>
          ))}
        </div>

        {activeTab === 'stats' && stats && (
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { label: 'Total Players', value: stats.total_players },
              { label: 'Banned Players', value: stats.banned_players },
              { label: 'Cosmetics Owned', value: stats.total_cosmetics_owned },
              { label: 'Money Circulation', value: `M${(stats.total_money_circulation / 1000000).toFixed(1)}` }
            ].map(stat => (
              <RomeCard key={stat.label}>
                <p style={{ color: colors.charcoal[600] }}>{stat.label}</p>
                <p className="text-2xl font-bold" style={{ color: colors.gold[500] }}>{stat.value}</p>
              </RomeCard>
            ))}
          </div>
        )}

        {activeTab === 'logs' && (
          <RomeCard>
            <h2 className="font-bold mb-4" style={{ color: colors.charcoal[900] }}>Audit Log</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {logs.slice(0, 20).map((log, i) => (
                <div key={i} className="text-xs p-2 rounded" style={{ backgroundColor: 'rgba(0,0,0,0.02)', color: colors.charcoal[600] }}>
                  <p className="font-mono">{log.action} by {log.actor_id}</p>
                  <p className="text-[10px]">{new Date(log.timestamp).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </RomeCard>
        )}
      </div>
    </RomeLayout>
  );
}


