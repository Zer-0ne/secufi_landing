import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useSpring, useMotionValue } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

const navLinks = [
  { name: 'Features', path: '/features' },
  { name: 'For Advisors', path: '/advisors' },
  { name: 'Security', path: '/security' },
  { name: 'About', path: '/about' },
];

const MagneticButton = ({ children, className, onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.3);
    y.set((clientY - centerY) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      <div onClick={onClick} className="cursor-pointer">{children}</div>
    </motion.div>
  );
};

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const navigate = useNavigate();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 sm:p-6 pointer-events-none">
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`
            pointer-events-auto
            flex items-center justify-between
            w-full transition-all duration-700 ease-in-out
            bg-white/80 backdrop-blur-2xl border border-white/40
            shadow-[0_20px_50px_rgba(0,0,0,0.05)]
            ${isScrolled 
              ? 'max-w-4xl rounded-[2rem] px-4 py-2 sm:px-6' 
              : 'max-w-7xl rounded-[2.5rem] px-6 py-3 sm:px-10'
            }
          `}
        >
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative w-10 h-10 overflow-hidden rounded-xl shadow-lg transform group-hover:scale-110 transition-transform border border-slate-100 bg-white">
                <img src="/Images/secufi_logo.png" alt="SecuFi Logo" className="w-full h-full object-contain" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold text-slate-900 tracking-tight leading-none">SecuFi</span>
              <span className="text-[9px] font-bold text-primary uppercase tracking-[0.2em] mt-1">Vault</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 bg-slate-50/50 rounded-full p-1.5 border border-slate-100">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onMouseEnter={() => setHoveredLink(link.name)}
                onMouseLeave={() => setHoveredLink(null)}
                className="relative px-5 py-2 text-sm font-display font-bold text-slate-500 hover:text-slate-900 transition-colors duration-300"
              >
                <span className="relative z-10">{link.name}</span>
                {hoveredLink === link.name && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute inset-0 bg-white rounded-full shadow-sm border border-slate-100 -z-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Action Area */}
          <div className="flex items-center gap-4">
            <button
              className="hidden sm:block text-sm font-display font-bold text-slate-500 hover:text-primary transition-all px-4"
              onClick={() => (window.location.href = 'https://my.secufi.in/login')}
            >
              Login
            </button>
            
            <MagneticButton>
              <motion.button
                onClick={() => window.location.href = 'https://my.secufi.in/login'}
                className="group relative px-6 py-3 bg-gradient-to-r from-emerald-400 to-primary text-white text-sm font-display font-bold rounded-full shadow-lg shadow-emerald-500/20 overflow-hidden"
                whileTap={{ scale: 0.96 }}
              >
                {/* Shimmer Effect */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
                <span className="relative flex items-center gap-2">
                  Get Started
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>
            </MagneticButton>

            {/* Mobile Menu Trigger */}
            <button 
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-900 border border-slate-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(12px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            className="fixed inset-0 z-40 lg:hidden bg-white/60"
          >
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              className="absolute top-24 left-4 right-4 bg-white rounded-3xl p-6 shadow-2xl border border-slate-100"
            >
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="p-4 rounded-2xl hover:bg-slate-50 text-base font-bold text-slate-700 flex items-center justify-between transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                    <ArrowRight size={16} className="text-slate-300" />
                  </Link>
                ))}
                
                <div className="mt-4 pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
                  <button 
                    className="p-4 rounded-2xl bg-slate-50 font-bold text-slate-600"
                    onClick={() => window.location.href = 'https://my.secufi.in/login'}
                  >
                    Login
                  </button>
                  <button 
                    className="p-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-primary text-white font-bold shadow-lg shadow-emerald-500/20"
                    onClick={() => { window.location.href = 'https://my.secufi.in/login'; setMobileMenuOpen(false); }}
                  >
                    Join Now
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}