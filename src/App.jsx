import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  Bell,
  Briefcase,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  Edit3,
  GraduationCap,
  LayoutDashboard,
  LineChart,
  LogOut,
  Menu,
  MessageSquare,
  PlusCircle,
  Settings,
  Star,
  Trash2,
  User,
  Users,
  X,
} from 'lucide-react';

const initialInternships = [
  {
    id: 'int-1',
    title: 'Frontend Product Sprint',
    company: 'NovaTech',
    dates: '2026-06-01 — 2026-08-30',
    description: 'Building UI modules for the internship feedback ecosystem with weekly mentor reviews.',
    role: 'Intern',
    status: 'Active',
    participants: [
      { name: 'Ariana Fox', role: 'Mentor', status: 'Active' },
      { name: 'Liam Cruz', role: 'Intern', status: 'Active' },
      { name: 'Mia Stone', role: 'HR', status: 'Active' },
    ],
    feedback: [
      { name: 'Ariana Fox', rating: 5, comment: 'Great ownership and clean code delivery.', date: '2026-06-11' },
      { name: 'Mia Stone', rating: 4, comment: 'Strong communication during standups.', date: '2026-06-10' },
    ],
    photos: [
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 'int-2',
    title: 'Data Insights Lab',
    company: 'Quantique',
    dates: '2026-09-05 — 2026-11-20',
    description: 'Analyzing intern feedback sentiment and designing predictive engagement dashboards.',
    role: 'Analyst Intern',
    status: 'Upcoming',
    participants: [
      { name: 'Noah Kim', role: 'Mentor', status: 'Upcoming' },
      { name: 'Emma Bell', role: 'Intern', status: 'Upcoming' },
    ],
    feedback: [
      { name: 'Noah Kim', rating: 5, comment: 'Excellent prep and curiosity.', date: '2026-05-25' },
    ],
    photos: [
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 'int-3',
    title: 'Talent Ops Program',
    company: 'PeopleFirst',
    dates: '2026-02-10 — 2026-05-20',
    description: 'Optimizing onboarding flows and creating intern growth plans with HR leadership.',
    role: 'HR Intern',
    status: 'Completed',
    participants: [
      { name: 'Sara Ng', role: 'HR', status: 'Completed' },
      { name: 'Dan Holt', role: 'Intern', status: 'Completed' },
    ],
    feedback: [
      { name: 'Sara Ng', rating: 4, comment: 'Very reliable in execution.', date: '2026-03-20' },
    ],
    photos: [
      'https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=800&q=80',
    ],
  },
];

const navItems = [
  { key: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'feedback', label: 'Feedback', icon: MessageSquare },
  { key: 'analytics', label: 'Analytics', icon: LineChart },
  { key: 'settings', label: 'Settings', icon: Settings },
];

const statCards = [
  { key: 'interns', label: 'Total Interns', icon: Users },
  { key: 'feedback', label: 'Feedback Received', icon: ClipboardList },
  { key: 'rating', label: 'Average Rating', icon: Star },
  { key: 'active', label: 'Active Programs', icon: Briefcase },
];

const useRevealOnScroll = (deps = []) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const nodes = Array.from(ref.current.querySelectorAll('[data-reveal]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.2 },
    );
    nodes.forEach((node, idx) => {
      node.style.transitionDelay = `${idx * 90}ms`;
      observer.observe(node);
    });
    return () => observer.disconnect();
  }, deps);

  return ref;
};

const Counter = ({ value, suffix = '' }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let current = 0;
    const totalFrames = 50;
    const step = value / totalFrames;
    const id = setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        clearInterval(id);
      } else {
        setCount(Number(current.toFixed(1)));
      }
    }, 2000 / totalFrames);
    return () => clearInterval(id);
  }, [value]);

  return <span>{count}{suffix}</span>;
};

