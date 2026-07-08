import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Building2, ChevronRight } from 'lucide-react';
import { industries } from '../data/companies';
import { companies } from '../data/companies';
import IndustryCard from '../components/IndustryCard';
import CompanyCard from '../components/CompanyCard';
import { useTheme } from '../context/ThemeContext';

export default function IndustriesPage() {
  const { isDark } = useTheme();
  const { id } = useParams<{ id?: string }>();

  // If an industry ID is provided, show companies for that industry
  if (id) {
    const industry = industries.find(i => i.id === id);
    const filtered = companies.filter(c => c.industry === industry?.name);

    return (
      <div className={`min-h-screen pt-24 pb-20 ${isDark ? 'bg-[#0a0e1a]' : 'bg-[#f8fafc]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back */}
          <Link
            to="/industries"
            className={`inline-flex items-center gap-1.5 text-[13px] font-medium mb-8 transition-colors ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
          >
            <ArrowLeft size={14} /> Back to Sectors
          </Link>

          {/* Industry Header */}
          {industry && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-8 mb-10 relative overflow-hidden shadow-sm"
            >
              <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(circle at 80% 50%, ${industry.color}08, transparent 60%)` }} />
              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 shadow-sm" style={{ background: `${industry.color}15`, color: industry.color }}>
                  {industry.icon}
                </div>
                <div className="flex-1">
                  <h1 className={`text-3xl font-bold tracking-tight mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{industry.name}</h1>
                  <div className="flex flex-wrap items-center gap-4">
                    <span className={`flex items-center gap-1.5 text-[13px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}><Building2 size={14} /> {industry.companies} companies globally</span>
                    <span className="badge badge-green text-[11px]"><TrendingUp size={12} /> +{industry.growth}% YoY</span>
                    <span className={`text-[13px] font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Market Size: {industry.marketSize}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Filtered Companies */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className={`text-[17px] font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Directory Listings
              <span className="ml-2 text-[13px] font-medium text-[#2563eb]">({filtered.length} samples)</span>
            </h2>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((c, i) => (
                <CompanyCard key={c.id} company={c} index={i} />
              ))}
            </div>
          ) : (
            <div className={`text-center py-24 rounded-2xl border border-dashed ${isDark ? 'border-[#374151] bg-[#111827] text-slate-500' : 'border-[#cbd5e1] bg-white text-slate-500'}`}>
              <p className="text-[15px] font-semibold mb-1">No sample companies in this sector yet</p>
              <p className="text-[13px]">More companies will appear as the directory grows</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default: show all industries
  return (
    <div className={`min-h-screen pt-24 pb-20 ${isDark ? 'bg-[#0a0e1a]' : 'bg-[#f8fafc]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className={`text-3xl sm:text-4xl font-bold tracking-tight mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Life Sciences Sectors
          </h1>
          <p className={`text-[15px] max-w-2xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Explore {industries.length} regulated markets — click any sector to browse companies, access clinical trial data, and view competitive intelligence.
          </p>
        </motion.div>

        {/* Summary Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Sectors', value: industries.length },
            { label: 'Total Companies', value: '2,429' },
            { label: 'Avg. Growth', value: '16.8%' },
            { label: 'Market Coverage', value: '$4.3T' },
          ].map(({ label, value }) => (
            <div key={label} className="card p-5">
              <p className={`text-2xl font-bold tracking-tight mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{value}</p>
              <p className={`text-[11px] font-medium tracking-wide uppercase ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((ind, i) => (
            <IndustryCard key={ind.id} industry={ind} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
