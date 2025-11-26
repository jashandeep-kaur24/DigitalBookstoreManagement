using DigitalBookStore.Models;
using DigitalBookStore.Repository;

namespace DigitalBookStore.Services
{
    public class CartService : ICartService
    {
        private readonly ICartRepository _cartRepository;
        public CartService(ICartRepository cartRepository) {
        _cartRepository = cartRepository;
        }

        public async Task<Cart> GetUserCart(int userId)
        {
            return await _cartRepository.GetCartByUserId(userId);
        }

        public async Task<bool> AddToCart(int userId, int bookId, int quantity)
        {
            var cart = await _cartRepository.GetCartByUserId(userId);
            if (cart == null)
            {
                cart = new Cart { UserId = userId };
                await _cartRepository.AddCart(cart);
                await _cartRepository.SaveChangesAsync();
            }
            var cartItem = await _cartRepository.GetCartItem(cart.CartId, bookId);
            if (cartItem != null)
            {
                cartItem.Quantity += quantity;
                await _cartRepository.UpdateCartItem(cartItem);
            }
            else
            {
                cartItem = new CartItem { CartId = cart.CartId, BookId = bookId, Quantity = quantity };
                await _cartRepository.AddCartItem(cartItem);
            }
            await _cartRepository.SaveChangesAsync();
            return true;
        }

        public async Task<bool> UpdateCartItemQuantity(int userId, int bookId, int quantity)
        {
            var cart = await _cartRepository.GetCartByUserId(userId);
            if (cart == null) return false;
            var cartItem = await _cartRepository.GetCartItem(cart.CartId, bookId);
            if (cartItem == null) return false;
            cartItem.Quantity = quantity;
            await _cartRepository.UpdateCartItem(cartItem);
            await _cartRepository.SaveChangesAsync();
            return true;
        }

        public async Task<bool> RemoveFromCart(int userId, int bookId)
        {
            var cart = await _cartRepository.GetCartByUserId(userId);
            if (cart == null) return false;
            var cartItem = await _cartRepository.GetCartItem(cart.CartId, bookId);
            if (cartItem == null) return false;
            await _cartRepository.RemoveCartItem(cartItem);
            await _cartRepository.SaveChangesAsync();
            return true;
        }

        public async Task<bool> ClearCart(int userId)
        {
            var cart = await _cartRepository.GetCartByUserId(userId);
            if (cart == null) return false;
            await _cartRepository.ClearCart(cart.CartId);
            await _cartRepository.SaveChangesAsync();
            return true;
        }

    }
}
