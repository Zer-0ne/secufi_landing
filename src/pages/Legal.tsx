import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Footer from "../components/landing/Footer";
import Navigation from "../components/layout/Navigation";
import { setPageMetadata } from "../utils/seo";
import { ArrowLeft, Shield, FileText, Lock } from "lucide-react";

const Legal = () => {
  const location = useLocation();

  useEffect(() => {
    setPageMetadata({
      title: "SecuFi Legal",
      description:
        "Read the SecuFi Privacy Policy and Terms of Service for Google OAuth verification.",
      canonical: "https://www.secufi.in/legal",
    });
  }, []);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = location.hash.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-surface">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-32 space-y-8">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                  Navigation
                </h3>
                <nav className="flex flex-col space-y-1">
                  <a 
                    href="#privacy" 
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors font-medium"
                  >
                    <Shield className="w-4 h-4" />
                    Privacy Policy
                  </a>
                  <a 
                    href="#terms" 
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors font-medium"
                  >
                    <FileText className="w-4 h-4" />
                    Terms of Service
                  </a>
                </nav>
              </div>
              
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h4 className="font-display font-bold text-slate-900 mb-2">Need Help?</h4>
                <p className="text-sm text-slate-500 mb-4">
                  Questions about our legal policies? Contact our support team.
                </p>
                <Link 
                  to="/contact" 
                  className="text-sm font-bold text-primary hover:underline"
                >
                  Contact Support →
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3 max-w-4xl">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full mb-6">
                <Lock className="w-3 h-3 text-slate-500" />
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                  Legal Center
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Legal Documents
              </h1>
              <p className="text-lg text-slate-500">
                Last updated: January 23, 2026
              </p>
            </div>

            {/* Mobile Nav */}
            <div className="lg:hidden mb-12 bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <p className="font-bold text-slate-900 mb-3 text-sm uppercase tracking-wide">Jump to section</p>
              <div className="flex flex-wrap gap-2">
                <a href="#privacy" className="px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm font-medium text-slate-700 shadow-sm">Privacy Policy</a>
                <a href="#terms" className="px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm font-medium text-slate-700 shadow-sm">Terms of Service</a>
              </div>
            </div>

            <section id="privacy" className="scroll-mt-32 mb-20">
              <div className="flex items-center gap-3 mb-8">
                <Shield className="w-8 h-8 text-emerald-500" />
                <h2 className="font-display text-3xl font-bold text-slate-900">
                  Privacy Policy
                </h2>
              </div>

              <div className="prose prose-lg prose-slate max-w-none">
                <p className="text-lg leading-relaxed text-slate-600 mb-8">
                  This Privacy Policy explains how SecuFi ("SecuFi", "we", "us", or "our") collects, uses, discloses, and protects personal information when you access or use the SecuFi website, applications, and related services (collectively, the "Services"). This policy also provides specific disclosures regarding our use of Google OAuth and Google APIs, including the Gmail API.
                </p>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-10 mb-4">
                  Information We Collect
                </h3>
                <p className="text-slate-600 mb-4">We collect the following categories of information:</p>
                <ul className="space-y-3 list-disc pl-5 text-slate-600 mb-8">
                  <li>
                    <strong className="text-slate-900">Account Information:</strong> Name, email address, and other information you provide when creating or managing your account.
                  </li>
                  <li>
                    <strong className="text-slate-900">Usage and Device Information:</strong> Log data, device information, and usage data required to operate, secure, and improve the Services.
                  </li>
                  <li>
                    <strong className="text-slate-900">Gmail Data (Consent-Based):</strong> With your explicit consent, SecuFi accesses limited Gmail data using the Gmail API solely for the purposes described below.
                  </li>
                </ul>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-10 mb-4">How We Use Information</h3>
                <p className="text-slate-600 mb-4">We use personal information to:</p>
                <ul className="space-y-3 list-disc pl-5 text-slate-600 mb-8">
                  <li>Provide, operate, and improve the Services.</li>
                  <li>Build and maintain a user's financial asset vault.</li>
                  <li>Detect, prevent, and respond to security issues and abuse.</li>
                  <li>Comply with applicable legal and regulatory obligations.</li>
                </ul>

                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-8 my-10">
                  <h3 className="font-display text-xl font-bold text-blue-900 mb-4">
                    Google OAuth & Gmail API Disclosure
                  </h3>
                  <p className="text-blue-800 mb-6 text-base">
                    SecuFi's use and transfer of information received from Google APIs complies with the Google API Services User Data Policy, including the Limited Use requirements.
                  </p>
                  
                  <h4 className="font-bold text-blue-900 mb-2 text-base">Use of Gmail API</h4>
                  <ul className="space-y-2 list-disc pl-5 text-blue-800 mb-6 text-sm">
                    <li>SecuFi uses the Gmail API with read-only access (gmail.readonly) only after you grant explicit permission.</li>
                    <li>Gmail access is used solely to identify financial transaction emails such as investment confirmations, insurance policies, and bank statements, in order to build your financial asset vault.</li>
                    <li>Access is user-initiated and time-bounded. By default, SecuFi retrieves emails from the most recent 30 days. You may explicitly extend this window up to 90 days in increments of 30 days.</li>
                  </ul>

                  <h4 className="font-bold text-blue-900 mb-2 text-base">Data Minimization</h4>
                  <ul className="space-y-2 list-disc pl-5 text-blue-800 mb-6 text-sm">
                    <li>SecuFi identifies financial emails using limited metadata such as subject lines and message snippets.</li>
                    <li>Only emails identified as financial are processed and stored.</li>
                    <li>All non-financial emails are discarded immediately and are not stored or retained.</li>
                  </ul>

                  <h4 className="font-bold text-blue-900 mb-2 text-base">Restrictions on Use</h4>
                  <ul className="space-y-2 list-disc pl-5 text-blue-800 text-sm">
                    <li>SecuFi does not modify, delete, send, or monitor emails.</li>
                    <li>SecuFi does not use Gmail data for advertising, marketing, or profiling.</li>
                    <li>SecuFi does not sell Google user data or share it with third parties for advertising purposes.</li>
                  </ul>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-10 mb-4">Data Retention and Deletion</h3>
                <p className="text-slate-600 mb-8">
                  We retain personal information only for as long as necessary to provide the Services and meet legal or regulatory requirements.
                  You may delete your SecuFi account at any time from within the application. Upon account deletion, all associated personal data, including Gmail-derived data, is permanently deleted from our systems.
                </p>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-10 mb-4">Security</h3>
                <p className="text-slate-600 mb-8">
                  We implement reasonable technical and organizational safeguards designed to protect personal information.
                  SecuFi uses industry-standard encryption and secure transmission protocols to protect personal information, including Gmail-derived data, both in transit and at rest. Access to such data is restricted to authorized systems and personnel and protected using appropriate technical and organizational controls.
                </p>
              </div>
            </section>

            <div className="h-px bg-slate-200 my-16" />

            <section id="terms" className="scroll-mt-32">
              <div className="flex items-center gap-3 mb-8">
                <FileText className="w-8 h-8 text-blue-500" />
                <h2 className="font-display text-3xl font-bold text-slate-900">
                  Terms of Service
                </h2>
              </div>

              <div className="prose prose-lg prose-slate max-w-none">
                <p className="text-lg leading-relaxed text-slate-600 mb-8">
                  These Terms of Service ("Terms") govern your access to and use of the SecuFi website, applications, and related services (collectively, the "Services"). By accessing or using the Services, you agree to these Terms.
                </p>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-10 mb-4">Eligibility</h3>
                <p className="text-slate-600 mb-8">
                  You must be legally capable of entering into these Terms and must comply with applicable laws and regulations when using the Services.
                </p>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-10 mb-4">Account Access</h3>
                <p className="text-slate-600 mb-8">You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to provide accurate and up-to-date information.</p>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-10 mb-4">Acceptable Use</h3>
                <p className="text-slate-600 mb-4">You agree to:</p>
                <ul className="space-y-3 list-disc pl-5 text-slate-600 mb-8">
                  <li>Use the Services only for lawful purposes.</li>
                  <li>Not interfere with or disrupt the operation or security of the Services.</li>
                  <li>Not attempt to access data without proper authorization.</li>
                </ul>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-10 mb-4">Google OAuth</h3>
                <p className="text-slate-600 mb-8">
                  When you connect a Google account, you authorize SecuFi to access specific Google data strictly in accordance with your consent and applicable Google API policies. You may revoke this access at any time via your Google Account settings or within the SecuFi application.
                </p>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-10 mb-4">Termination</h3>
                <p className="text-slate-600 mb-8">
                  We may suspend or terminate access to the Services if you violate these Terms or pose a security or legal risk. You may discontinue use of the Services at any time by deleting your account.
                </p>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-10 mb-4">Contact Us</h3>
                <p className="text-slate-600 mb-8">If you have questions about these Terms, please contact us at <a href="mailto:info@secufi.in" className="text-primary hover:underline">info@secufi.in</a>.</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Legal;