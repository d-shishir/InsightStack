// ============================================
// InsightStack — Mock Datasets
// ============================================

// Monthly revenue timeseries
export const revenueData = [
  { month: 'Jan 2023', revenue: 14200, target: 13000 },
  { month: 'Mar 2023', revenue: 15800, target: 14500 },
  { month: 'May 2023', revenue: 13900, target: 15000 },
  { month: 'Jul 2023', revenue: 16700, target: 15500 },
  { month: 'Sep 2023', revenue: 18200, target: 16000 },
  { month: 'Nov 2023', revenue: 17100, target: 16500 },
  { month: 'Jan 2024', revenue: 19400, target: 17000 },
  { month: 'Mar 2024', revenue: 21300, target: 18000 },
  { month: 'May 2024', revenue: 20100, target: 18500 },
  { month: 'Jul 2024', revenue: 23500, target: 19000 },
  { month: 'Sep 2024', revenue: 25800, target: 20000 },
  { month: 'Nov 2024', revenue: 28900, target: 21000 },
  { month: 'Jan 2025', revenue: 30200, target: 22000 },
  { month: 'Mar 2025', revenue: 32840, target: 23000 },
];

// KPI summary data
export const kpiData = {
  totalRevenue: { value: 32499.93, change: 12.95, label: 'Total Revenue', prefix: '$' },
  activeUsers: { value: 5211832, change: 0.32, label: 'Active Users', prefix: '' },
  conversionRate: { value: 4.83, change: -8.05, label: 'Conversion Rate', suffix: '%' },
  growthRate: { value: 18.7, change: 3.21, label: 'Growth Rate', suffix: '%' },
};

// Category performance
export const categoryData = [
  { category: 'Electronics', revenue: 42500, orders: 1240, growth: 15.3 },
  { category: 'Fashion', revenue: 31200, orders: 2180, growth: 8.7 },
  { category: 'Home & Living', revenue: 28700, orders: 890, growth: 22.1 },
  { category: 'Sports', revenue: 19800, orders: 650, growth: -3.2 },
  { category: 'Books', revenue: 12400, orders: 1820, growth: 5.6 },
  { category: 'Beauty', revenue: 24300, orders: 1560, growth: 11.9 },
];

// Platform distribution (donut chart)
export const platformData = [
  { name: 'Direct', value: 45, color: '#287F71' },
  { name: 'Organic', value: 25, color: '#EB862A' },
  { name: 'Referral', value: 18, color: '#ABBDD3' },
  { name: 'Social', value: 12, color: '#6366F1' },
];

// Session by country
export const sessionByCountry = [
  { country: 'United States', sessions: 2834, percentage: 28.4, flag: '🇺🇸' },
  { country: 'United Kingdom', sessions: 1589, percentage: 15.9, flag: '🇬🇧' },
  { country: 'Germany', sessions: 1120, percentage: 11.2, flag: '🇩🇪' },
  { country: 'Japan', sessions: 962, percentage: 9.6, flag: '🇯🇵' },
  { country: 'Australia', sessions: 834, percentage: 8.3, flag: '🇦🇺' },
  { country: 'Canada', sessions: 721, percentage: 7.2, flag: '🇨🇦' },
];

// Products table data
export const productsData = Array.from({ length: 48 }, (_, i) => {
  const names = [
    'Wireless Headphones', 'Smart Watch Pro', 'Laptop Stand', 'Mechanical Keyboard',
    'USB-C Hub', 'Noise Cancelling Earbuds', 'Ergonomic Mouse', 'Portable Monitor',
    'Webcam HD Pro', 'Desk Organizer', 'Ring Light', 'Tablet Sleeve',
  ];
  const statuses = ['Active', 'Active', 'Active', 'Archived', 'Active', 'Low Stock'];
  const ratings = ['Perfect', 'Very Good', 'Good', 'Good', 'Very Good', 'Bad'];
  return {
    id: `PRD-${String(i + 1).padStart(5, '0')}`,
    rank: i + 1,
    name: names[i % names.length],
    sku: `SKU-${100000 + i}`,
    buyers: Math.floor(Math.random() * 15000) + 500,
    price: parseFloat((Math.random() * 300 + 29.99).toFixed(2)),
    stock: Math.floor(Math.random() * 800) + 10,
    rating: ratings[i % ratings.length],
    status: statuses[i % statuses.length],
    category: ['Electronics', 'Fashion', 'Home & Living', 'Sports', 'Books', 'Beauty'][i % 6],
  };
});

