import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, TrendingUp, Zap, ShieldCheck } from 'lucide-react';

const ForAdvisors = () => {
  const navigate = useNavigate();

  const previewFeatures = [
    { icon: TrendingUp, text: 'Unlock Client Assets' },
    { icon: Zap, text: 'Proactive Gaps Detection' },
    { icon: ShieldCheck, text: 'Consent-Based Sharing' },
  ];

  return (
    <section className="relative py-16 px-4 sm:px-6 overflow-hidden bg-surface">
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div 
          whileHover={{ y: -5 }}
          className="relative bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl p-8 md:p-16"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]" />
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                <Briefcase className="w-4 h-4 text-emerald-400" />
                <span className="font-display font-bold text-emerald-400 text-xs tracking-widest uppercase">
                  Professional Partner Program
                </span>
              </div>
              
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Are you a <br className="hidden md:block" /> 
                <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Financial Advisor?
                </span>
              </h2>
              
              <p className="font-display text-lg text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Grow your AUM and build deeper trust with your clients. Get a 360° view of their financial universe with SecuFi Pro.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6">
                {previewFeatures.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-slate-300">
                    <f.icon className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm font-bold">{f.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center lg:items-end">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-10 w-full max-w-md">
                <h3 className="font-display text-xl font-bold text-white mb-4">SecuFi for Professionals</h3>
                <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                  Join 500+ MFDs, CAs, and RIAs who are delivering better outcomes for their clients with our specialized advisor toolset.
                </p>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/advisors')}
                  className="group w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-400 to-primary text-white rounded-2xl font-display font-bold shadow-lg hover:shadow-emerald-500/25 transition-all"
                >
                  <span>Explore Professional Features</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                
                <p className="text-center text-slate-500 text-xs mt-4 font-medium">
                  Free onboarding support included
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ForAdvisors;