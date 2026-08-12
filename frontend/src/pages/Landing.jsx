import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Stories from '../components/Stories';
import Contact from '../components/Contact';

const Landing = () => {
    return (
        <main className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
            <Hero />
            <About />
            <Services />
            <Stories />
            <Contact />
        </main>
    );
};

export default Landing;
