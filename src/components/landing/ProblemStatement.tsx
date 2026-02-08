import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertTriangle, FileQuestion, Users, Clock } from 'lucide-react';
import { fadeUp, staggerContainer } from '../../lib/animations';

export default function ProblemStatement() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const problems = [
    {
      icon: FileQuestion,
      title: 'Scattered Information',
      description:
        'Bank accounts, insurance policies, investments—all in different places. Finding critical documents becomes a treasure hunt.',
      stat: '73%',
      statLabel: 'struggle to locate important papers',
      gradient: 'from-red-500 to-orange-500',
    },
    {
      icon: Users,
      title: 'Family in the Dark',
      description:
        "Loved ones don't know what assets exist, where documents are, or who to contact in emergencies.",
      stat: '89%',
      statLabel: 'families lack financial visibility',
      gradient: 'from-orange-500 to-amber-500',
    },
    {
      icon: Clock,
      title: 'Crisis Management',
      description:
        'During life transitions—loss, retirement, or planning—families scramble to piece together the financial picture.',
      stat: '6-12 mo',
      statLabel: 'average time to settle affairs',
      gradient: 'from-amber-500 to-yellow-500',
    },
  ];

  return (
    <section className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, var(--color-text-primary) 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      {/* Decorative gradient blob - hidden on mobile for performance */}
      <motion.div
        className="hidden sm:block absolute top-20 right-0 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-gradient-to-br from-red-200/30 to-orange-200/30 rounded-full blur-[100px]"
        animate={{
          scale: [1, 1.15, 1],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          {/* Warning icon - subtle animation */}
          <motion.div
            className="inline-flex items-center justify-center mb-4 sm:mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-red-500/15 rounded-full blur-lg" />
              <div className="relative w-12 sm:w-16 h-12 sm:h-16 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">
                <AlertTriangle className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
              </div>
            </div>
          </motion.div>

          <motion.h2
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-3 sm:mb-4"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            The Hidden Crisis
          </motion.h2>
          <motion.p
            className="text-base sm:text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed px-2"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Most families live one emergency away from financial chaos. When life
            happens—and it always does—the scramble begins.
          </motion.p>
        </motion.div>

        {/* Problem Cards */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16"
          variants={staggerContainer}
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
        >
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              variants={fadeUp}
              custom={index}
              className="group h-full"
            >
              <motion.div
                className="relative bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-lg h-full overflow-hidden"
                whileHover={{
                  y: -4,
                  boxShadow:
                    "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                  transition: { type: 'spring', stiffness: 300, damping: 25 },
                }}
              >
                {/* Icon */}
                <motion.div
                  className={`w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-gradient-to-br ${problem.gradient} flex items-center justify-center mb-4 sm:mb-6 shadow-md`}
                  whileHover={{
                    scale: 1.1,
                    transition: { type: 'spring', stiffness: 300 },
                  }}
                >
                  <problem.icon className="w-6 sm:w-7 h-6 sm:h-7 text-white" />
                </motion.div>

                {/* Title */}
                <h3 className="font-display text-lg sm:text-2xl font-bold text-text-primary mb-2 sm:mb-3">
                  {problem.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4 sm:mb-6">
                  {problem.description}
                </p>

                {/* Stat */}
                <div className="pt-4 sm:pt-6 border-t border-gray-200">
                  <div className="font-display text-2xl sm:text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-1">
                    {problem.stat}
                  </div>
                  <div className="text-xs sm:text-sm text-text-muted">{problem.statLabel}</div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA - Professional Card */}
        <motion.div
          className="text-center mt-12 sm:mt-16 md:mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <motion.div
            className="relative inline-block max-w-2xl w-full mx-auto px-4 sm:px-6 group"
            whileHover={{
              y: -4,
              transition: { type: 'spring', stiffness: 300, damping: 25 },
            }}
          >
            {/* Main card */}
            <div className="relative bg-gradient-to-br from-white via-white to-primary/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl px-6 sm:px-8 md:px-12 py-8 sm:py-10 md:py-12 border border-white/60 shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative space-y-4">
                {/* Label */}
                <motion.div
                  className="flex items-center justify-center gap-2 sm:gap-3 mb-2"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  <div className="h-px w-6 sm:w-8 bg-gradient-to-r from-transparent to-primary/40" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-widest">The Solution</span>
                  <div className="h-px w-6 sm:w-8 bg-gradient-to-l from-transparent to-primary/40" />
                </motion.div>

                {/* Main headline */}
                <motion.h3
                  className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ delay: 0.9, duration: 0.6 }}
                >
                  <span className="block text-text-primary mb-1 sm:mb-2">Stop scrambling.</span>
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    Start planning.
                  </span>
                </motion.h3>

                {/* Subheading */}
                <motion.p
                  className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl mx-auto px-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ delay: 1, duration: 0.6 }}
                >
                  <span className="font-semibold text-primary">SecuFi</span> gives your family a complete, organized financial life—<span className="font-medium">accessible to those who need it, protected from those who don't.</span>
                </motion.p>

                {/* Bottom tagline */}
                <motion.div
                  className="pt-4 text-text-secondary text-xs sm:text-sm font-medium"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 1.1, duration: 0.6 }}
                >
                  <span>No scrambling when crisis hits—just clarity and confidence</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
