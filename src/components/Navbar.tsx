import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, Search, Sun, Moon, Menu, X, Zap, ChevronDown,
  BarChart3, Compass, GitCompare, Home, Globe
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Explore', path: '/explore', icon: Compass },
  { label: 'Industries', path: '/industries', icon: Globe },
  { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { label: 'Compare', path: '/compare', icon: GitCompare },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? isDark
              ? 'bg-[#0a0e1a]/80 nav-blur border-b border-[#1f2937]'
              : 'bg-white/80 nav-blur border-b border-[#e2e8f0]'
            : 'bg-transparent border-b border-transparent'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[60px]">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-lg bg-[#2563eb] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
                <Building2 size={16} />
              </div>
              <span className={`font-semibold text-[15px] tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                cGxP Directory
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1.5 ml-8">
              {navLinks.map(({ label, path }) => {
                const isActive = location.pathname === path;
                return (
                  <Link
                    key={path}
                    to={path}
                    className={`px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                      isActive
                        ? isDark
                          ? 'bg-[#1f2937] text-white'
                          : 'bg-[#f1f5f9] text-slate-900'
                        : isDark
                          ? 'text-slate-400 hover:text-slate-200 hover:bg-[#1f2937]/50'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-[#f1f5f9]/50'
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex-1" />

            {/* Right actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="btn btn-ghost !p-2 rounded-md"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              <Link to="/explore" className="btn btn-primary hidden sm:flex h-8 px-4 text-[13px]">
                <Search size={14} />
                Search Directory
              </Link>

              <button
                onClick={() => setMobileOpen(o => !o)}
                className="btn btn-ghost !p-2 rounded-md md:hidden"
              >
                {mobileOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`fixed top-[60px] left-0 right-0 z-40 overflow-hidden border-b ${isDark ? 'bg-[#0a0e1a] border-[#1f2937]' : 'bg-white border-[#e2e8f0]'}`}
          >
            <div className="p-4 flex flex-col gap-1">
              {navLinks.map(({ label, path, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === path
                      ? isDark ? 'bg-[#1f2937] text-white' : 'bg-[#f1f5f9] text-slate-900'
                      : isDark ? 'text-slate-400 hover:bg-[#1f2937]/50' : 'text-slate-600 hover:bg-[#f1f5f9]/50'
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
