import { useState, useMemo, useCallback } from 'react';
import {
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import KPICard from '../components/cards/KPICard';
import { SkeletonKPI, SkeletonTable } from '../components/cards/SkeletonLoader';
import { useDebounce } from '../hooks/useDebounce';
import { useApi } from '../hooks/useApi';
import { fetchOrders, fetchOrderStats } from '../api/mockApi';
import '../styles/pages.css';

const STATUS_ICONS = {
  Delivered: CheckCircle,
  Processing: Clock,
  Shipped: Truck,
  Cancelled: XCircle,
};

const STATUS_CLASS = {
  Delivered: 'status-tag--delivered',
  Processing: 'status-tag--processing',
  Shipped: 'status-tag--shipped',
  Cancelled: 'status-tag--cancelled',
};

export default function Orders() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const debouncedSearch = useDebounce(search, 350);

  const params = useMemo(
    () => ({ search: debouncedSearch, status, page, perPage }),
    [debouncedSearch, status, page, perPage]
  );

  const { data: stats, loading: sLoad } = useApi(fetchOrderStats, {}, []);
  const { data: result, loading: oLoad } = useApi(fetchOrders, params, [debouncedSearch, status, page]);

  const { data: orders = [], total = 0, totalPages = 1 } = result || {};

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="page-header__left">
          <h1 className="page-title">Orders</h1>
          <p className="page-subtitle">Track and manage customer orders</p>
        </div>
        <div className="page-actions">
          <button className="btn btn--outline"><Download size={15} /> Export</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-5)' }}>
        {sLoad || !stats ? (
          <><SkeletonKPI /><SkeletonKPI /><SkeletonKPI /><SkeletonKPI /></>
        ) : (
          <>
            <KPICard label={stats.totalOrders.label} value={stats.totalOrders.value} change={stats.totalOrders.change} delay={0} />
            <KPICard label={stats.pendingOrders.label} value={stats.pendingOrders.value} change={stats.pendingOrders.change} delay={80} />
            <KPICard label={stats.completedOrders.label} value={stats.completedOrders.value} change={stats.completedOrders.change} delay={160} />
            <KPICard label={stats.cancelledOrders.label} value={stats.cancelledOrders.value} change={stats.cancelledOrders.change} delay={240} />
          </>
        )}
      </div>

      {/* Orders table */}
      <div className="card">
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--color-divider)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input
              type="text"
              placeholder="Search orders..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="data-table__search-input"
              style={{ paddingLeft: 36 }}
            />
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            {['All', 'Delivered', 'Processing', 'Shipped', 'Cancelled'].map(s => (
              <button
                key={s}
                className={`btn ${status === s ? 'btn--primary' : 'btn--outline'} btn--sm`}
                onClick={() => { setStatus(s); setPage(1); }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {oLoad && !result ? <SkeletonTable rows={8} /> : (
          <>
            <div style={{ overflowX: 'auto' }}>
              <table className="data-list">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Payment</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length === 0 ? (
                    <tr><td colSpan={7} className="empty-state" style={{ padding: 'var(--space-8)' }}>No orders found</td></tr>
                  ) : orders.map((o, i) => {
                    const StatusIcon = STATUS_ICONS[o.status] || Package;
                    return (
                      <tr key={o.id} className="stagger-item" style={{ animationDelay: `${i * 0.04}s` }}>
                        <td style={{ fontWeight: 'var(--fw-semibold)', color: 'var(--color-primary)' }}>{o.id}</td>
                        <td>
                          <div style={{ fontWeight: 'var(--fw-medium)' }}>{o.customer}</div>
                          <div className="cell-muted">{o.email}</div>
                        </td>
                        <td className="cell-num">{o.items}</td>
                        <td className="cell-num" style={{ fontWeight: 'var(--fw-semibold)' }}>${o.total.toFixed(2)}</td>
                        <td>
                          <span className={`status-tag ${STATUS_CLASS[o.status] || ''}`}>
                            <StatusIcon size={12} /> {o.status}
                          </span>
                        </td>
                        <td className="cell-muted">{o.paymentMethod}</td>
                        <td className="cell-muted">{o.date}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-4) var(--space-6)', borderTop: '1px solid var(--color-divider)' }}>
              <span style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-muted)' }}>
                Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, total)} of {total}
              </span>
              <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
                <button className="data-table__page-btn" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>
                  <ChevronLeft size={16} />
                </button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let pn = totalPages <= 5 ? i + 1 : page <= 3 ? i + 1 : page >= totalPages - 2 ? totalPages - 4 + i : page - 2 + i;
                  return (
                    <button key={pn} className={`data-table__page-btn ${page === pn ? 'data-table__page-btn--active' : ''}`} onClick={() => setPage(pn)}>
                      {pn}
                    </button>
                  );
                })}
                <button className="data-table__page-btn" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
