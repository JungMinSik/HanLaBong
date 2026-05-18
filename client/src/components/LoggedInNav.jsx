import { Link, useNavigate } from 'react-router-dom';
import { User, LogOut } from 'lucide-react';
import axios from 'axios';

const LoggedInNav = ({ user, setUser }) => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await axios.post('http://localhost:3000/api/auth/logout');
            setUser(null);
            navigate('/');
        } catch (e) {
            console.error(e);
        }
    };

    const isRoot = user.username.toLowerCase() === 'root';

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            background: '#FFF3E0',
            padding: '0.5rem 1rem',
            borderRadius: '50px',
            border: '2px solid #FFA500', // Thicker border for visibility
            boxShadow: '0 4px 6px rgba(255, 165, 0, 0.1)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                    background: '#FFA500',
                    borderRadius: '50%',
                    padding: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <User size={18} color="white" />
                </div>

                {/* Specific Logic: Root -> Admin, User -> MyPage */}
                {isRoot ? (
                    <Link to="/admin" style={{ fontWeight: 'bold', color: '#e65100', textDecoration: 'none', fontSize: '1rem' }}>
                        Administrator
                    </Link>
                ) : (
                    <Link to="/mypage" style={{ fontWeight: 'bold', color: '#e65100', textDecoration: 'none', fontSize: '1rem' }}>
                        {user.name}님
                    </Link>
                )}
            </div>

            <div style={{ width: '1px', height: '20px', background: '#FFCC80' }}></div>

            <button
                onClick={handleLogout}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.85rem',
                    color: '#D84315',
                    background: 'transparent',
                    border: 'none',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                }}>
                <LogOut size={16} /> Logout
            </button>
        </div>
    );
};

export default LoggedInNav;
