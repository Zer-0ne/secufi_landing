import { useEffect } from "react";
import { setPageMetadata } from "../utils/seo";
import { Heart, Target, Sparkles, Users, CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navigation from "../components/layout/Navigation";
import Footer from "../components/landing/Footer";

const About = () => {
  const navigate = useNavigate();
  useEffect(() => {
    setPageMetadata({
      title: "About SecuFi",
      description:
        "Learn about SecuFi’s mission to help families stay secure, organized, and claim ready.",
      canonical: "https://www.secufi.in/about",
    });
  }, []);

  return (
    <div className="min-h-screen bg-surface overflow-hidden">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-full mb-6"
          >
            <Heart className="w-4 h-4 text-emerald-600" />
            <span className="font-display text-sm font-bold text-emerald-700 tracking-wide uppercase">Our Story</span>
          </motion.div>

          <motion.h1 
            className="font-display text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Financial Peace for <br />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 bg-clip-text text-transparent">
              Every Indian Family
            </span>
          </motion.h1>
          
          <motion.p 
            className="font-display text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            We're on a mission to ensure no family has to struggle with financial chaos during life's most critical moments.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <motion.div 
            className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl relative overflow-hidden group"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-[60px] group-hover:bg-emerald-100 transition-colors" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-6 shadow-lg">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h2 className="font-display text-3xl font-bold text-slate-900 mb-4">Our Mission</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                To empower every household to stay organized, compliant, and ready for life’s critical moments with an experience that feels simple, intuitive, and reassuring. SecuFi is built on an AI-Native architecture, employing autonomous agents to act on your behalf, ensuring your legacy is never left to chance.
              </p>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl relative overflow-hidden group"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-[60px] group-hover:bg-blue-100 transition-colors" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-6 shadow-lg">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h2 className="font-display text-3xl font-bold text-slate-900 mb-4">What We Believe</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Security and clarity should be accessible to every family. Insightful guidance and transparent consent help everyone stay prepared without the stress.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Who it's for */}
        <motion.div 
          className="bg-slate-50/50 rounded-[3rem] p-12 md:p-20 relative overflow-hidden border border-slate-100"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative background effects */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:32px_32px]" />

          <div className="relative z-10 max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-full mb-6"
              >
                <Users className="w-4 h-4 text-emerald-600" />
                <span className="font-display text-emerald-600 font-bold text-xs tracking-widest uppercase">The Ecosystem</span>
              </motion.div>
              
              <h2 className="font-display text-3xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Building for the Modern <br />
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">
                  Indian Financial Landscape
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Families Card */}
              <motion.div 
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative bg-white/70 backdrop-blur-xl rounded-[2rem] p-10 border border-white hover:border-emerald-500/30 hover:bg-white transition-all duration-500 shadow-xl"
              >
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-8 shadow-lg">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">Indian Families</h3>
                  <p className="text-slate-600 text-lg leading-relaxed mb-8">
                    Empowering households with a high-security digital vault and intelligent agents to autonomously discover and protect their legacy.
                  </p>
                  
                  <ul className="space-y-4">
                    {['Automated Asset Discovery', 'Multi-gen Access Control', 'Digital Will Preparation'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                        <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center">
                          <CheckCircle className="w-3 h-3 text-emerald-500" />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Advisors Card */}
              <motion.div 
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative bg-white/70 backdrop-blur-xl rounded-[2rem] p-10 border border-white hover:border-blue-500/30 hover:bg-white transition-all duration-500 shadow-xl"
              >
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-8 shadow-lg">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">Financial Professionals</h3>
                  <p className="text-slate-600 text-lg leading-relaxed mb-8">
                    Equipping MFDs, CAs, and RIAs with consent-based visibility to deliver proactive, data-driven insights and grow their AUM.
                  </p>

                  <ul className="space-y-4">
                    {['360° Portfolio Visibility', 'Gap Analysis Reports', 'Client Readiness Tracking'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                        <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center">
                          <CheckCircle className="w-3 h-3 text-blue-500" />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div 
          className="mt-20 bg-white rounded-[2.5rem] border border-slate-100 p-8 md:p-12 shadow-xl text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="relative z-10">
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-4">Have Questions?</h2>
            <p className="text-slate-500 mb-8 max-w-xl mx-auto">
              Our team is here to help you with any questions about SecuFi's platform, security, or partnership opportunities.
            </p>
            <button 
              onClick={() => navigate('/contact')}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-400 to-primary text-white rounded-xl font-display font-bold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all hover:scale-105 active:scale-0.98"
            >
              Contact Support
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default About;