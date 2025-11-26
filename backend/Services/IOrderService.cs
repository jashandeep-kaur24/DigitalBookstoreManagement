using DigitalBookStore.Models;

namespace DigitalBookStore.Services
{
    public interface IOrderService
    {
        Task<Order> PlaceOrderFromCartAsync(int userId);
        Task<Order> CancelOrderAsync(int orderId, int userId);
        Task<Order> UpdateOrderStatusAsync(int orderId, string newStatus);
        Task<Order> GetOrderDetailsAsync(int orderId);
        Task<IEnumerable<Order>> GetUserOrdersAsync(int userId);
        Task<IEnumerable<Order>> GetAllOrdersAsync();
    }
}