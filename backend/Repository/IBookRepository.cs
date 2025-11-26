using DigitalBookStore;

public interface IBookRepository
{
    Task<List<Book>> GetAllBooksAsync();
    Task<Book> GetBookByIdAsync(int id);
    Task<Book> GetBookByNameAsync(string name);
    Task<List<Book>> SearchBooksAsync(string keyword);
    Task<List<Book>> FilterBooksAsync(int? authorId, int? categoryId);
    Task<Book> AddBookAsync(Book book);
    Task UpdateBookAsync(Book book);
    Task DeleteBookAsync(int id);
    Task UpdateStockFromInventoryAsync(int bookId);

    Task SaveChangeAsync();
}