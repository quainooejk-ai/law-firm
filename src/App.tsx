import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  Shield, 
  Users, 
  Briefcase, 
  Home, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ChevronRight,
  Award,
  CheckCircle,
  Gavel,
  Building2,
  HeartHandshake,
  ArrowUp
} from 'lucide-react';

const practiceAreas = [
  {
    title: "Criminal Law",
    description: "Aggressive defense for all criminal charges, protecting your rights and future.",
    icon: Shield,
  },
  {
    title: "Corporate Law",
    description: "Strategic legal counsel for businesses, from startups to established corporations.",
    icon: Building2,
  },
  {
    title: "Family Law",
    description: "Compassionate guidance through divorce, custody, and family legal matters.",
    icon: HeartHandshake,
  },
  {
    title: "Personal Injury",
    description: "Dedicated representation to ensure you receive the compensation you deserve.",
    icon: Scale,
  },
  {
    title: "Real Estate",
    description: "Expert handling of residential and commercial property transactions.",
    icon: Home,
  },
  {
    title: "Litigation",
    description: "Powerful courtroom advocacy for complex civil and commercial disputes.",
    icon: Gavel,
  }
];

const attorneys = [
  {
    name: "Robert Harrington",
    title: "Senior Partner",
    bio: "With over 30 years of experience in corporate litigation, Robert leads our firm with integrity and vision.",
    image: "https://picsum.photos/seed/lawyer1/400/500"
  },
  {
    name: "Sarah Jenkins",
    title: "Managing Partner",
    bio: "Sarah specializes in high-stakes criminal defense and has a proven track record of successful verdicts.",
    image: "https://picsum.photos/seed/lawyer2/400/500"
  },
  {
    name: "Michael Chen",
    title: "Associate Attorney",
    bio: "Michael brings fresh perspective and meticulous detail to our family law and real estate practices.",
    image: "https://picsum.photos/seed/lawyer3/400/500"
  }
];

const stats = [
  { label: "Cases Won", value: "2,500+" },
  { label: "Years Experience", value: "35+" },
  { label: "Success Rate", value: "98%" },
  { label: "Client Satisfaction", value: "100%" }
];

