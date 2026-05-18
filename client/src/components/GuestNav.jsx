import { Link } from 'react-router-dom';

const GuestNav = () => {
    return (
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Link to="/login" style={{
                textDecoration: 'none',
                color: '#666',
                fontWeight: '500',
                fontSize: '0.95rem',
                transition: 'color 0.2s'
            }}>
                Login
            </Link>
            <Link to="/signup" style={{
                textDecoration: 'none',
                color: 'white',
                background: '#FFA500',
                padding: '0.5rem 1.2rem',
                borderRadius: '50px',
                fontWeight: 'bold',
                fontSize: '0.95rem',
                boxShadow: '0 2px 4px rgba(255, 165, 0, 0.2)',
                transition: 'background 0.2s'
            }}>
                Sign Up
            </Link>
        </div>
    );
};

export default GuestNav;
