import { motion } from 'framer-motion';
import { Mail, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    Platform: [
      { label: 'Features', href: '/features' },
      { label: 'For Advisors', href: '/advisors' },
      { label: 'Security', href: '/security' },
    ],
    Company: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '/legal#privacy' },
      { label: 'Terms of Service', href: '/legal#terms' },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter', color: 'text-blue-400' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'text-blue-700' },
    { icon: Mail, href: 'mailto:hello@secufi.in', label: 'Email', color: 'text-primary' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <footer className="relative bg-gradient-to-b from-white via-slate-50 to-slate-100 border-t border-gray-200">
      {/* Background decoration */}
      <motion.div
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-primary/10 to-accent/10 rounded-full blur-3xl"
        animate={{
          y: [0, -50, 0],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10">
        {/* Links Section */}
        <motion.div
          className="max-w-7xl mx-auto px-6 py-16 md:py-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Logo Column */}
            <motion.div variants={itemVariants} className="md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <motion.div
                  className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center shadow-sm border border-slate-100 bg-white"
                  whileHover={{ rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <img src="/Images/secufi_logo.png" alt="SecuFi Logo" className="w-full h-full object-contain" />
                </motion.div>
                <span className="font-display font-bold text-lg text-text-primary">SecuFi</span>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
                Organize your family's financial future. One platform. Complete visibility. Total peace of mind.
              </p>
            </motion.div>

            {/* Links Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <motion.div key={category} variants={itemVariants}>
                <h4 className="font-display font-semibold text-text-primary mb-6">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <motion.a
                        href={link.href}
                        className="font-display text-text-secondary hover:text-text-primary transition-colors relative group text-sm"
                        whileHover={{ x: 4 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      >
                        <span className="relative">
                          {link.label}
                          <motion.span
                            className="absolute bottom-0 left-0 h-px bg-primary"
                            initial={{ width: 0 }}
                            whileHover={{ width: '100%' }}
                            transition={{ duration: 0.3 }}
                          />
                        </span>
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="max-w-7xl mx-auto px-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="max-w-7xl mx-auto px-6 py-12 md:py-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Copyright */}
            <motion.p
              className="text-sm text-text-muted text-center md:text-left"
              variants={itemVariants}
            >
              © {new Date().getFullYear()} SecuFi. All rights reserved.
            </motion.p>

            {/* Social Links */}
            <motion.div
              className="flex items-center gap-6"
              variants={itemVariants}
            >
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className={`${social.color} transition-colors opacity-70 hover:opacity-100`}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </motion.div>

            {/* Additional Info */}
            <motion.div
              className="flex items-center gap-4 text-sm text-text-muted"
              variants={itemVariants}
            >
              <span>Proudly engineered in India with world-class security</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;