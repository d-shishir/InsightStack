import { memo } from 'react';
import { MoreHorizontal } from 'lucide-react';
import './Charts.css';

const SessionByCountry = memo(function SessionByCountry({ data }) {
  const maxSessions = data.length > 0 ? data[0].sessions : 1;

  return (
    <div className="chart-card card">
      <div className="chart-card__header">
        <div>
          <h3 className="chart-card__title">Session by Country</h3>
          <p className="chart-card__subtitle">Showing Data for Top Sessions</p>
        </div>
        <button className="chart-card__action-btn" title="More">
          <MoreHorizontal size={16} />
        </button>
      </div>
      <div className="chart-card__body">
        <ul className="session-list">
          {data.map((item, i) => (
            <li key={item.country} className="session-list__item" style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="session-list__left">
                <span className="session-list__flag">{item.flag}</span>
                <span className="session-list__country">{item.country}</span>
              </div>
              <div className="session-list__right">
                <div className="session-list__bar-wrap">
                  <div
                    className="session-list__bar"
                    style={{ width: `${(item.sessions / maxSessions) * 100}%` }}
                  />
                </div>
                <span className="session-list__count">{item.sessions.toLocaleString()}</span>
                <span className="session-list__pct">• {item.percentage}%</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
});

export default SessionByCountry;
