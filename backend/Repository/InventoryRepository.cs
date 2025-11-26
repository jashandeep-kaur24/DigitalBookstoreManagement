using DigitalBookStore.Data;
using DigitalBookStore.Models;
using Microsoft.EntityFrameworkCore;

namespace DigitalBookStore.Repository
{
    public class InventoryRepository : IInventoryRepository
    {
        private readonly AppDbContext _context;
        public InventoryRepository(AppDbContext context)
        {
            _context = context;
        }
        public async Task<IEnumerable<Inventory>> GetAllStocks() =>

            await _context.Inventories.Include(i => i.Book).ToListAsync();
        
        public async Task<Inventory?> GetStockById(int id) =>
            await _context.Inventories.Include(i => i.Book).FirstOrDefaultAsync(i => i.InventoryId == id);

        public async Task AddStock(Inventory inventory)
        {
            _context.Inventories.Add(inventory);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateStock(Inventory inventory)
        {
            _context.Inventories.Update(inventory);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteStock(int InventoryId)
        {
            var inventory = await _context.Inventories.FindAsync(InventoryId);
            if (inventory != null)
            {
                _context.Inventories.Remove(inventory);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<Inventory?> GetStockByBookId(int bookId)
        {
           return await _context.Inventories
                          .Include(i => i.Book)
                          .FirstOrDefaultAsync(i => i.BookId == bookId);
        }

    }
}