import { motion } from 'framer-motion';
import { useState } from 'react';
import api from '../utils/api';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        setErrorMessage('');

        try {
            await api.sendContactMessage(formData);
            setStatus('sent');
            setFormData({ name: '', email: '', message: '' });
        } catch (err) {
            setStatus('error');
            setErrorMessage(err.message);
        }
    };

    return (
        <section id="contact" className="h-screen min-h-screen py-24 px-6 md:px-16 bg-black text-white relative snap-start flex flex-col justify-center">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />

            <div className="container mx-auto max-w-6xl relative z-10">
                <div className="grid md:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2
                            className="text-4xl md:text-5xl font-bold mb-8"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            Get in Touch
                        </h2>
                        <p className="text-xl text-white/70 mb-12 leading-relaxed font-light">
                            Have questions or want to partner with us? We are always ready to listen and collaborate for a better tomorrow.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-2xl border border-white/10 shrink-0">
                                    📧
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Email Us</h4>
                                    <p className="text-white/60">info@relieflink.org</p>
                                    <p className="text-white/60">support@relieflink.org</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-2xl border border-white/10 shrink-0">
                                    📍
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Visit Us</h4>
                                    <p className="text-white/60">Sector 20D</p>
                                    <p className="text-white/60">Chandigarh, India</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-zinc-900/80 backdrop-blur-md p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-accent-yellow focus:border-transparent text-white placeholder-white/30 transition-all outline-none"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-accent-yellow focus:border-transparent text-white placeholder-white/30 transition-all outline-none"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-accent-yellow focus:border-transparent text-white placeholder-white/30 transition-all outline-none"
                                    placeholder="How can we help?"
                                ></textarea>
                            </div>

                            {status === 'error' && (
                                <p className="text-sm text-red-400" role="alert">{errorMessage}</p>
                            )}
                            {status === 'sent' && (
                                <p className="text-sm text-accent-yellow" role="status">Thanks — your message is in. We'll get back to you soon.</p>
                            )}

                            <motion.button
                                type="submit"
                                disabled={status === 'sending'}
                                whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
                                whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
                                className="w-full bg-primary text-white font-bold py-4 px-6 rounded-xl hover:bg-primary-hover hover:text-black transition-all duration-300 shadow-lg shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {status === 'sending' ? 'Sending...' : 'Send Message'}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
