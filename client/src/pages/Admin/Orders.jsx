import { useState, useEffect } from 'react';
import axios from 'axios';

const Orders = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await axios.get('http://localhost:3000/api/orders/admin');
            setOrders(res.data);
        } catch (err) { console.error(err); }
    };

    const updateStatus = async (id, status, tracking) => {
        try {
            await axios.put(`http://localhost:3000/api/orders/${id}/status`, {
                status, tracking_number: tracking
            });
            fetchOrders();
        } catch (err) { alert('Update failed'); }
    };

    return (
        <div>
            <h1>Order Management</h1>
            <div style={{ marginTop: '2rem' }}>
                {orders.map(order => (
                    <div key={order.id} style={{ background: 'white', padding: '1.5rem', marginBottom: '1rem', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3>Order #{order.id} <span style={{ fontSize: '0.8rem', color: '#888' }}>({new Date(order.created_at).toLocaleString()})</span></h3>
                            <p>User ID: {order.user_id || 'Guest'}</p>
                            <p>Total: {order.total_price.toLocaleString()} KRW</p>
                            <p>Current Status: <strong>{order.status}</strong></p>
                            {order.tracking_number && <p>Tracking: {order.tracking_number}</p>}
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                            <select
                                value={order.status}
                                onChange={(e) => updateStatus(order.id, e.target.value, order.tracking_number)}
                                style={{ padding: '5px' }}
                            >
                                <option value="pending">Pending</option>
                                <option value="paid">Paid</option>
                                <option value="preparing">Preparing</option>
                                <option value="shipping">Shipping</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                            <input
                                placeholder="Tracking Number"
                                value={order.tracking_number || ''}
                                onBlur={(e) => updateStatus(order.id, order.status, e.target.value)}
                                style={{ padding: '5px' }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
