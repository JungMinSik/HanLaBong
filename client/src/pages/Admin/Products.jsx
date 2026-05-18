import { useState, useEffect } from 'react';
import axios from 'axios';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState({ name: '', price: 0, category: '', stock: 0, description: '', image: '' });
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://localhost:3000/api/products');
            setProducts(res.data);
        } catch (err) { console.error(err); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // If image path is simple filename, let's prepend Image/ if not present?
            // Actually server just stores string.
            // Assume admin types relative path or filename that exists in server/Image
            if (isEditing) {
                await axios.put(`http://localhost:3000/api/products/${form.id}`, form);
            } else {
                await axios.post('http://localhost:3000/api/products', form);
            }
            setForm({ name: '', price: 0, category: '', stock: 0, description: '', image: '' });
            setIsEditing(false);
            fetchProducts();
        } catch (err) { alert('Operation failed'); }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete product?')) {
            await axios.delete(`http://localhost:3000/api/products/${id}`);
            fetchProducts();
        }
    };

    return (
        <div>
            <h1>Product Management</h1>
            <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', margin: '2rem 0', borderRadius: '12px' }}>
                <h3>{isEditing ? 'Edit Product' : 'Add New Product'}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <input className="input-field" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                    <input className="input-field" placeholder="Price" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
                    <input className="input-field" placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required />
                    <input className="input-field" placeholder="Stock" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required />
                    <input className="input-field" placeholder="Image Filename (e.g. Box.jpeg)" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} required />
                </div>
                <textarea className="input-field" placeholder="Description" rows="4" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                <button className="btn-primary">{isEditing ? 'Update' : 'Create'}</button>
                {isEditing && <button type="button" onClick={() => { setIsEditing(false); setForm({ name: '', price: 0, category: '', stock: 0, description: '', image: '' }) }} style={{ marginLeft: '1rem', background: '#ccc' }}>Cancel</button>}
            </form>

            <table style={{ width: '100%', background: 'white', borderRadius: '12px', padding: '1rem' }}>
                <thead>
                    <tr>
                        <th>ID</th><th>Name</th><th>Price</th><th>Stock</th><th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.price}</td>
                            <td>{p.stock}</td>
                            <td>
                                <button onClick={() => { setForm(p); setIsEditing(true); }}>Edit</button>
                                <button onClick={() => handleDelete(p.id)} style={{ color: 'red', marginLeft: '1rem', background: 'none' }}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Products;