// Date range options
export const dateRanges = [
  { label: 'Last 7 days', value: '7d' },
  { label: 'Last 30 days', value: '30d' },
  { label: 'Last 90 days', value: '90d' },
  { label: 'Last 12 months', value: '12m' },
  { label: 'All time', value: 'all' },
];

// Category filter options
export const categories = [
  'All Categories',
  'Electronics',
  'Fashion',
  'Home & Living',
  'Sports',
  'Books',
  'Beauty',
];

// ============================================
// Performance Page Data
// ============================================
export const performanceMetrics = {
  pageViews: { value: 1284032, change: 5.2, label: 'Page Views' },
  bounceRate: { value: 32.4, change: -2.1, label: 'Bounce Rate', suffix: '%' },
  avgSessionDuration: { value: 284, change: 8.3, label: 'Avg. Session (sec)' },
  pagesPerSession: { value: 4.7, change: 1.8, label: 'Pages / Session' },
};

export const trafficSourcesData = [
  { source: 'Google Search', visitors: 42300, percentage: 38.2, change: 12.4 },
  { source: 'Direct', visitors: 28100, percentage: 25.4, change: 3.1 },
  { source: 'Social Media', visitors: 18700, percentage: 16.9, change: 22.8 },
  { source: 'Email', visitors: 12400, percentage: 11.2, change: -5.3 },
  { source: 'Referral', visitors: 9200, percentage: 8.3, change: 7.6 },
];

export const pagePerformanceData = [
  { page: '/home', views: 45200, avgTime: '2:34', bounceRate: 28.3, exitRate: 15.2 },
  { page: '/products', views: 32100, avgTime: '3:12', bounceRate: 22.1, exitRate: 18.7 },
  { page: '/pricing', views: 18400, avgTime: '1:45', bounceRate: 45.6, exitRate: 32.4 },
  { page: '/blog', views: 15800, avgTime: '4:20', bounceRate: 18.9, exitRate: 12.1 },
  { page: '/about', views: 8200, avgTime: '1:12', bounceRate: 52.3, exitRate: 41.8 },
  { page: '/contact', views: 6100, avgTime: '0:58', bounceRate: 38.7, exitRate: 28.9 },
  { page: '/docs', views: 12900, avgTime: '5:45', bounceRate: 12.4, exitRate: 8.3 },
  { page: '/login', views: 22400, avgTime: '0:32', bounceRate: 15.2, exitRate: 62.1 },
];

export const weeklyVisitorsData = [
  { day: 'Mon', visitors: 4200, returning: 1800 },
  { day: 'Tue', visitors: 5100, returning: 2100 },
  { day: 'Wed', visitors: 4800, returning: 2000 },
  { day: 'Thu', visitors: 5600, returning: 2400 },
  { day: 'Fri', visitors: 6200, returning: 2800 },
  { day: 'Sat', visitors: 3800, returning: 1600 },
  { day: 'Sun', visitors: 3200, returning: 1400 },
];

export const deviceData = [
  { name: 'Desktop', value: 52, color: '#287F71' },
  { name: 'Mobile', value: 38, color: '#EB862A' },
  { name: 'Tablet', value: 10, color: '#ABBDD3' },
];

