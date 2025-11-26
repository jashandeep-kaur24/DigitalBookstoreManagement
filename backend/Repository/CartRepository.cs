using DigitalBookStore.Data;
using DigitalBookStore.Models;
using DigitalBookStore.Repository;
using Microsoft.EntityFrameworkCore;

namespace DigitalBookStore.Repositories
{
    public class CartRepository : ICartRepository
    {
        private readonly AppDbContext _context;

        public CartRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Cart> GetCartByUserId(int userId)
        {
            return await _context.Carts
                                 .Include(o => o.User)
                                 .Include(c => c.CartItems)
                                 .ThenInclude(ci => ci.Book)
                                 .SingleOrDefaultAsync(c => c.UserId == userId);
        }

        public async Task AddCart(Cart cart)
        {
            await _context.Carts.AddAsync(cart);
        }

        public async Task<CartItem> GetCartItem(int cartId, int bookId)
        {
            return await _context.CartItems
                                 .SingleOrDefaultAsync(ci => ci.CartId == cartId && ci.BookId == bookId);
        }

        public async Task AddCartItem(CartItem cartItem)
        {
            await _context.CartItems.AddAsync(cartItem);
        }

        public async Task UpdateCartItem(CartItem cartItem)
        {
            _context.CartItems.Update(cartItem);
        }

        public async Task RemoveCartItem(CartItem cartItem)
        {
            _context.CartItems.Remove(cartItem);
        }

        public async Task ClearCart(int cartId)
        {
            var cartItems = await _context.CartItems.Where(ci => ci.CartId == cartId).ToListAsync();
            _context.CartItems.RemoveRange(cartItems);
        }

        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}