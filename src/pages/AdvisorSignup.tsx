import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  TrendingUp,
  Users,
  Shield,
  Bell,
  Sparkles,
  CheckCircle2,
  ArrowLeft,
  Briefcase,
} from "lucide-react";
import { motion } from "framer-motion";
import { submitPartnerSignup } from "../utils/api";
import Navigation from "../components/layout/Navigation";
import Footer from "../components/landing/Footer";

const AdvisorSignup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    advisorType: "",
    companyName: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const benefits = [
    {
      icon: Eye,
      title: "Unified View",
      description: "Bring all client holdings in banks, insurers, and mutual funds into a single view.",
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Get reminders for insurance policies expiry and critical portfolio events.",
      gradient: "from-teal-500 to-emerald-600",
    },
    {
      icon: TrendingUp,
      title: "New Opportunities",
      description: "Spot growth opportunities beyond existing investments with data-driven insights.",
      gradient: "from-amber-500 to-orange-600",
    },
    {
      icon: Shield,
      title: "Bank-Grade Security",
      description: "Keep client data secure with AES-256 encryption and full compliance.",
      gradient: "from-emerald-500 to-teal-600",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const apiData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.advisorType,
        company_name: formData.companyName,
        additional_info: formData.message,
      };
      
      await submitPartnerSignup(apiData);
      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        advisorType: "",
        companyName: "",
        message: "",
      });
    } catch (err) {
      setError((err as Error).message || "Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-surface overflow-hidden">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full mb-8">
              <Briefcase className="w-4 h-4 text-blue-600" />
              <span className="font-display text-sm font-bold text-blue-700 tracking-wide uppercase">For Advisors</span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 leading-tight text-slate-900">
              Partner with SecuFi & <br />
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                Grow Your Practice
              </span>
            </h1>

            <p className="font-display text-xl text-slate-500 mb-12 leading-relaxed">
              Join 500+ top financial advisors who use SecuFi to get unified client visibility and deliver proactive advice.
            </p>

            <div className="grid gap-6 mb-12">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center flex-shrink-0 shadow-md`}>
                    <benefit.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 mb-1">{benefit.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:sticky lg:top-32"
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 md:p-10 shadow-2xl border border-white/60 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
              
              {!isSuccess ? (
                <div className="relative z-10">
                  <div className="text-center mb-8">
                    <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">
                      Get Started Today
                    </h2>
                    <p className="text-slate-500 text-sm">
                      Fill in your details and we'll reach out within 24 hours.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-1.5">Name *</label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400"
                            placeholder="Full Name"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-1.5">Phone *</label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400"
                            placeholder="+91"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-1.5">Email *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400"
                          placeholder="advisor@firm.com"
                        />
                      </div>

                      <div>
                        <label htmlFor="advisorType" className="block text-sm font-bold text-slate-700 mb-1.5">Role *</label>
                        <select
                          id="advisorType"
                          name="advisorType"
                          value={formData.advisorType}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all font-medium text-slate-900"
                        >
                          <option value="">Select your role</option>
                          <option value="MUTUAL_FUND_DISTRIBUTOR">Mutual Fund Distributor (MFD)</option>
                          <option value="CHARTERED_ACCOUNTANT">Chartered Accountant (CA)</option>
                          <option value="FINANCIAL_PLANNER">Financial Planner</option>
                          <option value="INSURANCE_ADVISOR">Insurance Advisor</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="companyName" className="block text-sm font-bold text-slate-700 mb-1.5">Firm Name</label>
                        <input
                          type="text"
                          id="companyName"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400"
                          placeholder="Optional"
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-1.5">Additional Info</label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={3}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400 resize-none"
                          placeholder="Tell us about your practice (optional)"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-red-600 font-bold text-xs">!</span>
                        </div>
                        <p className="text-red-600 text-sm font-medium">{error}</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-8 py-4 bg-gradient-to-r from-emerald-400 to-primary rounded-xl font-display font-bold text-lg text-white shadow-lg hover:shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? "Submitting..." : "Sign Up Now"}
                    </button>

                    <p className="text-center text-xs text-slate-400 mt-4">
                      By signing up, you agree to our <Link to="/legal#terms" className="text-blue-600 hover:underline">Terms</Link> and <Link to="/legal#privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>.
                    </p>
                  </form>
                </div>
              ) : (
                <div className="text-center py-12 relative z-10">
                  <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h2 className="font-display text-3xl font-bold text-slate-900 mb-4">
                    Request Received!
                  </h2>
                  <p className="text-slate-500 mb-8 max-w-sm mx-auto">
                    Thanks for your interest. Our team will review your application and reach out to you within 24 hours.
                  </p>
                  <button
                    onClick={() => navigate("/")}
                    className="px-8 py-3 bg-slate-100 text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                  >
                    Back to Home
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AdvisorSignup;