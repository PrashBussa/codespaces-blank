import type { Product } from '../types/Product';
import { ProductCard } from './ProductCard';
import './ProductList.css';

interface ProductListProps {
  products: Product[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  itemsPerPage: number;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
  onPageChange: (page: number) => void;
}

export const ProductList = ({
  products,
  loading,
  error,
  currentPage,
  itemsPerPage,
  onEdit,
  onDelete,
  onPageChange,
}: ProductListProps) => {
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = products.slice(startIndex, endIndex);

  if (error) {
    return (
      <div className="product-list-container">
        <div className="error-message-box">
          <p>❌ {error}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="product-list-container">
        <div className="loading-spinner">
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="product-list-container">
        <div className="empty-state">
          <p>📭 No products found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      <div className="products-header">
        <h2>Products ({products.length})</h2>
      </div>

      <div className="product-grid">
        {currentProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ← Previous
          </button>

          <div className="pagination-info">
            <span>Page {currentPage} of {totalPages}</span>
            <span className="item-count">
              Showing {startIndex + 1} - {Math.min(endIndex, products.length)} of {products.length}
            </span>
          </div>

          <button
            className="pagination-btn"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};
