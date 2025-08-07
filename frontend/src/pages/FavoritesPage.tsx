import React, { useState, useEffect } from 'react';
import { FavoriteService } from '../services/FavoriteService';
import { Favorite } from '../types';
import { useAuth } from '../contexts/AuthContext';
import ProductCard from '../components/common/ProductCard';

const FavoritesPage: React.FC = () => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchFavorites();
    }
  }, [user]);

  const fetchFavorites = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const favoritesData = await FavoriteService.getUserFavorites(user.id);
      setFavorites(favoritesData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load favorites');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="page-container">
        <div className="auth-required">
          <h2>Sign In Required</h2>
          <p>Please sign in to view your favorite products.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your favorites...</p>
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
          <button onClick={fetchFavorites} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Favorites</h1>
        <p>Products you've saved for later</p>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <h3>No favorites yet</h3>
          <p>Start browsing products and add them to your favorites!</p>
          <a href="/" className="browse-btn">Browse Products</a>
        </div>
      ) : (
        <div className="favorites-section">
          <div className="favorites-count">
            <p>{favorites.length} favorite{favorites.length !== 1 ? 's' : ''}</p>
          </div>
          
          <div className="products-grid">
            {favorites.map((favorite) => (
              favorite.product && (
                <ProductCard 
                  key={favorite.id} 
                  product={favorite.product}
                  showFavoriteButton={true}
                />
              )
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
