import { useState, useRef, useEffect, memo } from 'react';
import {
  Search,
  Download,
  Settings,
  Moon,
  Sun,
  Bell,
  ChevronDown,
  Menu,
  User,
  CreditCard,
  LogOut,
  X,
  MessageSquare,
  TrendingUp,
  ShoppingCart,
  ExternalLink,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import './TopNavbar.css';

const notifications = [
  { id: 1, icon: TrendingUp, color: '#287F71', title: 'Revenue milestone reached', desc: 'Total revenue crossed $30,000 this quarter', time: '2 min ago', unread: true },
  { id: 2, icon: ShoppingCart, color: '#6366F1', title: 'New order #ORD-010024', desc: 'Alex Morgan placed an order for $234.50', time: '12 min ago', unread: true },
  { id: 3, icon: MessageSquare, color: '#EB862A', title: 'New message from Mike Chen', desc: 'Campaign Approval Needed', time: '1 hour ago', unread: true },
  { id: 4, icon: TrendingUp, color: '#22C55E', title: 'Active users up 5.2%', desc: 'Page views increased significantly this week', time: '3 hours ago', unread: false },
];

const TopNavbar = memo(function TopNavbar({ onMenuToggle, onNavigate }) {
  const { theme, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const profileRef = useRef(null);
  const notifRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleNavAction = (page) => {
    setProfileOpen(false);
    setNotifOpen(false);
    if (onNavigate) onNavigate(page);
  };

  return (
    <header className="topnav">
      <div className="topnav__left">
        <button className="topnav__menu-btn" onClick={onMenuToggle} aria-label="Toggle menu">
          <Menu size={20} />
        </button>
        <div className="topnav__search">
          <Search size={16} className="topnav__search-icon" />
          <input
            type="text"
            placeholder="Search anything here..."
            value={searchValue}
            onChange={e => setSearchValue(e.target.value)}
            className="topnav__search-input"
          />
        </div>
      </div>

      <div className="topnav__right">
        <button className="topnav__icon-btn" title="Export" onClick={() => {}}>
          <Download size={18} />
        </button>

        {/* Notifications */}
        <div className="topnav__notif-wrap" ref={notifRef}>
          <button
            className="topnav__icon-btn"
            title="Notifications"
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
          >
            <Bell size={18} />
            <span className="topnav__notif-dot" />
          </button>

          {notifOpen && (
            <div className="topnav__notif-panel">
              <div className="topnav__notif-header">
                <span className="topnav__notif-title">Notifications</span>
                <button className="topnav__notif-close" onClick={() => setNotifOpen(false)}>
                  <X size={16} />
                </button>
              </div>
              <div className="topnav__notif-list">
                {notifications.map(n => {
                  const Icon = n.icon;
                  return (
                    <button key={n.id} className={`topnav__notif-item ${n.unread ? 'topnav__notif-item--unread' : ''}`}>
                      <div className="topnav__notif-icon" style={{ background: `${n.color}15`, color: n.color }}>
                        <Icon size={16} />
                      </div>
                      <div className="topnav__notif-content">
                        <div className="topnav__notif-item-title">{n.title}</div>
                        <div className="topnav__notif-item-desc">{n.desc}</div>
                        <div className="topnav__notif-item-time">{n.time}</div>
                      </div>
                      {n.unread && <span className="topnav__notif-unread-dot" />}
                    </button>
                  );
                })}
              </div>
              <button className="topnav__notif-footer" onClick={() => handleNavAction('messages')}>
                View All Notifications <ExternalLink size={12} />
              </button>
            </div>
          )}
        </div>

        <button className="topnav__icon-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="topnav__icon-btn" title="Settings" onClick={() => handleNavAction('help')}>
          <Settings size={18} />
        </button>

        {/* Profile */}
        <div className="topnav__profile" ref={profileRef}>
          <button
            className="topnav__profile-btn"
            onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
          >
            <div className="topnav__avatar">SL</div>
            <ChevronDown
              size={14}
              className={`topnav__chevron ${profileOpen ? 'topnav__chevron--open' : ''}`}
            />
          </button>

          {profileOpen && (
            <div className="topnav__dropdown">
              <div className="topnav__dropdown-header">
                <div className="topnav__avatar topnav__avatar--lg">SL</div>
                <div>
                  <div className="topnav__dropdown-name">Sarah Lancaster</div>
                  <div className="topnav__dropdown-email">sarah@insightstack.io</div>
                </div>
              </div>
              <div className="topnav__dropdown-divider" />
              <button className="topnav__dropdown-item" onClick={() => handleNavAction('feedback')}>
                <User size={15} /> My Profile
              </button>
              <button className="topnav__dropdown-item" onClick={() => handleNavAction('help')}>
                <Settings size={15} /> Account Settings
              </button>
              <button className="topnav__dropdown-item" onClick={() => handleNavAction('upgrade')}>
                <CreditCard size={15} /> Billing & Plans
              </button>
              <div className="topnav__dropdown-divider" />
              <button className="topnav__dropdown-item topnav__dropdown-item--danger">
                <LogOut size={15} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
});

export default TopNavbar;
