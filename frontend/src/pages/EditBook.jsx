import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import bookService from '../services/Bookservice';
import { toast, ToastContainer } from 'react-toastify';

export default function EditBook(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);     
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true); 
      setError(null);
      try {
        const response = await bookService.getBookById(id);
        const bookData = response.data.$values ? response.data.$values[0] : response.data;

        setForm({
          Title: bookData.title || '',
          AuthorName: bookData.authorName || '',
          CategoryName: bookData.categoryName || '',
          Price: String(bookData.price || 0),
          StockQuantity: String(bookData.stockQuantity || 0)
        });
      } catch (e) {
        console.error("Fetch Error:", e);
        setError(`Could not load book: ${e.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const setVal = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      Title: form.Title,
      AuthorName: form.AuthorName,
      CategoryName: form.CategoryName,
      Price: parseFloat(form.Price),
      StockQuantity: parseInt(form.StockQuantity)
    };
    
    try {
        await bookService.updateBook(id, payload);

        toast.success('Book updated successfully.');
        setTimeout(() => navigate('/admin/dashboard/manage-books'), 700);
      
    } catch (error) {
        console.error("Error updating book:", error);
        let errorMessage = 'Update failed: Unknown error.';
        if (error.response) {
          const status = error.response.status;
          errorMessage = `Update failed (${status}): ${error.response.data?.title || error.message}`;
        } else if (error.message) {
          errorMessage = `Update failed: ${error.message}`;
        }
        toast.error(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center mt-5">Loading book details...</div>;
  if (error) return <div className="alert alert-danger mt-5">Error: {error}</div>;
  if (!form) return <div className="text-center mt-5">Book data not available.</div>;

  return (
    <div className="container-fluid">
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        containerStyle={{ top: 12 }}
      />
      <div className="card shadow-sm mx-auto" style={{maxWidth:500}}>
        <div className="card-header bg-white">
                  <h5 className="p-2 text-center text-[#177870]">Update Book (ID: {id})</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="vstack gap-3">
            <div>
              <label className="form-label">Title</label>
              <input className="form-control" value={form.Title} onChange={(e)=>setVal('Title', e.target.value)}required/>
            </div>

            <div>
              <label className="form-label">Author Name</label>
              <input className="form-control" value={form.AuthorName} onChange={(e)=>setVal('AuthorName', e.target.value)} required/>
            </div>
            
            <div>
              <label className="form-label">Category</label>
              <input 
                className="form-control" 
                type="text"
                value={form.CategoryName} 
                onChange={(e)=>setVal('CategoryName', e.target.value)} 
                required
              />
            </div>

            <div>
              <label className="form-label">Price</label>
              <input className="form-control" type="number" min="0" step="0.01"
                      value={form.Price} onChange={(e)=>setVal('Price', e.target.value)} required/>
            </div>

            <div>
              <label className="form-label">Stock Quantity</label>
              <input className="form-control" type="number" min="0" 
                      value={form.StockQuantity} onChange={(e)=>setVal('StockQuantity', e.target.value)} required/>
            </div>

                      <button className="bg-[#177870] text-white p-2 font-semibold" disabled={saving} type="submit">
              {saving ? 'Updating...' : 'Update Book'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}