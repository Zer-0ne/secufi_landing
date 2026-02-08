import { motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  UserPlus,
  Scan,
  FolderOpen,
  Users,
  Shield,
  TrendingUp,
  CheckCircle,
  Sparkles,
  ArrowRight,
  Zap,
} from 'lucide-react';

interface Step {
  number: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  gradient: string;
  highlights: string[];
  benefit: string;
}

function TimelineStep({
  step,
  index,
  isLast,
}: {
  step: Step;
  index: number;
  isLast: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const isLeft = index % 2 === 0;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div ref={ref} className="relative">
      {/* Animated connector line */}
      {!isLast && (
        <motion.div
          className="absolute left-1/2 w-0.5 bg-gradient-to-b from-teal-500 via-blue-500 to-purple-500 -translate-x-1/2 hidden md:block"
          initial={{ height: 0, opacity: 0 }}
          animate={isInView ? { height: '100%', opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ delay: 0.5, duration: 1.2, ease: 'easeOut' }}
          style={{
            top: '6rem',
            bottom: '-8rem',
          }}
        >
          {/* Animated dot traveling down the line */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white shadow-lg"
            initial={{ top: 0, opacity: 0 }}
            animate={
              isInView
                ? {
                    top: ['0%', '100%'],
                    opacity: [0, 1, 1, 0],
                  }
                : { top: 0, opacity: 0 }
            }
            transition={{
              duration: 3,
              delay: 0.8,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      )}

      <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center">
        {/* Content - Alternating sides */}
        <motion.div
          className={`order-2 ${isLeft ? 'md:order-1 md:text-right' : 'md:order-2'}`}
          initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -50 : 50 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 80, damping: 20 }}
        >
          {/* Step badge */}
          <motion.div
            className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-100 to-blue-100 border border-teal-200 rounded-full mb-4 ${
              isLeft ? 'md:ml-auto' : ''
            }`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
          >
            <span className="text-xs font-bold text-teal-700">STEP {step.number}</span>
            <motion.div
              className="w-1 h-1 rounded-full bg-teal-500"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-xs font-medium text-teal-600">{step.duration}</span>
          </motion.div>

          {/* Title with gradient */}
          <motion.h3
            className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
              {step.title}
            </span>
          </motion.h3>

          {/* Subtitle */}
          <motion.p
            className="text-lg font-semibold text-teal-600 mb-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            {step.subtitle}
          </motion.p>

          {/* Description */}
          <motion.p
            className="text-base text-gray-600 leading-relaxed mb-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            {step.description}
          </motion.p>

          {/* Highlights with stagger animation */}
          <motion.div
            className={`space-y-2 mb-6 ${isLeft ? 'md:items-end md:flex md:flex-col' : ''}`}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            {step.highlights.map((highlight, idx) => (
              <motion.div
                key={idx}
                className={`flex items-center gap-2 ${isLeft ? 'md:flex-row-reverse' : ''}`}
                initial={{ opacity: 0, x: isLeft ? 10 : -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? 10 : -10 }}
                transition={{ delay: 0.7 + idx * 0.1, duration: 0.6 }}
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0" />
                </motion.div>
                <span className="text-sm text-gray-700">{highlight}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Benefit badge */}
          <motion.div
            className={`inline-flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-teal-50 to-blue-50 border-2 border-teal-200 rounded-xl ${
              isLeft ? 'md:ml-auto' : ''
            }`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ delay: 1, type: 'spring', stiffness: 300 }}
            whileHover={{ scale: 1.05, borderColor: 'rgb(20 184 166)' }}
          >
            <Zap className="w-4 h-4 text-teal-600" />
            <span className="text-sm font-semibold text-teal-700">{step.benefit}</span>
          </motion.div>
        </motion.div>

        {/* Icon - Center with premium styling */}
        <motion.div
          className={`flex justify-center order-1 ${isLeft ? 'md:order-2' : 'md:order-1'}`}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
          transition={{
            delay: 0.3,
            type: 'spring',
            stiffness: 200,
            damping: 20,
            duration: 0.6,
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative">
            {/* Animated glow rings */}
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{
                scale: isHovered ? [1, 1.3, 1] : [1, 1.15, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                background: `linear-gradient(135deg, ${
                  step.gradient.includes('blue')
                    ? '#3b82f6, #06b6d4'
                    : step.gradient.includes('violet')
                    ? '#8b5cf6, #a855f7'
                    : step.gradient.includes('emerald')
                    ? '#10b981, #14b8a6'
                    : step.gradient.includes('amber')
                    ? '#f59e0b, #ea580c'
                    : step.gradient.includes('rose')
                    ? '#f43f5e, #ec4899'
                    : '#14b8a6, #3b82f6'
                })`,
                filter: 'blur(30px)',
              }}
            />

            {/* Main icon container */}
            <motion.div
              className={`relative w-28 h-28 rounded-3xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-2xl border-4 border-white`}
              whileHover={{
                scale: 1.1,
                rotate: [0, -5, 5, 0],
                transition: { type: 'spring', stiffness: 300, damping: 15 },
              }}
              animate={
                isInView
                  ? {
                      rotate: [0, 2, -2, 0],
                    }
                  : {}
              }
              transition={{
                rotate: {
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
            >
              {/* Icon with pulse */}
              <motion.div
                animate={
                  isInView
                    ? {
                        scale: [1, 1.1, 1],
                      }
                    : {}
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <step.icon className="w-14 h-14 text-white drop-shadow-lg" />
              </motion.div>

              {/* Sparkle effect on hover */}
              {isHovered && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 2] }}
                  transition={{ duration: 0.6 }}
                >
                  <Sparkles className="w-8 h-8 text-white" />
                </motion.div>
              )}
            </motion.div>

            {/* Number badge with animation */}
            <motion.div
              className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gradient-to-br from-white to-gray-100 border-3 border-teal-500 flex items-center justify-center shadow-xl"
              initial={{ scale: 0, rotate: -180 }}
              animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 300, damping: 20 }}
              whileHover={{ scale: 1.2, rotate: 360 }}
            >
              <span className="font-bold text-lg bg-gradient-to-br from-teal-600 to-blue-600 bg-clip-text text-transparent">
                {step.number}
              </span>
            </motion.div>

            {/* Checkmark for completed look */}
            <motion.div
              className="absolute -bottom-2 -left-2 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg border-2 border-white"
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={{ delay: 0.8, type: 'spring', stiffness: 300 }}
            >
              <CheckCircle className="w-5 h-5 text-white" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function JourneyTimeline() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.5 });

  const steps: Step[] = [
    {
      number: '1',
      icon: Scan,
      title: 'Connect & Consent',
      subtitle: 'AI-powered auto-discovery',
      description:
        'Grant secure access to email and SMS. Our AI instantly scans for bank accounts, insurance policies, and investments across 100+ institutions. No manual entry needed.',
      duration: '5 min',
      gradient: 'from-emerald-500 via-teal-500 to-green-600',
      highlights: [
        'AI scans emails & SMS automatically',
        'Discovers accounts, policies, investments',
        'Manual upload option available',
      ],
      benefit: 'Auto-discovery finds hidden assets',
    },
    {
      number: '2',
      icon: Users,
      title: 'Review Your Graph',
      subtitle: 'Complete view in one place',
      description:
        'See all your assets, nominees, and family relationships unified in one clean dashboard. Understand your complete financial picture at a glance.',
      duration: '10 min',
      gradient: 'from-blue-500 via-cyan-500 to-blue-600',
      highlights: [
        'Unified dashboard of all assets',
        'Visual family relationship mapping',
        'Nominee and beneficiary overview',
      ],
      benefit: 'Complete view of your financial life',
    },
    {
      number: '3',
      icon: CheckCircle,
      title: 'Fix & Optimize',
      subtitle: 'Stay compliant & ready',
      description:
        'Get instant alerts for nominee gaps, KYC issues, or compliance problems. Fix them with guided playbooks and step-by-step instructions.',
      duration: '15 min',
      gradient: 'from-violet-500 via-purple-500 to-fuchsia-600',
      highlights: [
        'Automated nominee gap detection',
        'KYC & compliance issue alerts',
        'Guided playbooks to fix problems',
      ],
      benefit: 'Stay compliant, avoid penalties',
    },
    {
      number: '4',
      icon: FolderOpen,
      title: 'Create Your Will',
      subtitle: 'Legal-ready in 5 minutes',
      description:
        'Answer simple questions about your wishes. Our AI creates a legally valid will and maps your complete family structure. Ready for your lawyer to review.',
      duration: '5 min',
      gradient: 'from-amber-500 via-orange-500 to-red-500',
      highlights: [
        'AI-guided will creation',
        'Legally valid document output',
        'Family structure mapping',
      ],
      benefit: 'Legal protection in 5 minutes',
    },
    {
      number: '5',
      icon: Shield,
      title: 'Control Access',
      subtitle: 'Share securely with advisors',
      description:
        'Set granular permissions for family and advisors. Share specific documents with your CA or financial advisor without exposing everything. Grant emergency access to trusted contacts.',
      duration: '3 min',
      gradient: 'from-rose-500 via-pink-500 to-rose-600',
      highlights: [
        'Document-level access control',
        'Time-limited sharing for advisors',
        'Emergency access activation',
      ],
      benefit: 'Privacy meets convenience',
    },
    {
      number: '6',
      icon: TrendingUp,
      title: 'Stay Protected',
      subtitle: 'Always ready for anything',
      description:
        'Access your Tax Pack, Claims Kit, and succession documents anytime. Get proactive alerts for policy renewals and nominee updates. Keep everything current as life evolves.',
      duration: 'Ongoing',
      gradient: 'from-teal-500 via-blue-500 to-indigo-600',
      highlights: [
        'Tax Pack & Claims Kit always ready',
        'Proactive renewal reminders',
        'Real-time readiness tracking',
      ],
      benefit: 'Set it once, protected forever',
    },
  ];

  return (
    <section className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgb(20 184 166) 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '48px 48px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Decorative gradient blobs with parallax */}
      <motion.div
        className="hidden sm:block absolute top-1/4 -right-20 w-[500px] h-[500px] bg-gradient-to-br from-teal-200/30 to-blue-200/30 rounded-full blur-[120px]"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, -30, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="hidden sm:block absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-purple-200/30 to-pink-200/30 rounded-full blur-[120px]"
        animate={{
          scale: [1, 1.15, 1],
          x: [0, 30, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-16 sm:mb-20 md:mb-28"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          {/* Animated badge */}
          <motion.div
            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-blue-100 border-2 border-teal-300 text-teal-700 px-5 py-2.5 rounded-full text-sm font-semibold mb-6 shadow-lg"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isHeaderInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
            whileHover={{ scale: 1.05, borderColor: 'rgb(20 184 166)' }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-5 h-5" />
            </motion.div>
            <span>Your Journey to Financial Peace</span>
          </motion.div>

          {/* Main heading with gradient */}
          <motion.h2
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="block text-gray-900 mb-3">From Chaos to Clarity</span>
            <span className="bg-gradient-to-r from-teal-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              in Just 6 Simple Steps
            </span>
          </motion.h2>

          {/* Subheading */}
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Most families complete their entire financial organization in{' '}
            <span className="font-semibold text-teal-600">under 1 hour</span>. Start today, protect
            forever.
          </motion.p>
        </motion.div>

        {/* Timeline Steps */}
        <div className="space-y-12 sm:space-y-16 md:space-y-24">
          {steps.map((step, index) => (
            <TimelineStep key={step.number} step={step} index={index} isLast={index === steps.length - 1} />
          ))}
        </div>

        {/* Clean, Professional CTA */}
        <motion.div
          className="text-center mt-24 sm:mt-32 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="text-sm font-medium text-teal-600 mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Most families complete setup in under 1 hour
          </motion.div>

          <motion.h3
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Start Your Financial Peace Journey
          </motion.h3>

          <motion.p
            className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Join 10,000+ Indian families protecting their legacy with SecuFi
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <motion.a
              href="https://my.secufi.in/login"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-400 to-primary text-white rounded-xl font-semibold text-lg shadow-lg overflow-hidden"
              whileHover={{ scale: 1.02, boxShadow: '0 20px 25px -5px rgba(16, 185, 129, 0.3)' }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Get Started Free</span>
              <motion.div
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
