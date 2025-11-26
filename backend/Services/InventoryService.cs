using DigitalBookStore.Dto;
using DigitalBookStore.Models;
using DigitalBookStore.Repository;

namespace DigitalBookStore.Services
{
    public class InventoryService : IInventoryService
    {
        private readonly IInventoryRepository _repository;

        public InventoryService(IInventoryRepository repository)
        {
            _repository = repository;
        }

        public async Task<InventoryDto?> GetInventoryDetailsByBookId(int bookId)
        {
            var inventory = await _repository.GetStockByBookId(bookId);
            if (inventory == null) return null;

            return new InventoryDto
            {
                InventoryId = inventory.InventoryId,
                BookId = inventory.BookId,
                Quantity = inventory.Quantity,
                BookTitle = inventory.Book?.Title ?? "N/A"
            };
        }

        public async Task<bool> AddInventoryAsync(int bookId, int quantity)
        {
            var existing = await _repository.GetStockByBookId(bookId);
            if (existing != null) return false;

            var inventory = new Inventory
            {
                BookId = bookId,
                Quantity = quantity,
            };

            await _repository.AddStock(inventory);
            return true;
        }

        public async Task<bool> UpdateInventoryAsync(int bookId, int quantity)
        {
            var inventory = await _repository.GetStockByBookId(bookId);
            if (inventory == null) return false;

            inventory.Quantity = quantity;

            await _repository.UpdateStock(inventory);
            return true;
        }

        public async Task<bool> DeleteInventoryAsync(int bookId)
        {
            var inventory = await _repository.GetStockByBookId(bookId);
            if (inventory == null) return false;

            await _repository.DeleteStock(inventory.InventoryId);
            return true;
        }
    }
}
