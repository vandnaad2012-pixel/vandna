
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, Menu, X, Facebook, Instagram, Linkedin, 
  MessageCircle, ArrowUp 
} from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { data } = useSite();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen flex flex-col ${data.theme.isBoxed ? 'max-w-7xl mx-auto shadow-2xl' : ''}`}>
      {/* Top Bar */}
      <div className="bg-zinc-900 text-white py-2 px-4 text-sm hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex gap-4">
            <a href={`tel:${data.contact.phone1}`} className="flex items-center gap-1 hover:text-red-500 transition">
              <Phone size={14} /> {data.contact.phone1}
            </a>
            <span className="flex items-center gap-1">
              <MapPin size={14} /> {data.contact.address}
            </span>
          </div>
          <div className="flex gap-4">
            <a href={`mailto:${data.contact.email}`} className="flex items-center gap-1 hover:text-red-500 transition">
              <Mail size={14} /> {data.contact.email}
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/90 backdrop-blur-sm py-5'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex flex-col">
            <span className="text-2xl font-black font-heading text-zinc-900 leading-none">
              MONIKA<span className="text-red-600"> ADVERTISING</span>
            </span>
            <span className="text-[10px] font-semibold tracking-widest text-zinc-500 uppercase">
              {data.tagline}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-bold uppercase tracking-wider transition hover:text-red-600 ${
                  location.pathname === link.path ? 'text-red-600' : 'text-zinc-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="bg-red-600 text-white px-6 py-2 rounded font-bold uppercase text-xs hover:bg-red-700 transition">
              Get a Quote
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-zinc-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t absolute top-full left-0 w-full shadow-xl">
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-lg font-bold uppercase ${
                    location.pathname === link.path ? 'text-red-600' : 'text-zinc-700'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="bg-red-600 text-center text-white py-3 rounded font-bold uppercase">
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black font-heading">
              MONIKA<span className="text-red-600"> ADVERTISING</span>
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              {data.seo.metaDescription}
            </p>
            <div className="flex gap-4">
              <a href={data.contact.facebook} target="_blank" className="bg-zinc-800 p-2 rounded hover:bg-red-600 transition"><Facebook size={20} /></a>
              <a href={data.contact.instagram} target="_blank" className="bg-zinc-800 p-2 rounded hover:bg-red-600 transition"><Instagram size={20} /></a>
              <a href={data.contact.linkedin} target="_blank" className="bg-zinc-800 p-2 rounded hover:bg-red-600 transition"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-red-600 inline-block pb-1">Quick Links</h4>
            <ul className="space-y-4 text-zinc-400">
              <li><Link to="/" className="hover:text-red-500 transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-red-500 transition">About Us</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition">Our Services</Link></li>
              <li><Link to="/gallery" className="hover:text-red-500 transition">Portfolio Gallery</Link></li>
              <li><Link to="/blog" className="hover:text-red-500 transition">Latest News</Link></li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-red-600 inline-block pb-1">Our Services</h4>
            <ul className="space-y-4 text-zinc-400">
              {data.services.slice(0, 5).map(s => (
                <li key={s.id}><Link to="/services" className="hover:text-red-500 transition">{s.title}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-red-600 inline-block pb-1">Get In Touch</h4>
            <ul className="space-y-4 text-zinc-400">
              <li className="flex gap-3">
                <MapPin className="text-red-600 shrink-0" size={20} />
                <span>{data.contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-red-600 shrink-0" size={20} />
                <div className="flex flex-col">
                  <span>{data.contact.phone1}</span>
                  <span>{data.contact.phone2}</span>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="text-red-600 shrink-0" size={20} />
                <span>{data.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} {data.businessName}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/admin/login" className="hover:text-white transition">Admin Portal</Link>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <a 
          href={`https://wa.me/${data.contact.whatsapp}`} 
          target="_blank" 
          className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition flex items-center justify-center"
          title="WhatsApp Us"
        >
          <MessageCircle size={28} />
        </a>
        <button 
          onClick={scrollToTop}
          className="bg-zinc-800 text-white p-3 rounded-full shadow-lg hover:bg-red-600 transition flex items-center justify-center"
          title="Back to Top"
        >
          <ArrowUp size={28} />
        </button>
      </div>
    </div>
  );
};

export default Layout;
