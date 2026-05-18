import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingCart, Search, User, LogOut } from 'lucide-react';
import styled from 'styled-components';
import LoggedInNav from './LoggedInNav';
import GuestNav from './GuestNav';

const Nav = styled.nav`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 1rem 2rem;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: all 0.3s ease;
`;

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: 800;
  color: #FFA500;
  text-decoration: none;
  letter-spacing: -0.5px;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    color: #FF8C00;
  }
`;

const SearchBar = styled.form`
  display: flex;
  align-items: center;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 50px;
  padding: 0.6rem 1.2rem;
  width: 400px;
  transition: all 0.3s;

  &:focus-within {
    box-shadow: 0 0 0 3px rgba(255, 165, 0, 0.1);
    border-color: #FFA500;
  }

  input {
    border: none;
    background: transparent;
    outline: none;
    flex: 1;
    margin-left: 0.8rem;
    font-size: 0.95rem;
    color: #495057;

    &::placeholder {
      color: #adb5bd;
    }
  }
`;

const Menu = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;

  a, button {
    color: #495057;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.95rem;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    font-family: inherit;
  }
  
  a:hover, button:hover {
    color: #FFA500;
  }
`;

const Header = () => {
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check session
    const checkAuth = async () => {
      try {
        // Use relative path due to proxy
        const res = await axios.get('/api/auth/me');
        setUser(res.data.user);
      } catch (e) {
        setUser(null);
      }
    };
    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout');
      setUser(null);
      navigate('/');
    } catch (e) {
      console.error(e);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/?q=${search}`);
  };

  return (
    <Nav>
      <Logo to="/">Han LaBong</Logo>

      <SearchBar onSubmit={handleSearch}>
        <Search size={18} color="#adb5bd" />
        <input
          type="text"
          placeholder="Search for premium mandarins..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </SearchBar>

      <Menu>
        {user ? (
          <LoggedInNav user={user} setUser={setUser} />
        ) : (
          <GuestNav />
        )
        }
        <Link to="/cart">
          <ShoppingCart size={20} /> Cart
        </Link>
      </Menu >
    </Nav >
  );
};

export default Header;
