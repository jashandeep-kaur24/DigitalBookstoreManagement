using System.ComponentModel.DataAnnotations;
namespace DigitalBookStore.Models
{
    public class Inventory
    {
        [Key]
        public int InventoryId { get; set; }
        public int BookId { get; set; }
        public Book? Book { get; set; }
        public int Quantity { get; set; }

    }
}
