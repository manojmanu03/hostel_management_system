import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/landing-animations.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [particles, setParticles] = useState([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const { login } = useAuth();
  const navigate = useNavigate();

  // Create floating particles animation
  useEffect(() => {
    const createParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 80; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 6 + 2,
          speedX: (Math.random() - 0.5) * 0.8,
          speedY: (Math.random() - 0.5) * 0.8,
          opacity: Math.random() * 0.8 + 0.2,
          color: ['cyan', 'purple', 'pink', 'blue', 'indigo'][Math.floor(Math.random() * 5)]
        });
      }
      setParticles(newParticles);
    };

    createParticles();

    const animateParticles = () => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        x: (particle.x + particle.speedX + 100) % 100,
        y: (particle.y + particle.speedY + 100) % 100
      })));
    };

    const interval = setInterval(animateParticles, 100);
    return () => clearInterval(interval);
  }, []);

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const { email, password } = formData;
      const result = await login(email, password);
      
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (email, password) => {
    setFormData({ email, password });
  };

  return (
    <div className="h-screen w-screen fixed inset-0 overflow-hidden">
      {/* Full-Screen Hostel Background Image */}
      <div className="absolute inset-0 w-full h-full">
        {/* Background Image */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat bg-fixed"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80')`,
            minHeight: '100vh',
            minWidth: '100vw'
          }}
        ></div>
        
        {/* Dark Overlay for Better Text Readability */}
        <div className="absolute inset-0 w-full h-full bg-black/60"></div>
        
        {/* Gradient Overlay for Enhanced Visual Appeal */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-900/40 via-purple-900/40 to-indigo-900/40"></div>
        
        {/* Interactive Mouse Tracking Overlay */}
        <div 
          className="absolute inset-0 w-full h-full transition-all duration-300"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`
          }}
        ></div>
        
        {/* Subtle Animated Floating Particles */}
        <div className="absolute inset-0 w-full h-full">
          {particles.slice(0, 30).map(particle => (
            <div
              key={particle.id}
              className={`absolute rounded-full animate-pulse bg-white`}
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                opacity: particle.opacity * 0.3,
                boxShadow: `0 0 ${particle.size * 2}px rgba(255, 255, 255, 0.2)`,
                animationDelay: `${particle.id * 0.2}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        {/* Subtle Geometric Accents */}
        <div className="absolute top-20 left-20 w-24 h-24 border border-white/10 rounded-full animate-spin-slow"></div>
        <div className="absolute bottom-32 right-32 w-20 h-20 border border-white/10 rounded-lg animate-pulse" style={{animationDuration: '4s'}}></div>
        <div className="absolute top-1/3 right-20 w-16 h-16 border border-white/10 rounded-full animate-ping" style={{animationDuration: '5s'}}></div>

        {/* Floating Hostel Icons with Reduced Opacity */}
        <div className="absolute top-24 right-1/4 text-white/10 animate-float text-6xl">
          <i className="fas fa-bed"></i>
        </div>
        <div className="absolute bottom-40 left-1/4 text-white/10 animate-float text-5xl" style={{animationDelay: '2s'}}>
          <i className="fas fa-home"></i>
        </div>
        <div className="absolute top-1/2 right-16 text-white/10 animate-float text-4xl" style={{animationDelay: '1s'}}>
          <i className="fas fa-users"></i>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-xs w-full">
          {/* Ultra-Modern Glassmorphism Login Card */}
          <div className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-xl shadow-2xl p-5 transform hover:scale-105 transition-all duration-700 hover:bg-white/15">
            {/* Animated Logo Section */}
            <div className="text-center mb-5">
              <div className="relative inline-block mb-3">
                {/* Glowing Ring Animation */}
                <div className="absolute inset-0 rounded-full">
                  <div className="w-16 h-16 border-2 border-cyan-400/30 rounded-full animate-spin"></div>
                  <div className="absolute inset-1 w-14 h-14 border-2 border-purple-400/30 rounded-full animate-spin-reverse"></div>
                  <div className="absolute inset-2 w-12 h-12 border-2 border-pink-400/30 rounded-full animate-spin" style={{animationDuration: '3s'}}></div>
                </div>
                
                {/* Central Logo */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full shadow-2xl">
                  <i className="fas fa-bed text-xl text-white animate-pulse"></i>
                </div>
              </div>
              
              <h1 className="text-3xl font-bold mb-1 animate-fade-in-up">
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Hostel Haven
                </span>
              </h1>
              <p className="text-white/80 text-base animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                Your Digital Home Away From Home
              </p>
              <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full mx-auto mt-2 animate-fade-in-up" style={{animationDelay: '0.4s'}}></div>
            </div>

            {/* Welcome Message */}
            <div className="text-center mb-5 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
              <h2 className="text-lg font-bold text-white mb-1">Welcome Back!</h2>
              <p className="text-white/70 text-xs">Sign in to access your dashboard</p>
            </div>
            
            {error && (
              <div className="mb-6 backdrop-blur-sm bg-red-500/20 border border-red-400/30 p-4 rounded-xl animate-shake">
                <div className="flex items-center">
                  <i className="fas fa-exclamation-triangle text-red-300 mr-3"></i>
                  <p className="text-sm text-red-200">{error}</p>
                </div>
              </div>
            )}
            
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-3">
                <div className="animate-fade-in-up" style={{animationDelay: '0.8s'}}>
                  <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">
                    Email Address
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <i className="fas fa-envelope text-white/50 group-focus-within:text-cyan-400 transition-colors duration-300 text-sm"></i>
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="block w-full pl-10 pr-3 py-2.5 backdrop-blur-sm bg-white/10 border border-white/20 rounded-lg shadow-sm placeholder-white/50 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 hover:bg-white/15 focus:bg-white/15"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                
                <div className="animate-fade-in-up" style={{animationDelay: '1s'}}>
                  <label htmlFor="password" className="block text-sm font-medium text-white/90 mb-2">
                    Password
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <i className="fas fa-lock text-white/50 group-focus-within:text-purple-400 transition-colors duration-300 text-sm"></i>
                    </div>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      className="block w-full pl-10 pr-3 py-2.5 backdrop-blur-sm bg-white/10 border border-white/20 rounded-lg shadow-sm placeholder-white/50 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all duration-300 hover:bg-white/15 focus:bg-white/15"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-lg text-sm font-medium text-white bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-cyan-600 hover:via-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 animate-fade-in-up"
                style={{animationDelay: '1.2s'}}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-3"></i>
                    Signing you in...
                  </>
                ) : (
                  <>
                    <i className="fas fa-sign-in-alt mr-3"></i>
                    Sign Into Dashboard
                  </>
                )}
              </button>

              {/* Quick Login Options */}
              <div className="mt-5 animate-fade-in-up" style={{animationDelay: '1.4s'}}>
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/20" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-transparent text-white/70">Quick Access</span>
                  </div>
                </div>
                
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickLogin('admin@hostelhaven.com', 'Admin@123!')}
                    className="group flex flex-col items-center py-2.5 px-1.5 backdrop-blur-sm bg-white/10 border border-white/20 rounded-md shadow-sm text-xs font-medium text-white hover:bg-cyan-500/20 hover:border-cyan-400/40 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all duration-300 transform hover:scale-105"
                  >
                    <i className="fas fa-user-shield text-cyan-400 text-base mb-0.5 group-hover:text-cyan-300"></i>
                    <span className="text-xs">Admin</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickLogin('warden@hostelhaven.com', 'Warden@123!')}
                    className="group flex flex-col items-center py-2.5 px-1.5 backdrop-blur-sm bg-white/10 border border-white/20 rounded-md shadow-sm text-xs font-medium text-white hover:bg-purple-500/20 hover:border-purple-400/40 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all duration-300 transform hover:scale-105"
                  >
                    <i className="fas fa-user-tie text-purple-400 text-base mb-0.5 group-hover:text-purple-300"></i>
                    <span className="text-xs">Warden</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickLogin('student@hostelhaven.com', 'Student@123!')}
                    className="group flex flex-col items-center py-2.5 px-1.5 backdrop-blur-sm bg-white/10 border border-white/20 rounded-md shadow-sm text-xs font-medium text-white hover:bg-pink-500/20 hover:border-pink-400/40 focus:outline-none focus:ring-1 focus:ring-pink-500 transition-all duration-300 transform hover:scale-105"
                  >
                    <i className="fas fa-user-graduate text-pink-400 text-base mb-0.5 group-hover:text-pink-300"></i>
                    <span className="text-xs">Student</span>
                  </button>
                </div>
                <p className="mt-2 text-xs text-center text-white/60">
                  Click any role to auto-fill credentials
                </p>
              </div>

              <div className="text-xs text-center pt-3 animate-fade-in-up" style={{animationDelay: '1.6s'}}>
                <p className="text-white/70">
                  New to our hostel community?
                  <Link to="/register" className="font-medium text-cyan-400 hover:text-cyan-300 ml-2 hover:underline transition-colors">
                    Join us today
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>


    </div>
  );
};

export default Login;
