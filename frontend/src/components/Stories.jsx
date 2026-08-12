import { motion } from 'framer-motion';

const Stories = () => {
    const stories = [
        {
            name: "Sarah M.",
            role: "Flood Survivor",
            quote: "ReliefLink was the first to arrive when our village was cut off. They brought not just food, but hope.",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        },
        {
            name: "David K.",
            role: "Volunteer Coordinator",
            quote: "The platform made it incredibly easy to coordinate with other NGOs and avoid duplicate efforts.",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        },
        {
            name: "Elena R.",
            role: "Donor",
            quote: "I love the transparency. Seeing exactly how my donation helped a family rebuild their home was powerful.",
            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        }
    ];

    return (
        <section id="stories" className="h-screen min-h-screen py-24 px-6 md:px-16 bg-zinc-900 text-white relative overflow-hidden snap-start flex flex-col justify-center">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{ fontFamily: 'var(--font-heading)' }}
                    >
                        Impact Stories
                    </h2>
                    <p className="max-w-2xl mx-auto text-white/60 text-lg">
                        Real stories from the people we serve and the community that makes it possible.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {stories.map((story, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="bg-black/40 p-8 rounded-2xl border border-white/5 relative"
                        >
                            <div className="absolute top-6 right-8 text-6xl text-primary/20 font-serif">"</div>

                            <div className="flex items-center gap-4 mb-6">
                                <img
                                    src={story.image}
                                    alt={story.name}
                                    className="w-12 h-12 rounded-full border-2 border-primary object-cover"
                                />
                                <div>
                                    <h4 className="font-bold text-lg">{story.name}</h4>
                                    <span className="text-accent-yellow text-sm">{story.role}</span>
                                </div>
                            </div>

                            <p className="text-white/70 italic relative z-10">
                                {story.quote}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stories;
