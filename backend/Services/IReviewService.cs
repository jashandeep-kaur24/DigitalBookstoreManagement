using DigitalBookStore.Dto;
using DigitalBookStore.Models;

namespace DigitalBookStore.Services
{
    public interface IReviewService
    {
        Task AddRatingAndReview(Review review);
        Task<List<ReviewDisplayDto>> GetReviewsById(int id);
        Task<object?> DeleteReview(int reviewId);
        Task<List<ReviewDisplayDto>> GetreviewsByKeyword(string word);
        Task<Review?> GetAllReviews();
        Task<Review?> GetReviewById(int reviewId);
        Task<List<Review>> GetReviewByUser(int userId);
    }
}
