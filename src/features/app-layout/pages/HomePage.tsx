import React from "react";
import CTASection from "@/features/app-layout/components/CTASection";
import { useNavigation } from "@/features/app-layout/context/navigation";

const HERO_IMAGE =
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168526276_20f1ab35.png";
const FOUNDER_IMAGE = "/muxty_pic.jpeg";

const Hero: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A1628]">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Digital technology"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/80 via-[#0A1628]/60 to-[#0A1628]" />
      </div>

      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(37, 99, 235, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
          <span className="text-gray-300 text-sm">
            Technology & Growth Partner
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          Build. Scale.{" "}
          <span className="bg-gradient-to-r from-[#2563EB] to-[#F97316] bg-clip-text text-transparent">
            Succeed.
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-400 leading-relaxed mb-10">
          DeMamba Labs is a technology, digital growth, and training agency
          helping companies and individuals navigate the digital landscape with
          clarity and confidence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate("contact")}
            className="w-full sm:w-auto px-8 py-4 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-medium rounded-lg transition-all duration-200 shadow-lg shadow-blue-500/25"
          >
            Start Your Project
          </button>
          <button
            onClick={() => navigate("services")}
            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg border border-white/10 transition-all duration-200"
          >
            Explore Services
          </button>
        </div>

        <div className="mt-5 flex items-center justify-center">
          <a
            href="https://wa.me/2349036964201?text=Hello%20DeMamba%20Labs%2C%20I%20would%20like%20to%20chat%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#25D366] bg-[#25D366] px-6 py-3 text-sm font-medium text-white shadow-lg shadow-[#25D366]/30 transition-colors duration-200 hover:bg-[#20bd5a]"
          >
            <span className="absolute h-2 w-2 rounded-full bg-[#25D366] animate-ping" />
            <span className="absolute h-10 w-10 rounded-full border border-white/40 animate-ping [animation-delay:300ms]" />
            <span className="relative z-10 mr-2">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </span>
            <span className="relative z-10">
              Chat with us directly on WhatsApp
            </span>
          </a>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "50+", label: "Projects Delivered" },
            { value: "30+", label: "Happy Clients" },
            { value: "5+", label: "Years Experience" },
            { value: "200+", label: "Students Trained" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
};

// Services Data

const servicesData = [
  {
    id: "software",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
      />
    ),
    title: "Software & Product Development",
    description:
      "Custom software solutions designed to solve real business problems and scale with your growth.",
    features: [
      "Web & Mobile Applications",
      "API Development",
      "Cloud Infrastructure",
      "Product Strategy",
    ],
    color: "#2563EB",
  },
  {
    id: "marketing",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
      />
    ),
    title: "Performance Marketing",
    description:
      "Data-driven paid advertising campaigns that deliver measurable results and sustainable growth.",
    features: [
      "Paid Social Campaigns",
      "Google & Search Ads",
      "Conversion Optimization",
      "Analytics & Reporting",
    ],
    color: "#F97316",
  },
  {
    id: "seo",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    ),
    title: "SEO & Organic Growth",
    description:
      "Strategic search visibility improvements that build long-term organic traffic and authority.",
    features: [
      "Technical SEO Audits",
      "Content Strategy",
      "Link Building",
      "Local SEO",
    ],
    color: "#10B981",
  },
  {
    id: "strategy",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
      />
    ),
    title: "Digital Growth Strategy",
    description:
      "Comprehensive digital strategies that align technology, marketing, and business objectives.",
    features: [
      "Market Analysis",
      "Growth Roadmaps",
      "Digital Transformation",
      "KPI Framework",
    ],
    color: "#8B5CF6",
  },
  {
    id: "training",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
      />
    ),
    title: "Tech Education & Training",
    description:
      "Practical training programs that equip individuals and teams with in-demand technical skills.",
    features: [
      "Web Development",
      "Data Analytics",
      "Digital Marketing",
      "Corporate Training",
    ],
    color: "#EC4899",
  },
];

// Services Overview Section

