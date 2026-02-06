import { useEffect } from "react";
import React from "react";
import { setPageMetadata } from "../utils/seo";
import { ShieldCheck, Lock, Eye, Server, CheckCircle, Smartphone, Key, FileCheck, Database, Cloud, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Navigation from "../components/layout/Navigation";
import Footer from "../components/landing/Footer";

const securityHighlights = [
  {
    icon: ShieldCheck,
    title: "HTTPS Everywhere",
    description: "All traffic is encrypted in transit using industry-standard TLS 1.2+ protocols. Your data cannot be intercepted while moving between your device and our servers.",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: Lock,
    title: "Encryption at Rest",
    description: "Sensitive data is encrypted with AES-256 before being stored in our database. Even in the unlikely event of a breach, your data remains unreadable.",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: Eye,
    title: "Consent-Based Access",
    description: "We access your financial data only after your explicit consent via Google OAuth or Account Aggregators. You can revoke this access at any time.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: Server,
    title: "India-Hosted Data",
    description: "All user data is stored on secure servers located within India, complying with local data residency laws and regulations.",
    gradient: "from-amber-500 to-orange-600",
  },
];

const dataJourneySteps = [
  {
    icon: Database,
    title: 'You Upload',
    description: 'Share your financial documents',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    icon: Lock,
    title: 'We Encrypt',
    description: 'Locked with AES-256 instantly',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Server,
    title: 'We Store Safely',
    description: 'Protected in India-based servers',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    icon: Cloud,
    title: 'You Control',
    description: 'Decide who can access',
    gradient: 'from-teal-500 to-blue-500',
  },
];

const SecurityCard = ({ item, index }: { item: any, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1 }}
      className="group relative bg-white/80 backdrop-blur-xl border border-white/60 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform`}>
        <item.icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="font-display text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
        {item.title}
      </h3>
      <p className="text-gray-600 leading-relaxed text-sm font-medium">
        {item.description}
      </p>
    </motion.div>
  );
};

const Security = () => {
  useEffect(() => {
    setPageMetadata({
      title: "SecuFi Security",
      description:
        "Learn how SecuFi safeguards your information with layered security and transparent consent.",
      canonical: "https://www.secufi.in/security",
    });
  }, []);

  return (
    <div className="min-h-screen bg-surface overflow-hidden">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative">
        {/* Background Elements */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 border border-teal-100 rounded-full mb-6"
          >
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span className="font-display text-sm font-bold text-teal-700 tracking-wide uppercase">Bank-Grade Security</span>
          </motion.div>

          <motion.h1 
            className="font-display text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Your Security is <br />
            <span className="bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Non-Negotiable
            </span>
          </motion.h1>
          
          <motion.p 
            className="font-display text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Protecting your family’s financial information is central to everything we do. 
            We use banking-standard protocols to ensure your data remains yours alone.
          </motion.p>
        </div>

        {/* Data Journey Visualization */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="relative">
            {/* Journey Steps */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-4 lg:gap-8">
              {dataJourneySteps.map((step, index) => (
                <React.Fragment key={step.title}>
                  <motion.div
                    className="relative"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                  >
                    <div className="flex flex-col items-center text-center">
                      {/* Icon Container */}
                      <motion.div
                        className={`relative w-16 sm:w-20 h-16 sm:h-20 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center mb-3 sm:mb-4 shadow-md`}
                        whileHover={{
                          scale: 1.1,
                          transition: { type: 'spring', stiffness: 300 },
                        }}
                      >
                        <step.icon className="w-8 sm:w-10 h-8 sm:h-10 text-white" />
                      </motion.div>

                      {/* Step Info */}
                      <h3 className="font-display font-semibold text-sm sm:text-base mb-1 text-gray-900">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 max-w-[150px]">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Arrow Connector (except last item) */}
                  {index < dataJourneySteps.length - 1 && (
                    <motion.div
                      className="flex items-center justify-center hidden md:flex"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    >
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: index * 0.3,
                        }}
                      >
                        <ChevronRight className="w-8 h-8 text-teal-400" />
                      </motion.div>
                    </motion.div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {securityHighlights.map((item, index) => (
            <SecurityCard key={index} item={item} index={index} />
          ))}
        </div>

        {/* Detailed Section */}
        <motion.div 
          className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden p-8 md:p-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">Privacy First</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                We believe privacy is a fundamental right. We do not sell your data to third parties, advertisers, or insurance companies.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span className="text-slate-700 font-medium">No ad targeting</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span className="text-slate-700 font-medium">No data selling</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">Access Control</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                You decide exactly who sees what. Granular permissions allow you to share specific documents without exposing your entire portfolio.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Key className="w-5 h-5 text-blue-500" />
                  <span className="text-slate-700 font-medium">Role-based sharing</span>
                </div>
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-blue-500" />
                  <span className="text-slate-700 font-medium">2FA / Biometric lock</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">Compliance</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                We adhere to strict data protection standards and align with ISO 27001 best practices for information security.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <FileCheck className="w-5 h-5 text-violet-500" />
                  <span className="text-slate-700 font-medium">Audit logs</span>
                </div>
                <div className="flex items-center gap-3">
                  <Server className="w-5 h-5 text-violet-500" />
                  <span className="text-slate-700 font-medium">Regular security audits</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Security;