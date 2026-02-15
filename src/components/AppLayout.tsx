import React, { useState, useEffect, createContext, useContext } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Navigation Context
interface NavigationContextType {
  currentPage: string;
  navigate: (page: string) => void;
}

const NavigationContext = createContext<NavigationContextType>({
  currentPage: 'home',
  navigate: () => {}
});

const useNavigation = () => useContext(NavigationContext);

// Images
const HERO_IMAGE = "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168526276_20f1ab35.png";
const FOUNDER_IMAGE = "/muxty_pic.jpeg";
const PROJECT_IMAGES = [
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168553630_9ea14e34.jpg",
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168562647_b25ebddb.png",
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168556227_8976b699.jpg",
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168557425_dd370652.jpg",
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168558074_e27ef5ab.jpg",
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168565180_5b8b4113.png"
];

// Navbar Component
const Navbar: React.FC = () => {
  const { currentPage, navigate } = useNavigation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'training', label: 'Training' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#0A1628]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button onClick={() => navigate('home')} className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#F97316] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            <span className="text-white font-bold text-xl tracking-tight">DeMamba Labs</span>
          </button>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => navigate(link.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === link.id
                    ? 'text-white bg-white/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => navigate('contact')}
              className="ml-4 px-5 py-2.5 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-sm font-medium rounded-lg transition-all duration-200 shadow-lg shadow-blue-500/25"
            >
              Get Started
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
          <div className="flex flex-col space-y-2 pt-4 border-t border-white/10">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => { navigate(link.id); setIsMenuOpen(false); }}
                className={`px-4 py-3 rounded-lg text-sm font-medium text-left transition-all duration-200 ${
                  currentPage === link.id ? 'text-white bg-white/10' : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

// Footer Component
const Footer: React.FC = () => {
  const { navigate } = useNavigation();
  
  return (
    <footer className="bg-[#0A1628] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <button onClick={() => navigate('home')} className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#F97316] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">DeMamba Labs</span>
            </button>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Technology, digital growth, and training solutions for companies and individuals ready to build, scale, and succeed.
            </p>
            <div className="flex space-x-4">
              {['linkedin', 'twitter', 'github'].map((social) => (
                <a key={social} href={`https://${social}.com`} target="_blank" rel="noopener noreferrer" 
                   className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    {social === 'linkedin' && <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>}
                    {social === 'twitter' && <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>}
                    {social === 'github' && <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {['Software Development', 'Performance Marketing', 'SEO & Organic Growth', 'Digital Strategy', 'Tech Training'].map((item) => (
                <li key={item}>
                  <button onClick={() => navigate('services')} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'Portfolio', page: 'portfolio' },
                { label: 'Training', page: 'training' },
                { label: 'Contact', page: 'contact' }
              ].map((item) => (
                <li key={item.label}>
                  <button onClick={() => navigate(item.page)} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>hello@demambalabs.com</li>
              <li>+1 (555) 123-4567</li>
              <li>Remote-first, Global</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} DeMamba Labs. All rights reserved.</p>
          <div className="flex space-x-6">
            <button className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Privacy Policy</button>
            <button className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Hero Section
const Hero: React.FC = () => {
  const { navigate } = useNavigation();
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A1628]">
      <div className="absolute inset-0">
        <img src={HERO_IMAGE} alt="Digital technology" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/80 via-[#0A1628]/60 to-[#0A1628]" />
      </div>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(37, 99, 235, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
          <span className="text-gray-300 text-sm">Technology & Growth Partner</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          Build. Scale.{' '}
          <span className="bg-gradient-to-r from-[#2563EB] to-[#F97316] bg-clip-text text-transparent">Succeed.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-400 leading-relaxed mb-10">
          DeMamba Labs is a technology, digital growth, and training agency helping companies 
          and individuals navigate the digital landscape with clarity and confidence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={() => navigate('contact')}
            className="w-full sm:w-auto px-8 py-4 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-medium rounded-lg transition-all duration-200 shadow-lg shadow-blue-500/25">
            Start Your Project
          </button>
          <button onClick={() => navigate('services')}
            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg border border-white/10 transition-all duration-200">
            Explore Services
          </button>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '50+', label: 'Projects Delivered' },
            { value: '30+', label: 'Happy Clients' },
            { value: '5+', label: 'Years Experience' },
            { value: '200+', label: 'Students Trained' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

// Services Data
const servicesData = [
  {
    id: 'software',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />,
    title: 'Software & Product Development',
    description: 'Custom software solutions designed to solve real business problems and scale with your growth.',
    features: ['Web & Mobile Applications', 'API Development', 'Cloud Infrastructure', 'Product Strategy'],
    color: '#2563EB'
  },
  {
    id: 'marketing',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />,
    title: 'Performance Marketing',
    description: 'Data-driven paid advertising campaigns that deliver measurable results and sustainable growth.',
    features: ['Paid Social Campaigns', 'Google & Search Ads', 'Conversion Optimization', 'Analytics & Reporting'],
    color: '#F97316'
  },
  {
    id: 'seo',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />,
    title: 'SEO & Organic Growth',
    description: 'Strategic search visibility improvements that build long-term organic traffic and authority.',
    features: ['Technical SEO Audits', 'Content Strategy', 'Link Building', 'Local SEO'],
    color: '#10B981'
  },
  {
    id: 'strategy',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
    title: 'Digital Growth Strategy',
    description: 'Comprehensive digital strategies that align technology, marketing, and business objectives.',
    features: ['Market Analysis', 'Growth Roadmaps', 'Digital Transformation', 'KPI Framework'],
    color: '#8B5CF6'
  },
  {
    id: 'training',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />,
    title: 'Tech Education & Training',
    description: 'Practical training programs that equip individuals and teams with in-demand technical skills.',
    features: ['Web Development', 'Data Analytics', 'Digital Marketing', 'Corporate Training'],
    color: '#EC4899'
  }
];

// Services Overview Section
const ServicesOverview: React.FC = () => {
  const { navigate } = useNavigation();
  
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">Services Built for Growth</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            From building products to scaling businesses, we provide end-to-end solutions that help you compete and win.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div key={service.id} className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="absolute top-0 left-8 right-8 h-1 rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                   style={{ backgroundColor: service.color }} />
              
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                   style={{ backgroundColor: `${service.color}15` }}>
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: service.color }}>
                  {service.icon}
                </svg>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{service.description}</p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start text-sm text-gray-500">
                    <svg className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" style={{ color: service.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button onClick={() => navigate('services')} className="inline-flex items-center text-sm font-medium transition-colors" style={{ color: service.color }}>
                Learn more
                <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Founder Section
const FounderSection: React.FC = () => {
  const { navigate } = useNavigation();
  
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img src={FOUNDER_IMAGE} alt="Muxty - Founder" className="w-full aspect-square object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/60 via-transparent to-transparent" />
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 max-w-xs hidden md:block">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-[#2563EB]/10 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#2563EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-900">Mission-Driven</span>
              </div>
              <p className="text-sm text-gray-600">Empowering businesses and individuals to thrive in the digital age.</p>
            </div>

            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#2563EB]/10 rounded-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#F97316]/10 rounded-xl -z-10" />
          </div>

          <div>
            <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">Meet the Founder</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">Building with Purpose</h2>

            <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
              <p>
                DeMamba Labs was founded by <strong className="text-gray-900">Muxty</strong> with a clear vision: 
                to bridge the gap between technology potential and business reality.
              </p>
              <p>
                With years of experience in software development, digital marketing, and tech education, 
                Muxty has helped dozens of companies build digital products and grow their online presence.
              </p>
              <p>
                The agency operates at the intersection of technology and growth, providing strategic 
                partnerships that deliver tangible outcomes.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {['Software Architecture', 'Growth Strategy', 'Digital Marketing', 'Tech Education', 'Product Development'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">{tag}</span>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button onClick={() => navigate('contact')}
                className="inline-flex items-center justify-center px-6 py-3 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-medium rounded-lg transition-all duration-200">
                Work with Us
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button onClick={() => navigate('portfolio')}
                className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg transition-all duration-200">
                View Our Work
              </button>
            </div>

            <div className="mt-10 pt-8 border-t border-gray-200">
              <p className="text-lg font-semibold text-gray-900">Muxty</p>
              <p className="text-gray-500">Founder, DeMamba Labs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection: React.FC<{ title?: string; subtitle?: string }> = ({ 
  title = "Ready to Build Something Great?",
  subtitle = "Let's discuss how DeMamba Labs can help you achieve your digital goals."
}) => {
  const { navigate } = useNavigation();
  
  return (
    <section className="relative py-24 overflow-hidden bg-[#0A1628]">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full mr-2" />
          <span className="text-white/80 text-sm">Available for new projects</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">{title}</h2>
        <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">{subtitle}</p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={() => navigate('contact')}
            className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-100 text-[#0A1628] font-medium rounded-lg transition-all duration-200 shadow-lg">
            Start a Conversation
          </button>
          <button onClick={() => navigate('portfolio')}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg border border-white/20 transition-all duration-200">
            View Our Work
          </button>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-white/60 text-sm">
          {['No commitment required', 'Response within 24 hours', '50+ projects delivered'].map((item) => (
            <div key={item} className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Home Page
const HomePage: React.FC = () => (
  <>
    <Hero />
    <ServicesOverview />
    <FounderSection />
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-500 text-sm mb-8">Trusted by companies across industries</p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
          {['TechCorp', 'StartupXYZ', 'GrowthCo', 'InnovateLab', 'ScaleUp'].map((company) => (
            <div key={company} className="text-xl font-bold text-gray-400">{company}</div>
          ))}
        </div>
      </div>
    </section>
    <CTASection />
  </>
);

// Services Page
const ServicesPage: React.FC = () => {
  const { navigate } = useNavigation();
  
  const detailedServices = [
    {
      id: 'software',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />,
      title: 'Software & Product Development',
      subtitle: 'Custom solutions built for scale',
      description: 'We design and build software products that solve real problems. From MVPs to enterprise applications, our development process is rooted in understanding your business needs.',
      features: [
        { title: 'Web Applications', desc: 'Modern, responsive web applications built with React, Next.js, and other leading frameworks.' },
        { title: 'Mobile Development', desc: 'Native and cross-platform mobile apps for iOS and Android.' },
        { title: 'API Development', desc: 'Robust, scalable APIs that power your applications.' },
        { title: 'Cloud Infrastructure', desc: 'AWS, GCP, and Azure deployments with CI/CD pipelines.' },
        { title: 'Product Strategy', desc: 'From ideation to launch, we help define product roadmaps.' },
        { title: 'Technical Consulting', desc: 'Architecture reviews and technology selection.' }
      ],
      color: '#2563EB'
    },
    {
      id: 'marketing',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />,
      title: 'Performance Marketing',
      subtitle: 'Data-driven campaigns that convert',
      description: 'We run paid advertising campaigns that deliver measurable results. Our approach combines creative strategy with rigorous testing and optimization.',
      features: [
        { title: 'Paid Social Advertising', desc: 'Facebook, Instagram, LinkedIn, and TikTok campaigns.' },
        { title: 'Google Ads Management', desc: 'Search, display, and shopping campaigns optimized for conversions.' },
        { title: 'Conversion Rate Optimization', desc: 'Landing page optimization and A/B testing.' },
        { title: 'Retargeting Campaigns', desc: 'Strategic remarketing to re-engage visitors.' },
        { title: 'Analytics & Attribution', desc: 'Comprehensive tracking setup and reporting.' },
        { title: 'Creative Strategy', desc: 'Ad creative development and testing frameworks.' }
      ],
      color: '#F97316'
    },
    {
      id: 'seo',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />,
      title: 'SEO & Organic Growth',
      subtitle: 'Sustainable visibility that compounds',
      description: 'We help businesses build organic search visibility that drives qualified traffic over time. Our SEO approach focuses on technical excellence and quality content.',
      features: [
        { title: 'Technical SEO Audits', desc: 'Comprehensive site audits to identify and fix issues.' },
        { title: 'Content Strategy', desc: 'Keyword research and content planning.' },
        { title: 'On-Page Optimization', desc: 'Page-level optimization for titles, meta descriptions.' },
        { title: 'Link Building', desc: 'White-hat link acquisition strategies.' },
        { title: 'Local SEO', desc: 'Google Business Profile optimization.' },
        { title: 'SEO Reporting', desc: 'Monthly reporting on rankings and traffic.' }
      ],
      color: '#10B981'
    },
    {
      id: 'strategy',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
      title: 'Digital Growth Strategy',
      subtitle: 'Roadmaps for sustainable growth',
      description: 'We help businesses develop comprehensive digital strategies that align technology, marketing, and operations.',
      features: [
        { title: 'Market Analysis', desc: 'Competitive research and market opportunity assessment.' },
        { title: 'Growth Roadmaps', desc: 'Phased plans with clear milestones and metrics.' },
        { title: 'Digital Transformation', desc: 'Guidance on technology adoption.' },
        { title: 'KPI Framework', desc: 'Define and track the metrics that matter.' },
        { title: 'Channel Strategy', desc: 'Identify the right channels for your audience.' },
        { title: 'Budget Allocation', desc: 'Data-driven recommendations for spend.' }
      ],
      color: '#8B5CF6'
    }
  ];

  return (
    <>
      <section className="pt-32 pb-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-white leading-tight">Solutions That Drive Results</h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              From building products to scaling businesses, we provide end-to-end digital services designed to help you compete and win.
            </p>
          </div>
        </div>
      </section>

      {detailedServices.map((service, index) => (
        <section key={service.id} className={`py-24 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                     style={{ backgroundColor: `${service.color}15`, color: service.color }}>
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">{service.icon}</svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{service.title}</h2>
                <p className="text-lg text-gray-500 mb-6">{service.subtitle}</p>
                <p className="text-gray-600 leading-relaxed mb-8">{service.description}</p>
                
                <button onClick={() => navigate('contact')}
                  className="inline-flex items-center px-6 py-3 text-white font-medium rounded-lg transition-all duration-200"
                  style={{ backgroundColor: service.color }}>
                  Discuss Your Project
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>

              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {service.features.map((feature) => (
                    <div key={feature.title} className="p-6 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-all duration-200">
                      <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-sm text-gray-600">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CTASection title="Ready to Get Started?" subtitle="Let's discuss your project and explore how we can help you achieve your goals." />
    </>
  );
};

// Portfolio Page
const PortfolioPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const categories = ['All', 'Software', 'Marketing', 'SEO', 'Strategy'];
  
  const projects = [
    { image: PROJECT_IMAGES[0], title: 'E-Commerce Platform Rebuild', category: 'Software', description: 'Complete redesign and development of a multi-vendor e-commerce platform.', technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS'], outcomes: ['Page load time reduced by 60%', 'Mobile conversion rate increased by 35%'] },
    { image: PROJECT_IMAGES[1], title: 'SaaS Growth Campaign', category: 'Marketing', description: 'Multi-channel paid advertising campaign for a B2B SaaS company.', technologies: ['Google Ads', 'LinkedIn Ads', 'HubSpot'], outcomes: ['Cost per lead reduced by 45%', 'ROAS improved from 2.1x to 4.8x'] },
    { image: PROJECT_IMAGES[2], title: 'Healthcare Portal', category: 'Software', description: 'Patient management system with telemedicine integration.', technologies: ['Next.js', 'TypeScript', 'MongoDB'], outcomes: ['Patient wait times reduced by 40%', 'HIPAA-compliant architecture'] },
    { image: PROJECT_IMAGES[3], title: 'Organic Traffic Recovery', category: 'SEO', description: 'Technical SEO overhaul and content strategy for a media company.', technologies: ['Technical SEO', 'Content Strategy'], outcomes: ['Organic traffic grew by 180%', 'Domain authority improved by 15 points'] },
    { image: PROJECT_IMAGES[4], title: 'Fintech Mobile App', category: 'Software', description: 'Cross-platform mobile application for personal finance management.', technologies: ['React Native', 'Firebase', 'Redux'], outcomes: ['50,000+ downloads in first 6 months', '4.7 star rating on app stores'] },
    { image: PROJECT_IMAGES[5], title: 'Digital Transformation Strategy', category: 'Strategy', description: 'Comprehensive digital strategy for a traditional retail company.', technologies: ['Market Analysis', 'Roadmapping'], outcomes: ['E-commerce revenue reached 30% of total sales', 'Customer acquisition cost reduced by 40%'] }
  ];

  const filteredProjects = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <>
      <section className="pt-32 pb-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">Our Work</span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-white leading-tight">Projects That Deliver</h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              A selection of projects showcasing our approach to building products and growing businesses.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button key={category} onClick={() => setActiveFilter(category)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeFilter === category
                    ? 'bg-[#2563EB] text-white shadow-lg shadow-blue-500/25'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}>
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-medium rounded-full">{project.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">{tech}</span>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Outcomes</h4>
                    <ul className="space-y-1">
                      {project.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start text-sm text-gray-600">
                          <svg className="w-4 h-4 mr-2 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Have a Project in Mind?" subtitle="We'd love to hear about your project and explore how we can help bring it to life." />
    </>
  );
};

// Training Page
const TrainingPage: React.FC = () => {
  const { navigate } = useNavigation();
  
  const programs = [
    { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />, title: 'Full-Stack Web Development', description: 'Learn to build modern web applications from scratch.', duration: '12 Weeks', level: 'Beginner to Intermediate', topics: ['HTML, CSS, JavaScript', 'React.js', 'Node.js & Express', 'Database design', 'API development'], color: '#2563EB' },
    { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />, title: 'Data Analytics & Visualization', description: 'Master data analysis techniques and create compelling visualizations.', duration: '8 Weeks', level: 'Beginner to Intermediate', topics: ['Python for data analysis', 'Pandas & NumPy', 'Data visualization', 'Statistical analysis', 'Dashboard creation'], color: '#10B981' },
    { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />, title: 'Digital Marketing Fundamentals', description: 'Learn core skills for effective digital marketing campaigns.', duration: '6 Weeks', level: 'Beginner', topics: ['Digital strategy', 'Social media marketing', 'Google Ads basics', 'Email marketing', 'Analytics'], color: '#F97316' },
    { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />, title: 'SEO Masterclass', description: 'Deep dive into search engine optimization strategies.', duration: '6 Weeks', level: 'Intermediate', topics: ['Technical SEO', 'Keyword research', 'On-page optimization', 'Link building', 'SEO tools'], color: '#8B5CF6' },
    { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />, title: 'Corporate Tech Training', description: 'Customized training programs for your team.', duration: 'Custom', level: 'All Levels', topics: ['Tailored curriculum', 'Hands-on workshops', 'Real-world projects', 'Best practices', 'Ongoing support'], color: '#EC4899' }
  ];

  return (
    <>
      <section className="pt-32 pb-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">Tech Education</span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-white leading-tight">Learn Skills That Matter</h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              Practical training programs designed to equip you with in-demand technical skills.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Training Programs</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Choose from our range of programs designed for different skill levels and career goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div key={program.title} className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${program.color}15` }}>
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: program.color }}>{program.icon}</svg>
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">{program.duration}</span>
                    <span className="text-xs text-gray-500">{program.level}</span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{program.description}</p>

                <div className="flex-grow">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">What You'll Learn</h4>
                  <ul className="space-y-2">
                    {program.topics.map((topic) => (
                      <li key={topic} className="flex items-start text-sm text-gray-600">
                        <svg className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5" style={{ color: program.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <button onClick={() => navigate('contact')}
                    className="w-full inline-flex items-center justify-center px-6 py-3 text-white font-medium rounded-lg transition-all duration-200"
                    style={{ backgroundColor: program.color }}>
                    Enroll Now
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '200+', label: 'Students Trained' },
              { value: '85%', label: 'Completion Rate' },
              { value: '70%', label: 'Career Advancement' },
              { value: '4.8/5', label: 'Average Rating' }
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Ready to Start Learning?" subtitle="Enroll in a program or get in touch to discuss custom training for your team." />
    </>
  );
};

// Contact Page
const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', service: '', budget: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const services = ['Software & Product Development', 'Performance Marketing', 'SEO & Organic Growth', 'Digital Growth Strategy', 'Tech Training', 'Other'];
  const budgets = ['#20,000', '#35,000',];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', company: '', service: '', budget: '', message: '' });
    setShowBankDetails(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return (
    <>
      <section className="pt-32 pb-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">Get in Touch</span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-white leading-tight">Let's Build Something Together</h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              Have a project in mind? Want to learn more about our services? We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <p className="text-gray-600 mb-8">Reach out through any of these channels or fill out the form. We typically respond within 24 hours.</p>

              <div className="space-y-6">
                {[
                  { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />, title: 'Email', value: 'hello@demambalabs.com' },
                  { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />, title: 'Phone', value: '+1 (555) 123-4567' },
                  { icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></>, title: 'Location', value: 'Dubai, UAE' }
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#2563EB]/10 rounded-xl flex items-center justify-center text-[#2563EB] flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">{item.icon}</svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{item.title}</h3>
                      <p className="text-gray-600">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 bg-white rounded-xl border border-gray-100">
                <h3 className="font-medium text-gray-900 mb-3">Office Hours</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between"><span>Monday - Friday</span><span>9:00 AM - 6:00 PM</span></div>
                  <div className="flex justify-between"><span>Saturday</span><span>10:00 AM - 2:00 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>Closed</span></div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              {isSubmitted ? (
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-600 mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <button onClick={() => setIsSubmitted(false)} className="px-6 py-3 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-medium rounded-lg transition-colors">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                      <input type="text" id="name" name="name" value={formData.name} onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-300' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent`}
                        placeholder="John Doe" />
                      {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address <span className="text-red-500">*</span></label>
                      <input type="email" id="email" name="email" value={formData.email} onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-300' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent`}
                        placeholder="john@company.com" />
                      {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                      <input type="text" id="company" name="company" value={formData.company} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                        placeholder="Company Name" />
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">Service Needed <span className="text-red-500">*</span></label>
                      <select id="service" name="service" value={formData.service} onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.service ? 'border-red-300' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent bg-white`}>
                        <option value="">Select a service</option>
                        {services.map((service) => <option key={service} value={service}>{service}</option>)}
                      </select>
                      {errors.service && <p className="mt-1 text-sm text-red-500">{errors.service}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">Estimated Budget</label>
                      <select id="budget" name="budget" value={formData.budget} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent bg-white">
                        <option value="">Select a budget range</option>
                        {budgets.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Project Details <span className="text-red-500">*</span></label>
                      <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={5}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.message ? 'border-red-300' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent resize-none`}
                        placeholder="Tell us about your project, goals, and timeline..." />
                      {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                    </div>
                  </div>

                  <button type="submit" disabled={isSubmitting}
                    className="mt-6 w-full px-6 py-4 bg-[#2563EB] hover:bg-[#1d4ed8] disabled:bg-[#2563EB]/70 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center">
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="mt-4 text-gray-600">Quick answers to common questions about working with us.</p>
          </div>

          <div className="space-y-6">
            {[
              { q: 'How long does a typical project take?', a: 'Project timelines vary based on scope. A simple website might take 4-6 weeks, while complex software could take 3-6 months.' },
              { q: 'What is your pricing model?', a: 'We offer both project-based and retainer pricing. Development projects are typically fixed-price, while marketing and SEO are monthly retainers.' },
              { q: 'Do you work with startups?', a: 'Yes, we work with companies at all stages—from early-stage startups to established enterprises.' },
              { q: 'What technologies do you specialize in?', a: 'Our core stack includes React, Node.js, Python, and cloud platforms like AWS and GCP.' },
              { q: 'How do training programs work?', a: 'Training programs run in cohorts with live sessions, hands-on projects, and mentor access. We also offer custom corporate training.' }
            ].map((faq) => (
              <div key={faq.q} className="p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={showBankDetails} onOpenChange={setShowBankDetails}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Payment Details</DialogTitle>
            <DialogDescription>
              Please use the following bank details for your transaction.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <h4 className="font-medium text-sm text-gray-500">Bank Information</h4>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 space-y-1">
                <p className="text-sm"><span className="font-medium">Bank Name:</span> Access Bank</p>
                <p className="text-sm"><span className="font-medium">Account Number:</span> 0825643983</p>
                <p className="text-sm"><span className="font-medium">Account Name:</span> Mustapha Ochesuru Aminu</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium text-sm text-gray-500">Contact us on WhatsApp</h4>
              <a 
                href="https://wa.me/+2349036964201" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full px-4 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <DialogFooter>
             <button
              type="button"
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 text-sm font-medium rounded-lg transition-colors"
              onClick={() => setShowBankDetails(false)}
            >
              Close
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

// Main AppLayout Component
const AppLayout: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'services': return <ServicesPage />;
      case 'portfolio': return <PortfolioPage />;
      case 'training': return <TrainingPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage />;
    }
  };

  return (
    <NavigationContext.Provider value={{ currentPage, navigate }}>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          {renderPage()}
        </main>
        <Footer />
      </div>
    </NavigationContext.Provider>
  );
};

export default AppLayout;
