using DigitalBookStore.Models;

namespace DigitalBookStore.Repository
{
    public interface ICartRepository
    {
        Task<Cart> GetCartByUserId(int userId);
        Task AddCart(Cart cart);
        Task<CartItem> GetCartItem(int cartId, int bookId);
        Task AddCartItem(CartItem cartItem);
        Task UpdateCartItem(CartItem cartItem);
        Task RemoveCartItem(CartItem cartItem);
        Task ClearCart(int cartId);
        Task SaveChangesAsync();
    }
}
