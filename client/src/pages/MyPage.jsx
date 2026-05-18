import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 800px;
  margin: 2rem auto;
`;

const Section = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
`;

const OrderCard = styled.div`
  background: white;
  padding: 1.5rem;
  margin-bottom: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
`;

const InputGroup = styled.div`
    margin-bottom: 1rem;
    label { display: block; margin-bottom: 0.5rem; color: #666; }
    input { width: 100%; padding: 0.8rem; border: 1px solid #ddd; border-radius: 8px; }
`;

const Button = styled.button`
    background: #FFA500;
    color: white;
    border: none;
    padding: 0.8rem 1.5rem;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
    &:hover { background: #FF8C00; }
`;

const MyPage = () => {
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:3000/api/auth/me')
            .then(res => {
                setUser(res.data.user);
                setFormData(res.data.user);
                fetchOrders();
            })
            .catch(() => navigate('/login'));
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await axios.get('http://localhost:3000/api/orders/my');
            setOrders(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.put('http://localhost:3000/api/auth/update', formData);
            setUser(res.data.user);
            setIsEditing(false);
            alert('Profile updated successfully!');
        } catch (err) {
            alert('Failed to update profile');
        }
    };

    if (!user) return <div>Loading...</div>;

    return (
        <Container>
            <h1 style={{ color: '#FFA500', marginBottom: '1.5rem' }}>My Page</h1>

            <Section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h3 style={{ margin: 0 }}>Profile Information</h3>
                    <Button onClick={() => setIsEditing(!isEditing)} style={{ background: isEditing ? '#666' : '#FFA500' }}>
                        {isEditing ? 'Cancel' : 'Edit Info'}
                    </Button>
                </div>

                {isEditing ? (
                    <form onSubmit={handleUpdate}>
                        <InputGroup>
                            <label>Name</label>
                            <input value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                        </InputGroup>
                        <InputGroup>
                            <label>Email</label>
                            <input value={formData.email || ''} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                        </InputGroup>
                        <InputGroup>
                            <label>Phone</label>
                            <input value={formData.phone || ''} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                        </InputGroup>
                        <InputGroup>
                            <label>Address</label>
                            <input value={formData.address || ''} onChange={e => setFormData({ ...formData, address: e.target.value })} />
                        </InputGroup>
                        <Button type="submit">Save Changes</Button>
                    </form>
                ) : (
                    <div style={{ lineHeight: '1.8', color: '#444' }}>
                        <p><strong>Name:</strong> {user.name}</p>
                        <p><strong>ID:</strong> {user.username}</p>
                        <p><strong>Email:</strong> {user.email || 'Not set'}</p>
                        <p><strong>Phone:</strong> {user.phone || 'Not set'}</p>
                        <p><strong>Address:</strong> {user.address || 'Not set'}</p>
                    </div>
                )}
            </Section>

            <h2 style={{ marginBottom: '1rem', color: '#333' }}>Order History</h2>
            {orders.length === 0 ? <p>No orders yet.</p> : (
                orders.map(order => (
                    <OrderCard key={order.id}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: 'bold' }}>Order #{order.id}</span>
                            <span style={{
                                fontWeight: 'bold',
                                color: order.status === 'delivered' ? 'green' : '#FFA500',
                                background: order.status === 'delivered' ? '#e8f5e9' : '#fff3e0',
                                padding: '2px 8px',
                                borderRadius: '12px',
                                fontSize: '0.85rem'
                            }}>
                                {order.status.toUpperCase()}
                            </span>
                        </div>
                        <div style={{ color: '#666', fontSize: '0.9rem' }}>
                            <p>Date: {new Date(order.created_at).toLocaleDateString()}</p>
                            <p>Total: <strong>{order.total_price.toLocaleString()} KRW</strong></p>
                        </div>
                    </OrderCard>
                ))
            )}
        </Container>
    );
};

export default MyPage;
