import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="nav-links">
      <Link to="/dashboard" className={isActive('/dashboard')}>
        Dashboard
      </Link>
      <Link to="/filter" className={isActive('/filter')}>
        Categories
      </Link>
      <Link to="/dogdisplay" className={isActive('/dogdisplay')}>
        Adoption
      </Link>
      <Link to="/login" className={isActive('/login')}>
        Login
      </Link>
      <Link to="/form" className={isActive('/form')}>
        Form
      </Link>
      <Link to="/invoice" className={isActive('/invoice')}>
        Invoice
      </Link>
    </nav>
  );
};

export default Navbar;


