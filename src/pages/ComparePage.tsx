import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, X, GitCompare, CheckCircle2, Star } from 'lucide-react';
import { companies } from '../data/companies';
import { useTheme } from '../context/ThemeContext';
import type { Company } from '../data/companies';

const COMPARE_FIELDS = [
  { label: 'Industry', key: 'industry' },
  { label: 'Type', key: 'type' },
  { label: 'Country', key: 'country' },
  { label: 'Founded', key: 'founded' },
  { label: 'Employees', key: 'employees' },
  { label: 'Revenue', key: 'revenue' },
  { label: 'Funding', key: 'funding' },
  { label: 'CEO', key: 'ceo' },
  { label: 'Rating', key: 'rating' },
  { label: 'Verified', key: 'verified' },
];

export default function ComparePage() {
  const { isDark } = useTheme();
  const [selected, setSelected] = useState<Company[]>([]);
  const [query, setQuery] = useState('');

  const results = query
    ? companies.filter(c => c.name.toLowerCase().includes(query.toLowerCase()) && !selected.find(s => s.id === c.id))
    : [];

  const addCompany = (c: Company) => {
    if (selected.length < 4 && !selected.find(s => s.id === c.id)) {
      setSelected(p => [...p, c]);
      setQuery('');
    }
  };

  const removeCompany = (id: string) => setSelected(p => p.filter(c => c.id !== id));

  return (
    <div className={`min-h-screen pt-24 pb-20 ${isDark ? 'bg-[#0a0e1a]' : 'bg-[#f8fafc]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
          <div className={`inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide uppercase border ${isDark ? 'bg-[#1e3a8a]/20 border-[#1e3a8a]/40 text-[#93c5fd]' : 'bg-[#eff6ff] border-[#bfdbfe] text-[#2563eb]'}`}>
            <GitCompare size={12} /> Compare up to 4 companies
          </div>
          <h1 className={`text-3xl sm:text-4xl font-bold tracking-tight mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>Company Comparison</h1>
          <p className={`text-[15px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Side-by-side analysis of companies across key metrics</p>
        </motion.div>

        {/* Search */}
        {selected.length < 4 && (
          <div className="max-w-md mx-auto mb-8 relative">
            <div className={`relative flex items-center p-1.5 rounded-xl border transition-all ${
              isDark ? 'border-[#374151] bg-[#111827] focus-within:border-[#2563eb]' : 'border-[#e2e8f0] bg-white focus-within:border-[#2563eb]'
            }`}>
              <Search className={`ml-3 mr-2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} size={16} />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={`Add company ${selected.length + 1} of 4...`}
                className={`flex-1 bg-transparent border-none outline-none text-[14px] ${isDark ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'}`}
              />
              {query && (
                <button onClick={() => setQuery('')} className="mr-3">
                  <X size={14} className={isDark ? 'text-slate-500' : 'text-slate-400'} />
                </button>
              )}
            </div>
            {results.length > 0 && (
              <div className={`absolute z-20 w-full mt-2 rounded-xl border shadow-xl overflow-hidden ${isDark ? 'bg-[#1f2937] border-[#374151]' : 'bg-white border-[#e2e8f0]'}`}>
                {results.slice(0, 5).map(c => (
                  <button key={c.id} onClick={() => addCompany(c)} className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${isDark ? 'hover:bg-[#111827]' : 'hover:bg-slate-50'}`}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0" style={{ background: c.color }}>
                      {c.logo}
                    </div>
                    <div>
                      <p className={`text-[13px] font-semibold ${isDark ? 'text-white' : 'text-slate-800'}`}>{c.name}</p>
                      <p className={`text-[11px] font-medium ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{c.industry} · {c.country}</p>
                    </div>
                    <Plus size={14} className={`ml-auto ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {selected.length === 0 ? (
          <div className={`text-center py-24 rounded-xl border border-dashed ${isDark ? 'border-[#374151] bg-[#111827] text-slate-500' : 'border-[#cbd5e1] bg-white text-slate-500'}`}>
            <GitCompare size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-[15px] font-semibold mb-1">Start comparing companies</p>
            <p className="text-[13px]">Search and add up to 4 companies above</p>
          </div>
        ) : (
          <div className="overflow-x-auto custom-scrollbar pb-4">
            <table className="w-full border-collapse">
              {/* Company Headers */}
              <thead>
                <tr>
                  <th className={`w-40 p-4 text-left text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Metric</th>
                  {selected.map(c => (
                    <th key={c.id} className="p-4 min-w-[200px]">
                      <div className="card p-5 relative text-center flex flex-col items-center">
                        <button
                          onClick={() => removeCompany(c.id)}
                          className="absolute top-2 right-2 p-1.5 rounded-md hover:bg-rose-500/10 text-rose-500 transition-colors"
                        >
                          <X size={12} />
                        </button>
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-[15px] font-bold mb-3 shadow-sm" style={{ background: c.color }}>
                          {c.logo}
                        </div>
                        <p className={`text-[15px] font-bold tracking-tight mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{c.name}</p>
                        <p className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{c.industry}</p>
                        <div className="flex items-center justify-center gap-1 mt-2">
                          <Star size={12} className="text-amber-500 fill-amber-500" />
                          <span className={`text-[12px] font-bold ${isDark ? 'text-white' : 'text-slate-700'}`}>{c.rating}</span>
                        </div>
                      </div>
                    </th>
                  ))}
                  {selected.length < 4 && (
                    <th className="p-4 min-w-[160px]">
                      <div className={`card p-4 flex items-center justify-center h-full min-h-[140px] border-dashed ${isDark ? 'border-[#374151] bg-[#111827]' : 'border-[#cbd5e1] bg-white'}`}>
                        <div className={`text-center ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                          <Plus size={24} className="mx-auto mb-2 opacity-50" />
                          <p className="text-[12px] font-medium">Add Company</p>
                        </div>
                      </div>
                    </th>
                  )}
                </tr>
              </thead>

              {/* Data Rows */}
              <tbody>
                {COMPARE_FIELDS.map(({ label, key }) => (
                  <tr key={key} className={`border-t ${isDark ? 'border-[#1f2937]' : 'border-[#e2e8f0]'}`}>
                    <td className={`p-4 text-[12px] font-semibold tracking-wide ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</td>
                    {selected.map(c => {
                      const val = c[key as keyof Company];
                      return (
                        <td key={c.id} className="p-4">
                          <div className={`text-[13px] text-center font-semibold ${isDark ? 'text-white' : 'text-slate-700'}`}>
                            {key === 'verified'
                              ? (val ? <CheckCircle2 size={16} className="text-emerald-500 mx-auto" /> : <X size={16} className="text-rose-500 mx-auto" />)
                              : key === 'rating'
                                ? <div className="flex items-center justify-center gap-1"><Star size={12} className="text-amber-500 fill-amber-500" />{String(val)}</div>
                                : String(val)
                            }
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
