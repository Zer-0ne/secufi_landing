import { motion, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ArrowRight, Shield, Lock, Wallet, Users, FileKey, Fingerprint, ShieldCheck, Bell, Wifi, Battery, Signal, Home, PieChart, Menu, CheckCircle, Plus, ChevronRight, Activity, TrendingUp, Sparkles, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SatelliteCard = ({ 
  icon: Icon, 
  title, 
  value, 
  color, 
  delay, 
  position 
}: { 
  icon: any, 
  title: string, 
  value: string, 
  color: string, 
  delay: number, 
  position: string 
}) => {
  return (
    <motion.div
      className={`absolute ${position} z-20 hidden lg:block`}
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: delay, type: "spring", stiffness: 200, damping: 20 }}
    >
      <motion.div 
        className="flex items-center gap-3 bg-white/90 backdrop-blur-xl p-4 pr-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white/50 ring-1 ring-slate-100"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay * 2 }}
      >
        <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shadow-lg text-white`}>
          <Icon size={20} />
        </div>
        <div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{title}</div>
          <div className="text-sm font-bold text-slate-900">{value}</div>
        </div>
      </motion.div>
    </motion.div>
  )
}

const TrustPill = ({ icon: Icon, text }: { icon: any, text: string }) => (
  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-slate-100 backdrop-blur-sm text-xs font-bold text-slate-600 uppercase tracking-wide shadow-sm">
    <Icon size={14} className="text-primary" />
    <span>{text}</span>
  </div>
);

const MagneticButton = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.3);
    y.set((clientY - centerY) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function HeroEnhanced() {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isMobile) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set(clientX / innerWidth - 0.5);
    mouseY.set(clientY / innerHeight - 0.5);
  };

  const dashboardRotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const dashboardRotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-[#FAFBFF]"
    >
      {/* Dynamic Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-blue-100/30 rounded-full blur-[120px] opacity-40 mix-blend-multiply" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] opacity-40 mix-blend-multiply" />
        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#0f766e_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Text & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-100 text-slate-500 text-xs font-bold uppercase tracking-widest mb-8 shadow-sm"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>Bank Grade Security</span>
            </motion.div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tighter">
              Everything Your Family Needs. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x">
                Secure. Organized. Ready.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-500 mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0 font-medium">
              Securely store critical documents, track readiness, and ensure your loved ones can access what matters—when it matters most.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center lg:justify-start">
              <MagneticButton>
                <motion.button
                  onClick={() => window.location.href = 'https://my.secufi.in/login'}
                  className="group relative px-10 py-5 bg-gradient-to-r from-emerald-400 to-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all hover:-translate-y-1 overflow-hidden w-full sm:w-auto"
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative flex items-center justify-center gap-3">
                    Start Your Free Trial
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </motion.button>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Column: Ultra-Premium Phone Mockup */}
          <div className="relative perspective-1000 min-h-[700px] flex items-center justify-center group/hero">
            
            {/* Ambient Ambient Glow behind phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/5 rounded-full blur-[120px] -z-10" />

            <motion.div
              style={{ rotateX: dashboardRotateX, rotateY: dashboardRotateY }}
              className="relative z-10 w-[300px] sm:w-[340px] lg:w-[380px]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, type: "spring", stiffness: 100 }}
            >
              {/* Ultra-Realistic Phone Shell (Obsidian Black) */}
              <div className="relative bg-[#050505] rounded-[3.5rem] p-[12px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5),0_30px_60px_-30px_rgba(0,0,0,0.4),inset_0_-2px_5px_rgba(255,255,255,0.1)] ring-1 ring-white/10">
                
                {/* Metallic Bezel Detail */}
                <div className="absolute inset-0 rounded-[3.5rem] border-[1px] border-white/5 pointer-events-none" />
                
                {/* Side Buttons */}
                <div className="absolute -left-[2px] top-32 w-[3px] h-12 bg-gradient-to-b from-[#222] to-[#111] rounded-l-md border-l border-white/10" />
                <div className="absolute -left-[2px] top-48 w-[3px] h-12 bg-gradient-to-b from-[#222] to-[#111] rounded-l-md border-l border-white/10" />
                <div className="absolute -right-[2px] top-40 w-[3px] h-20 bg-gradient-to-b from-[#222] to-[#111] rounded-r-md border-r border-white/10" />

                {/* Screen Content Container */}
                <div className="bg-white rounded-[2.8rem] overflow-hidden h-[680px] w-full relative flex flex-col shadow-2xl">
                  
                  {/* Glass Reflection Overlay */}
                  <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.03] bg-gradient-to-tr from-transparent via-white to-transparent rounded-[2.8rem]" />

                  {/* Fixed Navigation & Status (Top) */}
                  <div className="shrink-0 bg-white z-20">
                    {/* Status Bar */}
                    <div className="text-slate-900 pt-5 px-10 pb-2 flex justify-between items-center text-[11px] font-bold relative z-10">
                      <span>9:41</span>
                      
                      {/* Dynamic Island Notch */}
                      <div className="absolute left-1/2 -translate-x-1/2 top-1.5">
                        <motion.div 
                          className="w-24 h-6 bg-black rounded-full border border-white/5 flex items-center justify-center gap-1.5"
                          whileHover={{ width: 110 }}
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500/30 animate-pulse" />
                        </motion.div>
                      </div>

                      <div className="flex gap-2 items-center">
                        <Signal size={12} strokeWidth={3} />
                        <Wifi size={12} strokeWidth={3} />
                        <div className="relative">
                          <Battery size={16} strokeWidth={2.5} />
                          <div className="absolute left-[2px] top-[5px] h-[6px] w-[9px] bg-slate-900 rounded-[1px]" />
                        </div>
                      </div>
                    </div>

                    {/* App Header (Rahul Sharma white header) */}
                    <div className="px-8 py-5 flex justify-between items-center bg-white border-b border-slate-50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 p-0.5 border border-slate-200">
                          <div className="w-full h-full rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-sm">👨</div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Good Morning</div>
                          <div className="text-xl font-bold text-slate-900">Rahul Sharma</div>
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100 relative group/bell">
                        <Bell size={18} className="group-hover/bell:scale-110 transition-transform" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                      </div>
                    </div>
                  </div>

                  {/* SCROLLABLE Main Content Area */}
                  <div className="flex-1 overflow-y-auto scrollbar-hide bg-[#F8FAFC]">
                    <div className="px-8 py-6 space-y-8">
                      
                      {/* Black Square Readiness Score Card */}
                      <motion.div 
                        className="relative p-7 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl overflow-hidden group/card"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      >
                        {/* Internal card lighting */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl opacity-50" />
                        
                        <div className="relative z-10">
                          <div className="flex items-center gap-2 mb-8">
                            <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,1)]" />
                            <div className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">Claim Readiness Score</div>
                          </div>
                          
                          <div className="flex items-center gap-8 mb-8">
                            <div className="flex items-baseline gap-1">
                              <span className="font-display text-8xl font-bold tracking-tighter text-white leading-none">92</span>
                              <span className="font-display text-2xl font-bold text-emerald-400/80">%</span>
                            </div>
                            <div className="h-16 w-px bg-white/10" />
                            <div>
                              <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-1.5 mb-2">
                                <TrendingUp size={12} /> +12% growth
                              </div>
                              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed"><br /> </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/5">
                              <motion.div 
                                className="h-full bg-gradient-to-r from-emerald-400 via-emerald-300 to-accent rounded-full relative" 
                                initial={{ width: 0 }}
                                animate={{ width: "92%" }}
                                transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
                              >
                                <motion.div 
                                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent w-24"
                                  animate={{ x: ['-100%', '400%'] }}
                                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                                />
                              </motion.div>
                            </div>
                            <div className="flex justify-between items-center px-1">
                              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">2 Tasks Pending</div>
                              <div className="text-[10px] font-bold text-slate-300 uppercase tracking-widest text-right">High Confidence</div>
                            </div>
                          </div>
                        </div>
                      </motion.div>

                      {/* Assets Overview */}
                      <div className="grid grid-cols-2 gap-4">
                        <motion.div 
                          className="p-4 rounded-2xl bg-white shadow-sm border border-slate-100 group/item"
                          whileHover={{ y: -5 }}
                        >
                          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3 group-hover/item:scale-110 transition-transform">
                            <Wallet size={18} />
                          </div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-1">Portfolio</div>
                          <div className="text-base font-bold text-slate-900 leading-none">₹2.4 Cr</div>
                        </motion.div>
                        <motion.div 
                          className="p-4 rounded-2xl bg-white shadow-sm border border-slate-100 group/item"
                          whileHover={{ y: -5 }}
                        >
                          <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 mb-3 group-hover/item:scale-110 transition-transform">
                            <Users size={18} />
                          </div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-1">Nominees</div>
                          <div className="text-base font-bold text-slate-900 leading-none">4 Members</div>
                        </motion.div>
                      </div>

                      {/* Agent Insights List */}
                      <div>
                        <div className="flex justify-between items-center mb-4 px-1">
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Intelligent Insights</div>
                          <Sparkles size={14} className="text-primary animate-pulse" />
                        </div>
                        <div className="space-y-3 pb-10">
                          {[
                            { title: "Vault Synced", desc: "12 Assets detected", icon: Activity, color: "text-primary bg-primary/10" },
                            { title: "Nominee Gap", desc: "LIC Policy missing nominee", icon: AlertTriangle, color: "text-amber-500 bg-amber-50" },
                            { title: "Legal Ready", desc: "Will draft updated", icon: ShieldCheck, color: "text-blue-500 bg-blue-50" },
                            { title: "Tax Ready", desc: "Capital gains synced", icon: FileKey, color: "text-purple-500 bg-purple-50" },
                          ].map((item, i) => (
                            <motion.div 
                              key={i} 
                              className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm"
                              whileHover={{ x: 5 }}
                            >
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                                <item.icon size={18} />
                              </div>
                              <div className="flex-1">
                                <div className="text-xs font-bold text-slate-900 leading-none mb-1">{item.title}</div>
                                <div className="text-[10px] text-slate-400 font-medium">{item.desc}</div>
                              </div>
                              <ChevronRight size={14} className="text-slate-200" />
                            </motion.div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Fixed Bottom Navigation (iOS style) */}
                  <div className="bg-white/80 backdrop-blur-xl border-t border-slate-50 px-10 py-7 flex justify-between items-center shrink-0 relative z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.02)]">
                    <Home size={24} className="text-primary" />
                    <PieChart size={24} className="text-slate-300" />
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 shadow-xl shadow-slate-900/30 flex items-center justify-center text-white -mt-14 border-4 border-white">
                      <Fingerprint size={28} />
                    </div>
                    <FileKey size={24} className="text-slate-300" />
                    <Menu size={24} className="text-slate-300" />
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-100 rounded-full" />
                  </div>

                </div>
                {/* Exterior Glass Shine */}
                <div className="absolute inset-0 rounded-[3.5rem] pointer-events-none bg-gradient-to-br from-white/10 via-transparent to-black/10 z-40" />
              </div>
            </motion.div>

            {/* Orbiting Realistic Satellite Cards */}
            {!isMobile && (
              <>
                <SatelliteCard 
                  icon={Wallet}
                  title="Liquid Wealth"
                  value="₹2.4 Cr"
                  color="bg-blue-600"
                  position="top-[15%] -left-[25%]"
                  delay={0.5}
                />
                <SatelliteCard 
                  icon={Users}
                  title="Verified Nominees"
                  value="04 Members"
                  color="bg-purple-600"
                  position="bottom-[25%] -right-[20%]"
                  delay={0.7}
                />
                <SatelliteCard 
                  icon={FileKey}
                  title="Encrypted Vault"
                  value="Secure Active"
                  color="bg-primary"
                  position="bottom-[15%] -left-[15%]"
                  delay={0.9}
                />
              </>
            )}

            {/* Subtle Animated Path behind phone */}
            {!isMobile && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none -z-10 opacity-30">
                <motion.path 
                  d="M100 150 Q 200 50 350 300" 
                  stroke="url(#hero-gradient)" 
                  strokeWidth="3" 
                  strokeDasharray="8 8"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.5, delay: 0.5 }}
                />
                <defs>
                  <linearGradient id="hero-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0d9488" stopOpacity="0" />
                    <stop offset="50%" stopColor="#0d9488" stopOpacity="1" />
                    <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}