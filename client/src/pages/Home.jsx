import { useState, useEffect } from 'react';
import axios from 'axios';
import { useSearchParams, Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding-bottom: 4rem;
  animation: ${fadeIn} 0.8s ease-out;
`;

const HeroSection = styled.div`
  height: 500px;
  /* Orange-themed gradient overlay on the image */
  background-image: linear-gradient(rgba(255, 165, 0, 0.2), rgba(255, 140, 0, 0.4)), url('/image/Background.jpeg');
  background-size: cover;
  background-position: center;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  margin-bottom: 4rem;
  text-align: center;
  box-shadow: 0 20px 40px rgba(255, 165, 0, 0.15);
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 100px;
    background: linear-gradient(to top, rgba(255, 140, 0, 0.3), transparent);
  }
`;

const Title = styled.h1`
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 1rem;
  /* Specific request: Start Your Jeju Journey in Tangerine color */
  color: #FF8C00; 
  text-shadow: 2px 2px 4px rgba(255, 255, 255, 0.8);
  letter-spacing: -1px;
`;

const Subtitle = styled.p`
  font-size: 1.5rem;
  font-weight: 300;
  max-width: 600px;
  line-height: 1.6;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: #333;
  text-align: center;
  position: relative;
  
  &::after {
    content: '';
    display: block;
    width: 60px;
    height: 4px;
    background: #FFA500;
    margin: 1rem auto 0;
    border-radius: 2px;
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2.5rem;
  padding: 0 1rem;
`;

const ProductCard = styled(Link)`
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.12);
    
    img {
      transform: scale(1.05);
    }
  }
`;

const ImageWrapper = styled.div`
  height: 280px;
  overflow: hidden;
  position: relative;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
`;

const ProductInfo = styled.div`
  padding: 1.5rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const ProductName = styled.h3`
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
  color: #2c3e50;
`;

const ProductPrice = styled.div`
  color: #FFA500;
  font-weight: 700;
  font-size: 1.25rem;
  margin-top: auto;
`;

const CategoryTag = styled.span`
  background: #fff3e0;
  color: #ef6c00;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 0.8rem;
  width: fit-content;
`;

const staticProducts = [
  { id: 's1', name: 'Premium Han LaBong Box', price: 45000, image: 'Box.jpeg', category: 'Gift Set' },
  { id: 's2', name: 'Jeju Chocolate Set', price: 15000, image: 'Chocolate.jpeg', category: 'Dessert' },
  { id: 's3', name: 'Organic Tangerine Jam', price: 12000, image: 'Jam.jpeg', category: 'Food' },
  { id: 's4', name: '100% Tangerine Juice', price: 8000, image: 'Juice.jpeg', category: 'Beverage' }
];

const Home = () => {
  // Combine fetched products with static ones for demo if DB is empty
  const [products, setProducts] = useState(staticProducts);
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Use relative path due to proxy
        const res = await axios.get(`/api/products${query ? `?q=${query}` : ''}`);
        if (res.data && res.data.length > 0) {
          setProducts(res.data);
        } else if (!query) {
          // Fallback to static data only if no search query and no result from DB
          setProducts(staticProducts);
        } else {
          setProducts([]); // Search found nothing
        }
      } catch (err) {
        console.error("Failed to fetch products, showing static preview:", err);
        // Keep static products on error for visual verification
      }
    };
    fetchProducts();
  }, [query]);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return '';
    // Check if it's one of our static images or a DB path
    // Adjust logic if DB paths are different
    const cleanPath = imagePath.replace(/^Image[\\/]/, '').replace(/^image[\\/]/, '');
    return `/image/${cleanPath}`;
  };

  return (
    <Container>
      <HeroSection>
        <Title>Start Your Jeju Journey</Title>
        <Subtitle>
          Experience the premium taste of HallaBong, delivered directly from the pristine island of Jeju.
        </Subtitle>
      </HeroSection>

      <SectionTitle>
        {query ? `Search Results for "${query}"` : 'Premium Collection'}
      </SectionTitle>

      <ProductGrid>
        {products.map(product => (
          <ProductCard to={`/product/${product.id}`} key={product.id}>
            <ImageWrapper>
              <ProductImage src={getImageUrl(product.image)} alt={product.name} />
            </ImageWrapper>
            <ProductInfo>
              <CategoryTag>{product.category || 'Premium'}</CategoryTag>
              <ProductName>{product.name}</ProductName>
              <ProductPrice>{product.price.toLocaleString()} KRW</ProductPrice>
            </ProductInfo>
          </ProductCard>
        ))}
      </ProductGrid>
    </Container>
  );
};

export default Home;
