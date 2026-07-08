import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Star, TrendingUp, MapPin, CheckCircle2, Bookmark, Share2, ArrowRight } from 'lucide-react';
import type { Company } from '../data/companies';
import { useTheme } from '../context/ThemeContext';

interface CompanyCardProps {
  company: Company;
  view?: 'grid' | 'list';
  index?: number;
}

export default function CompanyCard({ company, view = 'grid', index = 0 }: CompanyCardProps) {
  const { isDark } = useTheme();

  if (view === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.04 }}
        className="card group p-4"
      >
        <Link to={`/company/${company.id}`} className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-[13px] flex-shrink-0" style={{ background: '#0f172a' }}>
            {company.logo}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className={`font-semibold text-[15px] truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>{company.name}</h3>
              {company.verified && <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0" />}
              {company.trending && (
                <span className="badge border border-amber-400 text-amber-500 bg-transparent text-[10px]">Featured</span>
              )}
            </div>
            <div className={`flex items-center gap-2 text-[12px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
               <span>{company.industry}</span>
               <span>•</span>
               <div className="flex items-center gap-1">
                 <MapPin size={11} />
                 {company.city}, {company.country}
               </div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-8 flex-shrink-0">
            <div className="text-right">
              <p className={`text-[13px] font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{company.revenue}</p>
              <p className={`text-[11px] ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Revenue</p>
            </div>
            <div className="text-right">
              <p className={`text-[13px] font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{company.employees}</p>
              <p className={`text-[11px] ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Employees</p>
            </div>
          </div>
          <ArrowRight size={16} className={`flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity ml-4 ${isDark ? 'text-emerald-500' : 'text-emerald-600'}`} />
        </Link>
      </motion.div>
    );
  }

  // Grid view
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="card group flex flex-col"
    >
      <Link to={`/company/${company.id}`} className="flex flex-col h-full p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{ background: '#0f172a' }}>
            {company.logo}
          </div>
          <div className="flex items-center gap-2">
             {company.trending && (
                <span className="px-2.5 py-1 rounded-full border border-amber-400 text-amber-500 text-[11px] font-medium bg-transparent">Featured</span>
             )}
             <button className={`p-1.5 rounded-lg transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 ${isDark ? 'text-slate-400' : 'text-slate-400'}`}>
               <Bookmark size={16} />
             </button>
          </div>
        </div>

        <div>
            <div className="flex items-center gap-1.5 mb-1">
              <h3 className={`font-semibold text-[17px] leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{company.name}</h3>
              {company.verified && <CheckCircle2 size={16} className="text-emerald-500" />}
            </div>
            <div className={`flex items-center gap-2 text-[12px] mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              <span>{company.industry}</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                 <MapPin size={11} />
                 {company.city}, {company.country}
              </div>
            </div>
        </div>

        {/* Tagline */}
        <p className={`text-[14px] leading-relaxed mb-4 line-clamp-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{company.tagline}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {company.tags.slice(0, 3).map(t => (
            <span key={t} className={`px-2.5 py-1 rounded-full text-[12px] font-medium ${isDark ? 'bg-[#1f2937] text-slate-300' : 'bg-slate-100 text-slate-700'}`}>{t}</span>
          ))}
        </div>

        <div className={`mt-auto pt-4 border-t flex items-center justify-between ${isDark ? 'border-[#1f2937]' : 'border-slate-100'}`}>
          <div className="flex items-center gap-1">
             {[1,2,3,4,5].map(star => (
                 <Star key={star} size={12} className={star <= Math.round(company.rating) ? "text-amber-400 fill-amber-400" : "text-slate-300 fill-slate-300 dark:text-slate-600 dark:fill-slate-600"} />
             ))}
             <span className={`text-[13px] font-medium ml-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{company.rating}</span>
          </div>
          <div className={`flex items-center gap-1.5 text-[13px] font-medium transition-colors ${isDark ? 'text-emerald-400 group-hover:text-emerald-300' : 'text-emerald-600 group-hover:text-emerald-500'}`}>
             <Share2 size={14} className={isDark ? 'text-slate-400' : 'text-slate-400'} />
             <span className="ml-2">View <ArrowRight size={14} className="inline-block ml-0.5" /></span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
