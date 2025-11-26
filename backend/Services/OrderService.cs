using DigitalBookStore.Models;
using DigitalBookStore.Repositories;
using DigitalBookStore.Repository;

namespace DigitalBookStore.Services
{
    public class OrderService : IOrderService
    {
        private readonly IOrderRepository _orderRepository;
        private readonly ICartRepository _cartRepository; 
        private readonly IBookRepository _bookRepository; 

        public OrderService(
            IOrderRepository orderRepository,
            ICartRepository cartRepository,
            IBookRepository bookRepository
            )
        {
            _orderRepository = orderRepository;
            _cartRepository = cartRepository;
            _bookRepository = bookRepository;
        }

        public async Task<Order> PlaceOrderFromCartAsync(int userId)
        {
            var cart = await _cartRepository.GetCartByUserId(userId);
            if (cart == null || !cart.CartItems.Any())
            {
                return null; 
            }

            var order = new Order
            {
                UserId = userId,
                OrderDate = DateTime.UtcNow,
                Status = "Pending",
                TotalAmount = cart.CartItems.Sum(item => item.Book.Price * item.Quantity)
            };

            // Add OrderItems and reduce inventory stock
            foreach (var cartItem in cart.CartItems)
            {
                var book = await _bookRepository.GetBookByIdAsync(cartItem.BookId);
                if (book.StockQuantity < cartItem.Quantity)
                {
                    throw new InvalidOperationException($"Not enough stock for book: {book.Title}");
                }

               
                book.StockQuantity -= cartItem.Quantity;
                await _bookRepository.UpdateBookAsync(book);

              
                order.OrderItems.Add(new OrderItem
                {
                    BookId = cartItem.BookId,
                    Quantity = cartItem.Quantity,
                    PriceAtPurchase = book.Price
                });
            }

            // Save the new order and clear the cart
            await _orderRepository.CreateOrderAsync(order);
            await _cartRepository.ClearCart(cart.CartId);
            await _orderRepository.SaveChangesAsync();
            return order;
        }

        public async Task<Order> CancelOrderAsync(int orderId, int userId)
        {
            var order = await _orderRepository.GetOrderByIdAsync(orderId);

            if (order == null || order.UserId != userId || order.Status == "Cancelled" || order.Status == "Shipped")
            {
                return null; 
            }

            // Revert inventory stock
            foreach (var item in order.OrderItems)
            {
                var book = await _bookRepository.GetBookByIdAsync(item.BookId);
                book.StockQuantity += item.Quantity;
                await _bookRepository.UpdateBookAsync(book);
            }

            order.Status = "Cancelled";
            await _orderRepository.SaveChangesAsync();
            return order;
        }

        public async Task<Order> UpdateOrderStatusAsync(int orderId, string newStatus)
        {
            var order = await _orderRepository.GetOrderByIdAsync(orderId);
            if (order == null)
            {
                return null;
            }
            order.Status = newStatus;
            await _orderRepository.SaveChangesAsync();
            return order;
        }

        public async Task<Order> GetOrderDetailsAsync(int orderId)
        {
            return await _orderRepository.GetOrderByIdAsync(orderId);
        }

        public async Task<IEnumerable<Order>> GetUserOrdersAsync(int userId)
        {
            return await _orderRepository.GetOrdersByUserIdAsync(userId);
        }

        public async Task<IEnumerable<Order>> GetAllOrdersAsync()
        {
            return await _orderRepository.GetAllOrdersAsync();
        }
    }
}