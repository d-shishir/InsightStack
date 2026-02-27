import { useState, useMemo, useCallback } from 'react';
import { Filter, Share2, Calendar, Grid3X3 } from 'lucide-react';
import KPICard from '../components/cards/KPICard';
import { SkeletonKPI, SkeletonChart } from '../components/cards/SkeletonLoader';
import RevenueLineChart from '../components/charts/RevenueLineChart';
import CategoryBarChart from '../components/charts/CategoryBarChart';
import DistributionDonutChart from '../components/charts/DistributionDonutChart';
import SessionByCountry from '../components/charts/SessionByCountry';
import DataTable from '../components/table/DataTable';
import CustomDropdown from '../components/ui/CustomDropdown';
import { useApi } from '../hooks/useApi';
import {
  fetchKPIs,
  fetchRevenueData,
  fetchCategoryData,
  fetchPlatformData,
  fetchSessionData,
} from '../api/mockApi';
import { dateRanges, categories } from '../data/mockData';
import './Overview.css';

export default function Overview() {
  const [dateRange, setDateRange] = useState('all');
  const [category, setCategory] = useState('All Categories');

  const { data: kpis, loading: kpiLoading } = useApi(fetchKPIs, {}, []);

  const revenueParams = useMemo(() => dateRange, [dateRange]);
  const { data: revenue, loading: revenueLoading } = useApi(
    fetchRevenueData,
    revenueParams,
    [dateRange]
  );

  const { data: catData, loading: catLoading } = useApi(fetchCategoryData, {}, []);
  const { data: platformData, loading: platLoading } = useApi(fetchPlatformData, {}, []);
  const { data: sessionData, loading: sessionLoading } = useApi(fetchSessionData, {}, []);

  const handleDateChange = useCallback((val) => setDateRange(val), []);
  const handleCategoryChange = useCallback((val) => setCategory(val), []);

  return (
    <div className="overview">
      {/* Page Header */}
      <div className="overview__header">
        <h1 className="overview__title">Overview</h1>
        <div className="overview__actions">
          <button className="overview__action-btn">
            <Grid3X3 size={15} />
            Customize Widget
          </button>
          <button className="overview__action-btn">
            <Filter size={15} />
            Filter
          </button>
          <button className="overview__action-btn">
            <Share2 size={15} />
            Share
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="overview__filters">
        <CustomDropdown
          options={dateRanges}
          value={dateRange}
          onChange={handleDateChange}
          icon={Calendar}
          placeholder="Select date range"
        />
        <CustomDropdown
          options={categories}
          value={category}
          onChange={handleCategoryChange}
          placeholder="All Categories"
        />
      </div>

      {/* KPI Cards */}
      <div className="overview__kpis">
        {kpiLoading ? (
          <>
            <SkeletonKPI />
            <SkeletonKPI />
            <SkeletonKPI />
            <SkeletonKPI />
          </>
        ) : kpis ? (
          <>
            <KPICard
              label={kpis.totalRevenue.label}
              value={kpis.totalRevenue.value}
              change={kpis.totalRevenue.change}
              prefix={kpis.totalRevenue.prefix}
              delay={0}
            />
            <KPICard
              label={kpis.activeUsers.label}
              value={kpis.activeUsers.value}
              change={kpis.activeUsers.change}
              prefix={kpis.activeUsers.prefix}
              delay={80}
            />
            <KPICard
              label={kpis.conversionRate.label}
              value={kpis.conversionRate.value}
              change={kpis.conversionRate.change}
              suffix={kpis.conversionRate.suffix}
              delay={160}
            />
            <KPICard
              label={kpis.growthRate.label}
              value={kpis.growthRate.value}
              change={kpis.growthRate.change}
              suffix={kpis.growthRate.suffix}
              delay={240}
            />
          </>
        ) : null}
      </div>

      {/* Charts Row 1 */}
      <div className="overview__charts-row">
        <div className="overview__chart-main">
          {revenueLoading ? (
            <SkeletonChart height={340} />
          ) : revenue ? (
            <RevenueLineChart data={revenue} />
          ) : null}
        </div>
        <div className="overview__chart-side">
          {sessionLoading ? (
            <SkeletonChart height={340} />
          ) : sessionData ? (
            <SessionByCountry data={sessionData} />
          ) : null}
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="overview__charts-row overview__charts-row--three">
        <div className="overview__chart-third">
          {catLoading ? (
            <SkeletonChart height={320} />
          ) : catData ? (
            <CategoryBarChart data={catData} />
          ) : null}
        </div>
        <div className="overview__chart-third">
          {platLoading ? (
            <SkeletonChart height={320} />
          ) : platformData ? (
            <DistributionDonutChart data={platformData} />
          ) : null}
        </div>
      </div>

      {/* Data Table */}
      <div className="overview__table">
        <DataTable category={category} />
      </div>
    </div>
  );
}
