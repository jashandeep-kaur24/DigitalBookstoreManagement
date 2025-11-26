import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';

import img from '../Assets/Images/img1.jpg';

export default function About() {
    return (
        <section id="about">
    <Container>
  <Row>
    <Col className="p-5">
      <Image src={img} alt="Bookstore interior" fluid />
    </Col>
    <Col className="text-center p-5 ">
      <h2 className="text-mainCyan fw-light mb-4">About Our Book Store</h2>
      <p className="mb-4">
        Welcome to our cozy corner of stories and imagination. 
        From timeless classics to modern bestsellers, our shelves 
        are filled with adventures waiting to be discovered.
      </p>
      <p className="mb-4">
        Books open doors to new worlds. 
        Here, every shelf is a gateway to imagination, 
        every page a chance to dream.
      </p>
      <p className="mb-4">
        More than just a bookstore, we are a community hub for readers. 
        We host regular author meetups, book clubs, and storytelling sessions 
        to bring people together through the love of reading.
      </p>
    </Col>
  </Row>
</Container>

        </section>
    );
}