import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { staggerContainer, fadeUp, spring } from '../../lib/animations';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  familySize: string;
  quote: string;
  rating: number;
  avatar?: string;
  initials: string;
  gradient: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    location: 'Mumbai, Maharashtra',
    familySize: 'Family of 5',
    quote: 'SecuFi gave me peace of mind knowing my family will be protected no matter what. The interface is so intuitive, even my parents can use it!',
    rating: 5,
    initials: 'RK',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    location: 'Bangalore, Karnataka',
    familySize: 'Family of 4',
    quote: 'As a working parent, I needed something that would organize all our finances in one place. SecuFi exceeded my expectations completely.',
    rating: 5,
    initials: 'PS',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    name: 'Amit Patel',
    location: 'Delhi, NCR',
    familySize: 'Family of 6',
    quote: 'The asset discovery feature is incredible. I found insurance policies I had completely forgotten about. Saves money and peace of mind!',
    rating: 5,
    initials: 'AP',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    id: 4,
    name: 'Sneha Desai',
    location: 'Pune, Maharashtra',
    familySize: 'Family of 3',
    quote: 'My biggest worry was what would happen to my family if something happened to me. SecuFi solved that worry in just 5 minutes.',
    rating: 5,
    initials: 'SD',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    location: 'Hyderabad, Telangana',
    familySize: 'Family of 4',
    quote: 'The security and trust level is unmatched. Everything is encrypted, and I control exactly who sees what. Finally a fintech I can trust!',
    rating: 5,
    initials: 'VS',
    gradient: 'from-indigo-500 to-blue-500',
  },
  {
    id: 6,
    name: 'Anjali Verma',
    location: 'Ahmedabad, Gujarat',
    familySize: 'Family of 7',
    quote: 'We have a multigenerational family spread across cities. SecuFi brings us all on one platform. Simply brilliant!',
    rating: 5,
    initials: 'AV',
    gradient: 'from-pink-500 to-rose-500',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [direction, setDirection] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const itemsPerView = {
    desktop: 3,
    tablet: 2,
    mobile: 1,
  };

  const [itemsVisible, setItemsVisible] = useState(itemsPerView.desktop);

  // Update visible items based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsVisible(itemsPerView.mobile);
      } else if (window.innerWidth < 1024) {
        setItemsVisible(itemsPerView.tablet);
      } else {
        setItemsVisible(itemsPerView.desktop);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-play carousel with smooth scrolling
  useEffect(() => {
    if (!autoPlay || !isInView) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % Math.max(1, testimonials.length - itemsVisible + 1));
    }, 6000); // Increased from 5000 for smoother perception

    return () => clearInterval(timer);
  }, [autoPlay, isInView, itemsVisible]);

  const handlePrev = () => {
    setAutoPlay(false);
    setDirection(-1);
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, testimonials.length - itemsVisible) : prev - 1
    );
  };

  const handleNext = () => {
    setAutoPlay(false);
    setDirection(1);
    setCurrentIndex((prev) =>
      prev >= testimonials.length - itemsVisible ? 0 : prev + 1
    );
  };

  const handleDotClick = (index: number) => {
    setAutoPlay(false);
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const maxIndex = Math.max(0, testimonials.length - itemsVisible);
  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsVisible);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-gray-50">
      {/* Background decorations */}
      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-primary/15 to-accent/10 rounded-full blur-3xl"
        animate={{
          y: [0, 60, 0],
          x: [0, -40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-accent/10 to-primary/15 rounded-full blur-3xl"
        animate={{
          y: [0, -60, 0],
          x: [0, 40, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="inline-block mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className="px-5 py-2.5 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-full backdrop-blur-sm">
              <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                ⭐ Loved by 10,000+ Families
              </span>
            </div>
          </motion.div>

          <motion.h2
            className="font-display text-5xl md:text-6xl font-bold text-text-primary mb-6 max-w-4xl mx-auto leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Families Trust SecuFi With Their
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Financial Future
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            See how Indian families are bringing peace of mind to their loved ones with SecuFi.
          </motion.p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative mb-16">
          {/* Cards Container */}
          <motion.div
            className="grid gap-8 md:gap-6"
            style={{
              gridTemplateColumns: `repeat(${itemsVisible}, 1fr)`,
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {visibleTestimonials.map((testimonial, index) => (
                <motion.div
                  key={`${testimonial.id}-${currentIndex}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: 'spring', stiffness: 300, damping: 30 },
                    opacity: { duration: 0.4 },
                  }}
                  className="group h-full"
                >
                  <motion.div
                    className="relative h-full bg-gradient-to-br from-white via-white to-accent/5 backdrop-blur-xl border border-white/80 rounded-3xl p-10 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col"
                    whileHover={{
                      y: -12,
                      borderColor: 'rgba(13, 148, 136, 0.6)',
                      transition: {
                        type: 'spring',
                        stiffness: 400,
                        damping: 25,
                      },
                    }}
                  >
                    {/* Premium glow effect on hover */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: 'radial-gradient(circle at 50% 50%, rgba(13, 148, 136, 0.15), transparent)',
                      }}
                    />

                    {/* Star Rating - More prominent */}
                    <motion.div
                      className="flex gap-1.5 mb-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                        >
                          <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                        </motion.div>
                      ))}
                    </motion.div>

                    {/* Quote - Premium typography */}
                    <motion.p
                      className="text-text-primary leading-relaxed text-lg font-medium mb-6 flex-grow"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      "{testimonial.quote}"
                    </motion.p>

                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-6" />

                    {/* Avatar and Info */}
                    <motion.div
                      className="flex items-center gap-4 mb-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <motion.div
                        className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                        whileHover={{ scale: 1.15, rotate: 8 }}
                        transition={spring.snappy}
                      >
                        <span className="text-base font-bold text-white">{testimonial.initials}</span>
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-text-primary text-lg truncate">{testimonial.name}</h4>
                        <p className="text-sm text-text-muted truncate">{testimonial.location}</p>
                      </div>
                    </motion.div>

                    {/* Family Size Badge */}
                    <motion.div
                      className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-full w-fit"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <span className="text-xs font-semibold text-primary">{testimonial.familySize}</span>
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Navigation Controls */}
          {testimonials.length > itemsVisible && (
            <>
              {/* Arrow Buttons */}
              <div className="hidden md:flex gap-4 justify-center mt-12 md:absolute md:bottom-1/2 md:translate-y-1/2 md:left-0 md:right-0 md:mt-0 md:justify-between md:px-0">
                <motion.button
                  onClick={handlePrev}
                  className="p-3.5 rounded-full bg-white/80 border border-gray-200 text-text-primary hover:bg-white hover:shadow-lg hover:border-primary transition-all"
                  whileHover={{ scale: 1.15, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>

                <motion.button
                  onClick={handleNext}
                  className="p-3.5 rounded-full bg-white/80 border border-gray-200 text-text-primary hover:bg-white hover:shadow-lg hover:border-primary transition-all"
                  whileHover={{ scale: 1.15, rotate: -90 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Mobile Navigation Buttons */}
              <div className="md:hidden flex gap-3 justify-center mt-8">
                <motion.button
                  onClick={handlePrev}
                  className="p-2.5 rounded-full bg-white/80 border border-gray-200 text-text-primary"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-4 h-4" />
                </motion.button>
                <motion.button
                  onClick={handleNext}
                  className="p-2.5 rounded-full bg-white/80 border border-gray-200 text-text-primary"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Next"
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Pagination Dots */}
              <motion.div
                className="flex gap-2.5 justify-center mt-10"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleDotClick(index)}
                    className={`rounded-full transition-all ${
                      currentIndex === index
                        ? 'bg-gradient-to-r from-primary to-accent w-10 h-3'
                        : 'bg-gray-300 w-3 h-3 hover:bg-gray-400'
                    }`}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Go to group ${index + 1}`}
                    aria-current={currentIndex === index ? 'true' : 'false'}
                  />
                ))}
              </motion.div>
            </>
          )}
        </div>

        {/* Trust Badge */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-2xl backdrop-blur-sm">
            <div className="flex -space-x-3">
              {testimonials.slice(0, 4).map((t, i) => (
                <motion.div
                  key={i}
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} border-2 border-white flex items-center justify-center text-xs font-bold text-white shadow-md`}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 1.2, delay: i * 0.15, repeat: Infinity }}
                  title={t.name}
                >
                  {t.initials[0]}
                </motion.div>
              ))}
            </div>
            <span className="text-base font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Join thousands of happy families
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
