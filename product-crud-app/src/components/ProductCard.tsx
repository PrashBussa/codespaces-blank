import type { Product } from '../types/Product';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

export const ProductCard = ({ product, onEdit, onDelete }: ProductCardProps) => {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${product.title}"?`)) {
      onDelete(product.id);
    }
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200?text=No+Image';
          }}
        />
      </div>
      <div className="product-details">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description.substring(0, 100)}...</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <div className="product-actions">
            <button
              className="btn-edit"
              onClick={() => onEdit(product)}
              title="Edit product"
            >
              ✏️ Edit
            </button>
            <button
              className="btn-delete"
              onClick={handleDelete}
              title="Delete product"
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
