import { ArrowRight, Shield, CheckCircle, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const CTA = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      id="security"
      ref={ref}
      className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 bg-gradient-to-b from-white via-teal-50/30 to-white overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, rgb(20, 184, 166) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Small label */}
        <motion.div
          className="font-display text-sm font-medium text-teal-600 mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5 }}
        >
          Trusted by 10,000+ Indian families
        </motion.div>

        {/* Main heading */}
        <motion.h2
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          Ready to Secure Your Family's Future?
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Start your financial peace journey today. No credit card required.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <motion.a
            href="https://my.secufi.in/login"
            className="font-display group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-400 to-primary text-white rounded-xl font-semibold text-lg shadow-lg shadow-emerald-500/20"
            whileHover={{
              scale: 1.03,
              boxShadow: "0 20px 25px -5px rgba(16, 185, 129, 0.2)",
              transition: { type: "spring", stiffness: 400, damping: 25 },
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Get Started Free</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <motion.button
            onClick={() => navigate("/advisor-signup")}
            className="font-display inline-flex items-center gap-2 px-8 py-4 bg-white border border-gray-300 text-gray-700 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors"
            whileHover={{
              scale: 1.03,
              transition: { type: "spring", stiffness: 400, damping: 25 },
            }}
            whileTap={{ scale: 0.98 }}
          >
            Schedule Demo
          </motion.button>
        </motion.div>

        {/* Trust indicators - simplified */}
        <motion.div
          className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-teal-600" />
            <span className="font-display">5-minute setup</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-teal-600" />
            <span className="font-display">Bank-grade security</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-teal-600" />
            <span className="font-display">No credit card needed</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
