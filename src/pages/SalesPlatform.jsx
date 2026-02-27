import { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingBag,
  DollarSign,
  CreditCard,
  MoreHorizontal,
} from 'lucide-react';
import KPICard from '../components/cards/KPICard';
import { SkeletonKPI, SkeletonChart, SkeletonTable } from '../components/cards/SkeletonLoader';
import { useApi } from '../hooks/useApi';
import {
  fetchSalesChannels,
  fetchTopProducts,
  fetchMonthlySales,
  fetchRecentTransactions,
} from '../api/mockApi';
import '../styles/pages.css';

const STATUS_CLASS = {
  Completed: 'status-tag--completed',
  Processing: 'status-tag--processing',
  Refunded: 'status-tag--refunded',
};

export default function SalesPlatform() {
  const { data: channels, loading: chLoad } = useApi(fetchSalesChannels, {}, []);
  const { data: topProducts, loading: tpLoad } = useApi(fetchTopProducts, {}, []);
  const { data: monthlySales, loading: msLoad } = useApi(fetchMonthlySales, {}, []);
  const { data: transactions, loading: txLoad } = useApi(fetchRecentTransactions, {}, []);

  const totalRevenue = useMemo(() => {
    if (!channels) return 0;
    return channels.reduce((s, c) => s + c.revenue, 0);
  }, [channels]);

  const totalOrders = useMemo(() => {
    if (!channels) return 0;
    return channels.reduce((s, c) => s + c.orders, 0);
  }, [channels]);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="page-header__left">
          <h1 className="page-title">Sales Platform</h1>
          <p className="page-subtitle">Multi-channel sales overview and analytics</p>
        </div>
      </div>

      {/* Sales channels */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-5)' }}>
        {chLoad ? (
          <><SkeletonKPI /><SkeletonKPI /><SkeletonKPI /><SkeletonKPI /></>
        ) : channels ? channels.map((ch, i) => (
          <div key={i} className="card stat-mini stagger-item" style={{ animationDelay: `${i * 0.08}s` }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
              <span style={{ fontSize: '1.5rem' }}>{ch.icon}</span>
              <span className={`stat-mini__change ${ch.growth >= 0 ? 'stat-mini__change--up' : 'stat-mini__change--down'}`}>
                {ch.growth >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                {Math.abs(ch.growth)}%
              </span>
            </div>
            <span className="stat-mini__label">{ch.name}</span>
            <span className="stat-mini__value">${ch.revenue.toLocaleString()}</span>
            <span className="cell-muted">{ch.orders.toLocaleString()} orders</span>
          </div>
        )) : null}
      </div>

      {/* Monthly sales chart + Top products */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card">
          <div style={{ padding: 'var(--space-5) var(--space-6)' }}>
            <h3 className="chart-card__title">Monthly Sales by Channel</h3>
          </div>
          <div style={{ padding: '0 var(--space-4) var(--space-4)' }}>
            {msLoad ? <SkeletonChart height={280} /> : monthlySales ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={monthlySales} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-divider)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
                  <Tooltip contentStyle={{ background: 'var(--color-text)', color: 'var(--color-text-inverse)', borderRadius: 8, border: 'none', fontSize: 13 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="online" name="Online Store" fill="#287F71" radius={[4, 4, 0, 0]} maxBarSize={24} />
                  <Bar dataKey="marketplace" name="Marketplace" fill="#EB862A" radius={[4, 4, 0, 0]} maxBarSize={24} />
                  <Bar dataKey="social" name="Social" fill="#6366F1" radius={[4, 4, 0, 0]} maxBarSize={24} />
                </BarChart>
              </ResponsiveContainer>
            ) : null}
          </div>
        </div>

        <div className="card">
          <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--color-divider)' }}>
            <h3 className="chart-card__title">Top Selling Products</h3>
          </div>
          {tpLoad ? <SkeletonTable rows={5} /> : topProducts ? (
            <div style={{ padding: 'var(--space-2) 0' }}>
              {topProducts.map((p, i) => (
                <div key={i} className="top-product-row stagger-item" style={{ animationDelay: `${i * 0.06}s` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flex: 1 }}>
                    <span style={{ width: 28, textAlign: 'center', fontSize: 'var(--font-sm)', fontWeight: 'var(--fw-semibold)', color: 'var(--color-text-muted)' }}>#{i + 1}</span>
                    <div>
                      <div style={{ fontWeight: 'var(--fw-medium)', color: 'var(--color-text)' }}>{p.name}</div>
                      <div className="cell-muted">{p.units.toLocaleString()} units sold</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 'var(--fw-semibold)', color: 'var(--color-text)' }}>${p.revenue.toLocaleString()}</div>
                    <span className={`stat-mini__change ${p.trend === 'up' ? 'stat-mini__change--up' : 'stat-mini__change--down'}`}>
                      {p.trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Recent transactions */}
      <div className="card">
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--color-divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 className="chart-card__title">Recent Transactions</h3>
          <button className="btn btn--outline btn--sm">View All</button>
        </div>
        {txLoad ? <SkeletonTable rows={6} /> : transactions ? (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-list">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Channel</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx, i) => (
                  <tr key={tx.id} className="stagger-item" style={{ animationDelay: `${i * 0.05}s` }}>
                    <td style={{ fontWeight: 'var(--fw-medium)', color: 'var(--color-primary)' }}>{tx.id}</td>
                    <td style={{ fontWeight: 'var(--fw-medium)' }}>{tx.customer}</td>
                    <td className="cell-num" style={{ fontWeight: 'var(--fw-semibold)' }}>${tx.amount.toFixed(2)}</td>
                    <td><span className={`status-tag ${STATUS_CLASS[tx.status] || ''}`}>{tx.status}</span></td>
                    <td className="cell-muted">{tx.channel}</td>
                    <td className="cell-muted">{tx.time}</td>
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
