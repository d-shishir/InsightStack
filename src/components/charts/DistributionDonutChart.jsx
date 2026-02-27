import { memo } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { MoreHorizontal } from 'lucide-react';
import './Charts.css';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip__row">
        <span className="chart-tooltip__dot" style={{ background: d.payload.color }} />
        <span className="chart-tooltip__name">{d.name}:</span>
        <span className="chart-tooltip__value">{d.value}%</span>
      </div>
    </div>
  );
};

const renderCustomLabel = ({ cx, cy, midAngle, outerRadius, name, value }) => {
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 28;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="var(--color-text-secondary)"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
      fontSize={12}
      fontWeight={500}
    >
      {name} {value}%
    </text>
  );
};

const DistributionDonutChart = memo(function DistributionDonutChart({ data }) {
  return (
    <div className="chart-card card">
      <div className="chart-card__header">
        <div>
          <h3 className="chart-card__title">Traffic Sources</h3>
          <p className="chart-card__subtitle">Distribution by channel</p>
        </div>
        <button className="chart-card__action-btn" title="More">
          <MoreHorizontal size={16} />
        </button>
      </div>
      <div className="chart-card__body chart-card__body--center">
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={3}
              dataKey="value"
              label={renderCustomLabel}
              labelLine={false}
              animationBegin={200}
              animationDuration={800}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

export default DistributionDonutChart;
