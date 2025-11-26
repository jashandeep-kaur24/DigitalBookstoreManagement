using System.ComponentModel.DataAnnotations;

namespace DigitalBookStore.Models
{
    public class Author
    {
        [Key]
        public int AuthorId { get; set; }
        public string? AuthorName { get; set; }
        public DateTime? DateOfBirth { get; set; }
        public int PublishedBooksCount { get; set; }
        public ICollection<Book>? Books { get; set; }
    }
}
