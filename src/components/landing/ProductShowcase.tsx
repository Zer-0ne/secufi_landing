import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { useInView } from 'framer-motion';
import {
  Scan,
  Users2,
  Vault,
  LineChart,
  Shield,
  FileCheck,
  Check,
  Mail,
  MessageSquare,
  FileText,
  Lock,
  CreditCard,
  Landmark,
  User,
  CheckCircle2,
  BrainCircuit,
  Database,
  Search,
  FileKey,
  Share2,
  Fingerprint,
  ShieldCheck
} from 'lucide-react';

interface Feature {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  gradient: string;
}

// --- Animation Components ---

const DiscoveryAnimation = () => {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Dynamic Background Matrix */}
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(0deg,#3b82f6_1px,transparent_1px),linear-gradient(90deg,#3b82f6_1px,transparent_1px)] [background-size:20px_20px]" />
      
      {/* Scanning Beam */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/10 to-transparent z-0"
        animate={{ top: ['-100%', '100%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />

      {/* Input Streams - "Unstructured Data" */}
      <div className="absolute top-8 w-full px-12 flex justify-between z-10">
        {[Mail, MessageSquare, FileText].map((Icon, i) => (
          <motion.div
            key={i}
            initial={{ y: -50, opacity: 0, scale: 0.8 }}
            animate={{ y: 70, opacity: [0, 1, 0], scale: 1 }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.8 }}
            className="p-2.5 bg-white shadow-sm border border-slate-200 rounded-lg text-slate-400"
          >
            <Icon size={18} />
          </motion.div>
        ))}
      </div>

      {/* Central AI Core */}
      <div className="relative z-20 my-6">
        {/* Pulsing Neural Network Effect */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl"
        />
        <div className="relative w-24 h-24 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-blue-100 z-20">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-2xl border-2 border-dashed border-blue-200"
          />
          <BrainCircuit className="w-12 h-12 text-blue-600" />
          
          {/* Orbiting particles */}
          <motion.div 
            className="absolute w-full h-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute -top-2 left-1/2 w-3 h-3 bg-indigo-500 rounded-full" />
          </motion.div>
        </div>
      </div>

      {/* Structured Output Cards */}
      <div className="relative z-10 w-full max-w-[260px] h-32 perspective-500">
        {[
          { icon: Landmark, title: "HDFC Savings", val: "₹1.2L", color: "text-blue-600", bg: "bg-blue-50" },
          { icon: Shield, title: "LIC Jeevan", val: "Active", color: "text-emerald-600", bg: "bg-emerald-50" },
          { icon: Database, title: "Zerodha", val: "₹5.4L", color: "text-purple-600", bg: "bg-purple-50" },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="absolute left-0 right-0 mx-auto bg-white rounded-xl shadow-lg border border-slate-100 p-3 flex items-center gap-3"
            initial={{ y: -20, opacity: 0, scale: 0.9, zIndex: 0 }}
            animate={{ 
              y: i * 45, 
              opacity: 1, 
              scale: 1,
              zIndex: 10 - i 
            }}
            transition={{ delay: 1 + i * 0.6, type: "spring", stiffness: 100 }}
          >
            <div className={`p-2 rounded-lg ${item.bg} ${item.color}`}>
              <item.icon size={18} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold text-slate-700">{item.title}</div>
              <div className="text-[10px] text-slate-500 font-medium">Auto-Detected</div>
            </div>
            <div className={`text-xs font-bold ${item.color} bg-white px-2 py-1 rounded-md shadow-sm border border-slate-50`}>
              {item.val}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const HouseholdAnimation = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 bg-slate-50/30">
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
      
      {/* SVG Layer for Connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {[
          { x: "75%", y: "25%" }, // Spouse
          { x: "25%", y: "30%" }, // Daughter
          { x: "20%", y: "75%" }, // Son
          { x: "80%", y: "80%" }, // Father
          { x: "50%", y: "85%" }  // Mother
        ].map((pos, i) => (
          <motion.line
            key={i}
            x1="50%"
            y1="50%"
            x2={pos.x}
            y2={pos.y}
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.5 + i * 0.2 }}
          />
        ))}
      </svg>

      {/* Central Node: YOU */}
      <motion.div
        className="absolute z-20 flex flex-col items-center"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-20 animate-pulse" />
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full shadow-2xl border-4 border-white flex items-center justify-center relative z-10">
            <User size={28} className="text-white" />
          </div>
          <div className="absolute -right-1 -bottom-1 bg-white rounded-full p-1 shadow-md border border-slate-100">
            <ShieldCheck size={12} className="text-emerald-500" />
          </div>
        </div>
        <div className="mt-2 bg-white px-2 py-0.5 rounded-full shadow-sm border border-slate-200 text-[10px] font-bold text-slate-700">
          You
        </div>
      </motion.div>

      {/* Connected Family Nodes */}
      {[
        { label: "Spouse", role: "Joint Holder", color: "bg-purple-100 text-purple-700", pos: "top-[15%] right-[15%]", delay: 0.4, icon: Users2 },
        { label: "Daughter", role: "Nominee: 50%", color: "bg-pink-100 text-pink-700", pos: "top-[25%] left-[10%]", delay: 0.6, icon: User },
        { label: "Son", role: "Nominee: 50%", color: "bg-emerald-100 text-emerald-700", pos: "bottom-[20%] left-[8%]", delay: 0.8, icon: User },
        { label: "Father", role: "Guardian", color: "bg-blue-100 text-blue-700", pos: "bottom-[15%] right-[10%]", delay: 1.0, icon: User },
        { label: "Mother", role: "Dependent", color: "bg-amber-100 text-amber-700", pos: "bottom-[5%] left-1/2 -translate-x-1/2", delay: 1.2, icon: User },
      ].map((node, i) => (
        <motion.div
          key={i}
          className={`absolute ${node.pos} z-10`}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: node.delay, type: "spring" }}
        >
          <motion.div 
            className="flex items-center gap-2 bg-white p-2 pr-3 rounded-xl shadow-md border border-slate-100"
            whileHover={{ scale: 1.05, y: -3 }}
          >
            <div className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center text-slate-500">
              <node.icon size={14} />
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-800">{node.label}</div>
              <div className={`text-[8px] px-1 py-0.25 rounded font-semibold mt-0.5 w-fit ${node.color}`}>
                {node.role}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

const VaultAnimation = () => {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-white overflow-hidden">
      {/* Light Tech Background */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:32px_32px]" />
      
      {/* Floating security particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-emerald-400 rounded-full opacity-20"
          animate={{
            y: [0, -100],
            x: Math.sin(i) * 50,
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
          style={{
            bottom: "20%",
            left: `${20 + i * 15}%`,
          }}
        />
      ))}

      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Animated Security Rings - Light version */}
        <motion.div
          className="absolute inset-4 border border-emerald-100 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-8 border border-dashed border-emerald-200 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Glassmorphic Shield Layers */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute bg-white/30 backdrop-blur-sm border border-white/60 rounded-3xl shadow-lg"
            style={{
              width: `${140 - i * 20}px`,
              height: `${140 - i * 20}px`,
              rotate: i * 15,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, rotate: i * 15 + (i % 2 === 0 ? 5 : -5) }}
            transition={{ delay: 0.5 + i * 0.2, type: "spring" }}
          />
        ))}

        {/* The Document */}
        <motion.div
          className="absolute z-10 w-24 h-32 bg-white rounded-lg shadow-xl flex flex-col items-center pt-5 border border-slate-100"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center mb-3">
             <FileKey className="text-emerald-500 w-5 h-5" />
          </div>
          <div className="w-12 h-1.5 bg-slate-100 rounded-full mb-1.5" />
          <div className="w-16 h-1.5 bg-slate-50 rounded-full mb-1.5" />
          <div className="w-10 h-1.5 bg-slate-50 rounded-full" />

          {/* Secure Badge */}
          <motion.div
            className="absolute -right-2 -bottom-2 bg-emerald-500 text-white rounded-full p-1.5 shadow-lg border-2 border-white"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.2, type: "spring" }}
          >
            <Lock size={12} />
          </motion.div>
        </motion.div>

        {/* Central Glowing Core */}
        <motion.div 
          className="absolute z-20 w-12 h-12 bg-emerald-500/10 rounded-full blur-md"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      {/* Verification Pill */}
      <motion.div
        className="mt-6 flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full shadow-sm"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <ShieldCheck className="text-emerald-600 w-4 h-4" />
        <span className="text-[10px] font-bold text-emerald-700 tracking-wider uppercase">
          Encrypted & Verified
        </span>
      </motion.div>
    </div>
  );
};

const ReadinessAnimation = () => {
  const [score, setScore] = useState(0);
  
  // Color phases based on score
  const getColor = (s: number) => {
    if (s < 50) return { stroke: "text-red-500", bg: "bg-red-50", border: "border-red-200", text: "text-red-600" };
    if (s < 80) return { stroke: "text-amber-500", bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-600" };
    return { stroke: "text-emerald-500", bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-600" };
  };

  const currentTheme = getColor(score);

  useEffect(() => {
    const interval = setInterval(() => {
      setScore(prev => {
        if (prev >= 92) {
          clearInterval(interval);
          return 92;
        }
        return prev + 1;
      });
    }, 25);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative w-full h-full flex flex-col items-center justify-center p-4 transition-colors duration-500 ${currentTheme.bg}`}>
       
       <div className="relative z-10 flex gap-8 items-center">
         {/* Gauge */}
         <div className="relative w-36 h-36 flex items-center justify-center">
           {/* Background Circle */}
           <svg className="w-full h-full transform -rotate-90">
             <circle
               cx="72"
               cy="72"
               r="60"
               stroke="currentColor"
               strokeWidth="12"
               fill="transparent"
               className="text-white opacity-50"
             />
             {/* Animated Circle */}
             <motion.circle
               cx="72"
               cy="72"
               r="60"
               stroke="currentColor"
               strokeWidth="12"
               fill="white" // Fill center with white for contrast
               className={`${currentTheme.stroke} transition-colors duration-300`}
               strokeDasharray={377}
               strokeDashoffset={377 - (377 * score) / 100}
               strokeLinecap="round"
             />
           </svg>
           <div className="absolute flex flex-col items-center">
             <span className={`text-4xl font-bold ${currentTheme.text} transition-colors duration-300`}>{score}</span>
             <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Score</span>
           </div>
         </div>

         {/* Checklist */}
         <div className="space-y-3 min-w-[140px]">
           {[
             { label: "Nominee Data", trigger: 30 },
             { label: "KYC Verified", trigger: 60 },
             { label: "Documents", trigger: 85 }
           ].map((item, i) => {
             const isChecked = score > item.trigger;
             return (
               <motion.div
                 key={i}
                 className="flex items-center gap-3"
                 initial={{ opacity: 0.5, x: 10 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: 0.2 * i }}
               >
                 <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 ${
                   isChecked ? `bg-white ${currentTheme.border}` : 'bg-slate-100 border-slate-200'
                 }`}>
                   {isChecked ? (
                     <Check size={14} className={currentTheme.text} />
                   ) : (
                     <div className="w-2 h-2 rounded-full bg-slate-300" />
                   )}
                 </div>
                 <span className={`text-sm font-semibold transition-colors duration-300 ${isChecked ? 'text-slate-700' : 'text-slate-400'}`}>
                   {item.label}
                 </span>
               </motion.div>
             )
           })}
         </div>
       </div>
    </div>
  );
};

