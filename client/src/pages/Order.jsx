import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 800px;
  margin: 2rem auto;
`;

const Order = () => {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);
    const [user, setUser] = useState(null);
    const [isComplete, setIsComplete] = useState(false);
    const [formData, setFormData] = useState({
        name: '', phone: '', address: '', guest_password: ''
    });

    useEffect(() => {
        setCart(JSON.parse(localStorage.getItem('cart') || '[]'));

        axios.get('/api/auth/me')
            .then(res => {
                setUser(res.data.user);
            })
            .catch(() => setUser(null));
    }, []);

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const orderData = {
            user_id: user ? user.id : null,
            guest_password: user ? null : formData.guest_password,
            guest_info: user ? null : { name: formData.name, phone: formData.phone, address: formData.address },
            items: cart.map(item => ({ product_id: item.id, quantity: item.quantity, price: item.price })),
            total_price: total
        };

        try {
            await axios.post('/api/orders', orderData);
            setIsComplete(true);
            localStorage.removeItem('cart');
            // Redirect after 3 seconds
            setTimeout(() => {
                navigate(user ? '/mypage' : '/');
            }, 3000);
        } catch (err) {
            alert('Order failed');
            console.error(err);
        }
    };

    if (isComplete) return (
        <Container style={{ textAlign: 'center', padding: '4rem 2rem', background: '#fff', borderRadius: '24px' }}>
            <h1 style={{ color: '#FFA500', marginBottom: '1rem' }}>Payment Complete!</h1>
            <p style={{ fontSize: '1.2rem', color: '#555' }}>
                {user ? `Thank you for your order, ${user.name}!` : 'Thank you for your order!'}
            </p>
            <p style={{ marginTop: '2rem', color: '#888' }}>Redirecting to home...</p>
        </Container>
    );

    if (cart.length === 0) return (
        <Container style={{ textAlign: 'center', padding: '4rem' }}>
            <h2>Cart is empty</h2>
        </Container>
    );

    return (
        <Container>
            <h1>Checkout</h1>
            <div style={{ margin: '2rem 0', padding: '1rem', background: '#fff', borderRadius: '8px' }}>
                <h3>Order Summary</h3>
                <p>Total Items: {cart.length}</p>
                <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>Total Amount: {total.toLocaleString()} KRW</p>
            </div>

            <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '2rem', borderRadius: '12px' }}>
                <h3>Shipping Information</h3>
                {!user ? (
                    <>
                        <p style={{ marginBottom: '1rem', color: '#666' }}>Ordering as Guest</p>
                        <input className="input-field" placeholder="Recipient Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                        <input className="input-field" placeholder="Phone Number" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} required />
                        <input className="input-field" placeholder="Shipping Address" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} required />
                        <input className="input-field" type="password" placeholder="Order Password (for guest lookup)" value={formData.guest_password} onChange={e => setFormData({ ...formData, guest_password: e.target.value })} required />
                    </>
                ) : (
                    <div style={{ padding: '1rem', background: '#f9f9f9', borderRadius: '8px', marginBottom: '1rem' }}>
                        <p style={{ marginBottom: '0.5rem' }}><strong>Recipient:</strong> {user.name}</p>
                        <p style={{ marginBottom: '0.5rem' }}><strong>Phone:</strong> {user.phone || 'N/A'}</p>
                        <p><strong>Address:</strong> {user.address || 'Please update address in My Page'}</p>
                    </div>
                )}

                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem', fontSize: '1.1rem' }}>
                    Pay {total.toLocaleString()} KRW
                </button>
            </form>
        </Container>
    );
};

export default Order;
