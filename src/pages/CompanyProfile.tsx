import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Globe, Users, DollarSign, TrendingUp, Building2,
  MapPin, CheckCircle2, ExternalLink, Share2, Link2, GitBranch,
  Package, Newspaper, Star, Calendar, Award
} from 'lucide-react';
import { companies } from '../data/companies';
import { useTheme } from '../context/ThemeContext';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar
} from 'recharts';
import CompanyCard from '../components/CompanyCard';
import { jobsByCompany } from '../data/jobs';
import type { Job } from '../data/jobs';

const TABS = ['Overview', 'Products', 'Financials', 'Leadership', 'Jobs', 'News', 'Locations', 'Similar'];

export default function CompanyProfile() {
  const { id } = useParams<{ id: string }>();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('Overview');
  const company = companies.find(c => c.id === id);

  if (!company) return (
    <div className={`min-h-screen flex items-center justify-center pt-16 ${isDark ? 'bg-[#0a0e1a] text-white' : 'bg-[#f8fafc] text-slate-900'}`}>
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Company Not Found</h2>
        <Link to="/explore" className="text-[#2563eb] hover:underline">← Back to Explore</Link>
      </div>
    </div>
  );

  const similar = companies.filter(c => c.industry === company.industry && c.id !== company.id).slice(0, 3);

  return (
    <div className={`min-h-screen pt-16 ${isDark ? 'bg-[#0a0e1a]' : 'bg-[#f8fafc]'}`}>
      {/* Hero Banner */}
      <div className="relative h-40 overflow-hidden" style={{ background: `linear-gradient(135deg, ${company.color}20, ${company.color}05, transparent)` }}>
        <div className={`absolute inset-0 ${isDark ? 'bg-[#0a0e1a]/60' : 'bg-white/40'} backdrop-blur-md`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Header */}
        <div className="relative -mt-12 mb-8">
          <div className="card p-6 shadow-md">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Logo */}
              <div className="w-20 h-20 rounded-xl flex items-center justify-center text-white text-2xl font-black shadow-sm flex-shrink-0" style={{ background: company.color }}>
                {company.logo}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{company.name}</h1>
                  {company.verified && <CheckCircle2 size={18} className="text-[#2563eb]" />}
                  {company.trending && <span className="badge badge-rose text-[10px]">Trending</span>}
                </div>
                <p className={`text-[13px] mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{company.tagline}</p>
                <div className="flex flex-wrap gap-2">
                  <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-md ${isDark ? 'bg-[#1f2937] text-slate-300' : 'bg-[#f1f5f9] text-slate-600'}`}><MapPin size={11} />{company.city}, {company.country}</span>
                  <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-md ${isDark ? 'bg-[#1f2937] text-slate-300' : 'bg-[#f1f5f9] text-slate-600'}`}><Building2 size={11} />{company.industry}</span>
                  <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-md ${
                    company.type === 'Public' ? 'badge-green' : 'badge-amber'
                  }`}>{company.type}</span>
                  <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-md ${isDark ? 'bg-[#1f2937] text-slate-300' : 'bg-[#f1f5f9] text-slate-600'}`}><Calendar size={11} />Est. {company.founded}</span>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="flex gap-6 sm:flex-col sm:items-end flex-shrink-0">
                <div className="text-right">
                  <p className={`text-[15px] font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{company.revenue}</p>
                  <p className={`text-[11px] uppercase tracking-wide font-semibold ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Revenue</p>
                </div>
                <div className="text-right">
                  <p className={`text-[15px] font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{company.funding}</p>
                  <p className={`text-[11px] uppercase tracking-wide font-semibold ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Funding</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-amber-500 fill-amber-500" />
                  <span className={`text-[13px] font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{company.rating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Back */}
        <div className="mb-6">
          <Link to="/explore" className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
            <ArrowLeft size={14} />
            Back to Explore
          </Link>
        </div>

        {/* Tabs */}
        <div className={`sticky top-16 z-20 ${isDark ? 'bg-[#0a0e1a]' : 'bg-[#f8fafc]'} py-2 mb-6 border-b ${isDark ? 'border-[#1f2937]' : 'border-[#e2e8f0]'}`}>
          <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-[#2563eb] text-white'
                    : isDark ? 'text-slate-400 hover:text-white hover:bg-[#1f2937]' : 'text-slate-500 hover:text-slate-900 hover:bg-[#e2e8f0]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-20">
          <div className="lg:col-span-2 space-y-5">
            {/* Overview */}
            {activeTab === 'Overview' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                <div className="card p-6">
                  <h3 className={`text-[15px] font-bold tracking-tight mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>About</h3>
                  <p className={`text-[13px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{company.description}</p>
                </div>

                {/* Technologies */}
                <div className="card p-6">
                  <h3 className={`text-[15px] font-bold tracking-tight mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {company.technologies.map(t => (
                      <span key={t} className="chip text-[11px] px-2 py-1">{t}</span>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div className="card p-6">
                  <h3 className={`text-[15px] font-bold tracking-tight mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Certifications</h3>
                  <div className="flex flex-wrap gap-2">
                    {company.certifications.map(cert => (
                      <span key={cert} className="badge badge-green text-[11px] px-2 py-1">
                        <Award size={11} /> {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Clinical (if biotech) */}
                {company.therapeuticAreas && (
                  <div className="card p-6">
                    <h3 className={`text-[15px] font-bold tracking-tight mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Clinical & Regulatory</h3>
                    <div className="grid grid-cols-2 gap-4 mb-5">
                      <div className={`p-4 rounded-lg border ${isDark ? 'bg-[#111827] border-[#1f2937]' : 'bg-[#f8fafc] border-[#e2e8f0]'}`}>
                        <p className={`text-[17px] font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{company.clinicalTrials}</p>
                        <p className={`text-[11px] uppercase tracking-wide font-semibold ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Active Trials</p>
                      </div>
                      <div className={`p-4 rounded-lg border ${isDark ? 'bg-[#111827] border-[#1f2937]' : 'bg-[#f8fafc] border-[#e2e8f0]'}`}>
                        <p className={`text-[13px] font-bold text-emerald-500`}>{company.fdaStatus}</p>
                        <p className={`text-[11px] uppercase tracking-wide font-semibold ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>FDA Status</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {company.therapeuticAreas.map(a => (
                        <span key={a} className="badge badge-blue text-[11px] px-2 py-1">{a}</span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Products Tab */}
            {activeTab === 'Products' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {company.products.map(p => (
                  <div key={p.id} className="card p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#eff6ff] flex items-center justify-center flex-shrink-0 dark:bg-[#1e3a8a]/20">
                      <Package size={16} className="text-[#2563eb] dark:text-[#93c5fd]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className={`font-semibold text-[14px] ${isDark ? 'text-white' : 'text-slate-900'}`}>{p.name}</h4>
                        <span className={`badge ${
                          p.status === 'GA' || p.status === 'Commercial' ? 'badge-green' :
                          p.status === 'Phase III' ? 'badge-blue' :
                          'badge-amber'
                        } text-[10px]`}>{p.status}</span>
                      </div>
                      <p className={`text-[12px] font-medium mb-1.5 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{p.category}</p>
                      <p className={`text-[13px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{p.description}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Financials Tab */}
            {activeTab === 'Financials' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                <div className="card p-6">
                  <h3 className={`text-[15px] font-bold tracking-tight mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Revenue Trend</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={company.financials}>
                      <defs>
                        <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1f2937' : '#e2e8f0'} />
                      <XAxis dataKey="year" tick={{ fill: isDark ? '#64748b' : '#94a3b8', fontSize: 11 }} />
                      <YAxis tick={{ fill: isDark ? '#64748b' : '#94a3b8', fontSize: 11 }} />
                      <Tooltip contentStyle={{ background: isDark ? '#111827' : '#fff', border: `1px solid ${isDark ? '#1f2937' : '#e2e8f0'}`, borderRadius: '8px', fontSize: '12px' }} />
                      <Area type="monotone" dataKey="revenue" stroke="#2563eb" fill="url(#revGrad)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="card p-6">
                  <h3 className={`text-[15px] font-bold tracking-tight mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>YoY Growth (%)</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={company.financials}>
                      <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1f2937' : '#e2e8f0'} />
                      <XAxis dataKey="year" tick={{ fill: isDark ? '#64748b' : '#94a3b8', fontSize: 11 }} />
                      <YAxis tick={{ fill: isDark ? '#64748b' : '#94a3b8', fontSize: 11 }} />
                      <Tooltip contentStyle={{ background: isDark ? '#111827' : '#fff', border: `1px solid ${isDark ? '#1f2937' : '#e2e8f0'}`, borderRadius: '8px', fontSize: '12px' }} />
                      <Bar dataKey="growth" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}

            {/* Leadership Tab */}
            {activeTab === 'Leadership' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {company.executives.map(exec => (
                  <div key={exec.id} className="card p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-[13px] flex-shrink-0 shadow-sm" style={{ background: `linear-gradient(135deg, #2563eb, #7c3aed)` }}>
                      {exec.avatar}
                    </div>
                    <div>
                      <p className={`font-semibold text-[13px] ${isDark ? 'text-white' : 'text-slate-900'}`}>{exec.name}</p>
                      <p className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{exec.title}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* News Tab */}
            {activeTab === 'News' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {company.news.map(item => (
                  <div key={item.id} className="card p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#eff6ff] flex items-center justify-center flex-shrink-0 dark:bg-[#1e3a8a]/20">
                        <Newspaper size={14} className="text-[#2563eb] dark:text-[#93c5fd]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="badge badge-slate text-[9px] uppercase tracking-wider">{item.category}</span>
                          <span className={`text-[11px] font-medium ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{item.date}</span>
                        </div>
                        <p className={`text-[14px] font-semibold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.title}</p>
                        <p className={`text-[12px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{item.source}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Locations Tab */}
            {activeTab === 'Locations' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {company.locations.map(loc => (
                  <div key={loc.id} className="card p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#ecfdf5] flex items-center justify-center flex-shrink-0 dark:bg-[#059669]/20">
                      <MapPin size={16} className="text-[#10b981] dark:text-[#6ee7b7]" />
                    </div>
                    <div className="flex-1">
                      <p className={`font-semibold text-[14px] ${isDark ? 'text-white' : 'text-slate-900'}`}>{loc.city}, {loc.country}</p>
                      <p className={`text-[12px] font-medium ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{loc.type}</p>
                    </div>
                    {loc.type === 'HQ' && <span className="badge badge-blue">HQ</span>}
                  </div>
                ))}
              </motion.div>
            )}

            {/* Jobs Tab */}
            {activeTab === 'Jobs' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {(jobsByCompany[company.id] || []).length > 0 ? (
                  (jobsByCompany[company.id] || []).map((job: Job) => (
                    <div key={job.id} className="card p-5">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h4 className={`font-semibold text-[14px] ${isDark ? 'text-white' : 'text-slate-900'}`}>{job.title}</h4>
                            <span className={`badge ${
                              job.type === 'Remote' ? 'badge-green' :
                              job.type === 'Full-time' ? 'badge-blue' :
                              'badge-amber'
                            }`}>{job.type}</span>
                          </div>
                          <div className={`flex flex-wrap gap-3 text-[12px] font-medium mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            <span>🏢 {job.department}</span>
                            <span>📍 {job.location}</span>
                            <span>💼 {job.experience}</span>
                            <span>📅 Posted {job.posted}</span>
                          </div>
                          <p className={`text-[13px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{job.description}</p>
                        </div>
                        <button className="btn btn-primary h-8 px-4 text-[12px] flex-shrink-0">
                          Apply Now
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className={`text-center py-12 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                    <p className="text-[14px] font-semibold">No open positions listed</p>
                    <p className="text-[12px] mt-1">Check back soon for new opportunities</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Similar Tab */}
            {activeTab === 'Similar' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {similar.length > 0 ? similar.map((c, i) => <CompanyCard key={c.id} company={c} view="list" index={i} />) : (
                  <p className={`text-[13px] ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>No similar companies found.</p>
                )}
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Key Facts */}
            <div className="card p-5">
              <h3 className={`text-[13px] font-bold tracking-tight uppercase mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Key Facts</h3>
              <div className="space-y-2.5">
                {[
                  { label: 'CEO', value: company.ceo, icon: <Users size={14} /> },
                  { label: 'Employees', value: company.employees, icon: <Users size={14} /> },
                  { label: 'Revenue', value: company.revenue, icon: <DollarSign size={14} /> },
                  { label: 'Funding', value: company.funding, icon: <TrendingUp size={14} /> },
                  { label: 'Founded', value: String(company.founded), icon: <Calendar size={14} /> },
                  { label: 'Website', value: company.website, icon: <Globe size={14} />, link: true },
                ].map(({ label, value, icon, link }) => (
                  <div key={label} className={`flex items-center justify-between py-1.5 border-b last:border-0 ${isDark ? 'border-[#1f2937]' : 'border-[#e2e8f0]'}`}>
                    <div className={`flex items-center gap-1.5 text-[12px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {icon} {label}
                    </div>
                    {link
                      ? <a href={`https://${value}`} target="_blank" rel="noopener noreferrer" className="text-[12px] font-medium text-[#2563eb] hover:underline flex items-center gap-0.5">{value} <ExternalLink size={10} /></a>
                      : <span className={`text-[12px] font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>{value}</span>
                    }
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="card p-5">
              <h3 className={`text-[13px] font-bold tracking-tight uppercase mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Social Links</h3>
              <div className="flex gap-2">
                {company.socialMedia.linkedin && <a href={company.socialMedia.linkedin} className="btn btn-secondary flex-1 py-1.5 px-0 text-[11px]"><Link2 size={12} /> LinkedIn</a>}
                {company.socialMedia.twitter && <a href={company.socialMedia.twitter} className="btn btn-secondary flex-1 py-1.5 px-0 text-[11px]"><Share2 size={12} /> Twitter</a>}
                {company.socialMedia.github && <a href={company.socialMedia.github} className="btn btn-secondary flex-1 py-1.5 px-0 text-[11px]"><GitBranch size={12} /> GitHub</a>}
              </div>
            </div>

            {/* Tags */}
            <div className="card p-5">
              <h3 className={`text-[13px] font-bold tracking-tight uppercase mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Tags</h3>
              <div className="flex flex-wrap gap-2">
                {company.tags.map(t => (
                  <span key={t} className="chip text-[11px] px-2 py-1">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
