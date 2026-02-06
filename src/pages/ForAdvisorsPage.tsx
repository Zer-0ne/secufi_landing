import { useEffect, useRef, useState } from "react";
import { setPageMetadata } from "../utils/seo";
import { TrendingUp, Compass, Sparkles, CheckCircle, ArrowRight, Shield, Zap, Users, Bell, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, useSpring, useTransform, useMotionValue, useInView } from "framer-motion";
import Navigation from "../components/layout/Navigation";
import Footer from "../components/landing/Footer";

const advisorBenefits = [
  {
    icon: TrendingUp,
    title: "Unified Visibility",
    description:
      "See client assets across institutions in one view with clear context. No more chasing statements or guessing portfolio distribution.",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: Zap,
    title: "Actionable Insights",
    description:
      "Identify nominee gaps, insurance lapses, and compliance issues before they become urgent problems for your clients.",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: Shield,
    title: "Client Trust",
    description:
      "Consent-based data access keeps your advisory relationships transparent. You only see what clients explicitly share.",
    gradient: "from-violet-500 to-purple-600",
  },
];

const Counter = ({ from, to }: { from: number; to: number }) => {
  const count = useSpring(from, { stiffness: 50, damping: 20 });
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      count.set(to);
    }
  }, [inView, to, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const BenefitCard = ({ benefit, index }: { benefit: any, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1 }}
      className="group relative bg-white/80 backdrop-blur-xl border border-white/60 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform`}>
        <benefit.icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="font-display text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
        {benefit.title}
      </h3>
      <p className="text-gray-600 leading-relaxed text-sm font-medium">
        {benefit.description}
      </p>
    </motion.div>
  );
};

