import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartContext } from '../context/CartProvider.jsx';

export default function Cart() {
  const {
    cartItems,
    updateCartItem,
    removeFromCart,
    clearCart,
    getCartTotal
  } = useContext(cartContext);

  const navigate = useNavigate();

  const handleDecrease = (e, item) => {
    e.stopPropagation();
    if (!item || typeof item.quantity !== 'number') return;
    if (item.quantity <= 1) {
      removeFromCart(item);
    } else {
      updateCartItem(item, item.quantity - 1);
    }
  };

  const handleIncrease = (e, item) => {
    e.stopPropagation();
    updateCartItem(item, item.quantity + 1);
  };

  const handleRemove = (e, item) => {
    e.stopPropagation();
    removeFromCart(item);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 flex items-center gap-3">
              <i className="bi bi-cart3 text-3xl text-[#2f8f7a]" />
              Your Cart
              <span className="ml-3 inline-flex items-center justify-center bg-[#e6f6f3] text-[#2f8f7a] px-3 py-1 rounded-full text-sm font-semibold">
                {cartItems.length} item{cartItems.length !== 1 && 's'}
              </span>
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Review items, adjust quantities, or proceed to secure checkout.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/books')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-transparent bg-white text-sm text-gray-700 shadow hover:shadow-md"
            >
              <i className="bi bi-arrow-left" /> Continue Shopping
            </button>

            <button
              onClick={() => clearCart()}
              disabled={cartItems.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#ff6b6b] text-white text-sm shadow hover:bg-[#ff5252] disabled:opacity-50"
            >
              <i className="bi bi-trash" /> Clear Cart
            </button>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <section className="lg:col-span-2 space-y-4">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-6 p-10 bg-white rounded-lg shadow">
                <svg width="160" height="120" viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="160" height="120" rx="12" fill="#F1F9F6"/>
                  <path d="M40 38H122L110 80H52L40 38Z" fill="#CFF0E6"/>
                  <circle cx="64" cy="96" r="8" fill="#2f8f7a"/>
                  <circle cx="108" cy="96" r="8" fill="#2f8f7a"/>
                </svg>
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-gray-800">Your cart is empty</h2>
                  <p className="text-sm text-gray-500 mt-2">Find your next favorite book and add it to the cart.</p>
                  <div className="mt-4">
                    <button
                      onClick={() => navigate('/books')}
                      className="px-5 py-2 rounded-md bg-[#2f8f7a] text-white font-medium shadow hover:bg-[#2a7e6c]"
                    >
                      Browse Books
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <article
                    key={item.id}
                    className="flex items-center gap-4 p-4 bg-white rounded-lg shadow cursor-pointer"
                    onClick={() => navigate(`/books/${item.id}`)}
                  >
                    <div className="w-28 h-36 bg-gradient-to-br from-[#ecfdf7] to-[#e6f6f3] rounded-md flex items-center justify-center text-[#2f8f7a] font-bold text-sm">
                      <div className="text-center px-2">
                        <div className="text-2xl">{item.title?.charAt(0) || 'B'}</div>
                        <div className="text-xs mt-1">{item.category || 'Book'}</div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                          <p className="text-sm text-gray-500 mt-1">by <span className="font-medium text-gray-700">{item.author || 'Unknown'}</span></p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-[#b45309]">₹{item.price}</div>
                          <div className="text-sm text-gray-400">each</div>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        
                        <div className="inline-flex items-center gap-2 bg-gray-50 rounded-md p-1 shadow-inner">
                          <button
                            onClick={(e) => handleDecrease(e, item)}
                            className="px-3 py-1 rounded text-gray-700 hover:bg-gray-100"
                            aria-label="Decrease quantity"
                          >
                            <i className="bi bi-dash-lg" />
                          </button>
                          <div className="px-4 py-1 font-medium">{item.quantity}</div>
                          <button
                            onClick={(e) => handleIncrease(e, item)}
                            className="px-3 py-1 rounded text-gray-700 hover:bg-gray-100"
                            aria-label="Increase quantity"
                          >
                            <i className="bi bi-plus-lg" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="text-sm text-gray-600">Subtotal:</div>
                          <div className="text-lg font-semibold">₹{(item.price * item.quantity).toFixed(0)}</div>
                          <button
                            onClick={(e) => handleRemove(e, item)}
                            className="ml-3 text-sm text-red-600 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <aside className="sticky top-24 bg-white rounded-lg shadow p-6 h-fit">
            <h4 className="text-xl font-bold text-gray-800 mb-3">Order Summary</h4>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Items ({cartItems.reduce((a,c)=>a+c.quantity,0)})</span>
                <span>₹{getCartTotal()}</span>
              </div>

              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>

              <div className="flex justify-between text-sm text-gray-600">
                <span>Discount</span>
                <span className="text-gray-600">—</span>
              </div>
            </div>

            <div className="border-t pt-4 mb-4">
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-sm text-gray-500">Total</div>
                  <div className="text-2xl font-extrabold text-gray-800">₹{getCartTotal()}</div>
                </div>
                <div className="text-sm text-gray-500">INR</div>
              </div>
            </div>

            <button
              className="w-full py-3 rounded-md bg-gradient-to-r from-[#2f8f7a] to-[#1f6d58] text-white font-semibold shadow hover:from-[#297a67] hover:to-[#195b46] disabled:opacity-60"
              disabled={cartItems.length === 0}
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>

            <button
              onClick={() => navigate('/books')}
              className="w-full mt-3 py-2 rounded-md border border-gray-200 text-gray-700"
            >
              Continue Shopping
            </button>

            <div className="mt-4 text-xs text-gray-400">
              Secure checkout powered by demo gateway. Prices shown are indicative.
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}