import React, { useState, useEffect } from 'react';
import { ProductService } from '../services/ProductService';
import { CategoryService } from '../services/CategoryService';
import { Product, Category, ProductFilters } from '../types';
import ProductCard from '../components/common/ProductCard';
import SearchAndFilter from '../components/common/SearchAndFilter';

const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<ProductFilters>({});

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [productsData, categoriesData] = await Promise.all([
        ProductService.getAllProducts(filters),
        CategoryService.getAllCategories()
      ]);
      
      setProducts(productsData);
      setCategories(categoriesData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleFiltersChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={fetchData} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="hero-section">
        <h1>Welcome to SpryLoft</h1>
        <p>Discover premium digital services, accounts, and products</p>
      </div>

      <SearchAndFilter
        categories={categories}
        onFiltersChange={handleFiltersChange}
        currentFilters={filters}
      />

      <div className="products-section">
        <h2>
          {filters.search || filters.category_id ? 'Search Results' : 'Featured Products'}
          <span className="product-count">({products.length} products)</span>
        </h2>

        {products.length === 0 ? (
          <div className="no-products">
            <h3>No products found</h3>
            <p>Try adjusting your search criteria or browse all categories.</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
