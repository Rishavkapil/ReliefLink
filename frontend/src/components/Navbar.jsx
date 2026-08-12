import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Stories', id: 'stories' },
    { name: 'Contact', id: 'contact' },
];

const Navbar = () => {
    const [hoveredLink, setHoveredLink] = useState(null);
    const [activeSection, setActiveSection] = useState('hero');
    const [activeAuth, setActiveAuth] = useState('signup');
    const [isHoveringAuth, setIsHoveringAuth] = useState(false);
    const location = useLocation();

    const isAuthPage =
        location.pathname === '/login' || location.pathname === '/signup';

    // Intersection Observer to track active section
    useEffect(() => {
        if (isAuthPage) return;

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5, // Trigger when 50% of the section is visible
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        }, observerOptions);

        const sections = ['hero', 'about', 'services', 'stories', 'contact'];
        sections.forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => {
            sections.forEach((id) => {
                const element = document.getElementById(id);
                if (element) observer.unobserve(element);
            });
        };
    }, [isAuthPage]);

    const handleScroll = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
            setActiveSection(sectionId); // Immediate update
        }
    };

    const handleLogoClick = (e) => {
        if (location.pathname === '/') {
            e.preventDefault();
            handleScroll('hero');
        }
    };

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="fixed top-0 left-0 w-full px-6 md:px-16 py-6 flex justify-between items-center z-50 pointer-events-none"
        >
            {/* Logo */}
            <div
                className="text-2xl font-bold uppercase tracking-tight relative z-20 pointer-events-auto"
                style={{ fontFamily: 'var(--font-heading)' }}
            >
                <Link to="/" onClick={handleLogoClick}>ReliefLink</Link>
            </div>

            {/* Nav Links */}
            {!isAuthPage && (
                <div
                    className="hidden md:flex gap-10 bg-black/20 backdrop-blur-sm px-8 py-3 rounded-full border border-white/5 pointer-events-auto"
                    onMouseLeave={() => setHoveredLink(null)}
                >
                    {navLinks.map((link) => (
                        <motion.button
                            key={link.name}
                            onClick={() => handleScroll(link.id)}
                            onMouseEnter={() => setHoveredLink(link.name)}
                            whileHover={{ scale: 1.1 }}
                            className={`relative text-lg font-semibold px-2 py-1 transition-colors ${activeSection === link.id || hoveredLink === link.name
                                ? 'text-accent-yellow'
                                : 'text-white/80'
                                }`}
                        >
                            {link.name}

                            {(activeSection === link.id || hoveredLink === link.name) && (
                                <motion.div
                                    layoutId="navbar-underline"
                                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-accent-yellow rounded-full"
                                    transition={{
                                        type: 'spring',
                                        stiffness: 350,
                                        damping: 25,
                                    }}
                                />
                            )}
                        </motion.button>
                    ))}
                </div>
            )}

            {/* Auth Buttons */}
            {!isAuthPage && (
                <div
                    className="flex items-center relative gap-2 bg-white/5 backdrop-blur-md rounded-full p-1 border border-white/10 pointer-events-auto"
                    onMouseEnter={() => setIsHoveringAuth(true)}
                    onMouseLeave={() => {
                        setActiveAuth('signup');
                        setIsHoveringAuth(false);
                    }}
                >
                    {[
                        { id: 'login', label: 'Log In', href: '/login' },
                        { id: 'signup', label: 'Sign Up', href: '/signup' },
                    ].map((btn) => (
                        <Link
                            key={btn.id}
                            to={btn.href}
                            onMouseEnter={() => setActiveAuth(btn.id)}
                            className={`relative z-10 px-8 py-3 rounded-full font-bold text-sm transition-colors ${activeAuth === btn.id
                                ? 'text-black'
                                : 'text-white/70'
                                }`}
                        >
                            {btn.label}

                            {activeAuth === btn.id && (
                                <motion.div
                                    layoutId="auth-pill"
                                    className={`absolute inset-0 rounded-full -z-10 ${isHoveringAuth
                                        ? 'bg-accent-yellow'
                                        : 'bg-primary'
                                        }`}
                                    transition={{
                                        type: 'spring',
                                        bounce: 0.2,
                                        duration: 0.6,
                                    }}
                                />
                            )}
                        </Link>
                    ))}
                </div>
            )}
        </motion.nav>
    );
};

export default Navbar;
