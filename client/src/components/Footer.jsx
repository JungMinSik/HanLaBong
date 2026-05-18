import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: #333;
  color: white;
  padding: 3rem 2rem;
  margin-top: 4rem;
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
`;

const Footer = () => {
    return (
        <FooterContainer>
            <Content>
                <div style={{ flex: 1 }}>
                    <h3 style={{ color: 'var(--primary-color)', fontWeight: 300, marginBottom: '1rem', fontSize: '1.5rem' }}>Han LaBong</h3>
                    <p style={{ opacity: 0.8, marginBottom: '2rem' }}>Only one perfect Hallabong delivered to you.</p>

                    {/* Delivery Plan Section */}
                    <div style={{
                        background: '#222',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        border: '1px solid #444',
                        maxWidth: '400px'
                    }}>
                        <h4 style={{ color: '#FFA500', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            Delivery Info
                        </h4>
                        <ul style={{ listStyle: 'none', fontSize: '0.9rem', color: '#ccc', lineHeight: '1.8' }}>
                            <li>• Basic Shipping: <strong>3,000 KRW</strong></li>
                            <li>• Free Shipping: Orders over <strong>70,000 KRW</strong></li>
                            <li>• Average Time: 2-3 Business Days</li>
                            <li>• Freshness Guaranteed within 24h of harvest</li>
                        </ul>
                    </div>
                </div>

                <div style={{ textAlign: 'right', opacity: 0.6, fontSize: '0.9rem', marginTop: 'auto' }}>
                    <p>&copy; 2026 Han LaBong. All rights reserved.</p>
                    <p>Jeju-do, Korea</p>
                    <p>Customer Service: 064-000-0000</p>
                </div>
            </Content>
        </FooterContainer>
    );
};

export default Footer;
