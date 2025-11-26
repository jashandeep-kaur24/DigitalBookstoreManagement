import Container from 'react-bootstrap/Container';
import Carousel from 'react-bootstrap/Carousel';

var testimonialsData = [
  {
    id: 1,
    name: 'John Wills',
    description: 'This bookstore is my happy place. The staff are always welcoming, and I love discovering hidden gems among the shelves. It feels more like a community than just a shop.'
  },
  {
    id: 2,
    name: 'Jasmine Perry',
    description: 'I’ve been coming here for years, and I’m always impressed by the variety of titles. Whether I’m looking for a new release or a classic, I know I’ll find it here.'
  },
  {
    id: 3,
    name: 'Rocky Johnson',
    description: 'The atmosphere is so cozy and inspiring. I often spend hours browsing and reading. It’s the perfect spot to unwind and connect with stories that matter.'
  },
  {
    id: 4,
    name: 'Priya Sharma',
    description: 'I ordered a few books online and picked them up in-store. The process was seamless, and the staff even recommended a new author I’ve fallen in love with!'
  },
  {
    id: 5,
    name: 'Michael Lee',
    description: 'What sets this bookstore apart is the passion of the people who run it. You can tell they truly care about books and readers alike.'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="text-center p-5 bg-peach">
      <Container fluid>
        <div>
          <h2 className="fw-regular mb-4 text-darkCyan">What Our Customers Say</h2>
        </div>
        <Carousel controls={false}>
          {
            testimonialsData.map(testimonials => {
              return (
                <Carousel.Item key={testimonials.id}>
                <div className="py-4">
                  <blockquote className=" mb-3 text-darkCyan">
                    <p >{testimonials.description}</p>
                    <cite>
                      <span className='name text-darkCyan'>{testimonials.name}</span>
                    </cite>
                  </blockquote>         
                 </div>
                </Carousel.Item>
              );
            })
          }
        </Carousel>
      </Container>
    </section>
  );
}
