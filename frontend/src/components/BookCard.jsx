import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartContext } from '../context/CartProvider';
import { useAuth } from '../context/AuthContext';
import '../CSS/Book-card.css';

const BookCard = ({ book }) => {
  const { title, authorName, categoryName, price, stockQuantity, reviews, bookId } = book;
  const [isAdding, setIsAdding] = useState(false);
  const { cartItems, addToCart, updateCartItem, removeFromCart } = useContext(cartContext);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const cartItem = cartItems.find(item => item.id === bookId);
  const isInCart = Boolean(cartItem);
  const currentQuantity = cartItem?.quantity || 1;

  // Calculate average rating
  const getAverageRating = () => {
    if (!reviews || !reviews.$values || reviews.$values.length === 0) {
      return 0;
    }
    const ratings = reviews.$values.map(review => review.rating);
    return ratings.reduce((acc, curr) => acc + curr, 0) / ratings.length;
  };

  const averageRating = getAverageRating();

  // render stars based on rating
  const renderStars = (rating) => {
    const stars = [];
    const roundedRating = Math.round(rating);
    
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <i key={i} 
           className={`bi ${i <= roundedRating ? 'bi-star-fill' : 'bi-star'} 
                      ${i <= roundedRating ? 'text-warning' : 'text-secondary'}`}>
        </i>
      );
    }
    return stars;
  };

  // Stock logic
  let stockText;
  let isButtonDisabled = false;

  if (stockQuantity === 0) {
    stockText = (
      <small className="text-danger fw-medium mb-4">Out of Stock</small>
    );
    isButtonDisabled = true;
  } else if (stockQuantity <= 10) {
    stockText = (
      <small className="text-danger fw-medium mb-4">
        Only {stockQuantity} left!
      </small>
    );
  } else {
    stockText = (
      <small className="text-success fw-medium mb-4">In Stock</small>
    );
  }

  const handleQuantityChange = async (change) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const newQuantity = currentQuantity + change;

    try {
      setIsAdding(true);
      // if decreasing and current quantity is 1 : remove from cart
      if (change < 0 && currentQuantity <= 1) {
        if (isInCart) {
          await removeFromCart(cartItem);
        }
        return;
      }

      if (newQuantity >= 1 && newQuantity <= stockQuantity) {
        if (isInCart) {
          await updateCartItem(cartItem, newQuantity);
        } else {
          await addToCart({ id: bookId, quantity: newQuantity });
        }
      }
    } catch (error) {
      console.error('Error updating cart:', error);
    } finally {
      setIsAdding(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (isAdding) return;
    try {
      setIsAdding(true);
      await addToCart({ id: bookId, quantity: 1 });
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setIsAdding(false);
    }
  };

  const handleBookClick = () => {
    navigate(`/books/${bookId}`);
  };

  return (
    <div className="card h-100 book-card">
      <div 
        className="card-header bg-primary text-white d-flex align-items-center justify-content-center cursor-pointer"
        style={{ height: '180px' }}
        onClick={handleBookClick}
      >
        <h3 className="m-0 fw-bold text-uppercase letter-spacing-1 text-center">
          {categoryName}
        </h3>
      </div>
      
      <div className="card-body d-flex flex-column p-4">
        <h5 className="card-title fw-bold mb-1">{title}</h5>
        
        <h6 className="card-subtitle fw-medium text-primary mb-3">
          by {authorName}
        </h6>
        
        <div className="mb-2">
          <div className="d-flex align-items-center gap-2">
            <div className="stars">
              {renderStars(averageRating)}
            </div>
            <span className="text-muted">
              ({averageRating.toFixed(1)})
            </span>
            <small className="text-muted">
              {reviews?.$values?.length || 0} reviews
            </small>
          </div>
        </div>
        
        <div className="mb-3">
          <span className="badge rounded-pill text-bg-info fw-normal fs-6">
            {categoryName}
          </span>
        </div>
        
        <div className="fs-3 fw-bold text-warning mb-2">₹{price}</div>
        
        {stockText}

        {!isButtonDisabled && (
          isInCart ? (
            <div className="d-flex align-items-center justify-content-center gap-3 mt-3">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => handleQuantityChange(-1)}
                disabled={isAdding}  
              >
                <i className="bi bi-dash"></i>
              </button>
              <span className="fw-medium">{currentQuantity}</span>
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => handleQuantityChange(1)}
                disabled={isAdding || currentQuantity >= stockQuantity}
              >
                <i className="bi bi-plus"></i>
              </button>
            </div>
          ) : (
            <button 
              className="btn btn-custom-light-green fw-medium mt-auto" 
              disabled={isButtonDisabled || isAdding}
              onClick={handleAddToCart}
            >
              {isButtonDisabled ? 'Out of Stock' : 
               isAdding ? 'Adding...' : 'Add to Cart'}
            </button>
          )
        )}
      </div>
    </div>
  );
};

export default BookCard;