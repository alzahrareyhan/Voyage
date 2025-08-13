import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const AboutAsAtas = () => {
  return (
    <div className='AboutAsAtas'>
      <Container className='text-white text-left bold '>
        <Row>
          <Col>
            <div style={{ fontWeight: 'bold', fontSize: '4rem', marginLeft: '30px' }}>VOYAGE</div>
            <div style={{ fontWeight: 'bold', fontSize: '2rem', marginLeft: '39px' }}>------</div>
            <div style={{ fontWeight: 'normal', fontSize: '2rem', marginLeft: '35px'  }}>Voyage is the best bus service providers by giving </div>
            <div style={{ fontWeight: 'normal', fontSize: '2rem', marginLeft: '37px'  }}> you easier access of its routes and schedules so</div>
            <div style={{ fontWeight: 'normal', fontSize: '2rem', marginLeft: '37px'  }}> that you can get amazing experience.</div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AboutAsAtas;
