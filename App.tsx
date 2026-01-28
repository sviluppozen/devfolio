
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, Layout, Bot, Shield, Server, 
  Zap, Wrench, CircuitBoard, Mail, Github, 
  Linkedin, Activity, ExternalLink, ArrowLeft,
  Settings, Layers, Code, Sun, Moon, Database,
  FileText, Calendar, User, ChevronRight, Terminal as TerminalIcon,
  Users, Briefcase, Home, Filter, Clock
} from 'lucide-react';
import { content as langContent } from './content';
import { Language, SkillDetail, ViewState, BlogPost } from './types';
import { SystemLoader } from './components/SystemLoader';
import { Avatar3D } from './components/Avatar3D';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { SkillWorkflow } from './components/SkillWorkflow';
import { MarkdownReader } from './components/MarkdownReader';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [lang, setLang] = useState<Language>('EN');
  const [view, setView] = useState<ViewState>('DASHBOARD');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [viewCount, setViewCount] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<SkillDetail | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [blogCategory, setBlogCategory] = useState<string>('ALL');
  
  const t = langContent[lang];

  useEffect(() => {
    document.documentElement.className = isDarkMode ? 'dark' : '';
  }, [isDarkMode]);

  useEffect(() => {
    const stored = localStorage.getItem('mainframe_views');
    const current = stored ? parseInt(stored) + 1 : 1240;
    localStorage.setItem('mainframe_views', current.toString());
    setViewCount(current);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const categories = useMemo(() => {
    const cats = new Set(t.blog.posts.map(p => p.category));
    return ['ALL', ...Array.from(cats)];
  }, [t.blog.posts]);

  const filteredPosts = useMemo(() => {
    if (blogCategory === 'ALL') return t.blog.posts;
    return t.blog.posts.filter(p => p.category === blogCategory);
  }, [t.blog.posts, blogCategory]);

  const handleSkillSelect = (skill: SkillDetail) => {
    setSelectedSkill(skill);
    setView('SKILL_DETAIL');
    window.scrollTo(0, 0);
  };

  const handlePostSelect = (post: BlogPost) => {
    setSelectedPost(post);
    setView('BLOG_POST');
    window.scrollTo(0, 0);
  };

  const handleHome = () => {
    setView('DASHBOARD');
    setSelectedSkill(null);
    setSelectedPost(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen transition-colors duration-500 bg-white dark:bg-[#050505] text-neutral-900 dark:text-neutral-100">
      <AnimatePresence>
        {isLoading && (
          <SystemLoader 
            content={t.systemLoader} 
            onComplete={() => setIsLoading(false)} 
          />
        )}
      </AnimatePresence>

      <header className="fixed top-0 left-0 right-0 z-[100] bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={handleHome}>
            <motion.div 
              whileHover={{ rotate: 180 }}
              className="w-10 h-10 bg-insta-gradient rounded-xl flex items-center justify-center shadow-lg shadow-insta-pink/20"
            >
              <Cpu size={22} className="text-white" />
            </motion.div>
            <div className="hidden sm:block">
              <h1 className="text-xs font-black uppercase tracking-widest">{t.manifest.alias}</h1>
              <p className="text-[10px] font-mono opacity-40 uppercase">{t.header.build}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-6">
            {/* Home Link */}
            <button 
              onClick={handleHome}
              className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-mono font-bold tracking-widest transition-all ${view === 'DASHBOARD' ? 'bg-insta-gradient text-white shadow-lg' : 'hover:bg-neutral-100 dark:hover:bg-neutral-900'}`}
            >
              <Home size={14} /> {t.header.home}
            </button>

            {/* Visit Counter (Requested Re-addition) */}
            <div className="hidden lg:flex items-center gap-6 border-x border-neutral-200 dark:border-neutral-800 px-6">
              <div className="flex flex-col items-end">
                <span className="text-[9px] font-mono opacity-40 uppercase tracking-tighter">{t.header.sessionTotal}</span>
                <span className="text-xs font-mono font-bold flex items-center gap-1.5 text-insta-pink">
                  <Activity size={12} /> {viewCount.toLocaleString()}
                </span>
              </div>
            </div>

            <button 
              onClick={() => { setView('BLOG_LIST'); setBlogCategory('ALL'); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-mono font-bold tracking-widest transition-all ${view === 'BLOG_LIST' || view === 'BLOG_POST' ? 'bg-insta-gradient text-white shadow-lg shadow-insta-pink/30' : 'hover:bg-neutral-100 dark:hover:bg-neutral-900'}`}
            >
              <Database size={14} /> {t.header.blog}
            </button>
            
            <div className="flex items-center bg-neutral-100 dark:bg-neutral-900 rounded-full p-1 border border-neutral-200 dark:border-neutral-800 ml-2">
              <button onClick={() => setLang(lang === 'EN' ? 'IT' : 'EN')} className="px-3 py-1.5 rounded-full text-[10px] font-mono font-bold hover:bg-white dark:hover:bg-black transition-all">
                {lang}
              </button>
              <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-1.5 rounded-full hover:bg-white dark:hover:bg-black transition-all">
                {isDarkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-insta-pink" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24 min-h-screen">
        <AnimatePresence mode="wait">
          {view === 'DASHBOARD' && (
            <motion.div 
              key="dashboard"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Profile Card */}
              <div className="lg:col-span-4 space-y-10">
                <motion.section variants={itemVariants} className="space-y-8">
                  <div className="relative group">
                    <div className="w-full aspect-square rounded-[2.5rem] bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden relative">
                      <Avatar3D isDark={isDarkMode} />
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-neutral-100/50 dark:from-black/50 via-transparent to-transparent"></div>
                      <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1 bg-white/20 dark:bg-black/20 backdrop-blur-md rounded-full border border-white/10 text-[9px] font-mono uppercase font-bold text-insta-pink">
                        <span className="w-1.5 h-1.5 bg-insta-pink rounded-full animate-pulse"></span> {t.manifest.livePreview}
                      </div>
                      <div className="absolute bottom-6 left-6 text-[9px] font-mono font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
                        <TerminalIcon size={12} /> {t.manifest.communityRole}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h1 className="text-5xl font-black uppercase tracking-tighter leading-none">{t.manifest.alias}</h1>
                    <p className="text-xs font-mono font-bold text-insta-pink uppercase tracking-widest">{t.manifest.status}</p>
                  </div>
                  <p className="text-sm leading-relaxed opacity-60 font-medium max-w-sm">{t.manifest.bio}</p>
                  
                  <div className="flex gap-4">
                    {[Github, Linkedin, Mail].map((Icon, i) => (
                      <motion.a key={i} whileHover={{ y: -3 }} href="#" className="p-3.5 border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-neutral-900 shadow-sm hover:text-insta-pink transition-all"><Icon size={20} /></motion.a>
                    ))}
                  </div>
                </motion.section>
                
                <motion.section variants={itemVariants} className="p-8 bg-insta-pink/[0.03] dark:bg-insta-pink/[0.05] rounded-[2.5rem] border border-insta-pink/10 space-y-6">
                  <div className="flex items-center gap-3 border-b border-insta-pink/10 pb-4">
                    <CircuitBoard size={18} className="text-insta-pink" />
                    <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em]">{t.tech.hardwareStack}</h2>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {t.tech.hardwareItems.map(item => (
                      <div key={item} className="text-[11px] font-bold flex items-center gap-4 opacity-50 group cursor-default">
                        <Zap size={14} className="text-insta-pink group-hover:scale-110 transition-transform" /> {item}
                      </div>
                    ))}
                  </div>
                </motion.section>
              </div>

              {/* Grid Content */}
              <div className="lg:col-span-8 space-y-16">
                <section className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] opacity-40">{t.tech.title}</h2>
                    <div className="h-px flex-grow mx-8 bg-neutral-200 dark:bg-neutral-800"></div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {t.tech.items.map((skill, i) => (
                      <motion.div
                        key={i}
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        onClick={() => handleSkillSelect(skill)}
                        className="p-8 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden"
                      >
                        <div className="absolute -top-12 -right-12 w-24 h-24 bg-insta-pink/5 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                        <div className="flex items-center justify-between mb-8 relative z-10">
                          <div className="p-4 bg-neutral-100 dark:bg-neutral-800 rounded-2xl text-insta-pink group-hover:bg-insta-gradient group-hover:text-white transition-all shadow-inner">
                            {skill.name.includes("BOT") ? <Bot size={28} /> : 
                             skill.name.includes("FRONT") ? <Layout size={28} /> :
                             skill.name.includes("CONSULENZA") || skill.name.includes("CONSULTING") || skill.name.includes("IT_CONSULTING") ? <Briefcase size={28} /> :
                             skill.name.includes("COMMUNITY") ? <Users size={28} /> : <Server size={28} />}
                          </div>
                          <div className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                            <ExternalLink size={16} />
                          </div>
                        </div>
                        <h3 className="text-base font-black uppercase tracking-widest mb-4 relative z-10">{skill.name}</h3>
                        <p className="text-xs opacity-50 leading-relaxed line-clamp-2 relative z-10 font-medium">{skill.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </section>
                
                <section className="space-y-6">
                   <div className="flex items-center justify-between">
                    <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] opacity-40">{t.ui.diagnostics}</h2>
                    <div className="h-px flex-grow mx-8 bg-neutral-200 dark:bg-neutral-800"></div>
                  </div>
                  <InteractiveTerminal content={t.terminal} />
                </section>
              </div>
            </motion.div>
          )}

          {view === 'SKILL_DETAIL' && selectedSkill && (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-5xl mx-auto space-y-12"
            >
              <button 
                onClick={() => setView('DASHBOARD')}
                className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition-all group"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> {t.ui.backBtn}
              </button>

              <div className="space-y-20">
                <div className="flex flex-col md:flex-row items-center gap-12">
                  <div className="p-10 bg-insta-gradient text-white rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(225,48,108,0.5)] relative">
                     {selectedSkill.name.includes("BOT") ? <Bot size={64} className="relative z-10" /> : 
                      selectedSkill.name.includes("FRONT") ? <Layout size={64} className="relative z-10" /> :
                      selectedSkill.name.includes("CONSULENZA") || selectedSkill.name.includes("CONSULTING") || selectedSkill.name.includes("IT_CONSULTING") ? <Briefcase size={64} className="relative z-10" /> :
                      selectedSkill.name.includes("COMMUNITY") ? <Users size={64} className="relative z-10" /> : <Server size={64} className="relative z-10" />}
                  </div>
                  <div className="text-center md:text-left flex-grow">
                    <h1 className="text-6xl font-black uppercase tracking-tighter mb-6">{selectedSkill.name}</h1>
                    <div className="flex flex-wrap justify-center md:justify-start gap-3">
                      {selectedSkill.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-mono font-bold px-5 py-2 bg-insta-pink/10 text-insta-pink rounded-full border border-insta-pink/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {selectedSkill.metrics.map((metric, i) => (
                      <div key={i} className="p-8 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[2rem] text-center">
                         <h4 className="text-[10px] font-mono font-bold opacity-40 uppercase tracking-widest mb-2">{metric.label}</h4>
                         <p className="text-4xl font-black text-insta-pink">{metric.value}{metric.suffix}</p>
                      </div>
                   ))}
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                  <div className="lg:col-span-7 space-y-20">
                    <section className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-1.5 h-8 bg-insta-pink rounded-full"></div>
                        <h2 className="text-2xl font-black uppercase tracking-tight">{t.ui.summaryTitle}</h2>
                      </div>
                      <p className="text-xl opacity-60 leading-relaxed font-medium">
                        {selectedSkill.longDesc}
                      </p>
                    </section>

                    <SkillWorkflow steps={selectedSkill.workflow} title={t.tech.workflowTitle} />

                    <section className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-1.5 h-8 bg-insta-pink rounded-full"></div>
                        <h2 className="text-2xl font-black uppercase tracking-tight">{t.ui.architectureTitle}</h2>
                      </div>
                      <div className="p-10 border border-neutral-200 dark:border-neutral-800 rounded-[2.5rem] bg-neutral-50 dark:bg-neutral-900/50 font-mono text-sm leading-relaxed relative overflow-hidden group">
                         {selectedSkill.methodology}
                      </div>
                    </section>
                  </div>

                  <div className="lg:col-span-5 space-y-12">
                    <section className="space-y-6">
                      <h2 className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-40">{t.ui.resourceTitle}</h2>
                      <div className="flex flex-col gap-3">
                        {selectedSkill.tools.map(tool => (
                          <div key={tool} className="flex items-center gap-4 p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl text-xs font-bold hover:border-insta-pink transition-all shadow-sm group">
                            <Code size={18} className="text-insta-pink group-hover:rotate-12 transition-transform" /> {tool}
                          </div>
                        ))}
                      </div>
                    </section>

                    <motion.section 
                      className="p-10 bg-insta-gradient rounded-[3rem] text-white shadow-2xl relative overflow-hidden group"
                    >
                      <h3 className="text-[10px] font-mono font-bold uppercase mb-8 opacity-70 flex items-center gap-2">
                        <Layers size={14} /> {t.ui.outcomeTitle}
                      </h3>
                      <h4 className="text-2xl font-black mb-4 uppercase tracking-tight">{selectedSkill.caseStudy.title}</h4>
                      <p className="text-sm opacity-80 leading-relaxed font-medium">
                        {selectedSkill.caseStudy.description}
                      </p>
                    </motion.section>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'BLOG_LIST' && (
             <motion.div
               key="blog-list"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="max-w-5xl mx-auto space-y-12"
             >
                <div className="space-y-4">
                  <h1 className="text-6xl font-black uppercase tracking-tighter">{t.blog.title}</h1>
                  <p className="text-sm opacity-40 font-mono">{t.blog.subtitle}</p>
                </div>

                {/* Categories / Filter Bar */}
                <div className="space-y-6">
                   <div className="flex items-center gap-4 text-[10px] font-mono font-bold opacity-40 uppercase tracking-widest">
                      <Filter size={14} /> {t.blog.filterBy}
                   </div>
                   <div className="flex flex-wrap gap-3">
                      {categories.map(cat => (
                         <button 
                            key={cat}
                            onClick={() => setBlogCategory(cat)}
                            className={`px-6 py-2.5 rounded-full text-[10px] font-mono font-bold transition-all border ${blogCategory === cat ? 'bg-insta-gradient text-white border-transparent shadow-lg' : 'bg-neutral-100 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 opacity-60 hover:opacity-100'}`}
                         >
                            {cat === 'ALL' ? t.blog.allCategories : cat.toUpperCase()}
                         </button>
                      ))}
                   </div>
                </div>

                <div className="p-4 border border-insta-pink/10 bg-insta-pink/[0.02] rounded-xl text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-3">
                   <Activity size={14} className="text-insta-pink" /> {t.blog.filesFound}: {filteredPosts.length}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {filteredPosts.map((post) => (
                      <motion.div 
                        key={post.id}
                        layoutId={post.id}
                        whileHover={{ y: -8 }}
                        onClick={() => handlePostSelect(post)}
                        className="group relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[2.5rem] overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all"
                      >
                         <div className="absolute inset-0 bg-insta-gradient opacity-0 group-hover:opacity-[0.03] transition-opacity"></div>
                         
                         <div className="p-10 space-y-6">
                            <div className="flex justify-between items-center">
                               <span className="text-[10px] font-mono font-bold px-4 py-1.5 bg-insta-pink/10 text-insta-pink rounded-full border border-insta-pink/20 uppercase">
                                  {post.category}
                               </span>
                               <div className="flex items-center gap-2 opacity-30 text-[10px] font-mono font-bold">
                                  <Clock size={12} /> 5M READ
                               </div>
                            </div>

                            <div className="space-y-3">
                               <h2 className="text-2xl font-black uppercase tracking-tight leading-tight group-hover:text-insta-pink transition-colors">
                                  {post.title}
                               </h2>
                               <p className="text-sm opacity-50 font-medium line-clamp-3 leading-relaxed">
                                  {post.excerpt}
                               </p>
                            </div>

                            <div className="pt-6 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                               <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-insta-gradient p-[1px]">
                                     <div className="w-full h-full rounded-full bg-white dark:bg-black flex items-center justify-center">
                                        <User size={14} className="text-insta-pink" />
                                     </div>
                                  </div>
                                  <div className="flex flex-col">
                                     <span className="text-[10px] font-bold uppercase">{post.author}</span>
                                     <span className="text-[9px] opacity-40 uppercase">{post.date}</span>
                                  </div>
                               </div>
                               <div className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all text-insta-pink">
                                  <ChevronRight size={18} />
                               </div>
                            </div>
                         </div>
                      </motion.div>
                   ))}
                </div>
             </motion.div>
          )}

          {view === 'BLOG_POST' && selectedPost && (
             <motion.div
                key="blog-post"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-3xl mx-auto space-y-12"
             >
                <button 
                  onClick={() => setView('BLOG_LIST')}
                  className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition-all group"
                >
                  <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> {t.blog.backToList}
                </button>

                <div className="space-y-8 pb-12 border-b border-neutral-200 dark:border-neutral-800">
                   <div className="space-y-6">
                      <div className="flex items-center gap-6 text-[10px] font-mono font-bold text-insta-pink uppercase">
                        <span className="bg-insta-pink/10 px-4 py-1 rounded-full border border-insta-pink/20">{selectedPost.category}</span>
                        <span className="flex items-center gap-2 opacity-40"><Calendar size={12}/> {selectedPost.date}</span>
                        <span className="flex items-center gap-2 opacity-40"><User size={12}/> {selectedPost.author}</span>
                      </div>
                      <h1 className="text-6xl font-black uppercase tracking-tighter leading-none">{selectedPost.title}</h1>
                      <div className="p-6 bg-neutral-100 dark:bg-neutral-900 rounded-[1.5rem] border border-neutral-200 dark:border-neutral-800 italic opacity-60 text-lg">
                         "{selectedPost.excerpt}"
                      </div>
                   </div>
                </div>

                <div className="py-8">
                   <MarkdownReader content={selectedPost.content} />
                </div>
             </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-neutral-200 dark:border-neutral-800 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 opacity-40 font-mono">
           <div className="flex flex-col items-center md:items-start gap-1">
             <span className="text-[10px] font-bold uppercase tracking-[0.3em]">{t.ui.footerBuild}</span>
             <span className="text-[9px] uppercase">{t.ui.footerHash}: 0x{Math.random().toString(16).substr(2, 8).toUpperCase()}</span>
           </div>
           <div className="flex gap-10 text-[10px] font-bold uppercase tracking-widest">
             <a href="#" className="hover:text-insta-pink transition-colors">{t.ui.footerLinks.safety}</a>
             <a href="#" className="hover:text-insta-pink transition-colors">{t.ui.footerLinks.encryption}</a>
             <a href="#" className="hover:text-insta-pink transition-colors">{t.ui.footerLinks.backbone}</a>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
