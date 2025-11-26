using DigitalBookStore.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DigitalBookStore
{
    public class Book
    {
        [Key]
        public int BookId { get; set; }
        public string? Title { get; set; }
        public int AuthorId { get; set; }

        public string? AuthorName { get; set; }

       
        public Author? Author { get; set; }
        public int CategoryId { get; set; }
        public string? CategoryName { get; set; }
        public Category? Category { get; set; }
        public double Price { get; set; }
        public int StockQuantity { get; set; }
        public ICollection<Review>? Reviews { get; set; }
        public ICollection<Inventory>? Inventories { get; set; }
    }
}
