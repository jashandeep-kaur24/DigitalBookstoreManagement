import React, { useState, useEffect, useContext, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { cartContext } from '../context/CartProvider';
import { useAuth } from '../context/AuthContext';
import bookService from '../services/Bookservice';
import Review from '../components/Review';

const BookDetails = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const { cartItems, addToCart, updateCartItem } = useContext(cartContext);
  const { isAuthenticated } = useAuth();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookDetails = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const response = await bookService.getBookById(bookId);
      setBook(response.data);
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/login', { state: { from: `/books/${bookId}` } });
      } else {
        setError('Failed to fetch book details');
        console.error('fetchBookDetails error:', err);
      }
    } finally {
      setLoading(false);
    }
  }, [bookId, navigate]);

  useEffect(() => {
    fetchBookDetails();
  }, [fetchBookDetails]);

  const cartItem = cartItems.find(item => item.id === Number(bookId));
  const isInCart = Boolean(cartItem);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!book) return;
    try {
      console.log('Adding to cart:', book);
      await addToCart({ id: book.bookId, quantity: 1 });
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  const handleQuantityChange = async (change) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!book || !cartItem) return;
    const newQuantity = Math.max(1, Math.min(cartItem.quantity + change, book.stockQuantity ?? Infinity));
    try {
      await updateCartItem(cartItem, newQuantity);
    } catch (err) {
      console.error('Error updating cart item:', err);
    }
  };


  if (loading) return <div className="text-center p-8">Loading...</div>;
  if (error) return <div className="text-center text-red-600 p-8">{error}</div>;
  if (!book) return <div className="text-center p-8">Book not found</div>;

  const reviewsCount = Array.isArray(book.reviews)
    ? book.reviews.length
    : Array.isArray(book.reviews?.$values)
      ? book.reviews.$values.length
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
          <div className="col-span-1 self-start">
            <div className="flex items-start flex-col gap-4">
              <div className="w-[352px] h-52 rounded-md bg-gradient-to-br from-teal-50 to-teal-100 flex items-center justify-center text-5xl font-bold text-teal-600 shadow-sm">
                {book.title?.charAt(0) ?? 'B'}
              </div>
              <div className="bg-white rounded-lg p-4 shadow-inner w-[352px]">
                <Review bookTitle={book.title} onReviewAdded={fetchBookDetails} />
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">{book.title}</h1>
              <p className="text-sm text-gray-500 mt-1">by <span className="font-medium text-gray-700">{book.authorName}</span></p>
              <div className="text-sm text-gray-500">{book.categoryName}</div>
              <div className="mt-3 flex items-center gap-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm font-medium">₹{book.price}</span>
                <span className="text-sm text-gray-500">·</span>
                <span className={`text-sm ${book.stockQuantity === 0 ? 'text-red-600' : book.stockQuantity <= 10 ? 'text-amber-600' : 'text-green-600'}`}>
                  {book.stockQuantity === 0 ? 'Out of Stock' :
                    book.stockQuantity <= 10 ? `Only ${book.stockQuantity} left` : 'In Stock'}
                </span>
                <span className="ml-3 text-sm text-gray-500">({reviewsCount} reviews)</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h2 className="text-lg font-semibold text-gray-800">About</h2>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                This book is a compelling blend of ideas, insights, and storytelling designed to inform, inspire, and engage readers. Whether it explores timeless wisdom, practical strategies, gripping narratives, or transformative concepts, it offers knowledge and perspective that enrich both mind and spirit. Perfect for curious minds and lifelong learners, this book serves as a guide, a story, and a source of inspiration—making it a valuable addition to any personal or professional library.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-wrap items-center gap-4">
                {isInCart && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      className="w-9 h-9 flex items-center justify-center rounded-md bg-gray-100 hover:bg-gray-200"
                      disabled={cartItem.quantity <= 1}
                    >
                      <i className="bi bi-dash"></i>
                    </button>
                    <div className="px-3 py-2 rounded-md border text-sm font-medium">
                      {cartItem.quantity}
                    </div>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      className="w-9 h-9 flex items-center justify-center rounded-md bg-gray-100 hover:bg-gray-200"
                      disabled={cartItem.quantity >= book?.stockQuantity}
                    >
                      <i className="bi bi-plus"></i>
                    </button>
                  </div>
                )}
                <div>
                  {isInCart ? (
                    <button
                      onClick={() => navigate('/cart')}
                      className="px-6 py-2 rounded-md bg-teal-600 text-white font-semibold hover:bg-teal-700"
                    >
                      Go to Cart
                    </button>
                  ) : (
                    <button
                      onClick={handleAddToCart}
                      className="px-6 py-2 rounded-md bg-teal-600 text-white font-semibold hover:bg-teal-700"
                    >
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
