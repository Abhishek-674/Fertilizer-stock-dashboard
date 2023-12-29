import React from 'react';
import './navbar.css';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Nav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = localStorage.getItem('user');

  const logout = () => {
    localStorage.clear();
    navigate('/product_list');
  };

  return (
    <div className='navbar-div'>
      {auth ? (
        <ul className='navbar'>
          <li className={location.pathname === '/' ? 'active' : ''}>
            <Link to="/">Home</Link>
          </li>
          <li className={location.pathname === '/product_list' ? 'active' : ''}>
            <Link to="/product_list">Products/Stock</Link>
          </li>
          <li className={location.pathname === '/add' ? 'active' : ''}>
            <Link to="/add">Add Product</Link>
          </li>
          <li className={location.pathname === '/sell-details' ? 'active' : ''}>
            <Link to="/sell-details">Sell_details</Link>
          </li>
          {/* <li className={location.pathname === '/profile' ? 'active' : ''}>
            <Link to="/profile">Profile</Link>
          </li> */}
          <li id='logout' className={location.pathname === '/login' ? 'active' : ''}>
            <Link onClick={logout} to="/login">
              Logout <span>({JSON.parse(auth).name})</span>
            </Link>
          </li>
        </ul>
      ) : (
        <ul className='navbar navbar1'>
          <li id='login' className={location.pathname === '/login' ? 'active' : ''}>
            <Link to="/login">Login</Link>
          </li>
          <li id='signup' className={location.pathname === '/sign_up' ? 'active' : ''}>
            <Link to="/sign_up">Sign_up</Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default Nav;
