using DigitalBookStore.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
namespace DigitalBookStore.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BookController : ControllerBase
    {
        private readonly IBookService _bookService;
        private readonly IInventoryService _inventoryService;

        public BookController(IBookService bookService, IInventoryService inventoryService)
        {
            _bookService = bookService;
            _inventoryService = inventoryService;
        }

        [HttpGet("all")]
        public async Task<ActionResult<List<Book>>> GetAllBooksAsync()
        {
            var books = await _bookService.GetAllBooksAsync();
            return Ok(books);
        }

    
        [HttpGet("{id}", Name = "GetBookById")]
        public async Task<ActionResult<Book>> GetBookByIdAsync(int id)
        {
            var book = await _bookService.GetBookByIdAsync(id);
            if (book == null)
                return NotFound("Book With this id does not exists.");
            return Ok(book);
        }


        [HttpGet("name/{name}")]
        public async Task<ActionResult<Book>> GetBookByNameAsync(string name)
        {
            var book = await _bookService.GetBookByNameAsync(name);
            if (book == null)
                return NotFound("Book With this Name does not exists.");
            return Ok(book);
        }

        [HttpGet("search/{keyword}")]
        [AllowAnonymous]
        public async Task<ActionResult<List<Book>>> SearchBooksAsync(string keyword)
        {
            var books = await _bookService.SearchBooksAsync(keyword);
            return Ok(books);
        }

        
        [HttpGet("filter")]
        public async Task<ActionResult<List<Book>>> FilterBooksAsync(
            [FromQuery] int? authorId,
            [FromQuery] int? categoryId)
        {
            var books = await _bookService.FilterBooksAsync(authorId, categoryId);
            return Ok(books);
        }

        [Authorize(Roles = "admin")]
        [HttpPost]
        public async Task<IActionResult> AddBookAsync([FromBody] BookDto bookDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var book = new Book
            {
                Title = bookDto.Title,
                Price = bookDto.Price,
                StockQuantity = 0,
                AuthorName= bookDto.AuthorName,
                CategoryName = bookDto.CategoryName
            };

            var addedBook = await _bookService.AddBookAsync(bookDto);
            await _inventoryService.AddInventoryAsync(addedBook.BookId, bookDto.StockQuantity);

            return CreatedAtRoute("GetBookById", new { id = addedBook.BookId }, addedBook);

        }

        [Authorize(Roles = "admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBookAsync(int id, [FromBody] BookDto bookDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var existingBook = await _bookService.GetBookByIdAsync(id);
            if (existingBook == null)
                return NotFound("Book Not Found.");

            existingBook.Title = bookDto.Title;
            existingBook.Price = bookDto.Price;
            existingBook.AuthorName = bookDto.AuthorName;
            existingBook.CategoryName = bookDto.CategoryName;
            existingBook.StockQuantity = bookDto.StockQuantity;

            await _bookService.UpdateBookAsync(existingBook);
            await _inventoryService.UpdateInventoryAsync(id, bookDto.StockQuantity);
            return Ok("Book details successfully updated");
        }

        [Authorize(Roles = "admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBookAsync(int id)
        {
            var book = await _bookService.GetBookByIdAsync(id);
            if (book == null)
                return NotFound("Book Not Found.");

            await _bookService.DeleteBookAsync(id);
            await _inventoryService.DeleteInventoryAsync(id);
            return Ok("Book details successfully deleted.");
        }
    }
}