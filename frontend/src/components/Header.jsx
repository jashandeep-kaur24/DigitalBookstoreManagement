import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {

  const handleLogout = () => {
    logout();
    navigate('/login');
  }
  
  const { isAuthenticated, logout } = useAuth();
  return(
        
  <Navbar expand="lg" className="bg-mainCyan navbar-dark" >
      <Container>
        <Navbar.Brand href="#home" className='font-bold'>BookStore</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#testimonials">Testimonials</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
            {!isAuthenticated ? (
                    <Link
                        to='/login'
                        className="btn custom-button ms-lg-3 mt-3 mt-lg-0">
                        Login
                    </Link>
                ) : (
                  <div>
                    <Link
                        to='/books'
                        className="btn custom-button ms-lg-3 mt-3 mt-lg-0">
                        Browse Books
                    </Link>
                    <Link
                        onClick={handleLogout}
                        className="btn custom-button ms-lg-3 mt-3 mt-lg-0">
                        Sign Out
                    </Link>
                    </div>
                    
                )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
        );
      };

export default Header;