using DigitalBookStore;
public interface IBookService
{
    Task<List<Book>> GetAllBooksAsync();
    Task<Book> GetBookByIdAsync(int id);
    Task<Book> GetBookByNameAsync(string name);
    Task<List<Book>> SearchBooksAsync(string keyword);
    Task<List<Book>> FilterBooksAsync(int? authorId, int? categoryId);
    Task<Book> AddBookAsync(BookDto bookDto);
    Task UpdateBookAsync(Book book);
    Task DeleteBookAsync(int id);
    Task UpdateStockFromInventoryAsync(int bookId);
}