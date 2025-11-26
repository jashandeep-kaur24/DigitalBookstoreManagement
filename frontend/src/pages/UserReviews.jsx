// src/pages/UserReviews.jsx
import { useEffect, useState, useCallback } from "react";
import bookService from "../services/Bookservice";
import ReviewService from "../services/Reviewservice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const user = localStorage.getItem("user");
const userId = user ? JSON.parse(user).userId : null;

function useConfirmToast() {
  const confirm = useCallback((message, { autoClose = false } = {}) => {
    return new Promise((resolve) => {
      const id = toast(
        ({ closeToast }) => (
          <div>
            <div className="mb-2">{message}</div>
            <div className="d-flex gap-2">
              <button
                className="btn btn-danger btn-sm"
                onClick={() => {
                  resolve(true);
                  closeToast();
                }}
              >
                Yes, delete
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  resolve(false);
                  closeToast();
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        ),
        {
          type: "warning",
          autoClose,
          closeOnClick: false,
        }
      );
    });
  }, []);

  return { confirm };
}

export default function UserReviews() {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null); 
  const [bookNames, setBookNames] = useState({});
  const [deletingIds, setDeletingIds] = useState(new Set());

  const { confirm } = useConfirmToast();

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        const resp = await ReviewService.getReviewsByUser(userId);
        const list = Array.isArray(resp?.data?.$values)
          ? resp.data.$values
          : Array.isArray(resp?.data)
          ? resp.data
          : [];

        const normalized = list.map((r) => ({
          ...r,
          reviewId: r.reviewId ?? r.id,
        }));

        const bookIds = [...new Set(normalized.map((r) => r.bookId))];
        const bookDetails = await Promise.all(
          bookIds.map((id) =>
            bookService
              .getBookById(id)
              .then((res) => ({ id, name: res?.data?.title ?? "Unknown Book" }))
              .catch(() => ({ id, name: "Unknown Book" }))
          )
        );

        const bookNamesMap = {};
        bookDetails.forEach((b) => {
          bookNamesMap[b.id] = b.name;
        });

        setBookNames(bookNamesMap);
        setReviews(normalized);
        setError(null);
      } catch (e) {
        console.error("Error fetching reviews:", e);
        setError("Failed to load reviews. Please try again.");
        toast.error("Failed to load reviews. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };
    if (!userId) {
      toast.warning("No user found. Please sign in again.");
      setIsLoading(false);
      return;
    }
    load();
  }, [userId]);

  const handleDelete = async (reviewId) => {
    const ok = await confirm("Delete this review? This action cannot be undone.");
    if (!ok) {
      toast.info("Deletion cancelled.");
      return;
    }

    setDeletingIds((prev) => {
      const next = new Set(prev);
      next.add(reviewId);
      return next;
    });

    const deletingToastId = toast.loading("Deleting review…");

    try {
      await ReviewService.deleteReview(reviewId);

      setReviews((prev) => prev.filter((r) => r.reviewId !== reviewId));

      toast.update(deletingToastId, {
        render: "Review deleted successfully.",
        type: "success",
        isLoading: false,
        autoClose: 2500,
      });
    } catch (e) {
      console.error("Failed to delete review:", e);
      setError("Failed to delete the review. Please try again.");
      toast.update(deletingToastId, {
        render: "Failed to delete the review. Please try again.",
        type: "error",
        isLoading: false,
        autoClose: 3500,
      });
    } finally {
      setDeletingIds((prev) => {
        const next = new Set(prev);
        next.delete(reviewId);
        return next;
      });
    }
  };

  console.log("Reviews : ",reviews);
  return (
    <div className="container my-3">
      <ToastContainer
        position="top-right"
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
      />

      <h1 className="text-[#5a9994] mb-3 text-center ">Your Reviews</h1>

      {error && <div className="alert alert-danger">{error}</div>}

      {isLoading ? (
        <p>Loading...</p>
      ) : reviews.length === 0 ? (
        <p>No reviews found.</p>
      ) : (
        <div className="row">
          <div className="col-12 col-md-10 col-lg-8 col-xl-7 mx-auto">
            <div className="d-flex flex-column gap-3">
              {reviews.map((r) => {
                const displayName = bookNames?.[r.bookId] ?? "Loading Book...";
                const rounded = Math.round(
                  Math.min(5, Math.max(0, Number(r.rating) || 0))
                );
                const stars = "★".repeat(rounded) + "☆".repeat(5 - rounded);
                const isDeleting = deletingIds.has(r.reviewId);

                return (
                  <div
                    className="card shadow-sm"
                    key={r.reviewId ?? `${r.userId}-${r.bookId}-${r.createdAt ?? ""}`}
                  >
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <h6 className="card-subtitle mb-2 text-muted">
                            {displayName}
                          </h6>
                          <p className="card-text mb-2">
                            {r.comment ? r.comment : <em>No comment provided.</em>}
                          </p>
                          <div className="text-warning">
                            {stars}
                            <span className="text-muted ms-2">
                              ({r.rating} / 5)
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(r.reviewId)}
                          disabled={isDeleting}
                          aria-label="Delete review"
                          title="Delete review"
                        >
                          {isDeleting ? (
                            <>
                              <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                                aria-hidden="true"
                              ></span>
                              Deleting…
                            </>
                          ) : (
                            "Delete"
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
