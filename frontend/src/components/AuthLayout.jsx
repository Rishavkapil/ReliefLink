import { motion } from 'framer-motion';
import bgImage from '../assets/HomePage.jpg';

const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image Container */}
            <div className="absolute top-0 left-0 w-full h-full z-0">
                <img
                    src={bgImage}
                    alt="Crisis Background"
                    className="w-full h-full object-cover filter grayscale brightness-50 contrast-125"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
            </div>

            {/* Content Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative z-10 w-full max-w-md mx-4 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl"
            >
                <div className="text-center mb-8">
                    <h2
                        className="text-4xl font-bold mb-2 text-white"
                        style={{ fontFamily: 'var(--font-heading)' }}
                    >
                        {title}
                    </h2>
                    <p className="text-white/70">{subtitle}</p>
                </div>

                {children}
            </motion.div>
        </div>
    );
};

export default AuthLayout;
