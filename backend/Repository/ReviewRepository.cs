using DigitalBookStore.Data;
using DigitalBookStore.Dto;
using DigitalBookStore.Models;
using Microsoft.EntityFrameworkCore;

namespace DigitalBookStore.Repository
{
    public class ReviewRepository : IReview
    {
        private readonly AppDbContext _context;
        public ReviewRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task AddRatingAndReview(Review review)
        {
            _context.Reviews.Add(review);
            await _context.SaveChangesAsync();
        }

        public async Task<List<ReviewDisplayDto>> GetReviewsById(int id)
        {
            return await _context.Reviews
                .Include(u => u.User)
                .Where(r => r.BookId == id)
                .Select(r => new ReviewDisplayDto
                {
                    ReviewId = r.ReviewId,
                    UserName = r.User.Name,
                    Rating = r.Rating,
                    Comment = r.Comment,
                })
                .ToListAsync();
        }

        public async Task<object?> DeleteReview(int reviewId)
        {
            var review = await _context.Reviews.FindAsync(reviewId);
            if (review != null)
            {
                _context.Reviews.Remove(review);
                return await _context.SaveChangesAsync();
            }
            else
                return null;
        }

        public async Task<List<ReviewDisplayDto>> GetreviewsByKeyword(string word)
        {
            return await _context.Reviews
                .Include(u => u.User)
                .Where(r => r.Comment.Contains(word))
                .Select(r => new ReviewDisplayDto
                {
                    ReviewId = r.ReviewId,
                    UserName = r.User.Name,
                    Rating = r.Rating,
                    Comment = r.Comment,
                })
                .ToListAsync();
        }

        public async Task<Review?> GetAllReviews()
        {
            return await _context.Reviews.FirstOrDefaultAsync();
        }

        public async Task<Review?> GetReviewById(int reviewId)
        {
            return await _context.Reviews.FindAsync(reviewId);
        }


        public async Task<List<Review>> GetReviewByUser(int userId)
        {
            return await _context.Reviews
                .Where(r => r.UserId == userId)
                .Include(r => r.Book)           
                .AsNoTracking()                 
                .ToListAsync();
        }

    }
}
