using DigitalBookStore.Dto;
using DigitalBookStore.Models;
using DigitalBookStore.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace DigitalBookStore.Controllers
{
    [Route("api/review")]
    [ApiController]
    public class ReviewController : ControllerBase
    {
        private readonly IReviewService _reviewService;
        private readonly IBookService _bookService;
        public ReviewController(IReviewService reviewService, IBookService bookService)
        {
            _reviewService = reviewService;
            _bookService = bookService;
        }


        [HttpPost("add")]
        public async Task<IActionResult> AddReviewAsync([FromBody] ReviewDto reviewDto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (userIdClaim == null)
            {
                return Unauthorized("User Id not found!");
            }
            int userId = int.Parse(userIdClaim);
            var Book = await _bookService.GetBookByNameAsync(reviewDto.Title);
            if (Book == null)
            {
                return NotFound("Book not found");
            }
            var review = new Review
            {
                BookId = Book.BookId,
                Rating = reviewDto.Rating,
                Comment = reviewDto.Comment ?? string.Empty,
                UserId = userId
            };

            await _reviewService.AddRatingAndReview(review);
            return Ok("Review successfully added");
        }

        [HttpGet("book/{bookName}")]
        public async Task<IActionResult> GetBookAsync(string bookName)
        {
            var Book = await _bookService.GetBookByNameAsync(bookName);
            if (Book == null)
            {
                return NotFound("Book not found");
            }
            int BookId = Book.BookId;
            var formattedReviews = await _reviewService.GetReviewsById(BookId);
            if (!formattedReviews.Any())
            {
                return NotFound("No Reviews Yet");
            }
            return Ok(formattedReviews);
        }

        [HttpGet("keyword/{word}")]
        [Authorize(Roles = "admin")]
        public async Task<IActionResult> GetReviewsByKeyword(string word)
        {
            var reviews = await _reviewService.GetreviewsByKeyword(word);
            if (!reviews.Any())
            {
                return NotFound("No Reviews Found with the given keyword");
            }
            return Ok(reviews);
        }

        [HttpDelete("delete/{reviewId}")]
      
        public async Task<IActionResult> DeleteReview(int reviewId)
        {
            var check = await _reviewService.DeleteReview(reviewId);
            if (check == null)
            {
                return NotFound("Review not found");
            }
            return Ok("Review deleted successfully");
        }


        [HttpGet("GetAll")]
        [Authorize(Roles = "admin")]
        public async Task<IActionResult> GetAllReviews()
        {
            var reviews = await _reviewService.GetAllReviews();
            if (reviews == null)
            {
                return NotFound("No Reviews Found");
            }
            return Ok(reviews);
        }

        [HttpGet("GetById/{reviewId}")]
        public async Task<IActionResult> GetReviewById(int reviewId)
        {
            var review = await _reviewService.GetReviewById(reviewId);
            if (review == null)
            {
                return NotFound("Review not found");
            }
            return Ok(review);
        }

        [HttpGet("GetByUserId/{userId}")]
        public async Task<IActionResult> GetReviewByUser(int userId)
        {
            var review = await _reviewService.GetReviewByUser(userId);
            if (review == null)
            {
                return NotFound("Review not found for the user");
            }
            return Ok(review);
        }
    }
}
