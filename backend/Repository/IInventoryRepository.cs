using DigitalBookStore.Models;

namespace DigitalBookStore.Repository
{
    public interface IInventoryRepository
    {
        Task<IEnumerable<Inventory>> GetAllStocks();
        Task<Inventory> GetStockById(int InventoryId);
        Task AddStock(Inventory inventory);
        Task DeleteStock(int InventoryId);
        Task UpdateStock(Inventory inventory);
        Task<Inventory> GetStockByBookId(int BookId);
    }
}