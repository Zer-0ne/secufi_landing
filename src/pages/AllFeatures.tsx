import { useState } from "react";
import {
  Users,
  Shield,
  Lock,
  FileText,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Building2,
  Wallet,
  Bell,
  BarChart3,
  Smartphone,
  Clock,
  Award,
  Eye,
  Download,
  Search,
  FileCheck,
  Share2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Navigation from "../components/layout/Navigation";
import Footer from "../components/landing/Footer";

const FeatureCard = ({ feature }: { feature: any }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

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
      className="group h-full perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 h-full border-2 ${feature.borderColor} shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden`}
      >
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${feature.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
        />
        
        <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
          <motion.div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <feature.icon className="w-7 h-7 text-white" />
          </motion.div>

          <h3 className="font-display text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
            {feature.title}
          </h3>

          <p className="text-gray-600 mb-6 leading-relaxed text-sm">
            {feature.description}
          </p>

          <div className="space-y-3">
            {feature.benefits.map((benefit: string, idx: number) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const AllFeatures = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Features" },
    { id: "organization", name: "Organization" },
    { id: "security", name: "Security & Compliance" },
    { id: "insights", name: "Insights & Planning" },
    { id: "sharing", name: "Family Collaboration" },
  ];

  const features = [
    {
      category: "organization",
      icon: Users,
      title: "Household Map",
      description:
        "Create a comprehensive family tree with spouse, parents, children, and extended family. Set nominees and guardians for each asset.",
      benefits: [
        "Visual family tree interface",
        "Automatic relationship mapping",
        "Nominee assignment tracking",
        "Guardian designation for minors",
      ],
      color: "from-teal-500 to-emerald-500",
      bgColor: "from-teal-50 to-emerald-50",
      borderColor: "border-teal-100",
    },
    {
      category: "organization",
      icon: Wallet,
      title: "Asset Aggregation",
      description:
        "Consolidate all your financial accounts in one secure place. Banks, mutual funds, insurance, EPF/PPF, demat accounts, and more.",
      benefits: [
        "Multi-institution support",
        "Real-time account linking",
        "Automated categorization",
        "Portfolio overview dashboard",
      ],
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50",
      borderColor: "border-blue-100",
    },
    {
      category: "organization",
      icon: FileText,
      title: "Family Vault",
      description:
        "Secure document storage for all important papers. CAS statements, policy PDFs, ID proofs, address proofs—all searchable and organized.",
      benefits: [
        "Encrypted cloud storage",
        "Advanced search capabilities",
        "Document expiry reminders",
        "Version control & history",
      ],
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-50 to-pink-50",
      borderColor: "border-purple-100",
    },
    {
      category: "organization",
      icon: Building2,
      title: "Property Management",
      description:
        "Track real estate holdings, property documents, rental agreements, and property tax records in one organized system.",
      benefits: [
        "Property deed storage",
        "Tax payment tracking",
        "Rental income monitoring",
        "Maintenance record keeping",
      ],
      color: "from-orange-500 to-amber-500",
      bgColor: "from-orange-50 to-amber-50",
      borderColor: "border-orange-100",
    },
    {
      category: "security",
      icon: Shield,
      title: "Bank-Grade Encryption",
      description:
        "Your data is protected with AES-256 encryption, the same standard used by banks and financial institutions worldwide.",
      benefits: [
        "End-to-end encryption",
        "Zero-knowledge architecture",
        "India-hosted data centers",
        "Regular security audits",
      ],
      color: "from-red-500 to-rose-500",
      bgColor: "from-red-50 to-rose-50",
      borderColor: "border-red-100",
    },
    {
      category: "security",
      icon: Lock,
      title: "Access Controls",
      description:
        "Granular permission settings let you control who sees what. Share specific documents or entire portfolios with family members.",
      benefits: [
        "Role-based permissions",
        "Temporary access grants",
        "Activity audit logs",
        "Revocation controls",
      ],
      color: "from-indigo-500 to-purple-500",
      bgColor: "from-indigo-50 to-purple-50",
      borderColor: "border-indigo-100",
    },
    {
      category: "security",
      icon: FileCheck,
      title: "Compliance Tracking",
      description:
        "Stay on top of KYC requirements, policy renewals, and regulatory compliance deadlines across all your accounts.",
      benefits: [
        "KYC status monitoring",
        "Renewal date tracking",
        "Automatic compliance alerts",
        "Document requirement checklists",
      ],
      color: "from-green-500 to-teal-500",
      bgColor: "from-green-50 to-teal-50",
      borderColor: "border-green-100",
    },
    {
      category: "insights",
      icon: BarChart3,
      title: "Readiness Score",
      description:
        "Get a comprehensive score that measures how prepared your family is for any eventuality. Actionable insights to improve.",
      benefits: [
        "Real-time score calculation",
        "Gap identification",
        "Prioritized action items",
        "Progress tracking over time",
      ],
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50",
      borderColor: "border-yellow-100",
    },
    {
      category: "insights",
      icon: TrendingUp,
      title: "Portfolio Analytics",
      description:
        "Understand your wealth distribution across asset classes, identify concentration risks, and optimize your allocation.",
      benefits: [
        "Asset allocation visualization",
        "Risk assessment tools",
        "Performance tracking",
        "Diversification recommendations",
      ],
      color: "from-cyan-500 to-blue-500",
      bgColor: "from-cyan-50 to-blue-50",
      borderColor: "border-cyan-100",
    },
    {
      category: "insights",
      icon: AlertTriangle,
      title: "Gap Analysis",
      description:
        "Identify missing nominees, outdated KYC, unsigned nominations, and other critical gaps that could cause problems.",
      benefits: [
        "Automated gap detection",
        "Severity classification",
        "Resolution guidance",
        "Completion tracking",
      ],
      color: "from-rose-500 to-pink-500",
      bgColor: "from-rose-50 to-pink-50",
      borderColor: "border-rose-100",
    },
    {
      category: "insights",
      icon: Award,
      title: "Smart Recommendations",
      description:
        "Get personalized suggestions to improve your financial preparedness based on your unique family situation.",
      benefits: [
        "Context-aware suggestions",
        "Priority-based ordering",
        "Implementation guides",
        "Impact predictions",
      ],
      color: "from-violet-500 to-purple-500",
      bgColor: "from-violet-50 to-purple-50",
      borderColor: "border-violet-100",
    },
    {
      category: "sharing",
      icon: Share2,
      title: "Secure Sharing",
      description:
        "Share specific information with family members, advisors, or lawyers while maintaining complete control over access.",
      benefits: [
        "Selective information sharing",
        "Time-limited access",
        "View-only or edit permissions",
        "Instant revocation",
      ],
      color: "from-teal-500 to-cyan-500",
      bgColor: "from-teal-50 to-cyan-50",
      borderColor: "border-teal-100",
    },
    {
      category: "sharing",
      icon: Bell,
      title: "Family Notifications",
      description:
        "Keep everyone in the loop with smart notifications about important updates, deadlines, and required actions.",
      benefits: [
        "Customizable alerts",
        "Multi-channel notifications",
        "Reminder scheduling",
        "Emergency broadcasts",
      ],
      color: "from-emerald-500 to-green-500",
      bgColor: "from-emerald-50 to-green-50",
      borderColor: "border-emerald-100",
    },
    {
      category: "sharing",
      icon: Eye,
      title: "Transparency Dashboard",
      description:
        "Family members get appropriate visibility into household finances based on their role and permissions.",
      benefits: [
        "Role-specific views",
        "Privacy-first design",
        "Customizable visibility",
        "Activity tracking",
      ],
      color: "from-blue-500 to-indigo-500",
      bgColor: "from-blue-50 to-indigo-50",
      borderColor: "border-blue-100",
    },
    {
      category: "organization",
      icon: Search,
      title: "Intelligent Search",
      description:
        "Find any document, account, or piece of information instantly with powerful search and filtering capabilities.",
      benefits: [
        "Full-text search",
        "Advanced filters",
        "Tag-based organization",
        "Search history",
      ],
      color: "from-gray-500 to-slate-500",
      bgColor: "from-gray-50 to-slate-50",
      borderColor: "border-gray-100",
    },
    {
      category: "organization",
      icon: Download,
      title: "Export & Reports",
      description:
        "Generate comprehensive reports for tax filing, estate planning, or financial reviews. Export in multiple formats.",
      benefits: [
        "PDF & Excel exports",
        "Custom report builder",
        "Tax-ready formats",
        "Scheduled generation",
      ],
      color: "from-slate-500 to-gray-500",
      bgColor: "from-slate-50 to-gray-50",
      borderColor: "border-slate-100",
    },
    {
      category: "insights",
      icon: Clock,
      title: "Timeline View",
      description:
        "See your financial journey over time. Track when accounts were opened, policies purchased, and nominees updated.",
      benefits: [
        "Chronological visualization",
        "Event filtering",
        "Milestone tracking",
        "Future planning view",
      ],
      color: "from-amber-500 to-yellow-500",
      bgColor: "from-amber-50 to-yellow-50",
      borderColor: "border-amber-100",
    },
    {
      category: "security",
      icon: Smartphone,
      title: "Multi-Factor Authentication",
      description:
        "Enhanced security with two-factor authentication, biometric login, and device management.",
      benefits: [
        "2FA/MFA support",
        "Biometric authentication",
        "Trusted device management",
        "Session monitoring",
      ],
      color: "from-pink-500 to-rose-500",
      bgColor: "from-pink-50 to-rose-50",
      borderColor: "border-pink-100",
    },
  ];

  const filteredFeatures =
    activeCategory === "all"
      ? features
      : features.filter((f) => f.category === activeCategory);

  return (
    <div className="min-h-screen bg-surface overflow-hidden">
      <Navigation />
      
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/10 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-display text-sm font-bold text-primary tracking-wide uppercase">Full Capabilities</span>
          </motion.div>
          
          <motion.h1 
            className="font-display text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            The Complete <br />
            <span className="bg-gradient-to-r from-emerald-400 to-primary bg-clip-text text-transparent">
              Financial Operating System
            </span>
          </motion.h1>
          
          <motion.p 
            className="font-display text-xl text-slate-500 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Everything you need to organize, secure, and share your family's legacy. 
            Built for modern Indian families.
          </motion.p>
        </div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-3 rounded-full font-display font-bold text-sm transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-slate-900 text-white shadow-lg scale-105"
                  : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredFeatures.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="relative rounded-[3rem] overflow-hidden bg-slate-900 text-white p-12 md:p-20 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-primary/20" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px]" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Ready to secure your family's future?
            </h2>
            <p className="font-display text-xl text-slate-300 mb-10">
              Join 10,000+ families who trust SecuFi with their financial legacy.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => window.location.href = 'https://my.secufi.in/login'}
                className="group relative px-8 py-4 bg-gradient-to-r from-emerald-400 to-primary rounded-2xl font-display font-bold text-lg shadow-lg overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Free Trial <ArrowRight size={20} />
                </span>
              </motion.button>
              
              <motion.button
                onClick={() => navigate('/advisor-signup')}
                className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl font-display font-bold text-lg hover:bg-white/20 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Schedule Demo
              </motion.button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AllFeatures;