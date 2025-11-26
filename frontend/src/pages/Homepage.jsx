import Header from '../Components/Header.jsx';
import Hero from '../Components/Hero.jsx';
import About from '../Components/About.jsx';
import Card from '../Components/Card.jsx';
import Testimonials from '../Components/Testimonials.jsx';
import Contact from '../Components/Contact.jsx';
export default function Homepage() {
return (
    <div style={{ backgroundColor: 'white' }}>
        <Header />
        <Hero />
        <Card />
        <About />
        <Testimonials />
        <Contact />
    </div>
);
}