using DigitalBookStore.Dto;

namespace DigitalBookStore.Services
{
    public interface IInventoryService
    {
        Task<InventoryDto?> GetInventoryDetailsByBookId(int bookId);
        Task<bool> AddInventoryAsync(int bookId, int quantity);
        Task<bool> UpdateInventoryAsync(int bookId, int quantity);
        Task<bool> DeleteInventoryAsync(int bookId);
    }
}