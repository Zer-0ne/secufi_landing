import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Users, Award, TrendingUp } from 'lucide-react';
import { fadeUp, staggerContainer } from '../../lib/animations';

// Animated counter component
function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let currentValue = 0;
      const increment = value / 60; // 60 frames for 2 seconds at 30fps
      const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= value) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.round(currentValue));
        }
      }, 33); // ~30fps

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export default function SocialProofBar() {
  const stats = [
    {
      icon: Users,
      value: 10000,
      suffix: '+',
      label: 'Families Trust Us',
    },
    {
      icon: Award,
      value: 95,
      suffix: '%',
      label: 'User Satisfaction',
    },
    {
      icon: TrendingUp,
      value: 50,
      suffix: 'Cr+',
      label: 'Assets Organized',
    },
  ];

  return (
    <section className="relative bg-white/50 backdrop-blur-sm border-y border-gray-100 py-12 overflow-hidden">
      {/* Background subtle pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, var(--color-primary) 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              custom={index}
              className="flex flex-col items-center text-center group"
            >
              {/* Icon */}
              <motion.div
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-md"
                whileHover={{
                  scale: 1.1,
                  rotate: [0, -10, 10, 0],
                }}
                transition={{ duration: 0.5 }}
              >
                <stat.icon className="w-7 h-7 text-white" />
              </motion.div>

              {/* Value */}
              <div className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>

              {/* Label */}
              <div className="font-display text-sm md:text-base font-medium text-text-secondary">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust indicators - infinite scroll */}
        <motion.div
          className="mt-12 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/30" />
            <span className="font-display text-xs font-medium text-text-muted uppercase tracking-wider">
              Trusted By
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/30" />
          </div>

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-8 items-center justify-center"
              animate={{
                x: ['0%', '-50%'],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 20,
                  ease: 'linear',
                },
              }}
            >
              {/* Duplicate for seamless loop */}
              {[...Array(2)].map((_, setIndex) => (
                <div key={setIndex} className="flex gap-8 items-center">
                  {[
                    'Financial Advisors',
                    'CAs & Tax Professionals',
                    'Insurance Agents',
                    'Wealth Managers',
                    'Family Offices',
                  ].map((partner, index) => (
                    <div
                      key={index}
                      className="font-display flex-shrink-0 px-6 py-2 rounded-full bg-surface border border-gray-100 text-sm font-medium text-text-secondary whitespace-nowrap"
                    >
                      {partner}
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
