using DigitalBookStore.Dto;
using DigitalBookStore.Models;
using DigitalBookStore.Repository;

namespace DigitalBookStore.Services
{
    public class ReviewService : IReviewService
    {
        private readonly IReview _reviewRepository;
        public ReviewService(IReview reviewRepo)
        {
            _reviewRepository = reviewRepo;
        }

        public async Task AddRatingAndReview(Review review)
        {
            await _reviewRepository.AddRatingAndReview(review);
        }

        public async Task<List<ReviewDisplayDto>> GetReviewsById(int id)
        {
            return await _reviewRepository.GetReviewsById(id);
        }

        public async Task<object?> DeleteReview(int reviewId)
        {
            return await _reviewRepository.DeleteReview(reviewId);
        }

        public async Task<List<ReviewDisplayDto>> GetreviewsByKeyword(string word)
        {
            return await _reviewRepository.GetreviewsByKeyword(word);
        }

        public async Task<Review?> GetAllReviews()
        {
            return await _reviewRepository.GetAllReviews();
        }

        public async Task<Review?> GetReviewById(int reviewId)
        {
            return await _reviewRepository.GetReviewById(reviewId);
        }

        public async Task<List<Review>> GetReviewByUser(int userId)
        {
            return await _reviewRepository.GetReviewByUser(userId);
        }
    }
}
