import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="relative h-screen min-h-screen py-24 bg-black text-white overflow-hidden snap-start flex flex-col justify-center">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 md:px-16 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-8 relative inline-block"
                        style={{ fontFamily: 'var(--font-heading)' }}
                    >
                        Our Mission
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '100%' }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="absolute -bottom-2 left-0 h-1 bg-accent-yellow"
                        />
                    </h2>

                    <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light mb-12">
                        ReliefLink is dedicated to bridging the gap between disaster survivors and the resources they desperately need. In moments of chaos, we provide clarity, connection, and hope.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 mt-16">
                    {[
                        { title: 'Rapid Response', desc: 'Deploying aid within hours of a catastrophe, ensuring immediate support where it matters most.' },
                        { title: 'Trusted Network', desc: 'Verified NGOs, government bodies, and volunteers working in sync for maximum impact.' },
                        { title: 'Transparency', desc: 'Real-time tracking of resources and donations, so you know exactly where help is going.' }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:border-primary/50 transition-colors group"
                        >
                            <h3
                                className="text-2xl font-bold mb-4 text-white group-hover:text-accent-yellow transition-colors"
                                style={{ fontFamily: 'var(--font-heading)' }}
                            >
                                {item.title}
                            </h3>
                            <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