const ForAdvisorsPage = () => {
  const navigate = useNavigate();
  
  // Mouse parallax effect for the dashboard
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const dashboardRotateX = useTransform(mouseY, [-0.5, 0.5], [5, -5]);
  const dashboardRotateY = useTransform(mouseX, [-0.5, 0.5], [-5, 5]);
  
  useEffect(() => {
    setPageMetadata({
      title: "SecuFi for Advisors",
      description:
        "Discover how SecuFi helps advisors unlock portfolio visibility and proactive client insights.",
      canonical: "https://www.secufi.in/advisors",
    });
  }, []);

  return (
    <div className="min-h-screen bg-surface overflow-hidden">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full mb-6"
          >
            <Users className="w-4 h-4 text-blue-600" />
            <span className="font-display text-sm font-bold text-blue-700 tracking-wide uppercase">For Advisors</span>
          </motion.div>

          <motion.h1 
            className="font-display text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Grow AUM with <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Clarity & Confidence
            </span>
          </motion.h1>
          
          <motion.p 
            className="font-display text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            SecuFi equips advisors with consent-based insights so you can guide
            families toward stronger financial readiness while building trust.
          </motion.p>

          <motion.div 
            className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-medium text-slate-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <span className="px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm">Mutual Fund Distributors</span>
            <span className="px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm">RIAs</span>
            <span className="px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm">Chartered Accountants</span>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {advisorBenefits.map((benefit, index) => (
            <BenefitCard key={index} benefit={benefit} index={index} />
          ))}
        </div>

        {/* 3D Dashboard Mockup Section */}
        <div 
          className="relative perspective-1000 py-10"
          onMouseMove={handleMouseMove}
          style={{ perspective: 1000 }}
        >
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-slate-900 mb-4">
              Your Professional Dashboard
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Everything you need to manage your clients' financial wellness in one place.
            </p>
          </div>

          <motion.div 
            style={{ rotateX: dashboardRotateX, rotateY: dashboardRotateY }}
            className="relative z-10 bg-white/80 rounded-[2.5rem] border border-white/60 shadow-2xl shadow-primary/10 p-8 sm:p-10 backdrop-blur-xl max-w-5xl mx-auto"
          >
            {/* Header Mock */}
            <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-surface border-2 border-white shadow-sm flex items-center justify-center text-2xl">👨‍💼</div>
                <div>
                  <div className="font-display text-sm text-text-muted font-bold">Welcome back</div>
                  <div className="text-2xl font-display font-bold text-text-primary">Rahul Sharma</div>
                </div>
              </div>
              <div className="p-3 bg-surface rounded-2xl text-text-muted relative border border-gray-100">
                <Bell className="w-6 h-6" />
                <span className="absolute top-3 right-3 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-teal-50 to-teal-100/30 p-6 rounded-[2rem] border border-teal-100 shadow-sm">
                <div className="font-display text-sm text-primary font-bold mb-1">Total AUM</div>
                <div className="text-3xl font-display font-bold text-text-primary">
                  ₹<Counter from={0} to={24} /> Cr
                </div>
                <div className="font-display text-xs text-primary mt-2 flex items-center gap-1 font-bold">
                  <TrendingUp className="w-3 h-3" /> +12% this month
                </div>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/30 p-6 rounded-[2rem] border border-emerald-100 shadow-sm">
                <div className="font-display text-sm text-accent font-bold mb-1">Opportunity</div>
                <div className="text-3xl font-display font-bold text-text-primary">
                  ₹<Counter from={0} to={8} />.5 Cr
                </div>
                <div className="font-display text-xs text-accent mt-2 font-bold">Available to capture</div>
              </div>
            </div>

            {/* Opportunity List Mock */}
            <div className="space-y-4">
              <div className="font-display text-xs font-bold text-text-muted uppercase tracking-widest mb-3">Recent Insights</div>
              {[
                { name: "Mehta Family", action: "Term Insurance Lapsed", value: "Critical", color: "text-red-600 bg-red-50", icon: Sparkles },
                { name: "Vikram Singh", action: "Large FD Maturing", value: "₹45L", color: "text-primary bg-teal-50", icon: TrendingUp },
                { name: "Anjali Gupta", action: "Nominee Missing", value: "Urgent", color: "text-amber-600 bg-amber-50", icon: Zap },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  className="flex items-center justify-between p-5 rounded-2xl bg-surface/50 hover:bg-white hover:shadow-lg transition-all cursor-pointer border border-transparent hover:border-gray-100 group"
                  whileHover={{ x: 4 }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-xs font-bold text-text-muted shadow-sm group-hover:border-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary/60" />
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-text-primary">{item.name}</div>
                      <div className="font-display text-xs text-text-secondary font-medium">{item.action}</div>
                    </div>
                  </div>
                  <div className={`font-display px-4 py-1.5 rounded-full text-xs font-bold shadow-sm ${item.color}`}>
                    {item.value}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Floating Element */}
            <motion.div 
              className="absolute -right-8 top-1/4 bg-white/90 backdrop-blur-sm p-5 rounded-3xl shadow-2xl border border-gray-100 max-w-[220px]"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-accent/10 rounded-xl shrink-0">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <div className="font-display text-[10px] text-text-muted font-bold uppercase mb-1">Success</div>
                  <div className="font-display text-sm font-bold text-text-primary leading-tight">Client approved portfolio access</div>
                </div>
              </div>
            </motion.div>

          </motion.div>
          
          {/* Decorative back layers */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary to-accent rounded-[3rem] opacity-20 blur-2xl -z-10" />
        </div>

        {/* Final CTA */}
        <div className="text-center mt-20">
          <button
            onClick={() => navigate("/advisor-signup")}
            className="group px-10 py-5 bg-gradient-to-r from-emerald-400 to-primary text-white rounded-2xl font-display font-bold text-xl shadow-lg hover:shadow-emerald-500/25 hover:scale-105 transition-all flex items-center gap-3 mx-auto"
          >
            Start Your Free Trial
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-slate-500 mt-4 text-sm font-medium">No credit card required. 14-day free trial.</p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ForAdvisorsPage;