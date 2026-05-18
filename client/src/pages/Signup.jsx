import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 400px;
  margin: 4rem auto;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
`;

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        name: '',
        email: '',
        phone: '',
        address: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:3000/api/auth/register', formData);
            alert('Registration Successful!');
            navigate('/login');
        } catch (err) {
            alert('Registration failed: ' + (err.response?.data?.message || err.message));
        }
    };

    return (
        <Container>
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Join Han LaBong</h2>
            <form onSubmit={handleSubmit}>
                <input className="input-field" name="username" placeholder="Username (ID)" onChange={handleChange} required />
                <input className="input-field" name="password" type="password" placeholder="Password" onChange={handleChange} required />
                <input className="input-field" name="name" placeholder="Full Name" onChange={handleChange} required />
                <input className="input-field" name="email" type="email" placeholder="Email" onChange={handleChange} />
                <input className="input-field" name="phone" placeholder="Phone Number" onChange={handleChange} />
                <input className="input-field" name="address" placeholder="Address" onChange={handleChange} />
                <button type="submit" className="btn-primary" style={{ width: '100%' }}>Sign Up</button>
            </form>
        </Container>
    );
};

export default Signup;