// ============================================
// Campaigns Page Data
// ============================================
export const campaignsData = [
  { id: 'CMP-001', name: 'Summer Sale 2025', status: 'Active', type: 'Email', budget: 5000, spent: 3420, impressions: 245000, clicks: 12400, conversions: 840, roi: 312, startDate: '2025-01-15', endDate: '2025-03-15' },
  { id: 'CMP-002', name: 'Product Launch', status: 'Active', type: 'Social', budget: 8000, spent: 6200, impressions: 520000, clicks: 28300, conversions: 1560, roi: 425, startDate: '2025-02-01', endDate: '2025-04-01' },
  { id: 'CMP-003', name: 'Brand Awareness', status: 'Paused', type: 'Display', budget: 3000, spent: 1800, impressions: 180000, clicks: 5400, conversions: 210, roi: 156, startDate: '2025-01-01', endDate: '2025-06-30' },
  { id: 'CMP-004', name: 'Holiday Promo', status: 'Completed', type: 'Email', budget: 4500, spent: 4500, impressions: 320000, clicks: 18200, conversions: 1120, roi: 380, startDate: '2024-11-15', endDate: '2025-01-05' },
  { id: 'CMP-005', name: 'Retargeting Q1', status: 'Active', type: 'Display', budget: 2500, spent: 1900, impressions: 160000, clicks: 9800, conversions: 620, roi: 290, startDate: '2025-01-20', endDate: '2025-03-31' },
  { id: 'CMP-006', name: 'Newsletter Push', status: 'Draft', type: 'Email', budget: 1500, spent: 0, impressions: 0, clicks: 0, conversions: 0, roi: 0, startDate: '2025-03-01', endDate: '2025-03-31' },
  { id: 'CMP-007', name: 'Influencer Collab', status: 'Active', type: 'Social', budget: 12000, spent: 8400, impressions: 890000, clicks: 42100, conversions: 2340, roi: 510, startDate: '2025-01-10', endDate: '2025-04-10' },
  { id: 'CMP-008', name: 'SEO Content Push', status: 'Active', type: 'Content', budget: 3200, spent: 2800, impressions: 410000, clicks: 31200, conversions: 980, roi: 620, startDate: '2025-02-15', endDate: '2025-05-15' },
];

export const campaignPerformanceTimeline = [
  { week: 'W1', impressions: 42000, clicks: 2100, conversions: 120 },
  { week: 'W2', impressions: 58000, clicks: 3200, conversions: 180 },
  { week: 'W3', impressions: 52000, clicks: 2800, conversions: 160 },
  { week: 'W4', impressions: 71000, clicks: 4100, conversions: 240 },
  { week: 'W5', impressions: 68000, clicks: 3800, conversions: 210 },
  { week: 'W6', impressions: 85000, clicks: 5200, conversions: 320 },
  { week: 'W7', impressions: 92000, clicks: 5800, conversions: 380 },
  { week: 'W8', impressions: 78000, clicks: 4500, conversions: 260 },
];

