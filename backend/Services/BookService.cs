using DigitalBookStore.Models;

namespace DigitalBookStore.Services
{
    public class BookService : IBookService
    {
        private readonly IBookRepository _bookRepository;
        private readonly IAuthorService _authorService;
        private readonly ICategoryService _categoryService;
        private readonly IInventoryService _inventoryService; 

        public BookService(
            IBookRepository bookRepository,
            IAuthorService authorService,
            ICategoryService categoryService,
            IInventoryService inventoryService)
        {
            _bookRepository = bookRepository;
            _authorService = authorService;
            _categoryService = categoryService;
            _inventoryService = inventoryService;
        }

        public async Task<List<Book>> GetAllBooksAsync() =>
            await _bookRepository.GetAllBooksAsync();

        public async Task<Book> GetBookByIdAsync(int id) =>
            await _bookRepository.GetBookByIdAsync(id);

        public async Task<Book> GetBookByNameAsync(string name) =>
            await _bookRepository.GetBookByNameAsync(name);

        public async Task<List<Book>> SearchBooksAsync(string keyword) =>
            await _bookRepository.SearchBooksAsync(keyword);

        public async Task<List<Book>> FilterBooksAsync(int? authorId, int? categoryId) =>
            await _bookRepository.FilterBooksAsync(authorId, categoryId);

        public async Task<Book> AddBookAsync(BookDto bookDto)
        {
            // Get or create Author
            var author = await _authorService.GetAuthorByNameAsync(bookDto.AuthorName);
            if (author == null)
            {
                author = new Author { AuthorName = bookDto.AuthorName };
                await _authorService.AddAuthorAsync(author);
            }

            // Get or create Category
            var category = await _categoryService.GetCategoryByNameAsync(bookDto.CategoryName);
            if (category == null)
            {
                category = new Category { Name = bookDto.CategoryName };
                await _categoryService.AddCategoryAsync(category);
            }

            var newBook = new Book
            {
                Title = bookDto.Title,
                AuthorId = author.AuthorId,
                AuthorName = author.AuthorName,
                CategoryId = category.CategoryId,
                CategoryName=category.Name,
                Price = bookDto.Price,
                StockQuantity = bookDto.StockQuantity 
            };

            await _bookRepository.AddBookAsync(newBook);
            await _bookRepository.SaveChangeAsync();

            await _inventoryService.UpdateInventoryAsync(newBook.BookId, newBook.StockQuantity);

            return newBook;
        }

        public async Task UpdateBookAsync(Book book)
        {
            await _bookRepository.UpdateBookAsync(book);
        }

        public async Task DeleteBookAsync(int id)
        {
            await _bookRepository.DeleteBookAsync(id);
        }

        public async Task UpdateStockFromInventoryAsync(int bookId)
        {
            await _bookRepository.UpdateStockFromInventoryAsync(bookId);
        }
    }
}
