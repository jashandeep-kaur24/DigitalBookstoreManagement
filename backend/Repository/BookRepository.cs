using DigitalBookStore.Data;
using Microsoft.EntityFrameworkCore;

namespace DigitalBookStore.Repository
{
    public class BookRepository : IBookRepository
    {
        private readonly AppDbContext _context;

        public BookRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Book>> GetAllBooksAsync() =>
            await _context.Books
            .Include(O=>O.Reviews)
            .ToListAsync()
                                ;

        public async Task<Book> GetBookByIdAsync(int id) =>
            await _context.Books
             .Include(O => O.Reviews)
            .FirstOrDefaultAsync(b => b.BookId == id);

        public async Task<Book> GetBookByNameAsync(string name) =>
            await _context.Books.FirstOrDefaultAsync(b => b.Title == name);

        public async Task<List<Book>> SearchBooksAsync(string keyword) =>
            await _context.Books
                .Where(b => b.Title.Contains(keyword))
                .ToListAsync();

        public async Task<List<Book>> FilterBooksAsync(int? authorId, int? categoryId)
        {
            var query = _context.Books.AsQueryable();

            if (authorId.HasValue)
                query = query.Where(b => b.AuthorId == authorId.Value);

            if (categoryId.HasValue)
                query = query.Where(b => b.CategoryId == categoryId.Value);

            return await query.ToListAsync();
        }

        public async Task<Book> AddBookAsync(Book book)
        {
            await _context.Books.AddAsync(book);
            await _context.SaveChangesAsync();
            return book;
        }

        public async Task UpdateBookAsync(Book book)
        {
            var existingBook = await _context.Books.FindAsync(book.BookId);
            if (existingBook == null) return;

            _context.Entry(existingBook).CurrentValues.SetValues(book);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteBookAsync(int id)
        {
            var book = await _context.Books.FindAsync(id);
            if (book != null)
            {
                _context.Books.Remove(book);
                await _context.SaveChangesAsync();
            }
        }

        public async Task UpdateStockFromInventoryAsync(int bookId)
        {
            var totalQuantity = await _context.Inventories
                .Where(i => i.BookId == bookId)
                .SumAsync(i => i.Quantity);

            var book = await _context.Books.FindAsync(bookId);
            if (book != null)
            {
                book.StockQuantity = totalQuantity;
                await _context.SaveChangesAsync();
            }
        }

        public async Task SaveChangeAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}