export default function App() {
  const [page, setPage] = useState('login');
  const [activeSection, setActiveSection] = useState('overview');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [internships, setInternships] = useState(initialInternships);
  const [selectedInternshipId, setSelectedInternshipId] = useState(initialInternships[0].id);
  const [sortBy, setSortBy] = useState('date');

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [createForm, setCreateForm] = useState({
    title: '', company: '', dates: '', description: '', role: '',
  });
  const [createError, setCreateError] = useState('');
  const [createPulse, setCreatePulse] = useState(false);

  const [feedbackForm, setFeedbackForm] = useState({ name: '', rating: 5, comment: '' });

  const dashboardRef = useRevealOnScroll([page, internships.length, activeSection]);
  const internshipRef = useRevealOnScroll([page, selectedInternshipId, sortBy]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const selectedInternship = internships.find((i) => i.id === selectedInternshipId) || internships[0];

  const metrics = useMemo(() => {
    const feedbackItems = internships.flatMap((i) => i.feedback);
    const avg = feedbackItems.length
      ? feedbackItems.reduce((acc, item) => acc + item.rating, 0) / feedbackItems.length
      : 0;
    const active = internships.filter((i) => i.status === 'Active').length;
    return {
      interns: internships.length * 8,
      feedback: feedbackItems.length,
      rating: Number(avg.toFixed(1)),
      active,
    };
  }, [internships]);

  const recentFeedback = useMemo(() => internships
    .flatMap((item) => item.feedback.map((f) => ({ ...f, internship: item.title })))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5), [internships]);

  const sortedFeedback = useMemo(() => {
    if (!selectedInternship) return [];
    const arr = [...selectedInternship.feedback];
    return arr.sort((a, b) => (sortBy === 'rating'
      ? b.rating - a.rating
      : new Date(b.date) - new Date(a.date)));
  }, [selectedInternship, sortBy]);

  const handleCreate = (e) => {
    e.preventDefault();
    const values = Object.values(createForm).map((v) => v.trim());
    if (values.some((v) => !v)) {
      setCreateError('Все поля обязательны для создания стажировки.');
      return;
    }
    const [start, end] = createForm.dates.split('—').map((v) => v.trim());
    if (!start || !end || Number.isNaN(Date.parse(start)) || Number.isNaN(Date.parse(end))) {
      setCreateError('Укажите даты в формате YYYY-MM-DD — YYYY-MM-DD.');
      return;
    }

    const newInternship = {
      id: `int-${Date.now()}`,
      ...createForm,
      status: 'Upcoming',
      participants: [{ name: 'You', role: createForm.role, status: 'Upcoming' }],
      feedback: [],
      photos: [
        'https://images.unsplash.com/photo-1553028826-f4804a6dba3b?auto=format&fit=crop&w=800&q=80',
      ],
    };

    setInternships((prev) => [newInternship, ...prev]);
    setCreateForm({ title: '', company: '', dates: '', description: '', role: '' });
    setCreateError('');
    setCreatePulse(true);
    setTimeout(() => setCreatePulse(false), 400);
  };

  const handleDelete = (id) => {
    setInternships((prev) => prev.filter((item) => item.id !== id));
    if (selectedInternshipId === id && internships[1]) {
      setSelectedInternshipId(internships[1].id);
    }
  };

  const addFeedback = (e) => {
    e.preventDefault();
    if (!feedbackForm.name.trim() || !feedbackForm.comment.trim()) return;

    const payload = {
      ...feedbackForm,
      date: new Date().toISOString().slice(0, 10),
      rating: Number(feedbackForm.rating),
    };

    setInternships((prev) => prev.map((item) => (
      item.id === selectedInternship.id
        ? { ...item, feedback: [payload, ...item.feedback] }
        : item
    )));
    setFeedbackForm({ name: '', rating: 5, comment: '' });
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-100" style={{ scrollBehavior: 'smooth' }}>
      <style>{`
        :root {
          --bg-primary: #08080f;
          --accent-from: #5b5fff;
          --accent-to: #00c2ff;
          --card-bg: rgba(255, 255, 255, 0.08);
          --border: rgba(255, 255, 255, 0.15);
        }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(28px);} to {opacity: 1; transform: translateY(0);} }
        @keyframes floatBlob { 0%, 100% { transform: translateY(0px) scale(1);} 50% { transform: translateY(-18px) scale(1.06);} }
        @keyframes pulseGlow { 0%, 100% { box-shadow: 0 0 0 rgba(91,95,255,0);} 50% { box-shadow: 0 0 30px rgba(91,95,255,.45);} }
        .fade-in-up { animation: fadeInUp .9s ease both; }
        .float-blob { animation: floatBlob 8s ease-in-out infinite; }
        .reveal { opacity: 0; transform: translateY(22px); transition: all .65s ease; }
        .revealed { opacity: 1; transform: translateY(0); }
      `}</style>

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="float-blob absolute top-16 left-8 w-72 h-72 rounded-full bg-gradient-to-r from-indigo-500/30 to-cyan-400/30 blur-3xl" />
        <div className="float-blob absolute bottom-10 right-10 w-80 h-80 rounded-full bg-gradient-to-r from-violet-500/20 to-blue-400/20 blur-3xl" />
      </div>

      {page === 'login' && (
        <div className="min-h-screen flex items-center justify-center p-6 relative z-10">
          <div className="fade-in-up w-full max-w-5xl rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 md:p-14 grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 text-cyan-300 bg-white/10 px-4 py-2 rounded-full text-sm">
                <GraduationCap className="w-4 h-4" /> Internship Feedback Hub
              </div>
              <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-indigo-200 via-cyan-200 to-blue-300 bg-clip-text text-transparent leading-tight">
                INSTITUTE
              </h1>
              <p className="text-slate-200/90 text-base md:text-lg">Премиальная платформа для HR, Mentor и Intern ролей с real-time обратной связью.</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPage('dashboard');
              }}
              className="bg-[#0f1222]/80 rounded-2xl p-6 md:p-8 border border-white/20 space-y-4"
            >
              <h2 className="text-2xl font-bold">Вход в систему</h2>
              <input
                className="w-full min-h-11 rounded-xl bg-white/10 border border-white/20 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
                placeholder="Email"
                value={loginForm.email}
                onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
                required
              />
              <input
                type="password"
                className="w-full min-h-11 rounded-xl bg-white/10 border border-white/20 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
                placeholder="Пароль"
                value={loginForm.password}
                onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                required
              />
              <button
                type="submit"
                className="w-full min-h-11 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 font-semibold hover:scale-105 hover:shadow-[0_0_20px_rgba(0,194,255,0.45)] transition-all"
              >
                Перейти в /dashboard
              </button>
            </form>
          </div>
        </div>
      )}

      {page !== 'login' && (
        <div className="relative z-10">
          <header className={`sticky top-0 z-40 transition-all ${scrolled ? 'bg-[#08080f]/70 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
              <div className="font-bold text-lg bg-gradient-to-r from-indigo-300 to-cyan-300 bg-clip-text text-transparent">Internship Feedback</div>
              <div className="hidden md:flex items-center gap-4">
                <button className="min-h-11 min-w-11 rounded-xl bg-white/10 border border-white/20 hover:scale-105 transition"><Bell className="w-4 h-4 mx-auto" /></button>
                <button onClick={() => setPage('login')} className="min-h-11 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:scale-105 hover:shadow-[0_0_16px_rgba(91,95,255,.45)] transition">Logout</button>
              </div>
              <button onClick={() => setMobileMenu((p) => !p)} className="md:hidden min-h-11 min-w-11 rounded-xl bg-white/10 border border-white/20">{mobileMenu ? <X className="mx-auto w-5"/> : <Menu className="mx-auto w-5"/>}</button>
            </div>
          </header>

          <div className="max-w-[1400px] mx-auto p-4 md:p-8 grid lg:grid-cols-[300px_1fr] gap-6" ref={dashboardRef}>
            <aside className={`${mobileMenu ? 'block' : 'hidden'} lg:block reveal rounded-3xl border border-white/20 bg-[#0d1020]/90 backdrop-blur-xl p-5 space-y-6 h-fit lg:sticky lg:top-24`}>
              <div className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.key}
                      onClick={() => { setActiveSection(item.key); setMobileMenu(false); }}
                      className={`w-full min-h-11 px-3 py-2 rounded-xl flex items-center gap-3 transition ${activeSection === item.key ? 'bg-gradient-to-r from-indigo-500/40 to-cyan-500/40 border border-cyan-300/40' : 'bg-white/5 hover:bg-white/10'}`}
                    >
                      <Icon className="w-4 h-4" /> {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                <button onClick={() => setShowProfileMenu((p) => !p)} className="w-full flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 flex items-center justify-center"><User className="w-5 h-5" /></div>
                    <div className="text-left"><div className="font-semibold">Alex HR</div><div className="text-xs text-slate-300">Talent Lead</div></div>
                  </div>
                  <ChevronDown className={`w-4 h-4 transition ${showProfileMenu ? 'rotate-180' : ''}`} />
                </button>
                {showProfileMenu && (
                  <div className="mt-3 space-y-2 text-sm">
                    <button className="w-full text-left px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10">Profile</button>
                    <button className="w-full text-left px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 flex items-center gap-2"><LogOut className="w-3 h-3"/>Sign out</button>
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-semibold mb-3">Internship Status</h3>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {['Active', 'Completed', 'Upcoming'].map((status) => (
                    <div key={status} className="rounded-xl bg-white/5 border border-white/10 p-2 text-center">{status}<div className="font-bold text-cyan-300 mt-1">{internships.filter((i) => i.status === status).length}</div></div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">All Internships</h3>
                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {internships.map((item) => (
                    <button key={item.id} onClick={() => { setSelectedInternshipId(item.id); setPage('internship'); }} className="w-full text-left rounded-xl bg-white/5 border border-white/10 p-3 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(0,194,255,.28)] transition">
                      <div className="font-medium text-sm">{item.title}</div>
                      <div className="text-xs text-slate-300">{item.company} • {item.status}</div>
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <main className="space-y-6">
              <section id="overview" data-reveal className="reveal rounded-3xl border border-white/20 bg-[#0d1020]/90 backdrop-blur-xl p-6">
                <h2 className="text-2xl md:text-3xl font-bold mb-5">Overview</h2>
                <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {statCards.map((card) => {
                    const Icon = card.icon;
                    const value = metrics[card.key];
                    return (
                      <div key={card.key} className="rounded-2xl border border-white/15 bg-white/5 p-4 hover:scale-[1.03] hover:-translate-y-1 hover:border-cyan-300/60 hover:shadow-[0_0_22px_rgba(0,194,255,.28)] transition">
                        <div className="flex justify-between items-start mb-4"><span className="text-slate-300 text-sm">{card.label}</span><Icon className="w-4 h-4 text-cyan-300" /></div>
                        <div className="text-3xl font-bold text-white">
                          <Counter value={value} suffix={card.key === 'rating' ? '★' : ''} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section id="feedback" data-reveal className="reveal rounded-3xl border border-white/20 bg-[#0d1020]/90 backdrop-blur-xl p-6">
                <h3 className="text-xl font-semibold mb-4">Recent Feedback</h3>
                <div className="space-y-3">
                  {recentFeedback.map((fb, idx) => (
                    <div key={`${fb.name}-${idx}`} className="rounded-xl bg-white/5 border border-white/10 p-4 flex items-center justify-between hover:bg-white/10 transition">
                      <div>
                        <div className="font-medium">{fb.name} <span className="text-xs text-slate-300">on {fb.internship}</span></div>
                        <div className="text-sm text-slate-300">{fb.comment}</div>
                      </div>
                      <div className="text-yellow-300 font-semibold">{fb.rating}.0</div>
                    </div>
                  ))}
                </div>
              </section>

              <section id="analytics" data-reveal className="reveal rounded-3xl border border-white/20 bg-[#0d1020]/90 backdrop-blur-xl p-6">
                <h3 className="text-xl font-semibold mb-4">Analytics</h3>
                <div className="grid lg:grid-cols-2 gap-5">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 overflow-x-auto">
                    <svg width="100%" height="200" viewBox="0 0 360 200" className="min-w-[320px]">
                      <defs>
                        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#5b5fff" />
                          <stop offset="100%" stopColor="#00c2ff" />
                        </linearGradient>
                      </defs>
                      <polyline fill="none" stroke="url(#lineGrad)" strokeWidth="5" points="20,160 80,120 140,130 200,80 260,95 320,40" />
                      {[20, 80, 140, 200, 260, 320].map((x, idx) => <circle key={x} cx={x} cy={[160, 120, 130, 80, 95, 40][idx]} r="5" fill="#00c2ff" />)}
                    </svg>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-end gap-4 overflow-x-auto">
                    {[45, 80, 60, 95, 72].map((v, idx) => (
                      <div key={idx} className="flex-1 min-w-[44px] bg-gradient-to-t from-indigo-500 to-cyan-400 rounded-t-xl" style={{ height: `${v * 1.4}px` }} />
                    ))}
                  </div>
                </div>
              </section>

              <section data-reveal className="reveal rounded-3xl border border-white/20 bg-[#0d1020]/90 backdrop-blur-xl p-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Upcoming Internships</h3>
                    <div className="space-y-3">
                      {internships.filter((i) => i.status !== 'Completed').map((item) => (
                        <div key={item.id} className="rounded-xl border border-white/10 bg-white/5 p-4 hover:scale-[1.03] hover:-translate-y-1 hover:border-indigo-300/60 transition">
                          <div className="font-medium">{item.title}</div>
                          <div className="text-sm text-slate-300">{item.company} • {item.dates}</div>
                          <div className="flex gap-2 mt-3">
                            <button className="min-h-11 px-3 rounded-lg bg-white/10 hover:bg-white/20"><Edit3 className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(item.id)} className="min-h-11 px-3 rounded-lg bg-rose-500/20 hover:bg-rose-500/35"><Trash2 className="w-4 h-4" /></button>
                            <button onClick={() => { setSelectedInternshipId(item.id); setPage('internship'); }} className="min-h-11 px-4 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 hover:scale-105 transition">Open</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleCreate} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <h3 className="text-xl font-semibold mb-4">Добавление нового дня / стажировки</h3>
                    <div className="grid gap-3">
                      {[
                        ['title', 'Название'],
                        ['company', 'Компания'],
                        ['dates', 'Даты (YYYY-MM-DD — YYYY-MM-DD)'],
                        ['role', 'Роль'],
                      ].map(([key, label]) => (
                        <input key={key} className="w-full min-h-11 rounded-xl bg-[#0b0e1d] border border-white/20 px-3" placeholder={label} value={createForm[key]} onChange={(e) => setCreateForm((p) => ({ ...p, [key]: e.target.value }))} />
                      ))}
                      <textarea className="w-full rounded-xl bg-[#0b0e1d] border border-white/20 px-3 py-2 min-h-24" placeholder="Описание" value={createForm.description} onChange={(e) => setCreateForm((p) => ({ ...p, description: e.target.value }))} />
                      {createError && <p className="text-rose-300 text-sm">{createError}</p>}
                      <button type="submit" className={`min-h-11 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 font-semibold hover:scale-105 transition ${createPulse ? 'animate-[pulseGlow_0.4s_ease]' : ''}`}>
                        <PlusCircle className="w-4 h-4 inline mr-2" />Создать
                      </button>
                    </div>
                  </form>
                </div>
              </section>
            </main>
          </div>

          {page === 'internship' && selectedInternship && (
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 pb-10" ref={internshipRef}>
              <section data-reveal className="reveal fade-in-up rounded-3xl border border-white/20 bg-[#0d1020]/95 backdrop-blur-xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl md:text-3xl font-bold">{selectedInternship.title}</h2>
                  <button onClick={() => setPage('dashboard')} className="min-h-11 px-4 rounded-xl bg-white/10 hover:bg-white/20 transition">Назад к Dashboard</button>
                </div>
                <p className="text-slate-300">{selectedInternship.company} • {selectedInternship.dates}</p>
                <p className="text-slate-200">{selectedInternship.description}</p>
              </section>

              <section data-reveal className="reveal mt-6 rounded-3xl border border-white/20 bg-[#0d1020]/95 p-6">
                <h3 className="text-xl font-semibold mb-3">Участники</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {selectedInternship.participants.map((p, idx) => (
                    <div key={`${p.name}-${idx}`} className="rounded-xl bg-white/5 border border-white/10 p-4">
                      <div className="font-medium">{p.name}</div>
                      <div className="text-sm text-slate-300">{p.role} • {p.status}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section data-reveal className="reveal mt-6 grid lg:grid-cols-2 gap-6">
                <form onSubmit={addFeedback} className="rounded-3xl border border-white/20 bg-[#0d1020]/95 p-6 space-y-3">
                  <h3 className="text-xl font-semibold">Добавить отзыв</h3>
                  <input className="w-full min-h-11 rounded-xl bg-white/5 border border-white/15 px-3" placeholder="Имя" value={feedbackForm.name} onChange={(e) => setFeedbackForm((p) => ({ ...p, name: e.target.value }))} />
                  <input type="number" min="1" max="5" className="w-full min-h-11 rounded-xl bg-white/5 border border-white/15 px-3" placeholder="Рейтинг" value={feedbackForm.rating} onChange={(e) => setFeedbackForm((p) => ({ ...p, rating: e.target.value }))} />
                  <textarea className="w-full rounded-xl bg-white/5 border border-white/15 px-3 py-2 min-h-24" placeholder="Комментарий" value={feedbackForm.comment} onChange={(e) => setFeedbackForm((p) => ({ ...p, comment: e.target.value }))} />
                  <button className="min-h-11 px-5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:scale-105 hover:shadow-[0_0_18px_rgba(0,194,255,.35)] transition">Добавить</button>
                </form>

                <div className="rounded-3xl border border-white/20 bg-[#0d1020]/95 p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold">Отзывы</h3>
                    <select className="bg-white/10 border border-white/20 rounded-lg px-2 py-2" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                      <option value="date">По дате</option>
                      <option value="rating">По рейтингу</option>
                    </select>
                  </div>
                  <div className="space-y-3 max-h-72 overflow-y-auto">
                    {sortedFeedback.map((fb, idx) => (
                      <div key={`${fb.name}-${idx}`} className="rounded-xl bg-white/5 border border-white/10 p-3">
                        <div className="flex justify-between"><span>{fb.name}</span><span className="text-yellow-300">{fb.rating}★</span></div>
                        <p className="text-sm text-slate-300">{fb.comment}</p>
                        <p className="text-xs text-slate-400 mt-1">{fb.date}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section data-reveal className="reveal mt-6 rounded-3xl border border-white/20 bg-[#0d1020]/95 p-6">
                <h3 className="text-xl font-semibold mb-4">Фотоальбом</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedInternship.photos.map((photo, idx) => (
                    <img key={`${photo}-${idx}`} src={photo} alt={`internship-${idx}`} className="h-48 w-full object-cover rounded-2xl border border-white/15 hover:scale-[1.03] transition" />
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
