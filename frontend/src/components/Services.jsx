import { motion } from 'framer-motion';

const Services = () => {
    const services = [
        {
            title: 'Emergency Relief',
            description: 'Providing immediate food, water, and medical supplies to disaster-stricken areas.',
            icon: '🚑'
        },
        {
            title: 'Rescue Operations',
            description: 'Coordinating search and rescue missions to save lives in crisis situations.',
            icon: '🛟'
        },
        {
            title: 'Resettlement Support',
            description: 'Helping displaced communities rebuild their lives in safe, sustainable environments.',
            icon: '🏠'
        },
        {
            title: 'Medical Aid',
            description: 'Delivering healthcare services and medical supplies to underserved populations.',
            icon: '⚕️'
        },
        {
            title: 'Education Programs',
            description: 'Establishing temporary schools and educational resources for children in crisis.',
            icon: '📚'
        },
        {
            title: 'Community Development',
            description: 'Long-term projects to strengthen community resilience and economic stability.',
            icon: '🌱'
        }
    ];

    return (
        <section id="services" className="h-screen min-h-screen py-24 px-6 md:px-16 bg-gradient-to-b from-black to-zinc-900 text-white snap-start flex flex-col justify-center">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{ fontFamily: 'var(--font-heading)' }}
                    >
                        Our Services
                    </h2>
                    <p className="max-w-2xl mx-auto text-white/60 text-lg">
                        Comprehensive solutions for every stage of disaster management and recovery.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -10 }}
                            className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all duration-300 group"
                        >
                            <div className="text-4xl mb-6 bg-primary/20 w-16 h-16 flex items-center justify-center rounded-full group-hover:bg-primary group-hover:text-black transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4 group-hover:text-accent-yellow transition-colors">{service.title}</h3>
                            <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
