import { Link, Outlet, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { LayoutDashboard, Package, ShoppingBag, Users, LogOut } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f4f6f8;
`;

const Sidebar = styled.div`
  width: 250px;
  background: white;
  border-right: 1px solid #e9ecef;
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100vh;
`;

const Logo = styled.div`
  padding: 2rem;
  font-size: 1.5rem;
  font-weight: 800;
  color: #FFA500;
  border-bottom: 1px solid #f0f0f0;
`;

const Menu = styled.div`
  flex: 1;
  padding: 1rem;
`;

const MenuItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1rem;
  color: ${props => props.$active ? '#FFA500' : '#495057'};
  background: ${props => props.$active ? '#fff3e0' : 'transparent'};
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  margin-bottom: 0.5rem;
  transition: all 0.2s;

  &:hover {
    background: #fff3e0;
    color: #FFA500;
  }
`;

const Content = styled.div`
  margin-left: 250px;
  flex: 1;
  padding: 2rem;
`;

const AdminLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await axios.post('http://localhost:3000/api/auth/logout');
        navigate('/');
    };

    return (
        <Container>
            <Sidebar>
                <Logo>Admin Panel</Logo>
                <Menu>
                    <MenuItem to="/admin" $active={location.pathname === '/admin'}>
                        <LayoutDashboard size={20} /> Dashboard
                    </MenuItem>
                    <MenuItem to="/admin/products" $active={location.pathname.includes('products')}>
                        <Package size={20} /> Products
                    </MenuItem>
                    <MenuItem to="/admin/orders" $active={location.pathname.includes('orders')}>
                        <ShoppingBag size={20} /> Orders
                    </MenuItem>
                    <MenuItem to="/admin/users" $active={location.pathname.includes('users')}>
                        <Users size={20} /> Users
                    </MenuItem>
                </Menu>
                <div style={{ padding: '1rem' }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.8rem',
                            border: '1px solid #eee',
                            borderRadius: '8px',
                            background: 'white',
                            color: '#666',
                            cursor: 'pointer'
                        }}
                    >
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </Sidebar>
            <Content>
                <Outlet />
            </Content>
        </Container>
    );
};

export default AdminLayout;
