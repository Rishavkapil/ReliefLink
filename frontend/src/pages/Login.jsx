import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(formData.email, formData.password);
            navigate('/');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout title="Welcome Back" subtitle="Log in to continue supporting relief efforts.">
            <form onSubmit={handleSubmit} className="space-y-6">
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
                    <label htmlFor="password" className="block text-sm font-medium text-white/80 mb-2">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-accent-yellow focus:border-transparent text-white placeholder-white/30 transition-all outline-none"
                        placeholder="••••••••"
                    />
                </div>

                {error && <p className="text-sm text-red-400" role="alert">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary text-white font-bold py-4 px-6 rounded-xl hover:bg-accent-yellow hover:text-black transition-all duration-300 shadow-lg shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {loading ? 'Logging in...' : 'Log In'}
                </button>

                <p className="text-center text-white/60 text-sm">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-accent-yellow font-semibold">Sign up</Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default Login;
