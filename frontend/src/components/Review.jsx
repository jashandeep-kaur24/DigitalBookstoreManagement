import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import reviewService from '../services/Reviewservice';

const Review = ({ bookTitle, onReviewAdded }) => {
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 0, comment: '' });
  const [reviewError, setReviewError] = useState('');
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const normalizeResponse = (response) => {
    const data = response && response.data ? response.data : [];
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.$values)) return data.$values;
    return [];
  };

  useEffect(() => {
    let isActive = true;
    if (bookTitle) {
      reviewService.getReviewsByBook(bookTitle)
        .then(response => {
          const arr = normalizeResponse(response);
          if (isActive) setReviews(arr);
        })
        .catch(err => {
          console.error('Error fetching reviews:', err);
          if (isActive) setReviews([]);
        });
    } else {
      setReviews([]);
    }
    return () => { isActive = false; };
  }, [bookTitle]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReviewForm(prev => ({ ...prev, [name]: value }));
  };

  const setRating = (value) => {
    setReviewForm(prev => ({ ...prev, rating: value }));
    if (reviewError) setReviewError('');
  };

  const handleStarKey = (e, value) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setRating(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!reviewForm.rating || reviewForm.rating < 1) {
      setReviewError('Please select a rating (1 to 5 stars).');
      return;
    }

    try {
      const reviewData = {
        title: bookTitle,
        rating: parseInt(reviewForm.rating, 10),
        comment: reviewForm.comment
      };

      await reviewService.addReview(reviewData);
      setReviewForm({ rating: 0, comment: '' });

      const updatedResponse = await reviewService.getReviewsByBook(bookTitle);
      const updated = normalizeResponse(updatedResponse);
      setReviews(updated);

      if (typeof onReviewAdded === 'function') {
        onReviewAdded(updated);
      }
    } catch (error) {
      
      setReviewError('Failed to submit review. Try again later.');
    }
  };

  return (
    <div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-1 items-start mb-4">
        <div className="flex flex-col items-start">
          <p>Add a review</p>
          <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
            {[1,2,3,4,5].map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setRating(i)}
                onKeyDown={(e) => handleStarKey(e, i)}
                aria-pressed={reviewForm.rating === i}
                aria-label={`${i} star${i>1? 's':''}`}
                className={`p-1 focus:outline-none ${reviewForm.rating >= i ? 'text-amber-400' : 'text-gray-300'}`}
              >
                <i className={`bi ${reviewForm.rating >= i ? 'bi-star-fill' : 'bi-star'} text-xl`} />
              </button>
            ))}
          </div>
          <div className="text-xs text-red-600 mt-1">{reviewError}</div>
        </div>
        <div className='flex gap-3'>
           <input
          type="text"
          name="comment"
          placeholder="Write a quick review..."
          value={reviewForm.comment}
          onChange={handleChange}
          className="flex-1 px-3 py-2 border rounded-md text-sm"
        />

        <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 text-sm">
          Submit
        </button>
        </div>
       
      </form>


      <div className="space-y-3">
        {Array.isArray(reviews) && reviews.length > 0 ? (
          reviews.map((rev) => (
            <div key={rev.reviewId ?? rev.id ?? `${rev.userName}-${rev.rating}`} className="flex items-start gap-3 py-3 border-b last:border-b-0">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-semibold">
                  {rev.userName?.charAt(0) ?? 'U'}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-gray-800">{rev.userName}</div>
                  <div className="flex items-center gap-0.5" aria-hidden={`rating-${rev.reviewId ?? rev.id}`}>
                    {[1,2,3,4,5].map(i => (
                      <i
                        key={i}
                        className={`bi ${i <= (Number(rev.rating) || 0) ? 'bi-star-fill text-amber-400' : 'bi-star text-gray-300'} text-sm`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-700 mt-1">{rev.comment}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">No reviews yet for this book.</p>
        )}
      </div>
    </div>
  );
};

export default Review;