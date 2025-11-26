import { useEffect, useState } from 'react';
import bookService from '../services/Bookservice';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export default function ManageBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAll, setShowAll] = useState(false); // ✅ NEW STATE

  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await bookService.getBooks();
        const bookArray = response.data.$values || response.data;
        setBooks(bookArray);
      } catch (e) {
        console.error(e);
        setError("Failed to load books.");
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    toast.info(
      <div>
        <p>Delete this book?</p>
        <div className="flex gap-2 mt-2">
          <button
            onClick={async () => {
              try {
                await bookService.deleteBook(id);
                setBooks(prev => prev.filter(b => b.bookId !== id));
                toast.dismiss();
                toast.success("Book deleted successfully!");
              } catch (error) {
                console.error("Full Axios Error Object on Delete:", error);
                let errorMessage = 'Error deleting book: Unknown error.';

                if (error.response) {
                  const status = error.response.status;
                  const data = error.response.data;

                  if (status === 403) {
                    errorMessage = "Deletion failed: 403 Forbidden. Are you sure your Admin role is correct?";
                  } else if (status === 404) {
                    errorMessage = `Deletion failed: Book ID ${id} not found.`;
                  } else if (data && data.title) {
                    errorMessage = `Deletion failed (${status}): ${data.title}`;
                  } else {
                    errorMessage = `Deletion failed with status: ${status}`;
                  }
                }
                toast.dismiss();
                toast.error(errorMessage);
              }
            }}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss()}
            className="bg-gray-400 text-white px-3 py-1 rounded"
          >
            No
          </button>
        </div>
      </div>,
      { autoClose: false }
    );
  };

  if (loading) return <p>Loading books...</p>;
  if (error) return <p className="text-danger">{error}</p>;
  if (books.length === 0) return <p>No books found.</p>;

  // ✅ Show only first 10 books if showAll is false
  const displayedBooks = showAll ? books : books.slice(0, 10);

  return (
    <div className="container-fluid">
      <ToastContainer position="top-center" autoClose={3000} />
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">All Books</h5>
        <button
          className="btn btn-light"
          onClick={() => setShowAll(true)}
          disabled={books.length <= 10 || showAll} // ✅ Disable if less than 10 or already showing all
        >
          See All
        </button>
      </div>

      <div className="card shadow-sm">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>BOOK TITLE</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {displayedBooks.map((b, idx) => (
                <tr key={b.bookId}>
                  <td>{idx + 1}</td>
                  <td>{b.title}</td>
                  <td className="text-capitalize">{b.categoryName}</td>
                  <td>₹{b.price}</td>
                  <td>
                    <button
                      onClick={() => navigate(`/admin/dashboard/edit-book/${b.bookId}`)}
                      className="btn btn-sm btn-warning ms-2"
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger ms-2"
                      onClick={() => handleDelete(b.bookId)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}