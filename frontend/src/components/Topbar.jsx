import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 

 
import { useState } from 'react';

export default function Topbar(){
 
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false); 


  
    const getUserDisplayName = () => {
      
        return user?.email || user?.username || 'Admin';
    }

    
    const toggleDropdown = () => {
        setIsOpen(prev => !prev);
    };

   
    const handleLogout = () => {
       
        logout(); 
        
        
        navigate('/login'); 
    };

    return (
        <div className="topbar d-flex align-items-center justify-content-between px-3 py-2 border-bottom shadow-sm bg-white">
            <div className="d-flex align-items-center gap-3">
                <div className="ps-2">
                    <h5 className="mb-0">Dashboard</h5>
                    <small className="text-muted">Book Store Inventory</small>
                </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              
                <Link to="/admin/dashboard/manage-books" className="btn btn-outline-secondary d-none d-md-block ">
                    <i className="bi bi-pencil-square me-1"></i> Manage Books
                </Link>
                <Link to="/admin/dashboard/add-book" className="inline-flex items-center bg-[#177870] text-white px-4 py-2 rounded-md hover:bg-[#177870] transition text-decoration-none">
                    <i className="bi bi-plus-lg me-1"></i> Add New Book
                </Link>

       
                <div className={`dropdown ${isOpen ? 'show' : ''}`} style={{cursor: 'pointer'}}>
                    
               
                    <div 
                        className="d-flex align-items-center dropdown-toggle" 
                        id="userDropdown" 
                        aria-expanded={isOpen}
                        onClick={toggleDropdown}
                    >
                        <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" 
                             className="rounded-circle me-2" 
                             alt="avatar" 
                             width="36" 
                             height="36"
                        />
                        <div className="d-none d-sm-block"> 
                           
                            <div className="fw-semibold">{getUserDisplayName()}</div>
                            <small className="text-muted">Administrator</small>
                        </div>
                    </div>
                    
                
                    <ul className={`dropdown-menu dropdown-menu-end ${isOpen ? 'show' : ''}`} aria-labelledby="userDropdown">
                        <li className="dropdown-header">
                            {getUserDisplayName()}
                            <div className="text-muted small">Administrator</div>
                        </li>
                        <li><hr className="dropdown-divider"/></li>
                        <li>
                           
                            <button className="dropdown-item text-danger" onClick={handleLogout}>
                                <i className="bi bi-box-arrow-right me-2"></i> 
                                Logout
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}