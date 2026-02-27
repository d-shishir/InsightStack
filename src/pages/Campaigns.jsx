import { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  Plus,
  Search,
  Eye,
  MousePointerClick,
  Target,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Pause,
  Play,
  Trash2,
} from 'lucide-react';
import { SkeletonChart, SkeletonTable } from '../components/cards/SkeletonLoader';
import { useApi } from '../hooks/useApi';
import { fetchCampaigns, fetchCampaignTimeline } from '../api/mockApi';
import '../styles/pages.css';

const STATUS_CLASS = {
  Active: 'status-tag--active',
  Paused: 'status-tag--paused',
  Completed: 'status-tag--completed',
  Draft: 'status-tag--draft',
};

export default function Campaigns() {
  const [tab, setTab] = useState('All');
  const { data: campaigns, loading: cLoad } = useApi(fetchCampaigns, {}, []);
  const { data: timeline, loading: tlLoad } = useApi(fetchCampaignTimeline, {}, []);

  const filtered = useMemo(() => {
    if (!campaigns) return [];
    if (tab === 'All') return campaigns;
    return campaigns.filter(c => c.status === tab);
  }, [campaigns, tab]);

  const summaryStats = useMemo(() => {
    if (!campaigns) return null;
    const active = campaigns.filter(c => c.status === 'Active');
    return {
      totalBudget: campaigns.reduce((s, c) => s + c.budget, 0),
      totalSpent: campaigns.reduce((s, c) => s + c.spent, 0),
      totalConversions: campaigns.reduce((s, c) => s + c.conversions, 0),
      activeCampaigns: active.length,
    };
  }, [campaigns]);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="page-header__left">
          <h1 className="page-title">Campaigns</h1>
          <p className="page-subtitle">Manage and track your marketing campaigns</p>
        </div>
        <div className="page-actions">
          <button className="btn btn--primary"><Plus size={15} /> New Campaign</button>
        </div>
      </div>

      {/* Summary stats */}
      {summaryStats && (
        <div className="grid-4" style={{ marginBottom: 'var(--space-5)' }}>
          {[
            { icon: Target, label: 'Active Campaigns', value: summaryStats.activeCampaigns, color: '#287F71' },
            { icon: DollarSign, label: 'Total Budget', value: `$${summaryStats.totalBudget.toLocaleString()}`, color: '#6366F1' },
            { icon: DollarSign, label: 'Total Spent', value: `$${summaryStats.totalSpent.toLocaleString()}`, color: '#EB862A' },
            { icon: MousePointerClick, label: 'Total Conversions', value: summaryStats.totalConversions.toLocaleString(), color: '#22C55E' },
          ].map((s, i) => (
            <div key={i} className="card stat-mini stagger-item" style={{ animationDelay: `${i * 0.08}s` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>
                <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: `${s.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
                  <s.icon size={18} />
                </div>
                <span className="stat-mini__label">{s.label}</span>
              </div>
              <span className="stat-mini__value">{s.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Timeline chart */}
      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div style={{ padding: 'var(--space-5) var(--space-6)' }}>
          <h3 className="chart-card__title">Campaign Performance Timeline</h3>
        </div>
        <div style={{ padding: '0 var(--space-4) var(--space-4)' }}>
          {tlLoad ? <SkeletonChart height={260} /> : timeline ? (
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={timeline} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradImp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#287F71" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#287F71" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradClicks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-divider)" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: 'var(--color-text)', color: 'var(--color-text-inverse)', borderRadius: 8, border: 'none', fontSize: 13 }} />
                <Area type="monotone" dataKey="impressions" name="Impressions" stroke="#287F71" fill="url(#gradImp)" strokeWidth={2} />
                <Area type="monotone" dataKey="clicks" name="Clicks" stroke="#6366F1" fill="url(#gradClicks)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          ) : null}
        </div>
      </div>

      {/* Campaign list */}
      <div className="card">
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--color-divider)' }}>
          <div className="tabs" style={{ borderBottom: 'none', marginBottom: 0 }}>
            {['All', 'Active', 'Paused', 'Completed', 'Draft'].map(t => (
              <button key={t} className={`tab ${tab === t ? 'tab--active' : ''}`} onClick={() => setTab(t)}>
                {t}
                {t === 'All' && campaigns && <span style={{ marginLeft: 6, background: 'var(--color-primary)', color: '#fff', padding: '1px 8px', borderRadius: 99, fontSize: 'var(--font-xs)', fontWeight: 'var(--fw-semibold)' }}>{campaigns.length}</span>}
              </button>
            ))}
          </div>
        </div>
        {cLoad ? <SkeletonTable rows={6} /> : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-list">
              <thead>
                <tr>
                  <th>Campaign</th>
                  <th>Status</th>
                  <th>Type</th>
                  <th>Budget</th>
                  <th>Spent</th>
                  <th>Conversions</th>
                  <th>ROI</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c, i) => (
                  <tr key={c.id} className="stagger-item" style={{ animationDelay: `${i * 0.05}s` }}>
                    <td>
                      <div style={{ fontWeight: 'var(--fw-medium)', color: 'var(--color-text)' }}>{c.name}</div>
                      <div className="cell-muted">{c.id} • {c.startDate}</div>
                    </td>
                    <td><span className={`status-tag ${STATUS_CLASS[c.status] || ''}`}>{c.status}</span></td>
                    <td className="cell-muted">{c.type}</td>
                    <td className="cell-num">${c.budget.toLocaleString()}</td>
                    <td className="cell-num">
                      ${c.spent.toLocaleString()}
                      {c.budget > 0 && (
                        <div className="progress-bar" style={{ marginTop: 4, width: 60 }}>
                          <div className="progress-bar__fill" style={{ width: `${(c.spent / c.budget) * 100}%`, background: c.spent / c.budget > 0.9 ? 'var(--color-danger)' : 'var(--color-primary)' }} />
                        </div>
                      )}
                    </td>
                    <td className="cell-num">{c.conversions.toLocaleString()}</td>
                    <td>
                      {c.roi > 0 && (
                        <span className="stat-mini__change stat-mini__change--up">
                          <ArrowUpRight size={13} /> {c.roi}%
                        </span>
                      )}
                    </td>
                    <td>
                      <button className="btn btn--outline btn--sm" title="More">
                        <MoreHorizontal size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
