import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Grid3X3, List, Table, X, ChevronDown, SlidersHorizontal, CheckCircle2, Star, ArrowUpRight } from 'lucide-react';
import { companies } from '../data/companies';
import CompanyCard from '../components/CompanyCard';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

// AG Grid imports
import { AgGridReact } from 'ag-grid-react';
import type { ColDef } from 'ag-grid-community';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
ModuleRegistry.registerModules([AllCommunityModule]);

type ViewMode = 'grid' | 'list' | 'table';

const FILTERS = {
  industry: [
    'Pharmaceuticals & Drugs',
    'Biologics & Vaccines',
    'Medical Devices',
    'Biotechnology',
    'Contract Research (CRO)',
    'Contract Manufacturing (CDMO)',
    'Animal Health & Veterinary',
    'Cosmetics & Personal Care',
    'Food, Beverage & Supplements',
    'Diagnostics & Lab Services',
    'Digital Health & MedTech',
    'Radiation-Emitting Devices',
  ],
  country: ['United States', 'United Kingdom', 'Germany', 'Japan', 'Switzerland', 'India', 'France', 'Singapore'],
  type: ['Public', 'Private', 'Startup', 'Non-Profit'],
  size: ['1–50', '51–200', '201–1K', '1K–5K', '5K–10K', '10K+'],
};

// AG Grid cell renderers
function NameCellRenderer({ data }: { data: any }) {
  return (
    <Link to={`/company/${data.id}`} className="flex items-center gap-3 group leading-normal mt-1.5">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0" style={{ background: data.color }}>
        {data.logo}
      </div>
      <div className="min-w-0 flex flex-col justify-center">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="font-semibold text-[13px] truncate group-hover:text-[#2563eb] transition-colors leading-none">{data.name}</span>
          {data.verified && <CheckCircle2 size={12} className="text-[#2563eb] flex-shrink-0" />}
        </div>
        <span className="text-[11px] text-slate-500 truncate block leading-none">{data.city}</span>
      </div>
    </Link>
  );
}

function TypeCellRenderer({ value }: { value: string }) {
  const colors: Record<string, string> = {
    Public: 'badge-green', Private: 'badge-violet', Startup: 'badge-amber', 'Non-Profit': 'badge-slate'
  };
  return (
    <div className="flex items-center h-full">
      <span className={`badge ${colors[value]} leading-normal`}>
        {value}
      </span>
    </div>
  );
}

function RatingCellRenderer({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-1.5 h-full leading-normal">
      <Star size={12} className="text-amber-500 fill-amber-500" />
      <span className="text-[13px] font-semibold">{value}</span>
    </div>
  );
}

function ActionCellRenderer({ data }: { data: any }) {
  return (
    <div className="flex items-center h-full">
      <Link to={`/company/${data.id}`} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#eff6ff] text-[#2563eb] text-[11px] font-semibold hover:bg-[#dbeafe] transition-colors dark:bg-[#1e3a8a]/20 dark:text-[#93c5fd] dark:hover:bg-[#1e3a8a]/40 leading-normal">
        View <ArrowUpRight size={11} />
      </Link>
    </div>
  );
}

const COL_DEFS: ColDef[] = [
  { field: 'name', headerName: 'Company', flex: 2, minWidth: 200, cellRenderer: NameCellRenderer, sortable: true, filter: true },
  { field: 'industry', headerName: 'Industry', flex: 2, minWidth: 160, sortable: true, filter: true },
  { field: 'type', headerName: 'Type', width: 110, cellRenderer: TypeCellRenderer, sortable: true, filter: true },
  { field: 'country', headerName: 'Country', width: 140, sortable: true, filter: true },
  { field: 'employees', headerName: 'Employees', width: 130, sortable: false },
  { field: 'revenue', headerName: 'Revenue', width: 110, sortable: false },
  { field: 'funding', headerName: 'Funding', width: 110, sortable: false },
  { field: 'rating', headerName: 'Rating', width: 100, cellRenderer: RatingCellRenderer, sortable: true },
  { field: 'id', headerName: '', width: 90, cellRenderer: ActionCellRenderer, sortable: false, filter: false },
];

