import { useState, useCallback, useEffect } from 'react';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import './DashboardLayout.css';

export default function DashboardLayout({ children, activePage, onNavigate }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Desktop: toggle collapse (only used on > 1280px)
  const toggleCollapse = useCallback(() => {
    setSidebarCollapsed(prev => !prev);
  }, []);

  // Mobile: open sidebar overlay
  const toggleMobile = useCallback(() => {
    setMobileOpen(prev => !prev);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  // Hamburger click: always toggles mobile sidebar.
  // The hamburger button is only visible on mobile (<768px) via CSS,
  // so no JS width check needed — avoids scrollbar mismatch.
  const handleMenuToggle = useCallback(() => {
    setMobileOpen(prev => !prev);
  }, []);

  // Close mobile sidebar on navigation
  const handleNavigate = useCallback((pageId) => {
    onNavigate(pageId);
    setMobileOpen(false);
  }, [onNavigate]);

  // Close mobile sidebar on resize out of mobile range
  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 768) {
        setMobileOpen(false);
      }
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const layoutClass = [
    'app-layout',
    sidebarCollapsed ? 'app-layout--collapsed' : '',
    mobileOpen ? 'app-layout--mobile-open' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={layoutClass}>
      <Sidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onToggle={toggleCollapse}
        onCloseMobile={closeMobile}
        activePage={activePage}
        onNavigate={handleNavigate}
      />
      {/* Mobile overlay backdrop */}
      <div className="app-layout__overlay" onClick={closeMobile} />
      <TopNavbar onMenuToggle={handleMenuToggle} onNavigate={handleNavigate} />
      <main className="app-layout__main">
        <div className="page-transition">
          {children}
        </div>
      </main>
    </div>
  );
}
