import { useState, useEffect } from 'react';
import type { Product } from './types/Product';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ProductList } from './components/ProductList';
import { ProductForm } from './components/ProductForm';
import { Footer } from './components/Footer';
import {
  fetchProducts,
  fetchProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
} from './services/apiService';
import './App.css';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const ITEMS_PER_PAGE = 8;

  // Load all products on mount
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProducts();
        setProducts(data);
        setFilteredProducts(data);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Handle category selection
  const handleCategorySelect = async (category: string | null) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    setLoading(true);
    setError(null);

    try {
      if (category === null) {
        setFilteredProducts(products);
      } else {
        const data = await fetchProductsByCategory(category);
        setFilteredProducts(data);
      }
    } catch (err) {
      setError('Failed to load products in this category.');
      console.error(err);
      setFilteredProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle add product
  const handleAddProduct = async (productData: Omit<Product, 'id'>) => {
    try {
      const newProduct = await createProduct(productData);
      // Add to local state
      setProducts([...products, newProduct]);
      setFilteredProducts([...filteredProducts, newProduct]);
      setShowForm(false);
      alert('Product added successfully!');
    } catch (err) {
      alert('Failed to add product. Please try again.');
      console.error(err);
    }
  };

  // Handle update product
  const handleUpdateProduct = async (productData: Product) => {
    try {
      const updated = await updateProduct(productData.id, productData);
      setProducts(products.map((p) => (p.id === productData.id ? updated : p)));
      setFilteredProducts(filteredProducts.map((p) => (p.id === productData.id ? updated : p)));
      setEditingProduct(null);
      setShowForm(false);
      alert('Product updated successfully!');
    } catch (err) {
      alert('Failed to update product. Please try again.');
      console.error(err);
    }
  };

  // Handle delete product
  const handleDeleteProduct = async (id: number) => {
    try {
      await deleteProduct(id);
      setProducts(products.filter((p) => p.id !== id));
      setFilteredProducts(filteredProducts.filter((p) => p.id !== id));
      alert('Product deleted successfully!');
    } catch (err) {
      alert('Failed to delete product. Please try again.');
      console.error(err);
    }
  };

  // Handle form submission
  const handleFormSubmit = (productData: Omit<Product, 'id'> | (Product & { id: number })) => {
    if ('id' in productData && editingProduct) {
      handleUpdateProduct(productData as Product);
    } else {
      handleAddProduct(productData as Omit<Product, 'id'>);
    }
  };

  // Handle edit
  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  // Handle form cancel
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  // Handle add product button click
  const handleAddProductClick = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  return (
    <div className="app">
      <Navbar />
      <div className="app-container">
        <Sidebar
          selectedCategory={selectedCategory}
          onCategorySelect={handleCategorySelect}
          onAddProduct={handleAddProductClick}
        />
        <main className="main-content">
          <ProductList
            products={filteredProducts}
            loading={loading}
            error={error}
            currentPage={currentPage}
            itemsPerPage={ITEMS_PER_PAGE}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
            onPageChange={setCurrentPage}
          />
        </main>
      </div>
      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}
      <Footer />
    </div>
  );
}

export default App;
