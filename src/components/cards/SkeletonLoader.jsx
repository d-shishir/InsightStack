import { memo } from 'react';
import './SkeletonLoader.css';

export const SkeletonKPI = memo(function SkeletonKPI() {
  return (
    <div className="skeleton-kpi card">
      <div className="skeleton skeleton--text" style={{ width: '60%', height: 14 }} />
      <div className="skeleton skeleton--text" style={{ width: '40%', height: 28, marginTop: 12 }} />
      <div className="skeleton skeleton--text" style={{ width: '70%', height: 12, marginTop: 12 }} />
    </div>
  );
});

export const SkeletonChart = memo(function SkeletonChart({ height = 300 }) {
  return (
    <div className="skeleton-chart card">
      <div className="skeleton-chart__header">
        <div className="skeleton skeleton--text" style={{ width: '35%', height: 16 }} />
        <div className="skeleton skeleton--text" style={{ width: '15%', height: 16 }} />
      </div>
      <div className="skeleton skeleton--rect" style={{ width: '100%', height: height - 60, marginTop: 16 }} />
    </div>
  );
});

export const SkeletonTable = memo(function SkeletonTable({ rows = 5 }) {
  return (
    <div className="skeleton-table card" style={{ padding: 'var(--space-5)' }}>
      <div className="skeleton skeleton--text" style={{ width: '30%', height: 20, marginBottom: 20 }} />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="skeleton-table__row">
          <div className="skeleton skeleton--text" style={{ width: '8%', height: 14 }} />
          <div className="skeleton skeleton--text" style={{ width: '25%', height: 14 }} />
          <div className="skeleton skeleton--text" style={{ width: '12%', height: 14 }} />
          <div className="skeleton skeleton--text" style={{ width: '10%', height: 14 }} />
          <div className="skeleton skeleton--text" style={{ width: '10%', height: 14 }} />
          <div className="skeleton skeleton--text" style={{ width: '12%', height: 14 }} />
        </div>
      ))}
    </div>
  );
});
