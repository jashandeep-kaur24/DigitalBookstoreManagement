import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import orderService from '../services/Orderservice';
import bookService from '../services/Bookservice';
import { useAuth } from '../context/AuthContext';
import reviewService from '../services/Reviewservice';
import { toast, ToastContainer } from 'react-toastify';

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case 'delivered':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'cancelled':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'processing':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'shipped':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [booksById, setBooksById] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewBookId, setReviewBookId] = useState(null);
  const [reviewBookTitle, setReviewBookTitle] = useState('');
  const [reviewPayload, setReviewPayload] = useState({ rating: 0, comment: '' });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const openReviewModal = (bookId, title) => {
    setReviewBookId(bookId);
    setReviewBookTitle(title || '');
    setReviewPayload({ rating: 0, comment: '' });
    setShowReviewModal(true);
  };
  const closeReviewModal = () => setShowReviewModal(false);

  const submitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/books/${reviewBookId}` } });
      return;
    }
    if (!reviewPayload.rating || reviewPayload.rating < 1) {
      toast.error('Please select a star rating (1-5).');
      return;
    }
    try {
      setReviewSubmitting(true);
      const payload = {
        title: reviewBookTitle,
        rating: Number(reviewPayload.rating),
        comment: reviewPayload.comment
      };
      await reviewService.addReview(payload);
      closeReviewModal();
      toast.success('Review added.');
    } catch (err) {
      console.error('Error submitting review:', err);
      toast.error('Failed to submit review. Try again.');
    } finally {
      setReviewSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchOrdersAndBooks = async () => {
      if (!isAuthenticated || !user) {
        navigate('/login', { state: { from: '/orders' } });
        return;
      }
      try {
        setLoading(true);
        const orderRes = await orderService.getUserOrders(user.userId);
        const ordersData = orderRes?.$values || [];
        setOrders(ordersData);

        const bookIds = [
          ...new Set(
            ordersData.flatMap(order =>
              order.orderItems?.$values?.map(item => item.bookId) || []
            )
          ),
        ];

        const bookFetches = await Promise.all(
          bookIds.map(async (id) => {
            try {
              const res = await bookService.getBookById(id);
              return { id, book: res.data };
            } catch {
              return { id, book: null };
            }
          })
        );

        const booksMap = {};
        bookFetches.forEach(({ id, book }) => {
          booksMap[id] = book;
        });
        setBooksById(booksMap);

        setError(null);
      } catch (err) {
        setError('Failed to fetch orders or books');
      } finally {
        setLoading(false);
      }
    };
    fetchOrdersAndBooks();
  }, [user, isAuthenticated, navigate]);

  const getBookDetails = (bookId) => booksById[bookId];

  const handleCancelOrder = async (orderId) => {
    if (!confirm('Are you sure you want to cancel this order?')) return;
    
    try {
      await orderService.cancelOrder(orderId);
      const response = await orderService.getUserOrders(user.userId);
      const orderData = response?.$values || [];
      setOrders(orderData);
    } catch (error) {
      setError('Failed to cancel order. Please try again.');
      console.error('Error canceling order:', error);
    }
  };

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status.toLowerCase() === filterStatus);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your order history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg max-w-md">
          <div className="text-red-600 text-4xl mb-4">
            <i className="bi bi-exclamation-circle"></i>
          </div>
          <h2 className="text-xl font-semibold text-red-700 mb-2">Error Loading Orders</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-4">
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        containerStyle={{ top: 12 }}
      />
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center mb-4"> 
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Order History</h1> 
            <p className="text-xs text-gray-600">Track and manage your orders</p>
          </div>
          <button
            onClick={() => navigate('/books')}
            className="inline-flex items-center px-3 py-1.5 text-sm bg-teal-600 text-white rounded-md hover:bg-teal-700"
          >
            <i className="bi bi-bag-plus mr-1.5"></i>
            Shop More
          </button>
        </div>

        <div className="mb-3 flex items-center gap-2">
          <label htmlFor="status-filter" className="text-sm text-gray-700">Filter:</label>
          <select
            id="status-filter"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-sm rounded-md border-gray-300 py-1"
          >
            <option value="all">All Orders</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="space-y-3"> 
          {filteredOrders.map((order) => (
            <div
              key={order.orderId}
              className="bg-white rounded-lg shadow-sm overflow-hidden"
            >
              <div className="bg-gray-50 px-4 py-2 border-b"> 
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">
                        #{order.orderId}
                      </span>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      <i className="bi bi-calendar3 mr-1"></i>
                      {order.orderDate && formatDate(order.orderDate)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Total</p>
                    <p className="text-base font-bold text-gray-900">₹{order.totalAmount}</p>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {order.orderItems?.$values?.map((item) => {
                  const book = getBookDetails(item.bookId);
                  return (
                    <div
                      key={item.orderItemId}
                      onClick={() => navigate(`/books/${item.bookId}`)}
                      className="p-3 hover:bg-gray-50 cursor-pointer flex items-center gap-3"
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-lg font-bold text-gray-400">
                          {book?.title?.charAt(0) || 'B'}
                        </span>
                      </div>
                      {/* Book Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">
                          {book?.title || 'Book not found'}
                        </h3>
                        <p className="text-xs text-gray-500">
                          by {book?.authorName || 'Unknown Author'}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-500">
                          <span>Qty: {item.quantity}</span>
                          <span>₹{item.priceAtPurchase} each</span>
                          <span>{book?.categoryName && `| ${book.categoryName}`}</span>
                        </div>
                      </div>
                      {/* Price */}
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          ₹{item.priceAtPurchase * item.quantity}
                        </p>

                        {String(order.status || '').toLowerCase() === 'delivered' && (
                          <div className="mt-2">
                            <button
                              type="button"
                              onClick={(ev) => { ev.stopPropagation(); openReviewModal(item.bookId, book?.title || ''); }}
                              className="inline-flex items-center  px-3 py-1 text-xs font-bold bg-white border border-gray-700 rounded-md text-gray-700 hover:bg-gray-500"
                            >
                              <i className="bi bi-star-fill text-amber-400 mr-2"></i>
                              Add Review
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Footer */}
              <div className="px-4 py-2 bg-gray-50 border-t flex justify-between items-center">
                <span className="text-xs text-gray-500">
                  {order.orderItems?.$values?.length || 0} items
                </span>
                {order.status === 'Pending' && (
                  <button
                    onClick={() => handleCancelOrder(order.orderId)}
                    className="inline-flex font-bold items-center px-2 py-1 text-xs text-red-600 border border-red-600 rounded hover:bg-red-50"
                  >
                    <i className="bi bi-x-circle mr-1"></i>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-8 bg-white rounded-lg border">
            <i className="bi bi-inbox text-3xl text-gray-400"></i>
            <h3 className="mt-2 text-base font-medium text-gray-900">No orders found</h3>
            <p className="text-xs text-gray-500 mt-1">
              {filterStatus === 'all' 
                ? "You haven't placed any orders yet."
                : `No ${filterStatus} orders found.`}
            </p>
            <button
              onClick={() => navigate('/books')}
              className="mt-4 px-4 py-2 text-sm bg-teal-600 text-white rounded-md hover:bg-teal-700"
            >
              Start Shopping
            </button>
          </div>
        )}

        {/* Review Modal */}
        {showReviewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold">Review: {reviewBookTitle}</h3>
                <button onClick={closeReviewModal} className="text-gray-500 hover:text-gray-700">
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>
              <form onSubmit={submitReview} className="space-y-3">
                <div>
                  <div className="flex items-center gap-2">
                    {[1,2,3,4,5].map(i => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setReviewPayload(prev => ({ ...prev, rating: i }))}
                        className={`p-1 ${reviewPayload.rating >= i ? 'text-amber-400' : 'text-gray-300'}`}
                        aria-label={`${i} stars`}
                      >
                        <i className={`bi ${reviewPayload.rating >= i ? 'bi-star-fill' : 'bi-star'} text-2xl`}></i>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <textarea
                    value={reviewPayload.comment}
                    onChange={(e) => setReviewPayload(prev => ({ ...prev, comment: e.target.value }))}
                    rows={4}
                    placeholder="Write your review..."
                    className="w-full border rounded-md p-2 text-sm"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={closeReviewModal} className="px-3 py-1 rounded-md border">Cancel</button>
                  <button type="submit" disabled={reviewSubmitting} className="px-4 py-1 rounded-md bg-teal-600 text-white">
                    {reviewSubmitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;