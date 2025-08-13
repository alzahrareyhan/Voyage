import { Card } from 'react-bootstrap';

const AboutAsTengah = () => {
    return (
        <div>
            <Card border="danger" style={{ width: '26rem', backgroundColor: 'transparent' }} id='about-us'>

                <Card.Body>
                    <Card.Title style={{ textAlign: 'center', color: 'white' }}>Vision</Card.Title>
                    <Card.Text style={{ color: 'white', textAlign: 'left' }}>
                        Menjadi platform terdepan dalam menyediakan informasi rute dan jadwal bus yang akurat dan terpercaya, untuk memudahkan mobilitas masyarakat dan meningkatkan kualitas transportasi umum.
                    </Card.Text>
                </Card.Body>
            </Card>
            <br />
            <Card border="danger" style={{ width: '26rem', backgroundColor: 'transparent' }} id='about-us'>

                <Card.Body>
                    <Card.Title style={{ textAlign: 'center', color: 'white' }}>Mision</Card.Title>
                    <Card.Text style={{ color: 'white', textAlign: 'justify' }}>
                    <ul style={{ paddingLeft: '20px', textAlign: 'left' }}>
                            <li>Memberikan Informasi Akurat dan Terkini mengenai rute dan jadwal bus</li>
                            <li>Meningkatkan Aksesibilitas Informasi</li>
                            <li>Mendukung Transportasi Berkelanjutan</li>
                            <li>Meningkatkan Kepuasan Pengguna</li>
                        </ul>
                    </Card.Text>
                </Card.Body>
            </Card>
            <br />
            <div style={{ color: 'black',fontWeight: 'bold', fontSize: 'rem'}}>.........</div>
        </div>
    );
}

export default AboutAsTengah;
