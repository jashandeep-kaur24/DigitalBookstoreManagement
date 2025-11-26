import { Link, useLocation } from 'react-router-dom';
export default function Sidebar(){
  const loc = useLocation();
  const isActive = (path) => loc.pathname.startsWith(path);
  return (
    <div className="sidebar d-flex flex-column align-items-center pt-3">
      <Link className="nav-link" to="/admin/dashboard" title="Dashboard">
        <i className="bi bi-box2-heart fs-4"></i>
      </Link>
    </div>
  );
}