const ServicesOverview: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">
            What We Do
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Services Built for Growth
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            From building products to scaling businesses, we provide end-to-end
            solutions that help you compete and win.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div
                className="absolute top-0 left-8 right-8 h-1 rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundColor: service.color }}
              />

              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${service.color}15` }}
              >
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  style={{ color: service.color }}
                >
                  {service.icon}
                </svg>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start text-sm text-gray-500"
                  >
                    <svg
                      className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5"
                      style={{ color: service.color }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate("services")}
                className="inline-flex items-center text-sm font-medium transition-colors"
                style={{ color: service.color }}
              >
                Learn more
                <svg
                  className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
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
              <img
                src={FOUNDER_IMAGE}
                alt="Muxty - Founder"
                className="w-full aspect-square object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/60 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 max-w-xs hidden md:block">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-[#2563EB]/10 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#2563EB]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <span className="font-semibold text-gray-900">
                  Mission-Driven
                </span>
              </div>
              <p className="text-sm text-gray-600">
                Empowering businesses and individuals to thrive in the digital
                age.
              </p>
            </div>

            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#2563EB]/10 rounded-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#F97316]/10 rounded-xl -z-10" />
          </div>

          <div>
            <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">
              Meet the Founder
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
              Building with Purpose
            </h2>

            <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
              <p>
                DeMamba Labs was founded by{" "}
                <strong className="text-gray-900">Muxty</strong> with a clear
                vision: to bridge the gap between technology potential and
                business reality.
              </p>
              <p>
                With years of experience in software development, digital
                marketing, and tech education, Muxty has helped dozens of
                companies build digital products and grow their online presence.
              </p>
              <p>
                The agency operates at the intersection of technology and
                growth, providing strategic partnerships that deliver tangible
                outcomes.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {[
                "Software Architecture",
                "Growth Strategy",
                "Digital Marketing",
                "Tech Education",
                "Product Development",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate("contact")}
                className="inline-flex items-center justify-center px-6 py-3 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-medium rounded-lg transition-all duration-200"
              >
                Work with Us
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
              <button
                onClick={() => navigate("portfolio")}
                className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg transition-all duration-200"
              >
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
  subtitle = "Let's discuss how DeMamba Labs can help you achieve your digital goals.",
}) => {
  const { navigate } = useNavigation();

  return (
    <section className="relative py-24 overflow-hidden bg-[#0A1628]">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full mr-2" />
          <span className="text-white/80 text-sm">
            Available for new projects
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
          {title}
        </h2>
        <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate("contact")}
            className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-100 text-[#0A1628] font-medium rounded-lg transition-all duration-200 shadow-lg"
          >
            Start a Conversation
          </button>
          <button
            onClick={() => navigate("portfolio")}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg border border-white/20 transition-all duration-200"
          >
            View Our Work
          </button>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-white/60 text-sm">
          {[
            "No commitment required",
            "Response within 24 hours",
            "50+ projects delivered",
          ].map((item) => (
            <div key={item} className="flex items-center">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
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
const SubscriptionButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/2349036964201?text=Hello%20DeMamba%20Labs%2C%20I%27m%20interested%20in%20cheap%20data%2C%20social%20media%20followers%2C%20and%20other%20subscriptions."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Ask about affordable data, social media followers, and subscriptions"
      className="fixed bottom-6 right-5 sm:right-8 z-40 group flex items-center gap-2 rounded-full bg-[#F97316] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-orange-500/30 transition-all duration-300 hover:-translate-y-1 hover:bg-[#ea580c] animate-bounce"
    >
      <span className="absolute inset-0 rounded-full bg-[#F97316] opacity-40 animate-ping -z-10" />
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 1.34-4 3v2c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2v-2c0-1.66-1.79-3-4-3zm0 0V5m-3 14h6m-8 0h10" />
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-xs sm:max-w-xs">
        Cheap data & subscriptions
      </span>
    </a>
  );
};

const HomePage: React.FC = () => (
  <>
    <Hero />
    <SubscriptionButton />
    <ServicesOverview />
    <FounderSection />
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-500 text-sm mb-8">
          Trusted by companies across industries
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
          {["TechCorp", "StartupXYZ", "GrowthCo", "InnovateLab", "ScaleUp"].map(
            (company) => (
              <div key={company} className="text-xl font-bold text-gray-400">
                {company}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
    <CTASection />
  </>
);


export default HomePage;

