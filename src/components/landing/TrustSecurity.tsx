import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import React from 'react';
import {
  Shield,
  Lock,
  FileCheck,
  CheckCircle,
  ArrowRight,
  Database,
  Cloud,
  ChevronRight,
  Server,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TrustSecurity() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const complianceBadges = [
    { icon: Shield, label: 'ISO 27001 Compliant', color: 'text-blue-600' },
    { icon: FileCheck, label: 'GDPR Ready', color: 'text-emerald-600' },
    { icon: Lock, label: 'SOC 2 Type II', color: 'text-violet-600' },
    { icon: CheckCircle, label: 'India Data Residency', color: 'text-teal-600' },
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

  return (
    <section
      ref={ref}
      className="relative py-16 px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-teal-50/50 to-white"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="bg-white/60 backdrop-blur-xl border border-white/60 rounded-[2.5rem] p-8 md:p-16 shadow-xl text-center">
          
          {/* Header */}
          <div className="max-w-3xl mx-auto mb-16">
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-100/50 border border-teal-200 rounded-full mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
            >
              <Shield className="w-3 h-3 text-teal-700" />
              <span className="font-display text-xs font-bold text-teal-700 uppercase tracking-wide">
                Bank-Grade Security
              </span>
            </motion.div>

            <motion.h2
              className="font-display text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              Your Data, Your Control. <br />
              <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                Protected at Every Step.
              </span>
            </motion.h2>
          </div>

          {/* Data Journey Visualization */}
          <motion.div
            className="mb-16 relative"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4 lg:gap-12">
              {dataJourneySteps.map((step, index) => (
                <React.Fragment key={step.title}>
                  <div className="flex flex-col items-center group">
                    <motion.div
                      className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center mb-4 shadow-lg`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <step.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="font-display font-bold text-sm text-slate-900 mb-1">{step.title}</h3>
                    <p className="text-[11px] text-slate-500 font-medium max-w-[120px] leading-tight">{step.description}</p>
                  </div>

                  {index < dataJourneySteps.length - 1 && (
                    <div className="hidden md:block">
                      <ChevronRight className="w-6 h-6 text-slate-200" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>

          {/* Bottom Row: Badges & CTA */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 pt-12 border-t border-slate-100">
            <div className="flex flex-wrap justify-center gap-3">
              {complianceBadges.map((badge, index) => (
                <motion.div
                  key={badge.label}
                  className="flex items-center gap-2 bg-white border border-slate-100 rounded-full px-4 py-2 shadow-sm"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
                >
                  <badge.icon className={`w-4 h-4 ${badge.color}`} />
                  <span className="font-display text-xs font-bold text-slate-700">
                    {badge.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <Link
                to="/security"
                className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-400 to-primary text-white rounded-2xl font-display font-bold shadow-lg hover:shadow-emerald-500/25 hover:scale-105 transition-all"
              >
                <span>Full Security Overview</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}