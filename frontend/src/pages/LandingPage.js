import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing-animations.css';

const LandingPage = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [particles, setParticles] = useState([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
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



  return (
    <div className="h-screen w-screen fixed inset-0 overflow-hidden">
      {/* Full-Screen Hostel Background */}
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
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 w-full h-full bg-black/60"></div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-900/40 via-purple-900/40 to-indigo-900/40"></div>
        
        {/* Interactive Mouse Tracking Overlay */}
        <div 
          className="absolute inset-0 w-full h-full transition-all duration-300"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`
          }}
        ></div>
        
        {/* Animated Floating Particles */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className={`absolute rounded-full animate-pulse`}
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                backgroundColor: particle.color,
                opacity: particle.opacity,
                boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`
              }}
            />
          ))}
        </div>

        {/* Geometric Shapes */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
          {/* Floating Circles */}
          <div className="absolute top-20 left-10 w-32 h-32 border-2 border-cyan-400/30 rounded-full animate-spin-slow"></div>
          <div className="absolute top-40 right-20 w-24 h-24 border-2 border-purple-400/30 rounded-full animate-spin-reverse"></div>
          <div className="absolute bottom-32 left-1/4 w-40 h-40 border-2 border-pink-400/20 rounded-full animate-pulse"></div>
          
          {/* Floating Squares */}
          <div className="absolute top-1/3 right-1/3 w-16 h-16 border-2 border-blue-400/30 rotate-45 animate-bounce"></div>
          <div className="absolute bottom-1/4 right-10 w-20 h-20 border-2 border-indigo-400/30 rotate-12 animate-pulse"></div>
        </div>

        {/* Hostel Building Silhouettes */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent">
          <div className="absolute bottom-0 left-10 w-16 h-20 bg-gray-800/60 rounded-t-lg">
            <div className="grid grid-cols-2 gap-1 p-2 h-full">
              <div className="bg-yellow-400/80 rounded-sm animate-pulse"></div>
              <div className="bg-yellow-400/60 rounded-sm"></div>
              <div className="bg-yellow-400/40 rounded-sm animate-pulse" style={{animationDelay: '1s'}}></div>
              <div className="bg-yellow-400/80 rounded-sm"></div>
            </div>
          </div>
          <div className="absolute bottom-0 left-32 w-20 h-24 bg-gray-700/60 rounded-t-lg">
            <div className="grid grid-cols-3 gap-1 p-2 h-full">
              <div className="bg-yellow-400/60 rounded-sm"></div>
              <div className="bg-yellow-400/80 rounded-sm animate-pulse" style={{animationDelay: '0.5s'}}></div>
              <div className="bg-yellow-400/40 rounded-sm"></div>
              <div className="bg-yellow-400/80 rounded-sm animate-pulse" style={{animationDelay: '1.5s'}}></div>
              <div className="bg-yellow-400/60 rounded-sm"></div>
              <div className="bg-yellow-400/80 rounded-sm"></div>
            </div>
          </div>
        </div>

        {/* Floating Hostel Icons */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <i className="fas fa-bed absolute top-1/4 left-1/4 text-4xl text-cyan-400/30 animate-float"></i>
          <i className="fas fa-home absolute top-1/3 right-1/4 text-3xl text-purple-400/30 animate-float" style={{animationDelay: '1s'}}></i>
          <i className="fas fa-users absolute bottom-1/3 left-1/3 text-3xl text-pink-400/30 animate-float" style={{animationDelay: '2s'}}></i>
          <i className="fas fa-wifi absolute top-1/2 right-1/3 text-2xl text-blue-400/30 animate-float" style={{animationDelay: '1.5s'}}></i>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 w-full px-6 py-4 bg-slate-900/80 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 border-2 border-cyan-400/50 rounded-full animate-spin-slow"></div>
              <div className="absolute inset-1 border-2 border-purple-400/50 rounded-full animate-spin-reverse"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <i className="fas fa-bed text-lg text-white"></i>
              </div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Hostel Haven
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#home" 
              className="text-white/80 hover:text-cyan-400 transition-colors duration-300 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Home
            </a>
            <a 
              href="#about" 
              className="text-white/80 hover:text-cyan-400 transition-colors duration-300 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              About
            </a>
            <a 
              href="#facilities" 
              className="text-white/80 hover:text-cyan-400 transition-colors duration-300 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('facilities')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Facilities
            </a>
            <a 
              href="#contact" 
              className="text-white/80 hover:text-cyan-400 transition-colors duration-300 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Contact
            </a>
          </div>

          {/* Desktop Login Button */}
          <button
            onClick={() => navigate('/login')}
            className="hidden md:block px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium rounded-full hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105"
          >
            <i className="fas fa-sign-in-alt mr-2"></i>
            Login
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white/80 hover:text-white transition-colors"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            <i className={`fas ${showMobileMenu ? 'fa-times' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          showMobileMenu ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-4 py-6 bg-slate-800/90 backdrop-blur-md rounded-lg mt-4 border border-white/10">
            <div className="flex flex-col space-y-4">
              <a 
                href="#home" 
                className="text-white/80 hover:text-cyan-400 transition-colors duration-300 py-2 px-4 rounded-lg hover:bg-white/5 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
                  setShowMobileMenu(false);
                }}
              >
                <i className="fas fa-home mr-3"></i>
                Home
              </a>
              <a 
                href="#about" 
                className="text-white/80 hover:text-cyan-400 transition-colors duration-300 py-2 px-4 rounded-lg hover:bg-white/5 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                  setShowMobileMenu(false);
                }}
              >
                <i className="fas fa-info-circle mr-3"></i>
                About
              </a>
              <a 
                href="#facilities" 
                className="text-white/80 hover:text-cyan-400 transition-colors duration-300 py-2 px-4 rounded-lg hover:bg-white/5 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('facilities')?.scrollIntoView({ behavior: 'smooth' });
                  setShowMobileMenu(false);
                }}
              >
                <i className="fas fa-building mr-3"></i>
                Facilities
              </a>
              <a 
                href="#contact" 
                className="text-white/80 hover:text-cyan-400 transition-colors duration-300 py-2 px-4 rounded-lg hover:bg-white/5 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  setShowMobileMenu(false);
                }}
              >
                <i className="fas fa-envelope mr-3"></i>
                Contact
              </a>
              <div className="border-t border-white/10 pt-4">
                <button
                  onClick={() => {
                    navigate('/login');
                    setShowMobileMenu(false);
                  }}
                  className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium rounded-full hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                >
                  <i className="fas fa-sign-in-alt mr-2"></i>
                  Login
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-24">
        {/* Overlay to close mobile menu */}
        {showMobileMenu && (
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setShowMobileMenu(false)}
          ></div>
        )}
        {/* Hero Section */}
        <section id="home" className="text-center mb-16 animate-fade-in-up">
          <div className="relative mb-6">
            {/* Animated Logo Rings */}
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 border-4 border-cyan-400/50 rounded-full animate-spin-slow"></div>
              <div className="absolute inset-2 border-4 border-purple-400/50 rounded-full animate-spin-reverse"></div>
              <div className="absolute inset-4 border-4 border-pink-400/50 rounded-full animate-spin-slow"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <i className="fas fa-bed text-4xl text-white animate-pulse"></i>
              </div>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-fade-in-up" style={{animationDelay: '0.5s'}}>
            Hostel Haven
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-8 animate-fade-in-up" style={{animationDelay: '0.7s'}}>
            Your Premium Student Accommodation
          </p>
          <p className="text-lg text-white/60 max-w-3xl mx-auto animate-fade-in-up" style={{animationDelay: '0.9s'}}>
            Located in the heart of the city, Hostel Haven offers modern, comfortable, and affordable accommodation 
            for students. With state-of-the-art facilities and a supportive community environment, we provide 
            the perfect home away from home for your academic journey.
          </p>
        </section>

        {/* About Section */}
        <section id="about" className="max-w-6xl mx-auto mb-16 animate-fade-in-up" style={{animationDelay: '1.1s'}}>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              About Hostel Haven
            </h2>
            <p className="text-white/70 max-w-3xl mx-auto">
              Established in 2020, Hostel Haven has been providing exceptional student accommodation 
              with a focus on comfort, safety, and community building.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 backdrop-blur-sm bg-white/10 rounded-xl border border-white/20">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                <i className="fas fa-users text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">500+ Students</h3>
              <p className="text-white/60 text-sm">Happy residents from diverse backgrounds</p>
            </div>
            
            <div className="text-center p-6 backdrop-blur-sm bg-white/10 rounded-xl border border-white/20">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                <i className="fas fa-building text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">4 Buildings</h3>
              <p className="text-white/60 text-sm">Modern infrastructure with 200+ rooms</p>
            </div>
            
            <div className="text-center p-6 backdrop-blur-sm bg-white/10 rounded-xl border border-white/20">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-pink-500 to-red-600 rounded-full flex items-center justify-center">
                <i className="fas fa-award text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">5 Star Rated</h3>
              <p className="text-white/60 text-sm">Excellent reviews and student satisfaction</p>
            </div>
          </div>
        </section>

        {/* Facilities Section */}
        <section id="facilities" className="max-w-6xl mx-auto mb-16 animate-fade-in-up" style={{animationDelay: '1.3s'}}>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              World-Class Facilities
            </h2>
            <p className="text-white/70 max-w-3xl mx-auto">
              Everything you need for a comfortable and productive stay
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="text-center p-4 backdrop-blur-sm bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <i className="fas fa-wifi text-3xl text-cyan-400 mb-3"></i>
              <h4 className="text-white font-medium mb-1">High-Speed WiFi</h4>
              <p className="text-white/60 text-xs">100 Mbps in all areas</p>
            </div>
            <div className="text-center p-4 backdrop-blur-sm bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <i className="fas fa-utensils text-3xl text-purple-400 mb-3"></i>
              <h4 className="text-white font-medium mb-1">Nutritious Meals</h4>
              <p className="text-white/60 text-xs">4 meals daily</p>
            </div>
            <div className="text-center p-4 backdrop-blur-sm bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <i className="fas fa-shield-alt text-3xl text-pink-400 mb-3"></i>
              <h4 className="text-white font-medium mb-1">24/7 Security</h4>
              <p className="text-white/60 text-xs">CCTV & Guards</p>
            </div>
            <div className="text-center p-4 backdrop-blur-sm bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <i className="fas fa-broom text-3xl text-blue-400 mb-3"></i>
              <h4 className="text-white font-medium mb-1">Housekeeping</h4>
              <p className="text-white/60 text-xs">Daily cleaning</p>
            </div>
            <div className="text-center p-4 backdrop-blur-sm bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <i className="fas fa-book text-3xl text-green-400 mb-3"></i>
              <h4 className="text-white font-medium mb-1">Library</h4>
              <p className="text-white/60 text-xs">Study & Resources</p>
            </div>
            <div className="text-center p-4 backdrop-blur-sm bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <i className="fas fa-dumbbell text-3xl text-orange-400 mb-3"></i>
              <h4 className="text-white font-medium mb-1">Gym</h4>
              <p className="text-white/60 text-xs">Fitness center</p>
            </div>
            <div className="text-center p-4 backdrop-blur-sm bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <i className="fas fa-gamepad text-3xl text-yellow-400 mb-3"></i>
              <h4 className="text-white font-medium mb-1">Recreation</h4>
              <p className="text-white/60 text-xs">Games & Entertainment</p>
            </div>
            <div className="text-center p-4 backdrop-blur-sm bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <i className="fas fa-car text-3xl text-red-400 mb-3"></i>
              <h4 className="text-white font-medium mb-1">Parking</h4>
              <p className="text-white/60 text-xs">Secure vehicle parking</p>
            </div>
          </div>
        </section>

        {/* Room Types Section */}
        <section className="max-w-6xl mx-auto mb-16 animate-fade-in-up" style={{animationDelay: '1.5s'}}>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Room Options
            </h2>
            <p className="text-white/70 max-w-3xl mx-auto">
              Choose from our variety of accommodation options
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="backdrop-blur-sm bg-white/10 rounded-xl border border-white/20 p-6 hover:bg-white/20 transition-all duration-300">
              <div className="text-center mb-4">
                <i className="fas fa-bed text-4xl text-cyan-400 mb-3"></i>
                <h3 className="text-xl font-semibold text-white mb-2">Single Occupancy</h3>
                <p className="text-2xl font-bold text-cyan-400 mb-2">₹8,000/month</p>
              </div>
              <ul className="text-white/70 text-sm space-y-2">
                <li><i className="fas fa-check text-green-400 mr-2"></i>Private room</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>Attached bathroom</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>Study table & chair</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>Wardrobe</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>AC/Cooler</li>
              </ul>
            </div>
            
            <div className="backdrop-blur-sm bg-white/10 rounded-xl border border-white/20 p-6 hover:bg-white/20 transition-all duration-300 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-3 py-1 rounded-full">Most Popular</span>
              </div>
              <div className="text-center mb-4">
                <i className="fas fa-bed text-4xl text-purple-400 mb-3"></i>
                <h3 className="text-xl font-semibold text-white mb-2">Double Sharing</h3>
                <p className="text-2xl font-bold text-purple-400 mb-2">₹5,500/month</p>
              </div>
              <ul className="text-white/70 text-sm space-y-2">
                <li><i className="fas fa-check text-green-400 mr-2"></i>Shared room (2 beds)</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>Attached bathroom</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>Individual study space</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>Personal wardrobe</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>AC/Cooler</li>
              </ul>
            </div>
            
            <div className="backdrop-blur-sm bg-white/10 rounded-xl border border-white/20 p-6 hover:bg-white/20 transition-all duration-300">
              <div className="text-center mb-4">
                <i className="fas fa-bed text-4xl text-pink-400 mb-3"></i>
                <h3 className="text-xl font-semibold text-white mb-2">Triple Sharing</h3>
                <p className="text-2xl font-bold text-pink-400 mb-2">₹4,000/month</p>
              </div>
              <ul className="text-white/70 text-sm space-y-2">
                <li><i className="fas fa-check text-green-400 mr-2"></i>Shared room (3 beds)</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>Common bathroom</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>Study area</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>Shared wardrobe</li>
                <li><i className="fas fa-check text-green-400 mr-2"></i>Cooler</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="max-w-4xl mx-auto mb-16 animate-fade-in-up" style={{animationDelay: '1.7s'}}>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Contact Us
            </h2>
            <p className="text-white/70">
              Get in touch for admissions and inquiries
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="backdrop-blur-sm bg-white/10 rounded-xl border border-white/20 p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Visit Us</h3>
              <div className="space-y-3 text-white/70">
                <div className="flex items-start">
                  <i className="fas fa-map-marker-alt text-cyan-400 mt-1 mr-3"></i>
                  <div>
                    <p className="font-medium text-white">Address</p>
                    <p className="text-sm">123 University Road, Education District<br/>City Center, State - 123456</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-phone text-purple-400 mr-3"></i>
                  <div>
                    <p className="font-medium text-white">Phone</p>
                    <p className="text-sm">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-envelope text-pink-400 mr-3"></i>
                  <div>
                    <p className="font-medium text-white">Email</p>
                    <p className="text-sm">info@hostelhaven.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="backdrop-blur-sm bg-white/10 rounded-xl border border-white/20 p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Office Hours</h3>
              <div className="space-y-3 text-white/70">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-cyan-400">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-cyan-400">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-red-400">Closed</span>
                </div>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-sm text-white/60">
                    <i className="fas fa-info-circle text-blue-400 mr-2"></i>
                    Emergency contact available 24/7
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center animate-fade-in-up" style={{animationDelay: '1.9s'}}>
          <div className="backdrop-blur-sm bg-white/10 rounded-2xl border border-white/20 p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Ready to Join Our Community?
            </h2>
            <p className="text-white/70 mb-6">
              Access our management portal to explore rooms, facilities, and start your application process.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="group relative px-12 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-lg rounded-full shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105"
            >
              <span className="relative z-10 flex items-center justify-center">
                <i className="fas fa-sign-in-alt mr-3"></i>
                Access Portal
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </section>
      </div>




    </div>
  );
};

export default LandingPage;
