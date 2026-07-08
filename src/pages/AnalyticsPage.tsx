import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import {
  BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { KPICard } from '../components/UIComponents';
import { Building2, Globe, TrendingUp, DollarSign, Activity } from 'lucide-react';

const countryData = [
  { country: 'USA', companies: 1240 },
  { country: 'UK', companies: 380 },
  { country: 'Germany', companies: 290 },
  { country: 'Japan', companies: 210 },
  { country: 'France', companies: 185 },
  { country: 'Canada', companies: 165 },
  { country: 'Singapore', companies: 140 },
  { country: 'India', companies: 112 },
];

const industryDist = [
  { name: 'Pharma & Drugs', value: 412, color: '#2563eb' },
  { name: 'Biologics', value: 198, color: '#7c3aed' },
  { name: 'Medical Devices', value: 334, color: '#059669' },
  { name: 'Biotechnology', value: 276, color: '#10b981' },
  { name: 'CRO', value: 145, color: '#f59e0b' },
  { name: 'CDMO', value: 118, color: '#f43f5e' },
  { name: 'Digital Health', value: 287, color: '#14b8a6' },
];

const fundingTrend = [
  { year: '2020', total: 180, count: 340 },
  { year: '2021', total: 290, count: 480 },
  { year: '2022', total: 380, count: 620 },
  { year: '2023', total: 510, count: 710 },
  { year: '2024', total: 640, count: 820 },
];

const revenueBands = [
  { band: '<$10M', count: 480 },
  { band: '$10–50M', count: 620 },
  { band: '$50–200M', count: 540 },
  { band: '$200M–1B', count: 380 },
  { band: '>$1B', count: 220 },
];

export default function AnalyticsPage() {
  const { isDark } = useTheme();
  const chartTheme = {
    grid: isDark ? '#1f2937' : '#e2e8f0',
    tick: isDark ? '#64748b' : '#94a3b8',
    tooltip: { background: isDark ? '#111827' : '#fff', border: `1px solid ${isDark ? '#1f2937' : '#e2e8f0'}`, borderRadius: '8px', fontSize: '12px' },
  };

  return (
    <div className={`min-h-screen pt-24 pb-20 ${isDark ? 'bg-[#0a0e1a]' : 'bg-[#f8fafc]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className={`text-3xl sm:text-4xl font-bold tracking-tight mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Analytics Dashboard</h1>
          <p className={`text-[15px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Market intelligence and data insights across the directory</p>
        </motion.div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <KPICard label="Total Companies" value="2,847" sub="across 68 countries" icon={<Building2 size={18} />} color="#2563eb" trend={18} />
          <KPICard label="Countries Covered" value="68" sub="spanning 6 continents" icon={<Globe size={18} />} color="#059669" trend={5} />
          <KPICard label="Total Funding Tracked" value="$1.2T" sub="cumulative funding" icon={<DollarSign size={18} />} color="#10b981" trend={24} />
          <KPICard label="Active Industries" value="32" sub="unique sectors" icon={<Activity size={18} />} color="#7c3aed" trend={12} />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Companies by Country */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6">
            <h3 className={`text-[15px] font-bold tracking-tight mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Companies by Country</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={countryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} horizontal={false} />
                <XAxis type="number" tick={{ fill: chartTheme.tick, fontSize: 11 }} />
                <YAxis type="category" dataKey="country" tick={{ fill: chartTheme.tick, fontSize: 11 }} width={60} />
                <Tooltip contentStyle={chartTheme.tooltip} />
                <Bar dataKey="companies" fill="#2563eb" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Industry Distribution */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card p-6">
            <h3 className={`text-[15px] font-bold tracking-tight mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Industry Distribution</h3>
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="60%" height={220}>
                <PieChart>
                  <Pie data={industryDist} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={2} dataKey="value">
                    {industryDist.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTheme.tooltip} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {industryDist.map(item => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                      <span className={`text-[12px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{item.name}</span>
                    </div>
                    <span className={`text-[12px] font-semibold ${isDark ? 'text-white' : 'text-slate-700'}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Funding Trends */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-6 lg:col-span-2">
            <h3 className={`text-[15px] font-bold tracking-tight mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Funding Trends ($B)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={fundingTrend}>
                <defs>
                  <linearGradient id="fundGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} />
                <XAxis dataKey="year" tick={{ fill: chartTheme.tick, fontSize: 11 }} />
                <YAxis tick={{ fill: chartTheme.tick, fontSize: 11 }} />
                <Tooltip contentStyle={chartTheme.tooltip} />
                <Area type="monotone" dataKey="total" stroke="#7c3aed" fill="url(#fundGrad)" strokeWidth={2} name="Funding ($B)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Revenue Bands */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card p-6">
            <h3 className={`text-[15px] font-bold tracking-tight mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Revenue Bands</h3>
            <div className="space-y-4">
              {revenueBands.map(({ band, count }) => {
                const pct = Math.round((count / 2240) * 100);
                return (
                  <div key={band}>
                    <div className="flex justify-between text-[11px] font-medium mb-1.5">
                      <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>{band}</span>
                      <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-700'}`}>{count}</span>
                    </div>
                    <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-[#1f2937]' : 'bg-slate-100'}`}>
                      <div className="h-full rounded-full bg-[#2563eb]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
