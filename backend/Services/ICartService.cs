using DigitalBookStore.Models;

namespace DigitalBookStore.Services
{
    public interface ICartService
    {
        Task<Cart> GetUserCart(int userId);
        Task<bool> AddToCart(int userId, int bookId, int quantity);
        Task<bool> UpdateCartItemQuantity(int userId, int bookId, int quantity);
        Task<bool> RemoveFromCart(int userId, int bookId);
        Task<bool> ClearCart(int userId);
    }
}