import { useState, useMemo, memo, useCallback } from 'react';
import { Search, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';
import { useApi } from '../../hooks/useApi';
import { fetchProducts } from '../../api/mockApi';
import { SkeletonTable } from '../cards/SkeletonLoader';
import './DataTable.css';

const RATING_COLORS = {
  Perfect: 'var(--color-primary)',
  'Very Good': 'var(--color-info)',
  Good: 'var(--color-accent)',
  Bad: 'var(--color-danger)',
};

const DataTable = memo(function DataTable({ category = 'All Categories' }) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('rank');
  const [order, setOrder] = useState('asc');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const debouncedSearch = useDebounce(search, 350);

  const params = useMemo(
    () => ({ search: debouncedSearch, sort, order, page, perPage, category }),
    [debouncedSearch, sort, order, page, perPage, category]
  );

  const { data: result, loading } = useApi(fetchProducts, params, [
    debouncedSearch,
    sort,
    order,
    page,
    category,
  ]);

  const handleSort = useCallback(
    (col) => {
      if (sort === col) {
        setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
      } else {
        setSort(col);
        setOrder('asc');
      }
      setPage(1);
    },
    [sort]
  );

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
    setPage(1);
  }, []);

  if (loading && !result) return <SkeletonTable rows={6} />;

  const { data: products = [], total = 0, totalPages = 1 } = result || {};

  const columns = [
    { key: 'rank', label: 'Rank', sortable: true, width: '6%' },
    { key: 'name', label: 'Product', sortable: true, width: '28%' },
    { key: 'buyers', label: 'Total Buyers', sortable: true, width: '14%' },
    { key: 'price', label: 'Price', sortable: true, width: '12%' },
    { key: 'stock', label: 'Stock', sortable: true, width: '10%' },
    { key: 'rating', label: 'Rating', sortable: false, width: '14%' },
    { key: 'status', label: 'Status', sortable: false, width: '10%' },
  ];

  const SortIcon = ({ col }) => {
    if (sort !== col) return <ChevronUp size={12} className="sort-icon sort-icon--inactive" />;
    return order === 'asc' ? (
      <ChevronUp size={12} className="sort-icon" />
    ) : (
      <ChevronDown size={12} className="sort-icon" />
    );
  };

  return (
    <div className="data-table card">
      {/* Header */}
      <div className="data-table__header">
        <div className="data-table__title-row">
          <h3 className="data-table__title">
            Products <span className="data-table__count">{total.toLocaleString()}</span>
          </h3>
        </div>
        <div className="data-table__info-bar">
          <span className="data-table__info-dot" />
          <span>This datatable shows all of your products</span>
        </div>
        <div className="data-table__search-row">
          <div className="data-table__search">
            <Search size={15} className="data-table__search-icon" />
            <input
              type="text"
              placeholder="Search products"
              value={search}
              onChange={handleSearch}
              className="data-table__search-input"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="data-table__wrap">
        <table className="data-table__table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{ width: col.width }}
                  className={col.sortable ? 'data-table__th--sortable' : ''}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <span className="data-table__th-inner">
                    {col.label}
                    {col.sortable && <SortIcon col={col.key} />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: perPage }).map((_, i) => (
                <tr key={i} className="data-table__row--skeleton">
                  {columns.map((col) => (
                    <td key={col.key}>
                      <div className="skeleton" style={{ height: 14, width: '70%' }} />
                    </td>
                  ))}
                </tr>
              ))
            ) : products.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="data-table__empty">
                  No products found
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="data-table__row">
                  <td className="data-table__cell--rank">{product.rank}</td>
                  <td>
                    <div className="data-table__product">
                      <div className="data-table__product-thumb">
                        {product.name.charAt(0)}
                      </div>
                      <div>
                        <div className="data-table__product-name">{product.name}</div>
                        <div className="data-table__product-id">ID: #{product.sku}</div>
                      </div>
                    </div>
                  </td>
                  <td className="data-table__cell--num">
                    {product.buyers.toLocaleString()}
                  </td>
                  <td className="data-table__cell--num">
                    ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="data-table__cell--num">{product.stock}</td>
                  <td>
                    <div className="data-table__rating">
                      <div className="data-table__rating-bars">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <span
                            key={i}
                            className="data-table__rating-bar"
                            style={{
                              background:
                                i <=
                                (product.rating === 'Perfect'
                                  ? 5
                                  : product.rating === 'Very Good'
                                  ? 4
                                  : product.rating === 'Good'
                                  ? 3
                                  : 1)
                                  ? RATING_COLORS[product.rating]
                                  : 'var(--color-divider)',
                            }}
                          />
                        ))}
                      </div>
                      <span className="data-table__rating-label">
                        Score: {product.rating}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div
                      className={`data-table__status ${
                        product.status === 'Active'
                          ? 'data-table__status--active'
                          : product.status === 'Archived'
                          ? 'data-table__status--archived'
                          : 'data-table__status--low'
                      }`}
                    >
                      <span className="data-table__status-dot" />
                      {product.status}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="data-table__pagination">
        <span className="data-table__pagination-info">
          Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, total)} of{' '}
          {total} products
        </span>
        <div className="data-table__pagination-controls">
          <button
            className="data-table__page-btn"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            let pageNum;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (page <= 3) {
              pageNum = i + 1;
            } else if (page >= totalPages - 2) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = page - 2 + i;
            }
            return (
              <button
                key={pageNum}
                className={`data-table__page-btn ${
                  page === pageNum ? 'data-table__page-btn--active' : ''
                }`}
                onClick={() => setPage(pageNum)}
              >
                {pageNum}
              </button>
            );
          })}
          <button
            className="data-table__page-btn"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
});

export default DataTable;