// --- Main Component ---

export default function ProductShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeTab, setActiveTab] = useState(0);

  const features: Feature[] = [
    {
      id: 'discovery',
      icon: Scan,
      title: 'AI-Powered Discovery',
      subtitle: 'Let AI do the heavy lifting',
      description:
        'Our AI scans your emails, SMS, and uploaded statements to automatically discover bank accounts, policies, and investments. No manual entry needed.',
      highlights: [
        'Scans emails & SMS for financial information',
        'Identifies accounts, policies & investments',
        'Auto-fills details with 95%+ accuracy',
        'Continuous discovery as new emails arrive',
      ],
      gradient: 'from-violet-500 to-purple-600',
    },
    {
      id: 'household',
      icon: Users2,
      title: 'Household Mapping',
      subtitle: 'See who owns what, instantly',
      description:
        'Map your entire household—parents, children, dependents. Link assets to owners, set nominees and guardians. Get a complete family financial picture.',
      highlights: [
        'Visual family tree with asset ownership',
        'Nominee & guardian assignment',
        'Track joint vs individual holdings',
        'Share controlled access with family',
      ],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 'vault',
      icon: Vault,
      title: 'Family Vault',
      subtitle: 'Your documents, always accessible',
      description:
        'Store important documents in a secure, encrypted vault. Search, tag, and organize. Share specific documents with family members or advisors.',
      highlights: [
        'Bank-grade encryption for all documents',
        'Smart search & auto-tagging',
        'Version history & audit trail',
        'Granular sharing permissions',
      ],
      gradient: 'from-emerald-500 to-teal-600',
    },
    {
      id: 'readiness',
      icon: LineChart,
      title: 'Readiness Score',
      subtitle: 'Know where you stand',
      description:
        'Get a personalized score showing gaps in nominees, KYC updates, documentation, and emergency readiness. Actionable insights to improve your preparedness.',
      highlights: [
        'Real-time readiness calculation',
        'Gap analysis for nominees & KYC',
        'Prioritized action items',
        'Track progress over time',
      ],
      gradient: 'from-amber-500 to-orange-600',
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-white">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      {/* Background gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-[120px]"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 100, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <Shield className="w-3 sm:w-4 h-3 sm:h-4" />
            <span className="hidden sm:inline">Comprehensive Platform</span>
            <span className="sm:hidden">Platform</span>
          </motion.div>

          <motion.h2
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-3 sm:mb-4"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Everything Your Family Needs
          </motion.h2>
          <motion.p
            className="text-base sm:text-lg md:text-xl text-text-secondary max-w-3xl mx-auto px-2"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            From discovery to documentation, from mapping to monitoring—SecuFi brings
            it all together in one elegant platform.
          </motion.p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {features.map((feature, index) => (
            <motion.button
              key={feature.id}
              onClick={() => setActiveTab(index)}
              className={`relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-2.5 sm:py-4 rounded-lg sm:rounded-2xl font-medium text-sm sm:text-base transition-all ${
                activeTab === index
                  ? 'bg-gradient-to-r text-white shadow-lg'
                  : 'bg-gray-50 text-text-secondary hover:bg-gray-100'
              }`}
              style={
                activeTab === index
                  ? {
                      backgroundImage: `linear-gradient(135deg, ${
                        feature.gradient.includes('violet')
                          ? '#8b5cf6, #9333ea'
                          : feature.gradient.includes('blue')
                          ? '#3b82f6, #06b6d4'
                          : feature.gradient.includes('emerald')
                          ? '#10b981, #14b8a6'
                          : '#f59e0b, #ea580c'
                      })`,
                    }
                  : {}
              }
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <feature.icon className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
              <span className="hidden sm:inline">{feature.title}</span>
              <span className="sm:hidden text-xs">{feature.title.split(' ')[0]}</span>

              {/* Active indicator */}
              {activeTab === index && (
                <motion.div
                  className="absolute inset-0 rounded-lg sm:rounded-2xl"
                  layoutId="activeTab"
                  style={{
                    boxShadow: '0 0 30px rgba(13, 148, 136, 0.3)',
                  }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {(() => {
            const ActiveIcon = features[activeTab].icon;
            return (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 border border-gray-200 shadow-xl"
              >
                <div className="grid sm:grid-cols-2 gap-8 md:gap-12 items-center">
                  {/* Left: Content */}
                  <div>
                    {/* Icon */}
                    <motion.div
                      className={`w-12 sm:w-16 h-12 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${features[activeTab].gradient} flex items-center justify-center mb-4 sm:mb-6 shadow-lg`}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 200,
                        damping: 15,
                      }}
                    >
                      <ActiveIcon className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                    </motion.div>

                    {/* Title & Subtitle */}
                    <motion.div
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary mb-2">
                        {features[activeTab].title}
                      </h3>
                      <p className="text-base sm:text-lg text-primary font-medium mb-4 sm:mb-6">
                        {features[activeTab].subtitle}
                      </p>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                      className="text-sm sm:text-base text-text-secondary leading-relaxed mb-6 sm:mb-8"
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 }}
                    >
                      {features[activeTab].description}
                    </motion.p>

                    {/* Highlights */}
                    <motion.div
                      className="space-y-2 sm:space-y-3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      {features[activeTab].highlights.map((highlight, idx) => (
                        <motion.div
                          key={idx}
                          className="flex items-start gap-2 sm:gap-3"
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + idx * 0.08 }}
                        >
                          <div className="flex-shrink-0 w-4 sm:w-5 h-4 sm:h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                            <Check className="w-2.5 sm:w-3 h-2.5 sm:h-3 text-primary" />
                          </div>
                          <p className="text-xs sm:text-sm text-text-secondary">{highlight}</p>
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>

                  {/* Right: Enhanced Animations Mockup */}
                  <motion.div
                    className="hidden sm:block relative h-[400px]"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.25, duration: 0.5 }}
                  >
                    {/* Glassmorphic Container for Animation */}
                    <div className="absolute inset-0 bg-white/50 backdrop-blur-xl rounded-3xl border border-white/60 shadow-2xl overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent z-0" />
                      
                      {/* Interactive Scene */}
                      <div className="relative z-10 w-full h-full">
                         {activeTab === 0 && <DiscoveryAnimation />}
                         {activeTab === 1 && <HouseholdAnimation />}
                         {activeTab === 2 && <VaultAnimation />}
                         {activeTab === 3 && <ReadinessAnimation />}
                      </div>

                      {/* Glossy reflection */}
                      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </div>
    </section>
  );
}