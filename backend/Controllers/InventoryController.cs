using DigitalBookStore.Dto;
using DigitalBookStore.Services;
using Microsoft.AspNetCore.Mvc;

namespace DigitalBookStore.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InventoryController : ControllerBase
    {
        private readonly IInventoryService _inventoryService;

        public InventoryController(IInventoryService inventoryService)
        {
            _inventoryService = inventoryService;
        }

        [HttpGet("book/{bookId}")]
        public async Task<ActionResult<InventoryDto>> GetInventoryByBookId(int bookId)
        {
            var inventory = await _inventoryService.GetInventoryDetailsByBookId(bookId);
            if (inventory == null)
                return NotFound($"Inventory for Book ID {bookId} not found.");

            return Ok(inventory);
        }

        [HttpPost("add/{bookId}")]
        public async Task<IActionResult> AddInventory(int bookId, [FromBody] StockAdjustmentDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var success = await _inventoryService.AddInventoryAsync(bookId, dto.Quantity);
            if (!success)
                return BadRequest($"Inventory already exists for Book ID {bookId}.");

            return Ok(new { message = $"Inventory created with quantity {dto.Quantity} for Book ID {bookId}." });
        }

        [HttpPut("update/{bookId}")]
        public async Task<IActionResult> UpdateInventory(int bookId, [FromBody] StockAdjustmentDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var success = await _inventoryService.UpdateInventoryAsync(bookId, dto.Quantity);
            if (!success)
                return NotFound($"Inventory for Book ID {bookId} not found.");

            return Ok(new { message = $"Inventory updated to quantity {dto.Quantity} for Book ID {bookId}." });
        }

        [HttpDelete("delete/{bookId}")]
        public async Task<IActionResult> DeleteInventory(int bookId)
        {
            var success = await _inventoryService.DeleteInventoryAsync(bookId);
            if (!success)
                return NotFound($"Inventory for Book ID {bookId} not found.");

            return Ok(new { message = $"Inventory deleted for Book ID {bookId}." });
        }
    }
}