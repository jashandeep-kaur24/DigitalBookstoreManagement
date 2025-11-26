import bookService from '../services/Bookservice';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { toast, ToastContainer } from 'react-toastify';

export default function AddBook(){
  const navigate = useNavigate(); 
  const [form, setForm] = useState({
    Title: '',
    CategoryName: '',
    Price: '',
    AuthorName: '',
    StockQuantity: 0
  });
  const [saving, setSaving] = useState(false);

  const setVal = (k,v)=> setForm(prev=>({...prev,[k]:v}));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const bookData = { 
        Title: form.Title,
        CategoryName: form.CategoryName,
        AuthorName: form.AuthorName,
        Price: parseFloat(form.Price),
        StockQuantity: parseInt(form.StockQuantity)
    };
    
    try {
      await bookService.createBook(bookData); 

      
toast.success("Book added successfully!");
setTimeout(() => navigate('/admin/dashboard/manage-books'), 1500)

      
    } catch (error) {
      console.error("Error adding book:", error);
      let errorMessage = "Error adding book: Unknown issue.";
      
      if (error.response) {
          const status = error.response.status;
          errorMessage = `Error (${status}): ${error.response.data?.title || error.message}`;
      }
      toast.error(errorMessage);
    } finally {
      setSaving(false);
    }
  };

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
                  <h5 className="p-2 text-center text-[#177870]">Add New Book</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="vstack gap-3">
            <div>
              <label className="form-label">Title</label>
              <input className="form-control" placeholder="Enter book title"
                     value={form.Title} onChange={(e)=>setVal('Title', e.target.value)} required/>
            </div>
            
            <div>
                <label className="form-label">Category</label>
                <input className="form-control" placeholder="Enter Category"
                     value={form.CategoryName} onChange={(e) => setVal('CategoryName', e.target.value)} required />
            </div>
            
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Price</label>
                <input className="form-control" type="number" min="0" step="0.01" placeholder="Price"
                       value={form.Price} onChange={(e)=>setVal('Price', e.target.value)} required/>
              </div>
            </div>
            
            <div>
                <label className="form-label">Author Name</label>
                <input className="form-control" placeholder="Enter author name"
                     value={form.AuthorName} onChange={(e) => setVal('AuthorName', e.target.value)} required />
            </div>

            <div>
                <label className="form-label">Stock Quantity</label>
                <input className="form-control" type="number" min="0"
                     value={form.StockQuantity} onChange={(e) => setVal('StockQuantity', e.target.value)} required />
            </div>

                          <button className="bg-[#177870] text-white p-2 font-semibold" type="submit" disabled={saving}>
              {saving ? 'Adding...' : 'Add Book'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}