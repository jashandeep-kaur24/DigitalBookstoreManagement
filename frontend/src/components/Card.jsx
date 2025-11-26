import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import bookService from '../services/Bookservice.js';


import card_1 from "../Assets/Images/card_1.webp";
import card_2 from "../Assets/Images/card_2.webp";
import card_3 from "../Assets/Images/card_3.jpg";
import card_4 from "../Assets/Images/card_4.jpg";

const staticImages = [card_1, card_2, card_3, card_4];


export default function Favourites() {
  
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  
useEffect(() => {
    const fetchFirstFour = async () => {
      try {
        setIsLoading(true);
        const resp = await bookService.getBooks();

        const all =
          Array.isArray(resp?.data?.$values) ? resp.data.$values :
          Array.isArray(resp?.data) ? resp.data :
          [];

        const topFour = all.slice(0, 6);
        setItems(topFour);
        setError(null);
      } catch (err) {
        console.error('Error fetching books:', err);
        setError('Failed to load favourites. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchFirstFour();
  }, []);

  const getImageByIndex = (idx) => staticImages[idx % staticImages.length];


    return (
    <Container>
    <div className="text-center">
        <h2 className= "text-mainCyan fw-light p-4">The New Favourites</h2>
    </div>

      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      
{isLoading ? (
        <p className="text-center">Loading favourites...</p>
      ) : items.length === 0 ? (
        <p className="text-center">No books found.</p>
      ) : (
        <Row xs={1} md={3} className="g-4">
          {items.map((book, idx) => (
            <Col key={book.bookId ?? idx}>
              <Card className="border-0">
                <Card.Img
                  variant="top"
                  src={getImageByIndex(idx)}
                  style={{
                    maxWidth: '108px',
                    maxHeight: '192px',
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    margin: '0 auto'
                  }}
                  alt={book.title}
                />
                <Card.Body>
                  <Card.Title className="text-center">
                    {book.bookId ? (
                      <Link
                        to={`/books/${book.bookId}`}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                      >
                        {book.title}
                      </Link>
                    ) : (
                      <span>{book.title}</span>
                    )}
                  </Card.Title>

                  <Card.Text className="text-center">
                    {typeof book.price === 'number' ? `₹${book.price}` : (book.price ?? '—')}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    <div className="text-center">
    <Link
        to='/books'
        className="btn custom-button-cyan mt-2 mb-5">
        View More
    </Link>
    </div>
    </Container>
  );
}