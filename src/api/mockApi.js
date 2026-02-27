// ============================================
// InsightStack — Mock API Service
// ============================================

import {
  revenueData,
  kpiData,
  categoryData,
  platformData,
  sessionByCountry,
  productsData,
  performanceMetrics,
  trafficSourcesData,
  pagePerformanceData,
  weeklyVisitorsData,
  deviceData,
  campaignsData,
  campaignPerformanceTimeline,
  ordersData,
  orderStats,
  messagesData,
  salesChannels,
  topSellingProducts,
  monthlySalesData,
  recentTransactions,
} from '../data/mockData';

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function fetchKPIs() {
  await delay(900);
  return kpiData;
}

export async function fetchRevenueData(dateRange = 'all') {
  await delay(1200);
  if (dateRange === '7d') return revenueData.slice(-2);
  if (dateRange === '30d') return revenueData.slice(-3);
  if (dateRange === '90d') return revenueData.slice(-5);
  if (dateRange === '12m') return revenueData.slice(-7);
  return revenueData;
}

export async function fetchCategoryData() {
  await delay(1000);
  return categoryData;
}

export async function fetchPlatformData() {
  await delay(800);
  return platformData;
}

export async function fetchSessionData() {
  await delay(1100);
  return sessionByCountry;
}

export async function fetchProducts({ search = '', sort = 'rank', order = 'asc', page = 1, perPage = 10, category = 'All Categories' } = {}) {
  await delay(700);
  let filtered = [...productsData];
  if (category && category !== 'All Categories') {
    filtered = filtered.filter(p => p.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
  }
  filtered.sort((a, b) => {
    let aVal = a[sort], bVal = b[sort];
    if (typeof aVal === 'string') { aVal = aVal.toLowerCase(); bVal = bVal.toLowerCase(); }
    if (aVal < bVal) return order === 'asc' ? -1 : 1;
    if (aVal > bVal) return order === 'asc' ? 1 : -1;
    return 0;
  });
  const total = filtered.length;
  const totalPages = Math.ceil(total / perPage);
  const start = (page - 1) * perPage;
  const data = filtered.slice(start, start + perPage);
  return { data, total, totalPages, page };
}

// Performance
export async function fetchPerformanceMetrics() {
  await delay(800);
  return performanceMetrics;
}

export async function fetchTrafficSources() {
  await delay(1000);
  return trafficSourcesData;
}

export async function fetchPagePerformance() {
  await delay(900);
  return pagePerformanceData;
}

export async function fetchWeeklyVisitors() {
  await delay(1100);
  return weeklyVisitorsData;
}

export async function fetchDeviceData() {
  await delay(700);
  return deviceData;
}

// Campaigns
export async function fetchCampaigns() {
  await delay(900);
  return campaignsData;
}

export async function fetchCampaignTimeline() {
  await delay(1000);
  return campaignPerformanceTimeline;
}

// Orders
export async function fetchOrders({ search = '', status = 'All', page = 1, perPage = 10, sort = 'date', order = 'desc' } = {}) {
  await delay(800);
  let filtered = [...ordersData];
  if (status && status !== 'All') filtered = filtered.filter(o => o.status === status);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(o => o.customer.toLowerCase().includes(q) || o.id.toLowerCase().includes(q));
  }
  filtered.sort((a, b) => {
    let aVal = a[sort], bVal = b[sort];
    if (typeof aVal === 'string') { aVal = aVal.toLowerCase(); bVal = bVal.toLowerCase(); }
    if (aVal < bVal) return order === 'asc' ? -1 : 1;
    if (aVal > bVal) return order === 'asc' ? 1 : -1;
    return 0;
  });
  const total = filtered.length;
  const totalPages = Math.ceil(total / perPage);
  const start = (page - 1) * perPage;
  const data = filtered.slice(start, start + perPage);
  return { data, total, totalPages, page };
}

export async function fetchOrderStats() {
  await delay(600);
  return orderStats;
}

// Messages
export async function fetchMessages() {
  await delay(800);
  return messagesData;
}

// Sales
export async function fetchSalesChannels() {
  await delay(900);
  return salesChannels;
}

export async function fetchTopProducts() {
  await delay(800);
  return topSellingProducts;
}

export async function fetchMonthlySales() {
  await delay(1000);
  return monthlySalesData;
}

export async function fetchRecentTransactions() {
  await delay(700);
  return recentTransactions;
}
