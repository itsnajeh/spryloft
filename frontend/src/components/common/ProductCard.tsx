import React, { useState } from 'react';
import { Product } from '../../types';
import { ProductService } from '../../services/ProductService';
import { FavoriteService } from '../../services/FavoriteService';
import { useAuth } from '../../contexts/AuthContext';

interface ProductCardProps {
  product: Product;
  showFavoriteButton?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, showFavoriteButton = true }) => {
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  React.useEffect(() => {
    if (user && showFavoriteButton) {
      checkFavoriteStatus();
    }
  }, [user, product.id, showFavoriteButton]);

  const checkFavoriteStatus = async () => {
    if (!user) return;
    
    try {
      const favorite = await FavoriteService.isFavorite(user.id, product.id);
      setIsFavorite(favorite);
    } catch (error) {
      console.error('Error checking favorite status:', error);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!user) return;

    try {
      setFavoriteLoading(true);
      
      if (isFavorite) {
        await FavoriteService.removeFromFavorites(user.id, product.id);
        setIsFavorite(false);
      } else {
        await FavoriteService.addToFavorites(user.id, product.id);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setFavoriteLoading(false);
    }
  };

  const handleWhatsAppClick = () => {
    const whatsappUrl = ProductService.generateWhatsAppLink(product);
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="product-card">
      {product.image_url && (
        <div className="product-image">
          <img src={product.image_url} alt={product.title} />
        </div>
      )}
      
      <div className="product-content">
        <div className="product-header">
          <h3 className="product-title">{product.title}</h3>
          {user && showFavoriteButton && (
            <button
              onClick={handleFavoriteToggle}
              disabled={favoriteLoading}
              className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {favoriteLoading ? '...' : (isFavorite ? '❤️' : '🤍')}
            </button>
          )}
        </div>

        <p className="product-description">{product.description}</p>
        
        <div className="product-details">
          {product.category && (
            <span className="product-category">{product.category.name}</span>
          )}
          <span className="product-price">${product.price}</span>
        </div>

        <button 
          onClick={handleWhatsAppClick}
          className="whatsapp-btn"
        >
          💬 Buy via WhatsApp
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