const testimonials = [
  {
    quote: "Harrington & Associates provided exceptional service during a very difficult time. Their expertise was evident from day one.",
    author: "James Wilson",
    role: "CEO, Wilson Tech"
  },
  {
    quote: "I couldn't have asked for better representation. They were professional, responsive, and truly cared about my case.",
    author: "Elena Rodriguez",
    role: "Private Client"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Practice Areas', href: '#practice' },
    { name: 'Attorneys', href: '#attorneys' },
    { name: 'Results', href: '#results' },
    { name: 'Contact', href: '#contact' },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy py-4 shadow-xl' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="flex items-center gap-2 group">
            <Scale className={`w-8 h-8 transition-colors ${isScrolled ? 'text-gold' : 'text-gold'}`} />
            <div className="flex flex-col">
              <span className={`text-xl font-serif font-bold leading-tight ${isScrolled ? 'text-white' : 'text-white'}`}>HARRINGTON</span>
              <span className={`text-[10px] tracking-[0.2em] font-sans uppercase ${isScrolled ? 'text-gold' : 'text-gold'}`}>& Associates Law Group</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-gold transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-gold hover:bg-gold/90 text-navy px-6 py-2 rounded-sm text-sm font-bold transition-all transform hover:scale-105"
            >
              FREE CONSULTATION
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-navy border-t border-white/10 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg text-white/80 hover:text-gold"
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="#contact" 
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-gold text-navy text-center py-3 font-bold mt-2"
                >
                  FREE CONSULTATION
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative h-screen flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000" 
              alt="Law Office" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-navy/80 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/40 to-transparent"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <span className="text-gold font-bold tracking-[0.3em] uppercase mb-4 block">Justice • Integrity • Excellence</span>
              <h1 className="text-5xl md:text-7xl text-white font-serif leading-tight mb-6">
                Defending Your Rights With <span className="italic text-gold">Unwavering</span> Commitment.
              </h1>
              <p className="text-xl text-white/70 mb-10 leading-relaxed max-w-xl">
                Harrington & Associates is a premier New York law firm dedicated to providing sophisticated legal solutions for complex litigation and corporate matters.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#practice" className="bg-gold text-navy px-8 py-4 font-bold text-lg hover:bg-white transition-colors flex items-center justify-center gap-2">
                  OUR PRACTICE AREAS <ChevronRight className="w-5 h-5" />
                </a>
                <a href="#contact" className="border-2 border-white text-white px-8 py-4 font-bold text-lg hover:bg-white hover:text-navy transition-all flex items-center justify-center">
                  SCHEDULE A CONSULTATION
                </a>
              </div>
            </motion.div>
          </div>

          {/* Trust Badges */}
          <div className="absolute bottom-0 left-0 w-full bg-navy/60 backdrop-blur-md py-8 border-t border-white/10">
            <div className="container mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
              <div className="flex items-center gap-2 text-white font-bold"><Award className="text-gold" /> TOP RATED 2024</div>
              <div className="flex items-center gap-2 text-white font-bold"><Shield className="text-gold" /> ABA CERTIFIED</div>
              <div className="flex items-center gap-2 text-white font-bold"><Users className="text-gold" /> 500+ CORPORATE CLIENTS</div>
              <div className="flex items-center gap-2 text-white font-bold"><CheckCircle className="text-gold" /> 98% SUCCESS RATE</div>
            </div>
          </div>
        </section>

        {/* About Us */}
        <section id="about" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div {...fadeInUp} className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold"></div>
                <img 
                  src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=1000" 
                  alt="Our Office" 
                  className="rounded-sm shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-8 -right-8 bg-navy p-8 text-white hidden md:block">
                  <p className="text-4xl font-serif text-gold mb-1">35+</p>
                  <p className="text-sm uppercase tracking-widest">Years of Excellence</p>
                </div>
              </motion.div>
              <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
                <span className="text-gold font-bold tracking-widest uppercase mb-4 block">About Our Firm</span>
                <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">A Legacy of Legal Excellence in the Heart of New York.</h2>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Founded in 1991, Harrington & Associates Law Group has grown from a boutique litigation firm into one of New York City's most respected full-service law practices. Our journey is defined by a relentless pursuit of justice and a deep-seated commitment to our clients' success.
                </p>
                <div className="space-y-6 mb-10">
                  <div className="flex gap-4">
                    <div className="bg-navy/5 p-3 rounded-full"><Shield className="w-6 h-6 text-gold" /></div>
                    <div>
                      <h4 className="font-bold mb-1">Our Mission</h4>
                      <p className="text-gray-500">To provide unparalleled legal representation through strategic advocacy and ethical practice.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-navy/5 p-3 rounded-full"><Users className="w-6 h-6 text-gold" /></div>
                    <div>
                      <h4 className="font-bold mb-1">Our Values</h4>
                      <p className="text-gray-500">Integrity, transparency, and a client-first approach guide every decision we make.</p>
                    </div>
                  </div>
                </div>
                <a href="#attorneys" className="inline-flex items-center gap-2 font-bold text-navy hover:text-gold transition-colors group">
                  MEET OUR LEADERSHIP <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Practice Areas */}
        <section id="practice" className="py-24 bg-navy text-white">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <motion.span {...fadeInUp} className="text-gold font-bold tracking-widest uppercase mb-4 block">Our Expertise</motion.span>
              <motion.h2 {...fadeInUp} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-serif mb-6">Comprehensive Legal Solutions</motion.h2>
              <motion.p {...fadeInUp} transition={{ delay: 0.2 }} className="text-white/60 text-lg">
                We offer a wide range of specialized legal services tailored to meet the unique needs of our diverse clientele.
              </motion.p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {practiceAreas.map((area, index) => (
                <motion.div 
                  key={area.title}
                  {...fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 p-10 border border-white/10 hover:border-gold transition-all group cursor-pointer"
                >
                  <area.icon className="w-12 h-12 text-gold mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-2xl font-serif mb-4 group-hover:text-gold transition-colors">{area.title}</h3>
                  <p className="text-white/60 mb-6 leading-relaxed">
                    {area.description}
                  </p>
                  <a href="#contact" className="text-sm font-bold tracking-widest uppercase flex items-center gap-2 text-gold opacity-0 group-hover:opacity-100 transition-all">
                    Learn More <ChevronRight className="w-4 h-4" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Attorneys */}
        <section id="attorneys" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-2xl">
                <motion.span {...fadeInUp} className="text-gold font-bold tracking-widest uppercase mb-4 block">Our Team</motion.span>
                <motion.h2 {...fadeInUp} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-serif">Meet the Legal Minds Behind Our Success</motion.h2>
              </div>
              <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
                <a href="#contact" className="bg-navy text-white px-8 py-4 font-bold hover:bg-gold hover:text-navy transition-all">
                  JOIN OUR TEAM
                </a>
              </motion.div>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              {attorneys.map((attorney, index) => (
                <motion.div 
                  key={attorney.name}
                  {...fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="relative overflow-hidden mb-6 aspect-[4/5]">
                    <img 
                      src={attorney.image} 
                      alt={attorney.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-navy/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <h3 className="text-2xl font-serif mb-1">{attorney.name}</h3>
                  <p className="text-gold font-bold text-sm uppercase tracking-widest mb-4">{attorney.title}</p>
                  <p className="text-gray-600 leading-relaxed">{attorney.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Results / Testimonials */}
        <section id="results" className="py-24 bg-navy relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 -skew-x-12 transform translate-x-1/2"></div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-20">
              <div>
                <motion.span {...fadeInUp} className="text-gold font-bold tracking-widest uppercase mb-4 block">Proven Results</motion.span>
                <motion.h2 {...fadeInUp} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-serif text-white mb-12">Numbers That Speak for Themselves</motion.h2>
                
                <div className="grid grid-cols-2 gap-8">
                  {stats.map((stat, index) => (
                    <motion.div 
                      key={stat.label}
                      {...fadeInUp}
                      transition={{ delay: index * 0.1 }}
                      className="border-l-2 border-gold pl-6"
                    >
                      <p className="text-4xl font-serif text-white mb-2">{stat.value}</p>
                      <p className="text-white/50 text-sm uppercase tracking-widest">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                {testimonials.map((t, index) => (
                  <motion.div 
                    key={t.author}
                    {...fadeInUp}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="bg-white/5 p-10 border border-white/10 italic"
                  >
                    <p className="text-xl text-white/80 mb-6 leading-relaxed">"{t.quote}"</p>
                    <div className="flex items-center gap-4 not-italic">
                      <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center font-bold text-navy">
                        {t.author[0]}
                      </div>
                      <div>
                        <p className="text-white font-bold">{t.author}</p>
                        <p className="text-gold text-sm">{t.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Us */}
        <section id="contact" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16">
              <motion.div {...fadeInUp}>
                <span className="text-gold font-bold tracking-widest uppercase mb-4 block">Contact Us</span>
                <h2 className="text-4xl md:text-5xl font-serif mb-8">Get Your Free Consultation Today</h2>
                <p className="text-gray-600 mb-12 text-lg">
                  Don't wait to protect your rights. Contact us today for a confidential consultation with one of our expert attorneys.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="bg-navy p-4 text-gold"><MapPin /></div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Office Address</h4>
                      <p className="text-gray-500">123 Wall Street, Suite 500<br />New York, NY 10005</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="bg-navy p-4 text-gold"><Phone /></div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                      <p className="text-gray-500">(212) 555-0198<br />(212) 555-0199</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="bg-navy p-4 text-gold"><Mail /></div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Email Address</h4>
                      <p className="text-gray-500">contact@harringtonlaw.com<br />support@harringtonlaw.com</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                {...fadeInUp}
                transition={{ delay: 0.2 }}
                className="bg-navy p-10 shadow-2xl"
              >
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-white/60 text-sm uppercase tracking-widest">Full Name</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-white/60 text-sm uppercase tracking-widest">Email Address</label>
                      <input type="email" className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-white/60 text-sm uppercase tracking-widest">Practice Area</label>
                    <select className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors appearance-none">
                      <option className="bg-navy">Select an area</option>
                      {practiceAreas.map(a => <option key={a.title} className="bg-navy">{a.title}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-white/60 text-sm uppercase tracking-widest">Your Message</label>
                    <textarea rows={4} className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors" placeholder="Tell us about your case..."></textarea>
                  </div>
                  <button className="w-full bg-gold text-navy font-bold py-4 hover:bg-white transition-all">
                    SEND MESSAGE
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Map Embed Placeholder */}
        <section className="h-[400px] bg-gray-200 grayscale">
          <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold uppercase tracking-[0.5em]">
            Interactive Map Embed
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white pt-20 pb-10 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <a href="#home" className="flex items-center gap-2 mb-6">
                <Scale className="w-8 h-8 text-gold" />
                <div className="flex flex-col">
                  <span className="text-xl font-serif font-bold leading-tight">HARRINGTON</span>
                  <span className="text-[10px] tracking-[0.2em] font-sans uppercase text-gold">& Associates Law Group</span>
                </div>
              </a>
              <p className="text-white/50 leading-relaxed mb-6">
                Providing exceptional legal representation in New York City since 1991. Dedicated to justice, integrity, and excellence.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-gold hover:text-navy transition-all"><Users className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-gold hover:text-navy transition-all"><Briefcase className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-gold hover:text-navy transition-all"><Shield className="w-5 h-5" /></a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-serif mb-6 border-b border-gold/30 pb-2 inline-block">Quick Links</h4>
              <ul className="space-y-4 text-white/50">
                {navLinks.map(link => (
                  <li key={link.name}><a href={link.href} className="hover:text-gold transition-colors">{link.name}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-serif mb-6 border-b border-gold/30 pb-2 inline-block">Practice Areas</h4>
              <ul className="space-y-4 text-white/50">
                {practiceAreas.slice(0, 5).map(area => (
                  <li key={area.title}><a href="#practice" className="hover:text-gold transition-colors">{area.title}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-serif mb-6 border-b border-gold/30 pb-2 inline-block">Newsletter</h4>
              <p className="text-white/50 mb-6">Subscribe to our legal insights newsletter.</p>
              <div className="flex">
                <input type="email" className="bg-white/5 border border-white/10 p-3 flex-1 outline-none focus:border-gold" placeholder="Email Address" />
                <button className="bg-gold text-navy px-4 font-bold">JOIN</button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/30">
            <p>© 2026 Harrington & Associates Law Group. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-gold">Privacy Policy</a>
              <a href="#" className="hover:text-gold">Terms of Service</a>
              <a href="#" className="hover:text-gold">Legal Disclaimer</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 bg-gold text-navy p-4 shadow-2xl z-50 hover:bg-white transition-colors"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
