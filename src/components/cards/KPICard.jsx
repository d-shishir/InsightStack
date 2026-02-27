import { memo, useEffect, useState, useRef } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './KPICard.css';

function formatValue(value, prefix = '', suffix = '') {
  if (typeof value === 'number') {
    if (value >= 1000000) return `${prefix}${(value / 1000000).toFixed(1)}M${suffix}`;
    if (value >= 1000) return `${prefix}${value.toLocaleString('en-US', { maximumFractionDigits: 2 })}${suffix}`;
    return `${prefix}${value.toLocaleString('en-US', { maximumFractionDigits: 2 })}${suffix}`;
  }
  return `${prefix}${value}${suffix}`;
}

const KPICard = memo(function KPICard({ label, value, change, prefix = '', suffix = '', delay = 0 }) {
  const [displayValue, setDisplayValue] = useState(0);
  const animRef = useRef(null);
  const startTimeRef = useRef(null);
  const duration = 1200;

  useEffect(() => {
    const timeout = setTimeout(() => {
      startTimeRef.current = performance.now();
      const animate = (now) => {
        const elapsed = now - startTimeRef.current;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(eased * value);
        if (progress < 1) {
          animRef.current = requestAnimationFrame(animate);
        }
      };
      animRef.current = requestAnimationFrame(animate);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [value, delay]);

  const isPositive = change >= 0;

  return (
    <div className={`kpi-card card animate-fade-in animate-fade-in-delay-${delay / 80}`}>
      <div className="kpi-card__label">{label}</div>
      <div className="kpi-card__value">
        {formatValue(displayValue, prefix, suffix)}
      </div>
      <div className={`kpi-card__change ${isPositive ? 'kpi-card__change--up' : 'kpi-card__change--down'}`}>
        {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        <span>{isPositive ? '+' : ''}{change.toFixed(2)}%</span>
        <span className="kpi-card__change-label">Compared to last month</span>
      </div>
    </div>
  );
});

export default KPICard;
