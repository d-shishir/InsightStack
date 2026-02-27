import { useState } from 'react';
import { Plus, Grid, List, Download } from 'lucide-react';
import DataTable from '../components/table/DataTable';
import CustomDropdown from '../components/ui/CustomDropdown';
import { categories } from '../data/mockData';
import '../styles/pages.css';

export default function Products() {
  const [category, setCategory] = useState('All Categories');
  const [viewMode, setViewMode] = useState('table');

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="page-header__left">
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">Manage your product inventory and catalog</p>
        </div>
        <div className="page-actions">
          <div style={{ display: 'flex', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            <button
              className={`btn btn--sm ${viewMode === 'table' ? 'btn--primary' : 'btn--outline'}`}
              style={{ borderRadius: 0, border: 'none' }}
              onClick={() => setViewMode('table')}
              title="Table view"
            >
              <List size={14} />
            </button>
            <button
              className={`btn btn--sm ${viewMode === 'grid' ? 'btn--primary' : 'btn--outline'}`}
              style={{ borderRadius: 0, border: 'none' }}
              onClick={() => setViewMode('grid')}
              title="Grid view"
            >
              <Grid size={14} />
            </button>
          </div>
          <CustomDropdown
            options={categories}
            value={category}
            onChange={setCategory}
            placeholder="All Categories"
          />
          <button className="btn btn--outline"><Download size={15} /> Export</button>
          <button className="btn btn--primary"><Plus size={15} /> Add Product</button>
        </div>
      </div>

      {viewMode === 'table' ? (
        <DataTable category={category} />
      ) : (
        <div className="products-grid">
          {Array.from({ length: 12 }, (_, i) => {
            const names = ['Wireless Headphones', 'Smart Watch Pro', 'Laptop Stand', 'Mechanical Keyboard', 'USB-C Hub', 'Noise Cancelling Earbuds', 'Ergonomic Mouse', 'Portable Monitor', 'Webcam HD Pro', 'Desk Organizer', 'Ring Light', 'Tablet Sleeve'];
            const prices = [65.96, 45.13, 42.60, 55.87, 323.23, 76.67, 38.23, 143.06, 114.94, 279.27, 89.99, 34.50];
            const statuses = ['Active', 'Active', 'Active', 'Archived', 'Active', 'Low Stock'];
            return (
              <div key={i} className="product-grid-card card stagger-item" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="product-grid-card__thumb">
                  <span>{names[i].charAt(0)}</span>
                </div>
                <div className="product-grid-card__body">
                  <h4 className="product-grid-card__name">{names[i]}</h4>
                  <p className="product-grid-card__price">${prices[i].toFixed(2)}</p>
                  <span className={`status-tag ${
                    statuses[i % statuses.length] === 'Active' ? 'status-tag--active' :
                    statuses[i % statuses.length] === 'Low Stock' ? 'status-tag--low' : 'status-tag--draft'
                  }`}>
                    {statuses[i % statuses.length]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
