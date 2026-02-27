import { memo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { MoreHorizontal } from 'lucide-react';
import './Charts.css';

const COLORS = ['#287F71', '#EB862A', '#ABBDD3', '#6366F1', '#EC4899', '#22C55E'];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip__label">{d.category}</div>
      <div className="chart-tooltip__row">
        <span className="chart-tooltip__name">Revenue:</span>
        <span className="chart-tooltip__value">${d.revenue.toLocaleString()}</span>
      </div>
      <div className="chart-tooltip__row">
        <span className="chart-tooltip__name">Orders:</span>
        <span className="chart-tooltip__value">{d.orders.toLocaleString()}</span>
      </div>
      <div className="chart-tooltip__row">
        <span className="chart-tooltip__name">Growth:</span>
        <span className={`chart-tooltip__value ${d.growth >= 0 ? 'chart-tooltip__value--up' : 'chart-tooltip__value--down'}`}>
          {d.growth >= 0 ? '+' : ''}{d.growth}%
        </span>
      </div>
    </div>
  );
};

const CategoryBarChart = memo(function CategoryBarChart({ data }) {
  return (
    <div className="chart-card card">
      <div className="chart-card__header">
        <h3 className="chart-card__title">Category Performance</h3>
        <button className="chart-card__action-btn" title="More">
          <MoreHorizontal size={16} />
        </button>
      </div>
      <div className="chart-card__body">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-divider)" vertical={false} />
            <XAxis
              dataKey="category"
              tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }}
              axisLine={{ stroke: 'var(--color-divider)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => `$${(v / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-surface-hover)', radius: 4 }} />
            <Bar dataKey="revenue" radius={[6, 6, 0, 0]} maxBarSize={40}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

export default CategoryBarChart;
