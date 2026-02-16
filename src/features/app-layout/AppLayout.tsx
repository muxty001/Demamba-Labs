import React, { useEffect, useState } from "react";
import { NavigationContext, useNavigation } from "@/features/app-layout/context/navigation";
import HomePage from "@/features/app-layout/pages/HomePage";
import ServicesPage from "@/features/app-layout/pages/ServicesPage";
import PortfolioPage from "@/features/app-layout/pages/PortfolioPage";
import TrainingPage from "@/features/app-layout/pages/TrainingPage";
import ContactPage from "@/features/app-layout/pages/ContactPage";
import JobsPage from "@/features/app-layout/pages/JobsPage";

const Navbar: React.FC = () => {
  const { currentPage, navigate } = useNavigation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "training", label: "Training" },
    { id: "jobs", label: "Jobs" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-[#0A1628]/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button onClick={() => navigate("home")} className="flex items-center space-x-2">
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
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${currentPage === link.id ? "text-white bg-white/10" : "text-gray-300 hover:text-white hover:bg-white/5"}`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => navigate("contact")}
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

        <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? "max-h-96 pb-6" : "max-h-0"}`}>
          <div className="flex flex-col space-y-2 pt-4 border-t border-white/10">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  navigate(link.id);
                  setIsMenuOpen(false);
                }}
                className={`px-4 py-3 rounded-lg text-sm font-medium text-left transition-all duration-200 ${currentPage === link.id ? "text-white bg-white/10" : "text-gray-300 hover:text-white hover:bg-white/5"}`}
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

const Footer: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <footer className="bg-[#0A1628] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <button onClick={() => navigate("home")} className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#F97316] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">DeMamba Labs</span>
            </button>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Technology, digital growth, and training solutions for companies and individuals ready to build, scale, and succeed.
            </p>
            <div className="flex space-x-4">
              {["linkedin", "twitter", "github"].map((social) => (
                <a
                  key={social}
                  href={`https://${social}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    {social === "linkedin" && <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />}
                    {social === "twitter" && <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />}
                    {social === "github" && <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {["Software Development", "Performance Marketing", "SEO & Organic Growth", "Digital Strategy", "Tech Training"].map((item) => (
                <li key={item}>
                  <button onClick={() => navigate("services")} className="text-gray-400 hover:text-white text-sm transition-colors">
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
                { label: "Portfolio", page: "portfolio" },
                { label: "Training", page: "training" },
                { label: "Jobs", page: "jobs" },
                { label: "Contact", page: "contact" },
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

const AppLayout: React.FC = () => {
  const [currentPage, setCurrentPage] = useState("home");

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "services":
        return <ServicesPage />;
      case "portfolio":
        return <PortfolioPage />;
      case "training":
        return <TrainingPage />;
      case "jobs":
        return <JobsPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <NavigationContext.Provider value={{ currentPage, navigate }}>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">{renderPage()}</main>
        <Footer />
      </div>
    </NavigationContext.Provider>
  );
};

export default AppLayout;
