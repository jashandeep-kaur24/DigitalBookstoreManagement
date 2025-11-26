using System.ComponentModel.DataAnnotations;

public class BookDto
{
    [Required]
    public string Title { get; set; }
    [Required]
    public string? AuthorName { get; set; }
    [Required]
    public string? CategoryName { get; set; }
    [Required]
    public double Price { get; set; }
    [Required]
    public int StockQuantity { get; set; }
}