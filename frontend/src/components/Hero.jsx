import Carousel from 'react-bootstrap/Carousel';
import { Link } from 'react-router-dom';

import heroImage1 from '../Assets/Images/img-hero1.png';
import heroImage2 from '../Assets/Images/img-hero2.png';
import heroImage3 from '../Assets/Images/img-hero3.png';

var heroData = [
  {
    id: 1,
    image: heroImage1,
    link: '/books'
  },
  {
    id: 2,
    image: heroImage2,
    link: '/books'
  },
  {
    id: 3,
    image: heroImage3,
    link: '/books'
  }
]

export default function AppHero() {
  return (
    <section id="home">
          <Carousel >
          {
            heroData.map(hero => {
              return (
                <Carousel.Item key={hero.id}>
                  <img
                    className="d-block w-100"
                    src={hero.image}
                    alt={"slide " + hero.id}
                  />
                  <Carousel.Caption>
                          <Link
                              to={hero.link}
                              className="btn custom-button-gold btn-lg"> 
                              Click Me<i className="fas fa-chevron-right"></i>
                          </Link>
                  </Carousel.Caption>             
                </Carousel.Item>
              );
            })
          }
      </Carousel>
    </section>
  );
}