export default function ExplorePage() {
  const { isDark } = useTheme();
  const [view, setView] = useState<ViewMode>('grid');
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const [sortBy, setSortBy] = useState('name');

  const toggleFilter = (key: string, val: string) => {
    setActiveFilters(prev => {
      const cur = prev[key] || [];
      return { ...prev, [key]: cur.includes(val) ? cur.filter(v => v !== val) : [...cur, val] };
    });
  };

  const clearFilters = () => setActiveFilters({});
  const activeCount = Object.values(activeFilters).flat().length;

  const filtered = useMemo(() => {
    let result = [...companies];
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    if (activeFilters.industry?.length) result = result.filter(c => activeFilters.industry.includes(c.industry));
    if (activeFilters.country?.length) result = result.filter(c => activeFilters.country.includes(c.country));
    if (activeFilters.type?.length) result = result.filter(c => activeFilters.type.includes(c.type));
    if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'founded') result.sort((a, b) => b.founded - a.founded);
    return result;
  }, [query, activeFilters, sortBy]);

  const gridTheme = isDark ? 'ag-theme-quartz-dark' : 'ag-theme-quartz';

  return (
    <div className={`min-h-screen pt-16 ${isDark ? 'bg-[#0a0e1a]' : 'bg-[#f8fafc]'}`}>
      {/* Sticky Header */}
      <div className={`border-b ${isDark ? 'border-[#1f2937] bg-[#0a0e1a]' : 'border-[#e2e8f0] bg-white'} sticky top-16 z-30`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            {/* Search */}
            <div className="relative flex-1 flex items-center">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className={isDark ? 'text-slate-500' : 'text-slate-400'} />
              </div>
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search directory..."
                className="input-base pl-9 pr-8"
              />
              {query && (
                <button onClick={() => setQuery('')} className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <X size={14} className={isDark ? 'text-slate-500' : 'text-slate-400'} />
                </button>
              )}
            </div>

            {/* Filter button */}
            <button
              onClick={() => setShowFilters(o => !o)}
              className={`btn ${activeCount > 0 ? (isDark ? 'bg-[#1e3a8a]/20 text-[#93c5fd] border-[#1e3a8a]/40' : 'bg-[#eff6ff] text-[#2563eb] border-[#bfdbfe]') : 'btn-secondary'}`}
            >
              <SlidersHorizontal size={14} />
              Filters
              {activeCount > 0 && <span className="ml-1 w-4 h-4 rounded-full bg-[#2563eb] text-white text-[10px] flex items-center justify-center">{activeCount}</span>}
            </button>

            {/* Sort */}
            <div className={`relative flex items-center rounded-lg border px-3 ${isDark ? 'border-[#374151] bg-[#111827]' : 'border-[#e2e8f0] bg-white'}`}>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className={`h-9 bg-transparent border-none outline-none text-[13px] font-medium appearance-none pr-5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                <option value="name">Sort: Name</option>
                <option value="rating">Sort: Rating</option>
                <option value="founded">Sort: Newest</option>
              </select>
              <ChevronDown size={12} className="absolute right-3 pointer-events-none" />
            </div>

            {/* View toggles */}
            <div className={`flex items-center p-1 rounded-lg border ${isDark ? 'border-[#374151] bg-[#111827]' : 'border-[#e2e8f0] bg-white'}`}>
              {([['grid', Grid3X3, 'Grid'], ['list', List, 'List'], ['table', Table, 'Table']] as const).map(([mode, Icon, label]) => (
                <button
                  key={mode}
                  onClick={() => setView(mode as ViewMode)}
                  title={label}
                  className={`flex items-center justify-center w-8 h-8 rounded-md transition-colors ${view === mode ? 'bg-[#2563eb] text-white shadow-sm' : isDark ? 'text-slate-400 hover:text-slate-200 hover:bg-[#1f2937]' : 'text-slate-500 hover:text-slate-900 hover:bg-[#f1f5f9]'}`}
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className={`mt-4 p-5 rounded-xl border ${isDark ? 'border-[#1f2937] bg-[#111827]' : 'border-[#e2e8f0] bg-[#f8fafc]'}`}
            >
              <div className="flex items-center justify-between mb-5">
                <p className={`text-[13px] font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Filters</p>
                {activeCount > 0 && <button onClick={clearFilters} className="text-[13px] text-rose-500 font-medium hover:underline">Clear All</button>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.entries(FILTERS).map(([key, options]) => (
                  <div key={key}>
                    <p className={`text-[11px] font-semibold uppercase tracking-wider mb-2.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{key}</p>
                    <div className="flex flex-wrap gap-1.5 max-h-[180px] overflow-y-auto pr-2 custom-scrollbar">
                      {options.map(opt => {
                        const active = activeFilters[key]?.includes(opt);
                        return (
                          <button key={opt} onClick={() => toggleFilter(key, opt)}
                            className={`text-[12px] px-2.5 py-1 rounded-md border transition-colors ${
                              active
                                ? isDark ? 'bg-[#1e3a8a]/20 border-[#1e3a8a]/40 text-[#93c5fd]' : 'bg-[#eff6ff] border-[#bfdbfe] text-[#2563eb]'
                                : isDark ? 'bg-[#1f2937] border-[#374151] text-slate-300 hover:border-[#4b5563]' : 'bg-white border-[#e2e8f0] text-slate-600 hover:border-[#cbd5e1]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className={`text-[13px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Showing <span className="font-semibold text-[#2563eb]">{filtered.length}</span> companies
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className={`text-lg font-semibold mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>No results found</p>
            <p className={`text-[13px] ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            {view === 'grid' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((c, i) => <CompanyCard key={c.id} company={c} view="grid" index={i} />)}
              </div>
            )}

            {view === 'list' && (
              <div className="flex flex-col gap-3">
                {filtered.map((c, i) => <CompanyCard key={c.id} company={c} view="list" index={i} />)}
              </div>
            )}

            {view === 'table' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-xl overflow-hidden border ${isDark ? 'border-[#1f2937]' : 'border-[#e2e8f0]'}`}
              >
                <div
                  className={gridTheme}
                  style={{
                    height: '650px',
                    width: '100%',
                    ...(isDark ? {
                      '--ag-background-color': '#111827',
                      '--ag-header-background-color': '#1f2937',
                      '--ag-odd-row-background-color': '#111827',
                      '--ag-row-hover-color': '#1f2937',
                      '--ag-border-color': '#1f2937',
                      '--ag-foreground-color': '#e2e8f0',
                      '--ag-header-foreground-color': '#94a3b8',
                      '--ag-secondary-foreground-color': '#64748b',
                    } : {
                      '--ag-background-color': '#ffffff',
                      '--ag-header-background-color': '#f8fafc',
                      '--ag-odd-row-background-color': '#ffffff',
                      '--ag-row-hover-color': '#f8fafc',
                      '--ag-border-color': '#e2e8f0',
                      '--ag-foreground-color': '#0f172a',
                      '--ag-header-foreground-color': '#64748b',
                      '--ag-secondary-foreground-color': '#94a3b8',
                    }),
                  } as React.CSSProperties}
                >
                  <AgGridReact
                    rowData={filtered}
                    columnDefs={COL_DEFS}
                    pagination={true}
                    paginationPageSize={15}
                    paginationPageSizeSelector={[15, 30, 50]}
                    rowHeight={54}
                    headerHeight={42}
                    animateRows={true}
                    suppressCellFocus={true}
                    defaultColDef={{
                      resizable: true,
                      sortable: true,
                      suppressHeaderMenuButton: true,
                    }}
                  />
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
