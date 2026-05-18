import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const CartTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 2rem;

  th {
    text-align: left;
    padding: 1rem;
    border-bottom: 2px solid #ddd;
  }

  td {
    padding: 1rem;
    border-bottom: 1px solid #eee;
  }
`;

const Cart = () => {
    const [cart, setCart] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
    }, []);

    const updateQuantity = (id, delta) => {
        const newCart = cart.map(item => {
            if (item.id === id) {
                return { ...item, quantity: Math.max(1, item.quantity + delta) };
            }
            return item;
        });
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
    };

    const removeItem = (id) => {
        const newCart = cart.filter(item => item.id !== id);
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
    };

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal >= 70000 ? 0 : 3000;
    const total = subtotal + deliveryFee;

    const getImageUrl = (imagePath) => {
        if (!imagePath) return '';
        const cleanPath = imagePath.replace(/^Image[\\/]/, '').replace(/^image[\\/]/, '');
        return `/image/${cleanPath}`;
    };

    if (cart.length === 0) return (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
            <h2>Cart is empty</h2>
            <Link to="/" style={{ color: 'var(--primary-color)', marginTop: '1rem', display: 'block' }}>Go Shopping</Link>
        </div>
    );

    return (
        <div>
            <h1>Shopping Cart</h1>
            <CartTable>
                <thead>
                    <tr>
                        <th style={{ width: '50%' }}>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map(item => (
                        <tr key={item.id}>
                            <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <img
                                        src={getImageUrl(item.image)}
                                        alt={item.name}
                                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                                    />
                                    <span style={{ fontWeight: 500 }}>{item.name}</span>
                                </div>
                            </td>
                            <td>{item.price.toLocaleString()}</td>
                            <td>
                                <button onClick={() => updateQuantity(item.id, -1)} style={{ padding: '4px 8px' }}>-</button>
                                <span style={{ margin: '0 1rem' }}>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, 1)} style={{ padding: '4px 8px' }}>+</button>
                            </td>
                            <td>{(item.price * item.quantity).toLocaleString()}</td>
                            <td>
                                <button onClick={() => removeItem(item.id)} style={{ background: '#ff4444', color: 'white' }}>Remove</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </CartTable>

            <div style={{
                marginTop: '2rem',
                background: '#f9f9f9',
                padding: '2rem',
                borderRadius: '16px',
                alignSelf: 'flex-end',
                marginLeft: 'auto',
                maxWidth: '400px'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span>Subtotal</span>
                    <span>{subtotal.toLocaleString()} KRW</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span>Delivery Fee</span>
                    <span>{deliveryFee === 0 ? 'Free' : `${deliveryFee.toLocaleString()} KRW`}</span>
                </div>
                <div style={{

                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '1.5rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid #ddd',
                    fontWeight: 800,
                    fontSize: '1.2rem',
                    color: 'var(--text-color)'
                }}>
                    <span>Total</span>
                    <span style={{ color: 'var(--primary-color)' }}>{total.toLocaleString()} KRW</span>
                </div>
                <button className="btn-primary" style={{ width: '100%' }} onClick={() => navigate('/order')}>Proceed to Checkout</button>
            </div>
        </div>
    );
};

export default Cart;
