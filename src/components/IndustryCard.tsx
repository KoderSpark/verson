import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface Industry {
  id: string;
  name: string;
  icon: string;
  companies: number;
  growth: number;
  marketSize: string;
  color: string;
  featured: string[];
}

export default function IndustryCard({ industry, index = 0 }: { industry: Industry; index?: number }) {
  const { isDark } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="card group flex flex-col"
    >
      <Link to={`/industries/${industry.id}`} className="flex flex-col h-full p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shadow-sm"
              style={{ background: `${industry.color}15`, color: industry.color }}
            >
              {industry.icon}
            </div>
            <div>
              <h3 className={`font-semibold text-[15px] ${isDark ? 'text-white' : 'text-slate-900'}`}>{industry.name}</h3>
              <div className="flex items-center gap-1 text-[12px] text-emerald-500 font-medium mt-0.5">
                <TrendingUp size={11} />
                +{industry.growth}% YoY
              </div>
            </div>
          </div>
          <ArrowRight size={14} className={`opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
        </div>

        <div className="grid grid-cols-2 gap-2 mb-5">
          <div className={`rounded-lg p-2.5 ${isDark ? 'bg-[#1f2937]' : 'bg-[#f8fafc]'}`}>
            <p className={`text-[15px] font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{industry.companies}</p>
            <p className={`text-[11px] ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Companies</p>
          </div>
          <div className={`rounded-lg p-2.5 ${isDark ? 'bg-[#1f2937]' : 'bg-[#f8fafc]'}`}>
            <p className={`text-[15px] font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{industry.marketSize}</p>
            <p className={`text-[11px] ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Market Size</p>
          </div>
        </div>

        <div className="mt-auto">
          <p className={`text-[11px] font-semibold tracking-wide uppercase mb-2 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Featured</p>
          <div className="flex flex-wrap gap-1.5">
            {industry.featured?.map(f => (
              <span key={f} className="chip text-[10px] py-0.5 px-2">{f}</span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
