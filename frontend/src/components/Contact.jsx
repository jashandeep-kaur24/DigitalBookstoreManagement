import { Link } from 'react-router-dom';
const contact = 'mailto:contact.bookstore@gmail.com'
export default function Contact() { 
    return (
        <section id="contact">
        <div className="text-center p-5 bg-lightCyan">
            <h2 className="text-darkCyan ">Contact Us</h2>
            <p className="text-darkCyan">For inquiries, please email us at</p>
             <Link
                        as="a"
                        className="btn custom-button-gold ms-lg-3 mt-3 mt-lg-0"
                        href={contact}>
                        Email
                    </Link>
            </div>
        </section>
    );
}