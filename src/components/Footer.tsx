import { Link } from 'react-router-dom';
import { Building2, Share2, Link2, GitBranch, Mail } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { isDark } = useTheme();

  const links = [
    { label: 'Explore', items: [{ name: 'All Companies', path: '/explore' }, { name: 'Industries', path: '/industries' }, { name: 'Analytics', path: '/analytics' }, { name: 'Compare', path: '/compare' }] },
    { label: 'Platform', items: [{ name: 'About', path: '/' }, { name: 'API Access', path: '/' }, { name: 'Pricing', path: '/' }, { name: 'Status', path: '/' }] },
    { label: 'Resources', items: [{ name: 'Documentation', path: '/' }, { name: 'Blog', path: '/' }, { name: 'Changelog', path: '/' }, { name: 'Contact', path: '/' }] },
  ];

  return (
    <footer className={`border-t ${isDark ? 'bg-[#0a0e1a] border-[#1f2937]' : 'bg-white border-[#e2e8f0]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-8 h-8 rounded-lg bg-[#2563eb] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
                <Building2 size={16} />
              </div>
              <span className={`font-semibold text-[15px] tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                cGxP Directory
              </span>
            </Link>
            <p className={`text-[13px] leading-relaxed mb-6 pr-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              The AI-powered company intelligence platform for discovering, analyzing, and comparing leading organizations across the Life Sciences industry.
            </p>
            <div className="flex items-center gap-2">
              {[Share2, Link2, GitBranch, Mail].map((Icon, i) => (
                <a key={i} href="#" className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors ${isDark ? 'bg-[#1f2937]/50 text-slate-400 hover:text-slate-200 hover:bg-[#1f2937]' : 'bg-[#f1f5f9]/50 text-slate-500 hover:text-slate-900 hover:bg-[#e2e8f0]'}`}>
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {links.map(section => (
            <div key={section.label}>
              <h4 className={`text-[13px] font-semibold mb-4 tracking-wide ${isDark ? 'text-white' : 'text-slate-900'}`}>{section.label}</h4>
              <ul className="space-y-3">
                {section.items.map(item => (
                  <li key={item.name}>
                    <Link to={item.path} className={`text-[13px] transition-colors ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={`mt-16 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${isDark ? 'border-[#1f2937]' : 'border-[#e2e8f0]'}`}>
          <p className={`text-[13px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>© 2026 cGxP Directory. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className={`text-[13px] transition-colors ${isDark ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-600'}`}>Privacy Policy</a>
            <a href="#" className={`text-[13px] transition-colors ${isDark ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-600'}`}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
