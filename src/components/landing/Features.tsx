import {
  FileText,
  Search,
  Shield,
  BarChart3,
  Users,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

const features = [
  {
    icon: FileText,
    title: "Family Instructions Pack",
    description:
      "Map family members, beneficiaries and key preferences in a review-ready document for your lawyer/CA—without legal jargon.",
    highlight: "Legal-ready docs",
    color: "from-orange-500 to-amber-500",
    bgColor: "from-orange-50 to-amber-50",
    iconColor: "text-orange-600",
    borderColor: "border-orange-200",
  },
  {
    icon: Search,
    title: "Auto Asset Discovery",
    description:
      "With your consent, we read emails, SMS and statements to find accounts, Mutual Funds (via CAS), insurance and investments—automatically.",
    highlight: "AI-powered scanning",
    color: "from-emerald-500 to-green-600",
    bgColor: "from-emerald-50 to-green-50",
    iconColor: "text-emerald-600",
    borderColor: "border-emerald-200",
  },
  {
    icon: Shield,
    title: "Household Map",
    description:
      "One view of people, nominees and guardians—link every asset to the right person, clearly.",
    highlight: "Complete visibility",
    color: "from-teal-500 to-cyan-500",
    bgColor: "from-teal-50 to-cyan-50",
    iconColor: "text-teal-600",
    borderColor: "border-teal-200",
  },
  {
    icon: CheckCircle,
    title: "Nominee & KYC Playbooks",
    description:
      "Detect nominee gaps, name/address mismatches and FATCA/CKYC issues—then follow simple steps to fix them.",
    highlight: "Compliance made easy",
    color: "from-blue-500 to-indigo-500",
    bgColor: "from-blue-50 to-indigo-50",
    iconColor: "text-blue-600",
    borderColor: "border-blue-200",
  },
  {
    icon: BarChart3,
    title: "Tax Pack (FY)",
    description:
      "Collect capital-gains, interest certificates, premiums and statements—export-ready for your CA or e-filing.",
    highlight: "Tax-ready exports",
    color: "from-cyan-500 to-blue-500",
    bgColor: "from-cyan-50 to-blue-50",
    iconColor: "text-cyan-600",
    borderColor: "border-cyan-200",
  },
  {
    icon: Users,
    title: "Claims-Ready Kit",
    description:
      "All documents and instructions your family needs for insurance claims and account transfers—one tap away.",
    highlight: "Family protection",
    color: "from-green-500 to-emerald-500",
    bgColor: "from-green-50 to-emerald-50",
    iconColor: "text-green-600",
    borderColor: "border-green-200",
  },
];

const FeatureCard = ({ feature, index, variants }: { feature: typeof features[0], index: number, variants: any }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      variants={variants}
      className="group h-full perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full border-2 ${feature.borderColor} shadow-lg overflow-hidden transition-colors duration-500 group-hover:bg-white`}
      >
        {/* Subtle gradient overlay on hover */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${feature.bgColor} rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none`}
        />

        <div className="relative z-10" style={{ transform: "translateZ(50px)" }}>
          {/* Icon Container */}
          <motion.div
            className={`w-12 sm:w-16 h-12 sm:h-16 rounded-2xl bg-gradient-to-br ${feature.color} p-3 sm:p-4 mb-4 sm:mb-6 shadow-md flex items-center justify-center`}
            whileHover={{
              scale: 1.1,
              transition: { type: "spring", stiffness: 300 },
            }}
          >
            <feature.icon className="w-full h-full text-white" />
          </motion.div>

          {/* Title */}
          <h3 className="font-display text-lg sm:text-2xl font-bold mb-2 sm:mb-3 text-text-primary group-hover:text-primary transition-colors duration-300 tracking-tight">
            {feature.title}
          </h3>

          {/* Description */}
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4 sm:mb-6 group-hover:text-text-secondary/90 transition-colors duration-300">
            {feature.description}
          </p>

          {/* Highlight Badge */}
          <motion.div
            className={`inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r ${feature.bgColor} border ${feature.borderColor} rounded-full text-xs sm:text-sm font-semibold ${feature.iconColor}`}
            whileHover={{
              scale: 1.05,
              transition: { type: "spring", stiffness: 300 },
            }}
          >
            <CheckCircle className="w-4 h-4" />
            <span className="hidden sm:inline">{feature.highlight}</span>
            <span className="sm:hidden">{feature.highlight.split(" ")[0]}</span>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Features = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
        duration: 0.8,
      },
    },
  };

  return (
    <section
      id="features"
      ref={ref}
      className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(16, 216, 196) 1px, transparent 0)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Decorative gradient blobs - hidden on mobile for performance */}
      <motion.div
        className="hidden sm:block absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-gradient-to-bl from-teal-100/40 to-transparent rounded-full blur-3xl"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="hidden sm:block absolute bottom-0 left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-gradient-to-tr from-blue-100/40 to-transparent rounded-full blur-3xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 sm:mb-24 md:mb-28"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200 rounded-full mb-4 sm:mb-6 shadow-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <Shield className="w-4 h-4 text-teal-600" />
            <span className="text-xs sm:text-sm font-semibold text-teal-700">Comprehensive Protection</span>
          </motion.div>

          <motion.h2
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <span className="block text-text-primary mb-2 sm:mb-3">
              Everything your family needs—
            </span>
            <span className="bg-gradient-to-r from-teal-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent">
              organised & secure
            </span>
          </motion.h2>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed px-2 font-medium"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            From asset discovery and nominee & KYC fixes to claims preparation—guided by AI you control.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} variants={cardVariants} />
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="mt-16 sm:mt-24 md:mt-28 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.button
            onClick={() => navigate("/features")}
            className="group relative px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-emerald-400 to-primary rounded-xl sm:rounded-2xl font-semibold text-base sm:text-lg text-white overflow-hidden shadow-xl inline-flex items-center justify-center gap-2"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 25px -5px rgba(16, 185, 129, 0.2)",
              transition: { type: "spring", stiffness: 400, damping: 25 },
            }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Shine effect */}
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1.5,
              }}
            />
            <span className="relative flex items-center justify-center gap-2">
              Explore All Features
              <motion.div
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
              </motion.div>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;