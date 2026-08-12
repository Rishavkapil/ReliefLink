import bgImage from '../assets/HomePage.jpg';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MotionLink = motion(Link);

const Hero = () => {
    return (
        <header id="hero" className="relative w-full h-screen min-h-screen flex items-center px-6 md:px-24 overflow-hidden snap-start">
            {/* Background Image Container */}
            <div className="absolute top-0 left-0 w-full h-full z-0">
                <img
                    src={bgImage}
                    alt="Crisis Background"
                    className="w-full h-full object-cover filter grayscale brightness-50 contrast-125"
                />
                <div className="absolute inset-0 bg-black/20"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mt-12">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-6xl md:text-[6rem] font-bold leading-[1.05] mb-8"
                    style={{ fontFamily: 'var(--font-heading)' }}
                >
                    Humanitarian <br /> Crisis Support
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-xl md:text-3xl text-white/90 leading-relaxed mb-12 max-w-3xl font-medium"
                >
                    ReliefLink has been active since 2024, providing relief, rescue, and resettlement to vulnerable communities facing inhumane living conditions and threats.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="flex gap-4"
                >
                    <MotionLink
                        to="/donate"
                        className="btn btn-primary flex items-center justify-center gap-2 group text-1xl md:text-2xl px-4 py-3 md:px-6 md:py-5 cursor-pointer font-bold tracking-wide"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                        Take action
                        <span className="group-hover:translate-x-2 transition-transform text-3xl md:text-4xl">→</span>
                    </MotionLink>
                </motion.div>
            </div>
        </header>
    );
};

export default Hero;
