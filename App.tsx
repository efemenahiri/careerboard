import React, { useState, useMemo, useEffect } from 'react';
import { Job, AppView } from './types';
import { MOCK_JOBS, CATEGORIES, Icons, JOB_TYPES } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.Home);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  
  // Modals & Flows
  const [applyingJob, setApplyingJob] = useState<Job | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isPostJobModalOpen, setIsPostJobModalOpen] = useState(false);
  
  // Internal Step States
  const [applyStep, setApplyStep] = useState(1);
  const [applySuccess, setApplySuccess] = useState(false);
  const [postJobStep, setPostJobStep] = useState(1);
  const [postJobSuccess, setPostJobSuccess] = useState(false);

  // Persistence for saved jobs via LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('careerboard_saved');
    if (saved) {
      try {
        setSavedJobIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved jobs", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('careerboard_saved', JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  // View navigation helper that ensures scroll to top
  const navigateTo = (newView: AppView) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSaveJob = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedJobIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const filteredJobs = useMemo(() => {
    return MOCK_JOBS.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           job.company.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLocation = job.location.toLowerCase().includes(locationQuery.toLowerCase());
      const matchesCategory = !selectedCategory || job.category === selectedCategory;
      return matchesSearch && matchesLocation && matchesCategory;
    });
  }, [searchQuery, locationQuery, selectedCategory]);

  const savedJobs = useMemo(() => {
    return MOCK_JOBS.filter(job => savedJobIds.includes(job.id));
  }, [savedJobIds]);

  const handleApplyClick = (job: Job, e: React.MouseEvent) => {
    e.stopPropagation();
    setApplyingJob(job);
    setApplyStep(1);
    setApplySuccess(false);
  };

  const closeModals = () => {
    setApplyingJob(null);
    setIsLoginModalOpen(false);
    setIsPostJobModalOpen(false);
    // Reset steps
    setApplyStep(1);
    setApplySuccess(false);
    setPostJobStep(1);
    setPostJobSuccess(false);
  };

  const finishPostJob = () => {
    setPostJobSuccess(true);
    setTimeout(() => closeModals(), 4000);
  };

  const JobCard = ({ job }: { job: Job }) => (
    <div 
      className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-2xl hover:shadow-indigo-500/5 hover:-translate-y-1 hover:border-indigo-100 transition-all duration-300 cursor-pointer group flex flex-col h-full relative"
      onClick={() => setApplyingJob(job)}
    >
      <div className="flex justify-between items-start mb-5">
        <div className="flex gap-4">
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center p-2">
             <img src={job.logo} alt={job.company} className="w-full h-full object-contain" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors text-lg">{job.title}</h3>
            <p className="text-slate-500 font-medium">{job.company}</p>
          </div>
        </div>
        <button 
          onClick={(e) => toggleSaveJob(job.id, e)}
          className={`p-2.5 rounded-full transition-all duration-200 ${savedJobIds.includes(job.id) ? 'bg-indigo-50 text-indigo-600 shadow-sm scale-110' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`}
          title={savedJobIds.includes(job.id) ? "Remove Bookmark" : "Bookmark Job"}
        >
          <Icons.Bookmark active={savedJobIds.includes(job.id)} />
        </button>
      </div>

      <div className="space-y-3 mb-6 flex-grow">
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Icons.Location />
          <span>{job.location}</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-slate-500 text-sm">
          <div className="flex items-center gap-1.5">
            <Icons.Clock />
            <span>{job.type}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Icons.Dollar />
            <span>{job.salary}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {job.tags.map(tag => (
          <span key={tag} className="px-2.5 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold rounded-md uppercase tracking-widest border border-slate-100 group-hover:bg-white transition-colors">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-slate-50">
        <button 
          onClick={(e) => handleApplyClick(job, e)}
          className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-indigo-600 transition-all active:scale-[0.98] shadow-lg shadow-slate-200"
        >
          Quick Apply
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-700 bg-slate-50">
      {/* Premium Navigation */}
      <nav className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-xl border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => navigateTo(AppView.Home)}
            >
              <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-200 group-hover:rotate-6 transition-transform">
                C
              </div>
              <span className="text-2xl font-black tracking-tighter text-slate-900 group-hover:text-indigo-600 transition-colors">CareerBoard</span>
            </div>
            
            <div className="hidden lg:flex items-center gap-10 text-sm font-semibold text-slate-500">
              <button 
                onClick={() => navigateTo(AppView.Home)}
                className={`hover:text-indigo-600 transition-all relative ${view === AppView.Home ? 'text-indigo-600' : ''}`}
              >
                Home
                {view === AppView.Home && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-indigo-600 rounded-full animate-in fade-in zoom-in-50" />}
              </button>
              <button 
                onClick={() => navigateTo(AppView.Jobs)}
                className={`hover:text-indigo-600 transition-all relative ${view === AppView.Jobs ? 'text-indigo-600' : ''}`}
              >
                Find Jobs
                {view === AppView.Jobs && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-indigo-600 rounded-full animate-in fade-in zoom-in-50" />}
              </button>
              <button 
                onClick={() => navigateTo(AppView.Saved)}
                className={`hover:text-indigo-600 transition-all relative flex items-center gap-2 ${view === AppView.Saved ? 'text-indigo-600' : ''}`}
              >
                Saved
                {savedJobIds.length > 0 && (
                  <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-full text-[10px] font-bold ring-2 ring-white">
                    {savedJobIds.length}
                  </span>
                )}
                {view === AppView.Saved && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-indigo-600 rounded-full animate-in fade-in zoom-in-50" />}
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="hidden sm:block text-sm font-bold text-slate-600 hover:text-slate-900 px-4 transition-colors"
              >
                Employer Login
              </button>
              <button 
                onClick={() => setIsPostJobModalOpen(true)}
                className="bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 active:scale-95"
              >
                Post a Job
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {view === AppView.Home && (
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
            {/* Immersive Hero */}
            <section className="relative pt-24 pb-32 lg:pt-40 lg:pb-48 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] left-[10%] w-[500px] h-[500px] bg-indigo-400/20 rounded-full blur-[140px] animate-pulse"></div>
                <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[120px] animate-pulse delay-500"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-indigo-100/30 rounded-full opacity-20"></div>
              </div>

              <div className="max-w-5xl mx-auto px-4 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-black uppercase tracking-widest mb-8 animate-bounce">
                  🚀 2,400+ NEW JOBS POSTED TODAY
                </div>
                <h1 className="text-6xl lg:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.9] lg:leading-[0.9]">
                  Hiring without <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-300% animate-gradient">the headache.</span>
                </h1>
                <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                  The modern board for world-class talent. Filter through noise, find your career peak, and join the industry leaders.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 max-w-2xl mx-auto p-2 bg-white rounded-2xl shadow-2xl shadow-indigo-100 border border-slate-100">
                  <div className="relative w-full group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                      <Icons.Search />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Product Designer, React Dev..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-transparent rounded-xl outline-none text-slate-900 font-medium placeholder:text-slate-400"
                    />
                  </div>
                  <button 
                    onClick={() => navigateTo(AppView.Jobs)}
                    className="w-full sm:w-auto px-10 py-4 bg-indigo-600 text-white font-black rounded-xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] transition-all whitespace-nowrap"
                  >
                    Browse Now
                  </button>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                   <p className="w-full text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">Popular Tags</p>
                  {CATEGORIES.slice(0, 6).map(cat => (
                    <button 
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        navigateTo(AppView.Jobs);
                      }}
                      className="px-6 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:border-indigo-600 hover:text-indigo-600 hover:shadow-lg hover:shadow-indigo-50 transition-all"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Featured Grid */}
            <section className="py-24 bg-white border-y border-slate-200/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                  <div>
                    <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tighter">Featured Roles</h2>
                    <p className="text-slate-500 font-medium text-lg">Opportunities that define careers.</p>
                  </div>
                  <button 
                    onClick={() => navigateTo(AppView.Jobs)}
                    className="flex items-center gap-2 text-indigo-600 font-black hover:gap-4 transition-all group"
                  >
                    View 400+ more <Icons.ChevronRight />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {MOCK_JOBS.slice(0, 3).map(job => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              </div>
            </section>

            {/* Why Us Section */}
            <section className="py-24 bg-slate-50">
               <div className="max-w-7xl mx-auto px-4 text-center">
                  <h2 className="text-4xl font-black text-slate-900 mb-16 tracking-tighter">Trusted by the best teams.</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 grayscale opacity-50 hover:grayscale-0 transition-all">
                    {['Linear', 'Vercel', 'Stripe', 'Notion', 'OpenAI', 'Slack'].map(brand => (
                      <div key={brand} className="h-12 bg-slate-200/40 rounded-xl flex items-center justify-center font-black text-slate-400 text-lg cursor-pointer hover:opacity-100 transition-opacity">
                        {brand}
                      </div>
                    ))}
                  </div>
               </div>
            </section>
          </div>
        )}

        {(view === AppView.Jobs || view === AppView.Saved) && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Contextual Back Button */}
            <button 
              onClick={() => navigateTo(AppView.Home)}
              className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold text-xs uppercase tracking-widest mb-8 group transition-all"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span>
              Back to Home
            </button>

            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-8">
              <div className="max-w-xl">
                <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">
                  {view === AppView.Jobs ? 'Open Opportunities' : 'Your Bookmarks'}
                </h1>
                <p className="text-lg text-slate-500 font-medium">
                  {view === AppView.Jobs 
                    ? `Curated jobs for top-tier professionals. Showing ${filteredJobs.length} roles.` 
                    : `You have ${savedJobs.length} potential next steps saved.`}
                </p>
              </div>

              {view === AppView.Jobs && (
                <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto p-2 bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600">
                      <Icons.Search />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Title or company"
                      className="pl-11 pr-4 py-3 bg-transparent outline-none w-full sm:w-64 font-medium"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="h-full w-px bg-slate-100 hidden sm:block mx-1"></div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600">
                      <Icons.Location />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Location"
                      className="pl-11 pr-4 py-3 bg-transparent outline-none w-full sm:w-64 font-medium"
                      value={locationQuery}
                      onChange={(e) => setLocationQuery(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col lg:flex-row gap-12">
              {view === AppView.Jobs && (
                <aside className="w-full lg:w-72 space-y-10 flex-shrink-0">
                  <div>
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] mb-6">Departments</h3>
                    <div className="space-y-1">
                      <button 
                        onClick={() => setSelectedCategory(null)}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-between group ${!selectedCategory ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-500 hover:bg-white hover:text-slate-900 border border-transparent hover:border-slate-100'}`}
                      >
                        All Roles
                        {!selectedCategory && <Icons.Check />}
                      </button>
                      {CATEGORIES.map(cat => (
                        <button 
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-between group ${selectedCategory === cat ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-500 hover:bg-white hover:text-slate-900 border border-transparent hover:border-slate-100'}`}
                        >
                          {cat}
                          {selectedCategory === cat && <Icons.Check />}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="relative overflow-hidden group">
                    <div className="absolute inset-0 bg-indigo-600 transition-transform group-hover:scale-105 duration-500"></div>
                    <div className="relative p-8 text-white z-10">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center mb-6">
                        <Icons.Briefcase />
                      </div>
                      <h4 className="text-xl font-black mb-3">Newsletter</h4>
                      <p className="text-indigo-100 text-sm mb-6 leading-relaxed">Don't miss out on the perfect role. Get notified daily.</p>
                      <input type="email" placeholder="Your email..." className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl outline-none placeholder:text-indigo-200 text-sm mb-4 focus:bg-white/20 transition-all" />
                      <button className="w-full py-3 bg-white text-indigo-600 text-sm font-black rounded-xl hover:bg-indigo-50 transition-colors">
                        Subscribe
                      </button>
                    </div>
                  </div>
                </aside>
              )}

              <div className="flex-grow">
                {view === AppView.Jobs ? (
                  filteredJobs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {filteredJobs.map(job => (
                        <JobCard key={job.id} job={job} />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white rounded-3xl border border-slate-200 p-24 text-center shadow-sm">
                      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-300 ring-8 ring-slate-50">
                        <Icons.Search />
                      </div>
                      <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter">Nothing here yet.</h3>
                      <p className="text-slate-500 max-w-sm mx-auto text-lg font-medium mb-10">We couldn't find any roles matching those specific filters. Try widening your search.</p>
                      <button 
                        onClick={() => { setSearchQuery(''); setLocationQuery(''); setSelectedCategory(null); }}
                        className="px-8 py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  )
                ) : (
                  savedJobs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {savedJobs.map(job => (
                        <JobCard key={job.id} job={job} />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white rounded-3xl border border-slate-200 p-24 text-center shadow-sm">
                      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-300 ring-8 ring-slate-50">
                        <Icons.Bookmark />
                      </div>
                      <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter">No saved jobs.</h3>
                      <p className="text-slate-500 max-w-sm mx-auto text-lg font-medium mb-10">Found a job you like? Bookmark it to keep track of your applications.</p>
                      <button 
                        onClick={() => navigateTo(AppView.Jobs)}
                        className="px-8 py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
                      >
                        Explore Opportunities
                      </button>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Corporate Footer */}
      <footer className="bg-white border-t border-slate-200 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-16 mb-24">
            <div className="col-span-2">
              <div 
                className="flex items-center gap-3 mb-8 cursor-pointer group"
                onClick={() => navigateTo(AppView.Home)}
              >
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl">C</div>
                <span className="text-2xl font-black tracking-tighter text-slate-900 group-hover:text-indigo-600 transition-colors">CareerBoard</span>
              </div>
              <p className="text-slate-500 font-medium max-w-sm mb-8 leading-relaxed">
                Empowering the next generation of builders, dreamers, and doers. We connect high-performing individuals with high-trust companies.
              </p>
              <div className="flex gap-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-indigo-600 cursor-pointer transition-all border border-slate-100 hover:border-indigo-100 hover:bg-white">
                    <div className="w-5 h-5 bg-current rounded-sm opacity-20" />
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-black text-slate-900 mb-8 uppercase tracking-widest text-xs">Platform</h4>
              <ul className="space-y-5 text-slate-500 text-sm font-bold">
                <li className="hover:text-indigo-600 cursor-pointer transition-colors" onClick={() => navigateTo(AppView.Jobs)}>Browse Jobs</li>
                <li className="hover:text-indigo-600 cursor-pointer transition-colors" onClick={() => navigateTo(AppView.Saved)}>Saved Roles</li>
                <li className="hover:text-indigo-600 cursor-pointer transition-colors" onClick={() => navigateTo(AppView.Jobs)}>Companies</li>
                <li className="hover:text-indigo-600 cursor-pointer transition-colors">Career Advice</li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-slate-900 mb-8 uppercase tracking-widest text-xs">For Businesses</h4>
              <ul className="space-y-5 text-slate-500 text-sm font-bold">
                <li className="hover:text-indigo-600 cursor-pointer transition-colors" onClick={() => setIsPostJobModalOpen(true)}>Post a Job</li>
                <li className="hover:text-indigo-600 cursor-pointer transition-colors" onClick={() => setIsLoginModalOpen(true)}>Employer Login</li>
                <li className="hover:text-indigo-600 cursor-pointer transition-colors">Hiring Solutions</li>
                <li className="hover:text-indigo-600 cursor-pointer transition-colors">Enterprise</li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-slate-900 mb-8 uppercase tracking-widest text-xs">Resources</h4>
              <ul className="space-y-5 text-slate-500 text-sm font-bold">
                <li className="hover:text-indigo-600 cursor-pointer transition-colors">Help Center</li>
                <li className="hover:text-indigo-600 cursor-pointer transition-colors">Terms of Service</li>
                <li className="hover:text-indigo-600 cursor-pointer transition-colors">Privacy</li>
                <li className="hover:text-indigo-600 cursor-pointer transition-colors">Cookies</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-xs font-black uppercase tracking-widest">
            <p>© 2024 CAREERBOARD INC. THE FUTURE OF WORK.</p>
            <div className="flex gap-8">
              <span className="hover:text-indigo-600 cursor-pointer">Sitemap</span>
              <span className="hover:text-indigo-600 cursor-pointer">Status</span>
            </div>
          </div>
        </div>
      </footer>

      {/* --- MODALS --- */}

      {/* Application Modal */}
      {applyingJob && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={closeModals} />
          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-bottom-10 duration-500">
            {applySuccess ? (
              <div className="p-16 text-center animate-in zoom-in-90 duration-700">
                <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 scale-110 shadow-xl shadow-green-100">
                  <Icons.Check />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Application Sent!</h2>
                <p className="text-slate-500 text-lg font-medium leading-relaxed">
                  Your profile has been submitted to <span className="text-slate-900 font-bold underline decoration-indigo-200 underline-offset-4">{applyingJob.company}</span>. 
                </p>
                <div className="mt-12 flex justify-center">
                  <div className="h-2 w-full max-w-[280px] bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 animate-[progress_4s_linear]"></div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center px-10 py-8 border-b border-slate-100 bg-slate-50/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center p-2">
                       <img src={applyingJob.logo} className="w-full h-full object-contain" alt="" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900 tracking-tight">Applying for {applyingJob.title}</h3>
                      <p className="text-sm text-slate-500 font-bold">{applyingJob.company} • {applyingJob.location}</p>
                    </div>
                  </div>
                  <button onClick={closeModals} className="p-3 hover:bg-slate-200 rounded-2xl transition-all text-slate-400 hover:text-slate-900">
                    <Icons.X />
                  </button>
                </div>

                <div className="p-10">
                  <div className="flex items-center gap-3 mb-12">
                    {[1, 2].map(step => (
                      <div key={step} className="flex-grow flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black transition-all duration-300 ${applyStep === step ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 scale-110' : applyStep > step ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                          {applyStep > step ? <Icons.Check /> : step}
                        </div>
                        <div className="flex-grow h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div className={`h-full bg-indigo-600 transition-all duration-700 ${applyStep >= step ? (applyStep > step ? 'w-full' : 'w-1/2') : 'w-0'}`} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {applyStep === 1 ? (
                    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                      <div className="space-y-5">
                        <div className="grid grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">First Name</label>
                            <input type="text" defaultValue="Alex" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all font-semibold" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Last Name</label>
                            <input type="text" defaultValue="Morgan" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all font-semibold" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Email Address</label>
                          <input type="email" defaultValue="alex.m@example.com" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all font-semibold" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Professional Summary</label>
                          <textarea rows={4} className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all resize-none font-semibold leading-relaxed" />
                        </div>
                      </div>
                      <button onClick={() => setApplyStep(2)} className="w-full py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
                        Proceed to Documents
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                      <div className="border-3 border-dashed border-slate-200 rounded-3xl p-12 text-center hover:border-indigo-600 hover:bg-indigo-50/30 transition-all cursor-pointer group bg-slate-50 relative">
                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
                        <div className="w-16 h-16 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center mx-auto mb-6 text-slate-400 group-hover:text-indigo-600 group-hover:rotate-12 transition-all">
                          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                        </div>
                        <p className="text-lg font-black text-slate-900">Upload your Resume</p>
                      </div>
                      <div className="flex gap-4">
                        <button onClick={() => setApplyStep(1)} className="flex-grow py-4 bg-slate-100 text-slate-600 font-black rounded-2xl">Back</button>
                        <button onClick={() => setApplySuccess(true)} className="flex-[2] py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition-all">Submit Application</button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Employer Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={closeModals} />
          <div className="relative bg-white w-full max-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-400">
            <div className="p-10">
              <div className="text-center mb-10">
                <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-indigo-100 mx-auto mb-6">C</div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Welcome back.</h2>
                <p className="text-slate-500 font-medium mt-2">Manage your listings and candidates.</p>
              </div>

              <div className="space-y-6">
                <button className="w-full py-3.5 px-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-center gap-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all">
                  <div className="w-5 h-5 bg-slate-100 rounded-full" />
                  Continue with Google
                </button>
                <div className="flex items-center gap-4 text-slate-300">
                  <div className="h-px flex-grow bg-slate-100"></div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">OR EMAIL</span>
                  <div className="h-px flex-grow bg-slate-100"></div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Email Address</label>
                    <input type="email" placeholder="name@company.com" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all font-semibold" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Password</label>
                      <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">Forgot?</button>
                    </div>
                    <input type="password" placeholder="••••••••" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all font-semibold" />
                  </div>
                </div>
                <button 
                  onClick={() => setIsLoginModalOpen(false)}
                  className="w-full py-4 bg-slate-900 text-white font-black rounded-2xl shadow-xl shadow-slate-200 hover:bg-indigo-600 transition-all"
                >
                  Sign In
                </button>
                <p className="text-center text-sm font-medium text-slate-500">
                  New to CareerBoard? <button className="text-indigo-600 font-black hover:underline">Create Account</button>
                </p>
              </div>
            </div>
            <button onClick={closeModals} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all">
              <Icons.X />
            </button>
          </div>
        </div>
      )}

      {/* Post a Job Modal */}
      {isPostJobModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={closeModals} />
          <div className="relative bg-white w-full max-w-3xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-500">
            {postJobSuccess ? (
              <div className="p-20 text-center animate-in zoom-in-90 duration-700">
                <div className="w-24 h-24 bg-indigo-600 text-white rounded-[2rem] flex items-center justify-center mx-auto mb-10 scale-110 shadow-2xl shadow-indigo-200 rotate-6">
                  <Icons.Check />
                </div>
                <h2 className="text-5xl font-black text-slate-900 mb-6 tracking-tighter">Live & Hiring.</h2>
                <p className="text-slate-500 text-xl font-medium max-w-sm mx-auto leading-relaxed">
                  Your listing is now visible to thousands of world-class candidates.
                </p>
                <div className="mt-12 flex justify-center">
                  <div className="h-3 w-full max-w-[320px] bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 animate-[progress_4s_linear]"></div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-[650px]">
                <div className="w-72 bg-slate-900 p-12 text-white hidden md:flex flex-col">
                   <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center font-black text-xl mb-12">C</div>
                   <h3 className="text-2xl font-black tracking-tight mb-8">Hire the best talent on earth.</h3>
                   <div className="space-y-6 flex-grow">
                      {[1, 2].map(s => (
                        <div key={s} className="flex items-center gap-4">
                           <div className={`w-1 h-12 rounded-full transition-all duration-500 ${postJobStep === s ? 'bg-indigo-600' : 'bg-white/10'}`} />
                           <div className={postJobStep === s ? 'text-white' : 'text-white/30'}>
                             <p className="text-[10px] font-black uppercase tracking-widest">Step 0{s}</p>
                             <p className="font-bold">{s === 1 ? 'Job Basics' : 'Role Details'}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                   <p className="text-xs text-white/40 font-bold">© 2024 CAREERBOARD FOR EMPLOYERS</p>
                </div>
                
                <div className="flex-grow p-12 overflow-y-auto relative border-l border-slate-100">
                   <button onClick={closeModals} className="absolute top-8 right-8 p-3 bg-slate-50 text-slate-400 hover:text-slate-900 rounded-2xl transition-all">
                     <Icons.X />
                   </button>
                   
                   {postJobStep === 1 ? (
                     <div className="animate-in fade-in slide-in-from-right-12 duration-500">
                        <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter">Job Basics</h2>
                        <p className="text-slate-500 font-medium mb-12">Tell us what you're looking for.</p>
                        
                        <div className="space-y-8">
                           <div className="space-y-2">
                              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Listing Title</label>
                              <input type="text" placeholder="e.g. Senior Product Designer" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all font-bold text-lg" />
                           </div>
                           <div className="grid grid-cols-2 gap-6">
                              <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Category</label>
                                <select className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold">
                                   {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                                </select>
                              </div>
                              <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Job Type</label>
                                <select className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold">
                                   {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
                                </select>
                              </div>
                           </div>
                        </div>
                        
                        <div className="mt-16 flex justify-end">
                           <button onClick={() => setPostJobStep(2)} className="px-12 py-5 bg-indigo-600 text-white font-black rounded-3xl shadow-2xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 transition-all">
                             Continue
                           </button>
                        </div>
                     </div>
                   ) : (
                     <div className="animate-in fade-in slide-in-from-right-12 duration-500">
                        <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter">Role Details</h2>
                        <p className="text-slate-500 font-medium mb-12">Set the expectations and rewards.</p>
                        
                        <div className="space-y-8">
                           <div className="grid grid-cols-2 gap-6">
                              <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Salary Range</label>
                                <input type="text" placeholder="e.g. $120k - $160k" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold" />
                              </div>
                              <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Location</label>
                                <input type="text" placeholder="e.g. Remote or NYC" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold" />
                              </div>
                           </div>
                           <div className="space-y-2">
                              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Role Description</label>
                              <textarea rows={6} placeholder="What will they do? What do they need?" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold resize-none leading-relaxed" />
                           </div>
                        </div>
                        
                        <div className="mt-12 flex gap-4 justify-end">
                           <button onClick={() => setPostJobStep(1)} className="px-8 py-5 bg-slate-100 text-slate-500 font-black rounded-3xl hover:bg-slate-200 transition-all">
                             Back
                           </button>
                           <button onClick={finishPostJob} className="px-12 py-5 bg-indigo-600 text-white font-black rounded-3xl shadow-2xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 transition-all">
                             Post Listing
                           </button>
                        </div>
                     </div>
                   )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-gradient {
          background-size: 300% 300%;
          animation: gradient 8s ease infinite;
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .border-3 {
          border-width: 3px;
        }
        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f8fafc;
        }
        ::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
};

export default App;