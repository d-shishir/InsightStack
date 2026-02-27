import { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Monitor,
  Smartphone,
  Tablet,
  Globe,
  ArrowUpRight,
  ArrowDownRight,
  Download,
} from 'lucide-react';
import KPICard from '../components/cards/KPICard';
import { SkeletonKPI, SkeletonChart, SkeletonTable } from '../components/cards/SkeletonLoader';
import { useApi } from '../hooks/useApi';
import {
  fetchPerformanceMetrics,
  fetchTrafficSources,
  fetchPagePerformance,
  fetchWeeklyVisitors,
  fetchDeviceData,
} from '../api/mockApi';
import '../styles/pages.css';

const DEVICE_ICONS = { Desktop: Monitor, Mobile: Smartphone, Tablet: Tablet };

export default function Performance() {
  const { data: metrics, loading: mLoad } = useApi(fetchPerformanceMetrics, {}, []);
  const { data: traffic, loading: tLoad } = useApi(fetchTrafficSources, {}, []);
  const { data: pages, loading: pLoad } = useApi(fetchPagePerformance, {}, []);
  const { data: weekly, loading: wLoad } = useApi(fetchWeeklyVisitors, {}, []);
  const { data: devices, loading: dLoad } = useApi(fetchDeviceData, {}, []);

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-header">
        <div className="page-header__left">
          <h1 className="page-title">Performance</h1>
          <p className="page-subtitle">Monitor your website's key performance metrics</p>
        </div>
        <div className="page-actions">
          <button className="btn btn--outline"><Download size={15} /> Export</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-5)' }}>
        {mLoad ? (
          <>
            <SkeletonKPI /><SkeletonKPI /><SkeletonKPI /><SkeletonKPI />
          </>
        ) : metrics ? (
          <>
            <KPICard label={metrics.pageViews.label} value={metrics.pageViews.value} change={metrics.pageViews.change} delay={0} />
            <KPICard label={metrics.bounceRate.label} value={metrics.bounceRate.value} change={metrics.bounceRate.change} suffix="%" delay={80} />
            <KPICard label={metrics.avgSessionDuration.label} value={metrics.avgSessionDuration.value} change={metrics.avgSessionDuration.change} suffix="s" delay={160} />
            <KPICard label={metrics.pagesPerSession.label} value={metrics.pagesPerSession.value} change={metrics.pagesPerSession.change} delay={240} />
          </>
        ) : null}
      </div>

      {/* Weekly visitors chart + device breakdown */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card">
          <div className="chart-card__header" style={{ padding: 'var(--space-5) var(--space-6)' }}>
            <h3 className="chart-card__title">Weekly Visitors</h3>
          </div>
          <div style={{ padding: '0 var(--space-4) var(--space-4)' }}>
            {wLoad ? (
              <SkeletonChart height={260} />
            ) : weekly ? (
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={weekly} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#287F71" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#287F71" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradReturning" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#EB862A" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#EB862A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-divider)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--color-text)', color: 'var(--color-text-inverse)', borderRadius: 8, border: 'none', fontSize: 13 }} />
                  <Area type="monotone" dataKey="visitors" name="New Visitors" stroke="#287F71" fill="url(#gradVisitors)" strokeWidth={2} />
                  <Area type="monotone" dataKey="returning" name="Returning" stroke="#EB862A" fill="url(#gradReturning)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : null}
          </div>
        </div>

        <div className="card" style={{ padding: 'var(--space-5) var(--space-6)' }}>
          <h3 className="chart-card__title" style={{ marginBottom: 'var(--space-5)' }}>Device Breakdown</h3>
          {dLoad ? (
            <SkeletonChart height={200} />
          ) : devices ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)' }}>
              <ResponsiveContainer width="50%" height={200}>
                <PieChart>
                  <Pie data={devices} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value" animationDuration={800}>
                    {devices.map((e, i) => <Cell key={i} fill={e.color} stroke="none" />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'var(--color-text)', color: 'var(--color-text-inverse)', borderRadius: 8, border: 'none', fontSize: 13 }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ flex: 1 }}>
                {devices.map((d, i) => {
                  const Icon = DEVICE_ICONS[d.name] || Globe;
                  return (
                    <div key={i} className="stagger-item" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)', animationDelay: `${i * 0.1}s` }}>
                      <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: `${d.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: d.color }}>
                        <Icon size={18} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 'var(--font-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text)' }}>{d.name}</div>
                        <div className="progress-bar" style={{ marginTop: 4 }}>
                          <div className="progress-bar__fill" style={{ width: `${d.value}%`, background: d.color }} />
                        </div>
                      </div>
                      <span style={{ fontSize: 'var(--font-sm)', fontWeight: 'var(--fw-semibold)', color: 'var(--color-text)' }}>{d.value}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Traffic sources */}
      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--color-divider)' }}>
          <h3 className="chart-card__title">Traffic Sources</h3>
        </div>
        {tLoad ? <SkeletonTable rows={5} /> : traffic ? (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-list">
              <thead>
                <tr>
                  <th>Source</th>
                  <th>Visitors</th>
                  <th>Share</th>
                  <th>Change</th>
                  <th style={{ width: '30%' }}>Bar</th>
                </tr>
              </thead>
              <tbody>
                {traffic.map((t, i) => (
                  <tr key={i} className="stagger-item" style={{ animationDelay: `${i * 0.06}s` }}>
                    <td style={{ fontWeight: 'var(--fw-medium)' }}>{t.source}</td>
                    <td className="cell-num">{t.visitors.toLocaleString()}</td>
                    <td className="cell-num">{t.percentage}%</td>
                    <td>
                      <span className={`stat-mini__change ${t.change >= 0 ? 'stat-mini__change--up' : 'stat-mini__change--down'}`}>
                        {t.change >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                        {Math.abs(t.change)}%
                      </span>
                    </td>
                    <td>
                      <div className="progress-bar">
                        <div className="progress-bar__fill" style={{ width: `${t.percentage}%`, background: 'var(--color-primary)' }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>

      {/* Page performance table */}
      <div className="card">
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--color-divider)' }}>
          <h3 className="chart-card__title">Page Performance</h3>
        </div>
        {pLoad ? <SkeletonTable rows={6} /> : pages ? (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-list">
              <thead>
                <tr>
                  <th>Page</th>
                  <th>Views</th>
                  <th>Avg. Time</th>
                  <th>Bounce Rate</th>
                  <th>Exit Rate</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((p, i) => (
                  <tr key={i} className="stagger-item" style={{ animationDelay: `${i * 0.05}s` }}>
                    <td><code style={{ fontSize: 'var(--font-sm)', background: 'var(--color-surface-hover)', padding: '2px 8px', borderRadius: 4 }}>{p.page}</code></td>
                    <td className="cell-num">{p.views.toLocaleString()}</td>
                    <td className="cell-num">{p.avgTime}</td>
                    <td>
                      <span style={{ color: p.bounceRate > 40 ? 'var(--color-danger)' : p.bounceRate > 25 ? 'var(--color-accent)' : 'var(--color-success)', fontWeight: 'var(--fw-medium)' }}>
                        {p.bounceRate}%
                      </span>
                    </td>
                    <td className="cell-muted">{p.exitRate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </div>
  );
}
