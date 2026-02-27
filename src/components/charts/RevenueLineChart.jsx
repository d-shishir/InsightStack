import { memo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Download, MoreHorizontal } from 'lucide-react';
import './Charts.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip__label">{label}</div>
      {payload.map((entry, i) => (
        <div key={i} className="chart-tooltip__row">
          <span className="chart-tooltip__dot" style={{ background: entry.color }} />
          <span className="chart-tooltip__name">{entry.name}:</span>
          <span className="chart-tooltip__value">
            ${entry.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        </div>
      ))}
    </div>
  );
};

const RevenueLineChart = memo(function RevenueLineChart({ data }) {
  const totalRevenue = data.reduce((sum, d) => sum + d.revenue, 0);
  const totalTarget = data.reduce((sum, d) => sum + d.target, 0);
  const revenuePercent = Math.round((totalRevenue / (totalRevenue + totalTarget)) * 100);

  return (
    <div className="chart-card card">
      <div className="chart-card__header">
        <div>
          <h3 className="chart-card__title">Revenue Over Time</h3>
          <div className="chart-card__legends">
            <span className="chart-card__legend">
              <span className="chart-card__legend-dot" style={{ background: 'var(--chart-1)' }} />
              Total Revenue
              <strong>${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong>
              <span className="chart-card__legend-pct">• {revenuePercent}%</span>
            </span>
            <span className="chart-card__legend">
              <span className="chart-card__legend-dot" style={{ background: 'var(--chart-2)' }} />
              Total Target
              <strong>${totalTarget.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong>
              <span className="chart-card__legend-pct">• {100 - revenuePercent}%</span>
            </span>
          </div>
        </div>
        <div className="chart-card__actions">
          <button className="chart-card__action-btn" title="Download">
            <Download size={16} />
          </button>
          <button className="chart-card__action-btn" title="More">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>
      <div className="chart-card__body">
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-divider)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }}
              axisLine={{ stroke: 'var(--color-divider)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => `$${(v / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="var(--chart-1)"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: 'var(--chart-1)', stroke: '#fff', strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="target"
              name="Target"
              stroke="var(--chart-2)"
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={false}
              activeDot={{ r: 5, fill: 'var(--chart-2)', stroke: '#fff', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

export default RevenueLineChart;
