using System.ComponentModel.DataAnnotations;

namespace DigitalBookStore.Models
{
    public class Review
    {
        [Key]
        public int ReviewId { get; set; }
        public int UserId { get; set; }
        public User? User { get; set; }
        public int BookId { get; set; }
        public Book? Book { get; set; }
        public int Rating { get; set; } 
        public string? Comment { get; set; }
    }
}
