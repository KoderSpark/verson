import { useTheme } from '../context/ThemeContext';

interface KPICardProps {
  label: string;
  value: string;
  sub?: string;
  icon: React.ReactNode;
  color?: string;
  trend?: number;
}

export function KPICard({ label, value, sub, icon, color = '#2563eb', trend }: KPICardProps) {
  const { isDark } = useTheme();
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center shadow-sm" style={{ background: `${color}15`, color }}>
          {icon}
        </div>
        {trend !== undefined && (
          <span className={`badge ${trend >= 0 ? 'badge-green' : 'badge-rose'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <p className={`text-2xl font-bold tracking-tight mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{value}</p>
      <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</p>
      {sub && <p className={`text-[11px] mt-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{sub}</p>}
    </div>
  );
}

interface MetricBadgeProps {
  label: string;
  value: string;
  color?: string;
}

export function MetricBadge({ label, value, color = '#2563eb' }: MetricBadgeProps) {
  const { isDark } = useTheme();
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md border text-[13px] ${isDark ? 'border-[#1f2937] bg-[#111827]' : 'border-[#e2e8f0] bg-[#f8fafc]'}`}>
      <span className="w-2 h-2 rounded-full" style={{ background: color }} />
      <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>{label}</span>
      <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{value}</span>
    </div>
  );
}

interface SkeletonCardProps {
  count?: number;
}

export function SkeletonCard({ count = 1 }: SkeletonCardProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card p-5">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg skeleton" />
            <div className="flex-1">
              <div className="h-4 w-32 rounded skeleton mb-2" />
              <div className="h-3 w-20 rounded skeleton" />
            </div>
          </div>
          <div className="h-3 w-full rounded skeleton mb-2" />
          <div className="h-3 w-3/4 rounded skeleton" />
        </div>
      ))}
    </>
  );
}

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
