import { useEffect, useState } from 'react';
import { fetchCategories } from '../services/apiService';
import './Sidebar.css';

interface SidebarProps {
  selectedCategory: string | null;
  onCategorySelect: (category: string | null) => void;
  onAddProduct: () => void;
}

export const Sidebar = ({ selectedCategory, onCategorySelect, onAddProduct }: SidebarProps) => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (error) {
        console.error('Failed to load categories:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Management</h2>
      </div>

      <div className="sidebar-section">
        <button className="btn-add-product" onClick={onAddProduct}>
          + Add New Product
        </button>
      </div>

      <div className="sidebar-section">
        <h3>Categories</h3>
        {loading ? (
          <p className="loading">Loading...</p>
        ) : (
          <ul className="category-list">
            <li>
              <button
                className={`category-btn ${selectedCategory === null ? 'active' : ''}`}
                onClick={() => onCategorySelect(null)}
              >
                All Products
              </button>
            </li>
            {categories.map((category) => (
              <li key={category}>
                <button
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => onCategorySelect(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
};
