import { useCallback, memo } from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Megaphone,
  ShoppingCart,
  Package,
  MessageSquare,
  Store,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  MessageCircle,
  Zap,
  X,
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'performance', label: 'Performance', icon: TrendingUp },
  { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'messages', label: 'Messages', icon: MessageSquare, badge: 3 },
  { id: 'sales', label: 'Sales Platform', icon: Store },
];

const bottomItems = [
  { id: 'feedback', label: 'Feedback', icon: MessageCircle },
  { id: 'help', label: 'Help and docs', icon: HelpCircle },
];

const Sidebar = memo(function Sidebar({ collapsed, mobileOpen, onToggle, onCloseMobile, activePage, onNavigate }) {
  const handleNavClick = useCallback((id) => {
    onNavigate(id);
  }, [onNavigate]);

  const sidebarClass = [
    'sidebar',
    collapsed ? 'sidebar--collapsed' : '',
    mobileOpen ? 'sidebar--mobile-open' : '',
  ].filter(Boolean).join(' ');

  return (
    <aside className={sidebarClass}>
      {/* Brand */}
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <Zap size={22} />
        </div>
        <span className="sidebar__brand-name">InsightStack</span>
        {/* Desktop collapse toggle */}
        <button
          className="sidebar__toggle sidebar__toggle--desktop"
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
        {/* Mobile close button */}
        <button
          className="sidebar__toggle sidebar__toggle--mobile"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>
      </div>

      {/* Main Nav */}
      <nav className="sidebar__nav">
        <div className="sidebar__section-label">MAIN MENU</div>
        <ul className="sidebar__list">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <li key={item.id}>
                <button
                  className={`sidebar__item ${isActive ? 'sidebar__item--active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                  title={item.label}
                >
                  <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
                  <span className="sidebar__item-label">{item.label}</span>
                  {item.badge && (
                    <span className="sidebar__badge">{item.badge}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom */}
      <div className="sidebar__bottom">
        <ul className="sidebar__list">
          {bottomItems.map(item => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <li key={item.id}>
                <button
                  className={`sidebar__item ${isActive ? 'sidebar__item--active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                  title={item.label}
                >
                  <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
                  <span className="sidebar__item-label">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Upgrade CTA */}
        <div className="sidebar__cta">
          <div className="sidebar__cta-icon">📊</div>
          <p className="sidebar__cta-text">Get detailed analytics, upgrade to Pro</p>
          <button className="sidebar__cta-btn" onClick={() => handleNavClick('upgrade')}>Upgrade Now</button>
        </div>
      </div>
    </aside>
  );
});

export default Sidebar;
