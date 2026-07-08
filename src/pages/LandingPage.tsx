import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, ArrowRight, TrendingUp, Globe,
  Building2, Zap, BarChart3, ChevronRight, CornerDownRight, History,
  ClipboardList, UserCheck
} from 'lucide-react';
import { companies, industries, stats } from '../data/companies';
import CompanyCard from '../components/CompanyCard';
import IndustryCard from '../components/IndustryCard';
import { useTheme } from '../context/ThemeContext';

// Animated counter
function Counter({ end, suffix = '', duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref} className="stat-number">{count.toLocaleString()}{suffix}</span>;
}

const popularSearches = ['FDA Phase III', 'GMP Certified', 'mRNA Vaccines', 'Medical Devices 510k', 'Clinical CRO', 'Biotech Unicorns'];
const recentSearchesData = ['Oncology', 'CRISPR', 'Clinical trials UK', 'Series A Biotech'];

export default function LandingPage() {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState(recentSearchesData);

  const featuredCompanies = companies.filter(c => c.trending).slice(0, 3);
  const recentCompanies = [...companies].reverse().slice(0, 3);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      if (!recentSearches.includes(query)) {
        setRecentSearches([query, ...recentSearches].slice(0, 5));
      }
      navigate(`/explore?q=${query}`);
    }
  };

  const selectRecent = (s: string) => {
     setQuery(s);
     navigate(`/explore?q=${s}`);
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#0a0e1a]' : 'bg-[#f8fafc]'}`}>
      <section className="relative pt-20 pb-12 z-20">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-full blur-[100px] opacity-20 ${isDark ? 'bg-[#2563eb]' : 'bg-[#3b82f6]'}`} />
          <div className="absolute inset-0" style={{
            backgroundImage: isDark
              ? 'linear-gradient(to right, #1f2937 1px, transparent 1px), linear-gradient(to bottom, #1f2937 1px, transparent 1px)'
              : 'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(ellipse 60% 60% at 50% 40%, #000 30%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 40%, #000 30%, transparent 100%)'
          }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`text-5xl sm:text-6xl font-bold tracking-tight leading-[1.1] mb-5 ${isDark ? 'text-white' : 'text-slate-900'}`}
          >
            Discover the World's
            <br />
            <span className="text-gradient">Most Intelligent</span>
            <br />
            Life Sciences Directory
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`text-lg max-w-2xl mx-auto mb-8 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}
          >
            Deep company intelligence across 2,400+ organizations. Analyze financials, track funding, compare competitors, and uncover market opportunities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mx-auto mb-8 relative"
          >
            <form onSubmit={handleSearch} className={`relative flex items-center p-1.5 rounded-xl border transition-all z-20 ${
              focused
                ? `border-[#2563eb] ${isDark ? 'bg-[#111827] shadow-[0_0_0_4px_rgba(37,99,235,0.1)]' : 'bg-white shadow-[0_0_0_4px_rgba(37,99,235,0.1)]'}`
                : isDark ? 'border-[#374151] bg-[#111827]' : 'border-[#e2e8f0] bg-white shadow-sm'
            }`}>
              <Search className={`ml-3 mr-2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} size={18} />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 200)}
                placeholder="Search companies, therapies, keywords..."
                className={`flex-1 bg-transparent border-none outline-none text-[15px] ${isDark ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'}`}
              />
              <button
                type="submit"
                className="btn btn-primary ml-2"
              >
                Search <CornerDownRight size={14} />
              </button>
            </form>
            
            {/* Recent Searches Dropdown */}
            {focused && recentSearches.length > 0 && (
              <div className={`absolute top-full left-0 w-full mt-2 rounded-xl shadow-lg border overflow-hidden z-50 text-left ${isDark ? 'bg-[#1f2937] border-[#374151]' : 'bg-white border-[#e2e8f0]'}`}>
                <div className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Recent Searches</div>
                <ul>
                  {recentSearches.map((s, i) => (
                    <li key={i}>
                      <button 
                        type="button"
                        onClick={() => selectRecent(s)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-[14px] transition-colors ${isDark ? 'text-slate-300 hover:bg-[#374151]' : 'text-slate-700 hover:bg-slate-50'}`}
                      >
                        <History size={14} className={isDark ? 'text-slate-500' : 'text-slate-400'} />
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center items-center gap-2"
          >
            <span className={`text-[11px] font-medium tracking-wide uppercase ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Popular:</span>
            {popularSearches.map(s => (
              <Link key={s} to={`/explore?q=${s}`} className="chip">
                {s}
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className={`w-full border-y ${isDark ? 'bg-[#161b27] border-[#2a3347]' : 'bg-[#eff6ff] border-[#bfdbfe]'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className={`flex flex-col sm:flex-row items-center justify-between divide-y sm:divide-y-0 sm:divide-x ${isDark ? 'divide-[#2a3347]' : 'divide-[#bfdbfe]'}`}>
            {[
              { value: stats.totalCompanies, suffix: '', label: 'Listed Companies' },
              { value: stats.countries, suffix: '', label: 'Countries Represented' },
              { value: stats.industries, suffix: '', label: 'Industry Sectors' },
              { value: 4200, suffix: '+', label: 'Monthly Visitors', isStatic: true },
            ].map(({ value, suffix, label, isStatic }, idx) => (
              <div key={label} className={`flex-1 w-full flex flex-col items-center justify-center py-6 sm:py-0 ${idx === 0 ? 'sm:pl-0' : ''} ${idx === 3 ? 'sm:pr-0' : ''}`}>
                <div className={`text-3xl sm:text-4xl font-bold mb-2 ${isDark ? 'text-white' : 'text-[#1e3a8a]'}`}>
                  {isStatic ? `${value.toLocaleString()}${suffix}` : <Counter end={value} suffix={suffix} />}
                </div>
                <div className={`text-[14px] font-medium ${isDark ? 'text-slate-400' : 'text-[#3b82f6]'}`}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Featured Companies */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <h2 className="section-title">Trending Organizations</h2>
              </div>
              <p className="section-subtitle">Most active companies in the past 7 days</p>
            </div>
            <Link to="/explore" className={`hidden sm:flex items-center gap-1.5 text-[13px] font-semibold transition-colors ${isDark ? 'text-[#93c5fd] hover:text-white' : 'text-[#2563eb] hover:text-[#1d4ed8]'}`}>
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredCompanies.map((c, i) => (
              <CompanyCard key={c.id} company={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Recently Added Companies */}
      <section className={`py-20 ${isDark ? 'bg-[#111827]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Recently Added</h2>
              <p className="section-subtitle">Newest profiles added to the directory</p>
            </div>
            <Link to="/explore" className={`hidden sm:flex items-center gap-1.5 text-[13px] font-semibold transition-colors ${isDark ? 'text-[#93c5fd] hover:text-white' : 'text-[#2563eb] hover:text-[#1d4ed8]'}`}>
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentCompanies.map((c, i) => (
              <CompanyCard key={c.id} company={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Key Sectors</h2>
              <p className="section-subtitle">Navigate {industries.length} regulated life sciences markets</p>
            </div>
            <Link to="/industries" className={`hidden sm:flex items-center gap-1.5 text-[13px] font-semibold transition-colors ${isDark ? 'text-[#93c5fd] hover:text-white' : 'text-[#2563eb] hover:text-[#1d4ed8]'}`}>
              Browse Sectors <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {industries.slice(0, 3).map((ind, i) => (
              <IndustryCard key={ind.id} industry={ind} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Action Cards (Register / Claim) */}
      <section className={`py-24 ${isDark ? 'bg-[#0f172a]' : 'bg-[#e0f2fe]'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Register Card */}
            <Link to="/register" className={`group flex items-center justify-center gap-6 p-8 rounded-2xl shadow-sm transition-all hover:shadow-md ${isDark ? 'bg-[#1e293b] hover:bg-[#334155]' : 'bg-white hover:-translate-y-1'}`}>
               <div className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${isDark ? 'bg-[#334155] text-[#94a3b8]' : 'bg-[#f1f5f9] text-[#64748b]'}`}>
                 <ClipboardList size={32} />
               </div>
               <div>
                  <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>REGISTER YOUR <span className="text-[#38bdf8]">BUSINESS</span></h3>
               </div>
            </Link>

            {/* Claim Card */}
            <Link to="/explore" className={`group flex items-center justify-center gap-6 p-8 rounded-2xl shadow-sm transition-all hover:shadow-md ${isDark ? 'bg-[#1e293b] hover:bg-[#334155]' : 'bg-white hover:-translate-y-1'}`}>
               <div className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${isDark ? 'bg-[#334155] text-[#94a3b8]' : 'bg-[#f1f5f9] text-[#64748b]'}`}>
                 <UserCheck size={32} />
               </div>
               <div>
                  <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>CLAIM YOUR <span className="text-[#38bdf8]">BUSINESS</span></h3>
               </div>
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}
