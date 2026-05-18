import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styled from 'styled-components';

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  margin-top: 2rem;
  padding: 2rem;
  background: white;
  border-radius: 24px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.05);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ImageContainer = styled.div`
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0,0,0,0.05);
  background: #fdfdfd;
  display: flex;
  align-items: center;
  justify-content: center;
  
  img {
    width: 100%;
    height: auto;
    max-height: 500px;
    object-fit: contain;
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 1.5rem;
  margin-bottom: 1.5rem;
`;

const Title = styled.h1`
  font-size: 2.2rem;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 700;
`;

const Price = styled.div`
  font-size: 1.8rem;
  color: var(--primary-color);
  font-weight: 800;
`;

const Section = styled.div`
  margin-bottom: 2rem;
`;

const SectionLabel = styled.h3`
  font-size: 1rem;
  color: #666;
  margin-bottom: 0.8rem;
  font-weight: 600;
`;

const OptionBox = styled.div`
  border: 2px solid var(--primary-color);
  background: var(--background-color);
  border-radius: 12px;
  padding: 1rem;
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const SelectedImage = styled.img`
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
`;

const Controls = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  
  input {
    width: 80px;
    padding: 12px;
    font-size: 1.1rem;
    border: 1px solid #ddd;
    border-radius: 8px;
    text-align: center;
    &:focus {
      outline: none;
      border-color: var(--primary-color);
    }
  }
`;

const TotalPrice = styled.div`
  background: #f9f9f9;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  
  .label { color: #555; }
  .amount { font-size: 1.5rem; color: #333; }
`;

const DeliveryNotice = styled.div`
  font-size: 0.9rem;
  color: #666;
  background: #f8f8f8;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  line-height: 1.5;

  strong {
    color: #333;
    display: block;
    margin-bottom: 0.2rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;

  button {
    flex: 1;
    padding: 1rem;
    border-radius: 12px;
    font-weight: 700;
    font-size: 1.1rem;
    cursor: pointer;
    transition: transform 0.2s;
    border: none;

    &:active {
      transform: scale(0.98);
    }
  }

  .cart-btn {
    background: white;
    border: 2px solid var(--primary-color);
    color: var(--primary-color);
    &:hover { background: var(--background-color); }
  }

  .buy-btn {
    background: var(--primary-color);
    color: white;
    box-shadow: 0 4px 12px rgba(255, 165, 0, 0.3);
    &:hover { background: var(--secondary-color); }
  }
`;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const addToCart = (goDirectly = false) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.quantity += parseInt(quantity);
    } else {
      cart.push({ ...product, quantity: parseInt(quantity) });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    if (goDirectly || window.confirm('Product added to cart. View cart now?')) {
      navigate('/cart');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found</div>;

  const imageUrl = `/image/${product.image.replace(/^Image[\\/]/, '').replace(/^image[\\/]/, '')}`;
  const total = product.price * quantity;
  const deliveryFee = total >= 70000 ? 0 : 3000;

  return (
    <Container>
      <ImageContainer>
        <img src={imageUrl} alt={product.name} />
      </ImageContainer>

      <Info>
        <Header>
          <Title>{product.name}</Title>
          <Price>{product.price.toLocaleString()} KRW</Price>
        </Header>

        <Section>
          <SectionLabel>Selected Option</SectionLabel>
          <OptionBox>
            <SelectedImage src={imageUrl} alt="selected" />
            <div>
              <div style={{ fontWeight: 600 }}>{product.name}</div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>{product.category}</div>
            </div>
          </OptionBox>
        </Section>

        <Section>
          <SectionLabel>Quantity</SectionLabel>
          <Controls>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            />
          </Controls>
        </Section>

        <DeliveryNotice>
          <strong>Delivery Information</strong>
          Basic shipping: 3,000 KRW<br />
          Free shipping on orders over 70,000 KRW
        </DeliveryNotice>

        <TotalPrice>
          <span className="label">Total Amount</span>
          <span className="amount">{total.toLocaleString()} KRW</span>
        </TotalPrice>

        <ButtonGroup>
          <button className="cart-btn" onClick={() => addToCart(false)}>Add to Cart</button>
          <button className="buy-btn" onClick={() => addToCart(true)}>Buy Now</button>
        </ButtonGroup>
      </Info>
    </Container>
  );
};

export default ProductDetail;
