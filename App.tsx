import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Download, ArrowUp } from 'lucide-react'; // 换成了 ArrowUp
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import ThreeBackground from './components/ThreeBackground';
import { motion, AnimatePresence } from 'framer-motion';

const SectionDivider: React.FC = () => (
  <div className="w-full flex justify-center items-center py-0">
    <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 dark:via-slate-800 to-transparent opacity-80" />
  </div>
);

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Mouse Glow Effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll Spy & Back to Top Logic
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120; 

      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      const sections = ['home', 'about', 'projects', 'milestone', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break; 
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#milestone', id: 'milestone' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 100;
        window.scrollTo({ top: offsetTop, behavior: "smooth" });
      }
    }, 150);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const gradientStyle = { background: 'linear-gradient(135deg, #6253e1, #04befe)' };

  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      <style>{`
        html { scroll-behavior: smooth; }
        .back-to-top-glow {
          box-shadow: 0 0 20px rgba(98, 83, 225, 0.5), 0 0 40px rgba(4, 190, 254, 0.2);
          border: 2px solid white;
        }
        .back-to-top-glow:hover {
          box-shadow: 0 0 30px rgba(98, 83, 225, 0.8), 0 0 50px rgba(4, 190, 254, 0.4);
          transform: translateY(-5px) scale(1.05);
        }
      `}</style>

      {/* Mouse Glow */}
      <div 
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: theme === 'dark' 
            ? `radial-gradient(600px at var(--cursor-x) var(--cursor-y), rgba(98, 83, 225, 0.15), transparent 80%)` 
            : 'none',
          opacity: theme === 'dark' ? 1 : 0
        }}
      />

      <ThreeBackground theme={theme} />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[1000] bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 transition-all duration-300">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }} className="flex items-center gap-3 group">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg group-hover:rotate-12 transition-transform duration-300"
              style={gradientStyle}
            >
              L
            </div>
            <span className="font-bold text-2xl tracking-tight group-hover:text-[#6253e1] transition-colors">Portfolio</span>
          </a>

          <div className="hidden xl:flex items-center gap-5">
            <div className="flex items-center gap-1 p-1 bg-gray-100/50 dark:bg-slate-800/50 rounded-full border border-gray-200 dark:border-slate-700/50 backdrop-blur-sm">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`px-6 py-2.5 rounded-full text-base font-medium transition-all duration-300
                    ${activeSection === link.id 
                      ? 'text-white shadow-md transform scale-105' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-slate-200'}
                  `}
                  style={activeSection === link.id ? gradientStyle : {}}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="h-8 w-px bg-gray-300 dark:bg-slate-700 mx-1"></div>

            <button onClick={toggleTheme} className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-transparent hover:border-gray-300 dark:hover:border-slate-600">
              {theme === 'dark' ? <Sun size={22} className="text-yellow-400" /> : <Moon size={22} className="text-slate-600" />}
            </button>

            <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 rounded-full text-base font-bold hover:bg-gray-50 dark:hover:bg-slate-700 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5">
              <Download size={18} /> CV
            </button>

            <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }} 
              className="px-8 py-3 text-white rounded-full text-base font-bold hover:shadow-lg hover:shadow-[#6253e1]/25 transition-all hover:-translate-y-0.5"
              style={gradientStyle}>
              Hire Me
            </a>
          </div>

          <div className="xl:hidden flex items-center gap-4">
             <button onClick={toggleTheme} className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800">
              {theme === 'dark' ? <Sun size={24} className="text-yellow-400" /> : <Moon size={24} className="text-slate-600" />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-700 dark:text-slate-200">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden fixed top-[81px] left-0 w-screen bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-gray-200 dark:border-slate-800 z-[999] overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col p-6 space-y-2">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`px-4 py-4 rounded-xl text-lg font-medium transition-all block ${activeSection === link.id ? 'text-white shadow-md' : 'text-gray-600 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                  style={activeSection === link.id ? gradientStyle : {}}>
                  {link.name}
                </a>
              ))}
              <div className="h-px bg-gray-200 dark:bg-slate-800 my-3"></div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <button className="flex items-center justify-center gap-2 px-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-800 dark:text-white rounded-xl font-bold text-lg shadow-sm">
                  <Download size={20} /> CV
                </button>
                <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }} 
                  className="px-4 py-3 text-center text-white rounded-xl font-bold text-lg shadow-lg"
                  style={gradientStyle}>
                  Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-0">
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Timeline />
        <SectionDivider />
        <Contact />
      </main>

      {/* Back to Top Button (Exactly matching the image style) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="fixed bottom-10 right-10 z-[1001] w-14 h-14 rounded-full flex items-center justify-center text-white back-to-top-glow transition-all duration-300"
            style={gradientStyle}
            aria-label="Back to Top"
          >
            <ArrowUp size={24} strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>

      <footer className="py-8 text-center text-sm text-gray-500 dark:text-gray-400 bg-white/50 dark:bg-slate-900/50 backdrop-blur border-t border-gray-200 dark:border-slate-800 relative z-10">
        <p>© {new Date().getFullYear()} All rights reserved.</p>
        <p className="mt-2 text-xs opacity-70">Built with React, Tailwind CSS & Framer Motion</p>
      </footer>
    </div>
  );
};

export default App;