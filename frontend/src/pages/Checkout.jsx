import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartContext } from '../context/CartProvider';
import orderService from '../services/Orderservice';
import { useAuth } from '../context/AuthContext';
import { 
  CreditCard, 
  Truck, 
  Lock, 
  Banknote, 
  ChevronLeft, 
  ShoppingBag 
} from 'lucide-react';

const LoadingSpinner = () => (
  <div className="flex items-center justify-center space-x-2">
    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
    <span>Processing...</span>
  </div>
);

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useContext(cartContext);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const orderPayload = {
        paymentMethod,
        items: cartItems,
        total: getCartTotal()
      };

      const orderResponse = await orderService.placeOrder(orderPayload);
      
      if (!orderResponse?.data) throw new Error('Failed to place order');

      await clearCart();

      navigate('/order-success', { 
        state: { 
          order: orderResponse.data,
          paymentMethod: paymentMethod
        } 
      });
    } catch (error) {
      console.error('Error placing order:', error);
      setError(error.response?.data || 'Transaction failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const subtotal = getCartTotal();
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md w-full">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Looks like you haven't added any books yet.</p>
          <button 
            onClick={() => navigate('/')} 
            className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      
      <div className="flex-1 px-4 py-8 sm:px-6 lg:px-12 lg:py-12 order-2 lg:order-1">
        <div className="max-w-lg mx-auto lg:mx-0 lg:ml-auto">
          
          <div className="mb-8">
            <button onClick={() => navigate(-1)} className="flex items-center text-sm text-gray-500 hover:text-gray-900 mb-4 transition-colors">
              <ChevronLeft className="w-4 h-4 mr-1" /> Back to Cart
            </button>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Secure Checkout</h1>
            <div className="flex items-center mt-2 text-sm text-gray-500">
              <Lock className="w-3 h-3 mr-1.5 text-green-600" />
              <span className="text-green-600 font-medium">SSL Encrypted Transaction</span>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Express Checkout</p>
            <div className="grid grid-cols-3 gap-3">
              <button className="bg-[#5A31F4] hover:bg-[#4926c9] text-white py-2.5 rounded-lg font-semibold text-sm transition-all transform active:scale-[0.98]">Shop Pay</button>
              <button className="bg-[#FFC439] hover:bg-[#f4bb34] text-blue-900 py-2.5 rounded-lg font-semibold text-sm transition-all transform active:scale-[0.98]">PayPal</button>
              <button className="bg-black hover:bg-gray-800 text-white py-2.5 rounded-lg font-semibold text-sm transition-all transform active:scale-[0.98]">GPay</button>
            </div>
            
            <div className="relative mt-8 mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 bg-white text-sm text-gray-400 uppercase tracking-wide">Or pay with</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Payment Method</h2>
              <div className="space-y-3">
                
                <label className={`relative flex items-start p-4 border rounded-xl cursor-pointer transition-all duration-200 ${paymentMethod === 'card' ? 'border-green-600 bg-green-50/30 ring-1 ring-green-600 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}>
                  <div className="flex h-5 items-center">
                    <input
                      type="radio"
                      name="payment-method"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="h-4 w-4 text-green-600 border-gray-300 focus:ring-green-500"
                    />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className={`block text-sm font-medium ${paymentMethod === 'card' ? 'text-green-900' : 'text-gray-900'}`}>Credit / Debit Card</span>
                      <CreditCard className={`w-5 h-5 ${paymentMethod === 'card' ? 'text-green-600' : 'text-gray-400'}`} />
                    </div>
                    <p className={`text-xs ${paymentMethod === 'card' ? 'text-green-700' : 'text-gray-500'}`}>Secure transfer using your bank account.</p>
                  </div>
                </label>

                <label className={`relative flex items-start p-4 border rounded-xl cursor-pointer transition-all duration-200 ${paymentMethod === 'cod' ? 'border-green-600 bg-green-50/30 ring-1 ring-green-600 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}>
                  <div className="flex h-5 items-center">
                    <input
                      type="radio"
                      name="payment-method"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="h-4 w-4 text-green-600 border-gray-300 focus:ring-green-500"
                    />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className={`block text-sm font-medium ${paymentMethod === 'cod' ? 'text-green-900' : 'text-gray-900'}`}>Cash on Delivery</span>
                      <Banknote className={`w-5 h-5 ${paymentMethod === 'cod' ? 'text-green-600' : 'text-gray-400'}`} />
                    </div>
                    <p className={`text-xs ${paymentMethod === 'cod' ? 'text-green-700' : 'text-gray-500'}`}>Pay in cash when your order is delivered.</p>
                  </div>
                </label>

              </div>
            </div>

            {error && (
              <div className="p-4 rounded-lg bg-red-50 border border-red-100 flex items-start">
                <div className="text-red-500 mt-0.5 mr-3">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                </div>
                <p className="text-sm text-red-600 font-medium">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 text-white rounded-xl py-4 px-6 font-bold text-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-green-900/10 transition-all duration-200 transform active:scale-[0.99]"
            >
              {isSubmitting ? <LoadingSpinner /> : `Pay ₹${total.toFixed(2)}`}
            </button>
            
            <div className="flex justify-center items-center space-x-6 pt-4 opacity-60 grayscale">
               <div className="h-6 w-10 bg-gray-200 rounded"></div>
               <div className="h-6 w-10 bg-gray-200 rounded"></div>
               <div className="h-6 w-10 bg-gray-200 rounded"></div>
            </div>
          </form>
        </div>
      </div>

      <div className="flex-1 bg-gray-50 border-l border-gray-200 px-4 py-8 sm:px-6 lg:px-12 lg:py-12 order-1 lg:order-2">
        <div className="max-w-lg mx-auto lg:mx-0 lg:mr-auto sticky top-8">
          
          <h2 className="text-lg font-medium text-gray-900 mb-6">Order Summary</h2>

          <div className="max-h-[400px] overflow-y-auto pr-2 space-y-4 custom-scrollbar mb-8">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center group">
                
                <div className="relative w-12 h-14 flex-shrink-0">
                    
                    <div className="w-full h-full rounded border border-gray-200 overflow-hidden bg-white shadow-sm ">
                        {item.image ? (
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400 font-bold text-xs">
                            {item.title.charAt(0)}
                            </div>
                        )}
                    </div>

                    <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full ring-2 ring-gray-50 z-10 shadow-sm">
                        {item.quantity}
                    </span>
                </div>

                <div className="ml-4 flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate pr-4">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">{item.author || "Hardcover Edition"}</p>
                </div>

                <p className="text-sm font-medium text-gray-900">₹{(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 my-6"></div>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium text-gray-900">₹{subtotal.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 flex items-center">
                Shipping
                {shipping === 0 && <Truck className="w-3 h-3 ml-1.5 text-green-600" />}
              </span>
              <span className={`font-medium ${shipping === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                {shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}
              </span>
            </div>
          </div>

          <div className="border-t border-gray-200 my-6"></div>

          <div className="flex justify-between items-end">
            <span className="text-base font-medium text-gray-900">Total</span>
            <div className="text-right">
              <span className="text-xs text-gray-500 mb-1 block">INR</span>
              <span className="text-2xl font-bold text-gray-900">₹{total.toFixed(2)}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;