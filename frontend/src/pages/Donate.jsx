import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Donate = () => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-xl"
            >
                <h1
                    className="text-4xl md:text-5xl font-bold mb-6"
                    style={{ fontFamily: 'var(--font-heading)' }}
                >
                    Donations Are Coming Soon
                </h1>
                <p className="text-white/70 text-lg mb-10 leading-relaxed">
                    We're setting up secure payment processing so every contribution can be tracked transparently.
                    In the meantime, reach out through our contact form and we'll follow up directly.
                </p>
                <Link
                    to="/#contact"
                    className="btn btn-primary inline-block font-bold px-8 py-4"
                >
                    Contact Us Instead
                </Link>
            </motion.div>
        </section>
    );
};

export default Donate;
