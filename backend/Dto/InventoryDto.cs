using System.ComponentModel.DataAnnotations;

namespace DigitalBookStore.Dto
{
    public class InventoryDto
    {
        public int InventoryId { get; set; }
        public int BookId { get; set; }
        public int Quantity { get; set; }
        public string BookTitle { get; set; }
    }
    public class StockAdjustmentDto
    {
        [Required]
        [Range(1, 1000, ErrorMessage = "Amount must be above 1.")]
        public int Quantity { get; set; }
    }
}