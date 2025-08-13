import { Card } from 'react-bootstrap';

const About = () => {
    return (
        <div>
            <Card border="danger" style={{ width: '26rem', height: '14rem', backgroundColor: 'transparent' }} id='about-us'>
                <Card.Header></Card.Header>
                <Card.Body>
                    <Card.Title style={{ textAlign: 'center', color: 'white' }}>WHO ARE WE?</Card.Title>
                    <Card.Text style={{ textAlign: 'center', color: 'white' }}>
                        Voyages is the best bus service providers by giving you easier access of its routes and schedules so that you can get amazing experience.
                        <br />
                        <button style={{ marginTop: '10px' }}>LEARN MORE</button> 
                        <button style={{ marginTop: '10px' }} onClick={() => window.location.href='#AboutUs'}>
                        LEARN MORE
                        </button>

                    </Card.Text>
                </Card.Body>
            </Card>
            <br />
        </div>
    );
}

export default About;