// ============================================
// Orders Page Data
// ============================================
export const ordersData = Array.from({ length: 36 }, (_, i) => {
  const customers = ['Alex Morgan', 'Jamie Chen', 'Taylor Swift', 'Jordan Lee', 'Casey Brown', 'Quinn Davis', 'Riley Johnson', 'Morgan Smith'];
  const statuses = ['Delivered', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Delivered', 'Processing', 'Shipped'];
  const methods = ['Credit Card', 'PayPal', 'Bank Transfer', 'Credit Card', 'Stripe', 'Credit Card'];
  return {
    id: `ORD-${String(10000 + i).padStart(6, '0')}`,
    customer: customers[i % customers.length],
    email: `${customers[i % customers.length].toLowerCase().replace(' ', '.')}@email.com`,
    items: Math.floor(Math.random() * 5) + 1,
    total: parseFloat((Math.random() * 500 + 25).toFixed(2)),
    status: statuses[i % statuses.length],
    paymentMethod: methods[i % methods.length],
    date: `2025-${String(Math.floor(Math.random() * 3) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
  };
});

export const orderStats = {
  totalOrders: { value: 1284, change: 8.3, label: 'Total Orders' },
  pendingOrders: { value: 42, change: -12.5, label: 'Pending' },
  completedOrders: { value: 1180, change: 10.2, label: 'Completed' },
  cancelledOrders: { value: 62, change: 3.1, label: 'Cancelled' },
};

// ============================================
// Messages Page Data
// ============================================
export const messagesData = [
  { id: 1, sender: 'Sarah Lancaster', avatar: 'SL', subject: 'Q1 Revenue Report', preview: 'Hi team, I\'ve attached the Q1 revenue report for your review. The numbers are looking...', time: '10:32 AM', unread: true, tag: 'Important' },
  { id: 2, sender: 'Mike Chen', avatar: 'MC', subject: 'Campaign Approval Needed', preview: 'Please review and approve the new social media campaign targeting millennials in the...', time: '9:15 AM', unread: true, tag: 'Urgent' },
  { id: 3, sender: 'Lisa Park', avatar: 'LP', subject: 'New Feature Request', preview: 'The engineering team has proposed a new analytics feature that would allow users to...', time: 'Yesterday', unread: false, tag: 'Feature' },
  { id: 4, sender: 'David Miller', avatar: 'DM', subject: 'Server Maintenance Notice', preview: 'We will be performing scheduled maintenance on our production servers this weekend...', time: 'Yesterday', unread: false, tag: 'System' },
  { id: 5, sender: 'Emma Wilson', avatar: 'EW', subject: 'Partnership Proposal', preview: 'I\'d like to discuss a potential partnership opportunity that could benefit both our...', time: '2 days ago', unread: false, tag: 'Business' },
  { id: 6, sender: 'James Rodriguez', avatar: 'JR', subject: 'Bug Report: Dashboard Charts', preview: 'We\'ve noticed an issue with the line chart not rendering correctly when filtering...', time: '2 days ago', unread: false, tag: 'Bug' },
  { id: 7, sender: 'Anna Smith', avatar: 'AS', subject: 'Weekly Standup Notes', preview: 'Here are the key takeaways from this week\'s standup meeting. Team velocity has...', time: '3 days ago', unread: false, tag: 'Meeting' },
  { id: 8, sender: 'Tom Brown', avatar: 'TB', subject: 'Invoice #4521 Payment', preview: 'Please find the attached invoice for the analytics software subscription for the month...', time: '3 days ago', unread: false, tag: 'Finance' },
  { id: 9, sender: 'Rachel Green', avatar: 'RG', subject: 'Design Review: New Dashboard', preview: 'The design team has completed the mockups for the new dashboard layout. Please take a look...', time: '4 days ago', unread: false, tag: 'Design' },
  { id: 10, sender: 'Chris Evans', avatar: 'CE', subject: 'API Integration Update', preview: 'Good news! The API integration with the third-party analytics service is now complete...', time: '5 days ago', unread: false, tag: 'Dev' },
];

// ============================================
// Sales Platform Data
// ============================================
export const salesChannels = [
  { name: 'Online Store', revenue: 48200, orders: 1420, growth: 18.5, icon: '🛒' },
  { name: 'Marketplace', revenue: 32100, orders: 980, growth: 12.3, icon: '🏪' },
  { name: 'Social Commerce', revenue: 18700, orders: 620, growth: 34.2, icon: '📱' },
  { name: 'Wholesale', revenue: 24500, orders: 45, growth: -2.8, icon: '📦' },
];

export const topSellingProducts = [
  { name: 'Wireless Headphones Pro', units: 2840, revenue: 141580, trend: 'up' },
  { name: 'Smart Watch Ultra', units: 1920, revenue: 287640, trend: 'up' },
  { name: 'Laptop Stand Deluxe', units: 3200, revenue: 95680, trend: 'down' },
  { name: 'Mechanical Keyboard RGB', units: 1680, revenue: 168840, trend: 'up' },
  { name: 'USB-C Hub 7-in-1', units: 4100, revenue: 122590, trend: 'up' },
];

export const monthlySalesData = [
  { month: 'Jan', online: 28000, marketplace: 18000, social: 8000 },
  { month: 'Feb', online: 32000, marketplace: 21000, social: 11000 },
  { month: 'Mar', online: 35000, marketplace: 24000, social: 14000 },
  { month: 'Apr', online: 38000, marketplace: 26000, social: 16000 },
  { month: 'May', online: 42000, marketplace: 28000, social: 18000 },
  { month: 'Jun', online: 48000, marketplace: 32000, social: 22000 },
];

export const recentTransactions = [
  { id: 'TXN-001', customer: 'Alex Morgan', amount: 234.50, status: 'Completed', channel: 'Online Store', time: '2 min ago' },
  { id: 'TXN-002', customer: 'Jamie Chen', amount: 89.99, status: 'Processing', channel: 'Marketplace', time: '5 min ago' },
  { id: 'TXN-003', customer: 'Taylor Swift', amount: 512.00, status: 'Completed', channel: 'Wholesale', time: '12 min ago' },
  { id: 'TXN-004', customer: 'Jordan Lee', amount: 67.50, status: 'Completed', channel: 'Social', time: '18 min ago' },
  { id: 'TXN-005', customer: 'Casey Brown', amount: 189.99, status: 'Refunded', channel: 'Online Store', time: '25 min ago' },
  { id: 'TXN-006', customer: 'Quinn Davis', amount: 342.00, status: 'Completed', channel: 'Marketplace', time: '32 min ago' },
];
