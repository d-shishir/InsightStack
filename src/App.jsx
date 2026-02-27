import { useState, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import DashboardLayout from './components/layout/DashboardLayout';
import Overview from './pages/Overview';
import Performance from './pages/Performance';
import Campaigns from './pages/Campaigns';
import Orders from './pages/Orders';
import Products from './pages/Products';
import Messages from './pages/Messages';
import SalesPlatform from './pages/SalesPlatform';
import Feedback from './pages/Feedback';
import HelpDocs from './pages/HelpDocs';
import Upgrade from './pages/Upgrade';

const pages = {
  overview: Overview,
  performance: Performance,
  campaigns: Campaigns,
  orders: Orders,
  products: Products,
  messages: Messages,
  sales: SalesPlatform,
  feedback: Feedback,
  help: HelpDocs,
  upgrade: Upgrade,
};

export default function App() {
  const [activePage, setActivePage] = useState('overview');

  const handleNavigate = useCallback((pageId) => {
    setActivePage(pageId);
  }, []);

  const PageComponent = pages[activePage] || Overview;

  return (
    <ThemeProvider>
      <DashboardLayout activePage={activePage} onNavigate={handleNavigate}>
        <PageComponent key={activePage} />
      </DashboardLayout>
    </ThemeProvider>
  );
}
