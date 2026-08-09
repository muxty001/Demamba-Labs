import React from "react";
import CTASection from "@/features/app-layout/components/CTASection";
import { useNavigation } from "@/features/app-layout/context/navigation";
import { services } from "@/features/app-layout/data/services";

// Services Page
const ServicesPage: React.FC = () => {
  const { navigate } = useNavigation();

  const detailedServices = [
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
      title: services[0],
      subtitle: "Custom solutions built for scale",
      description:
        "We design and build software products that solve real problems. From MVPs to enterprise applications, our development process is rooted in understanding your business needs.",
      features: [
        {
          title: "Web Applications",
          desc: "Modern, responsive web applications built with React, Next.js, and other leading frameworks.",
        },
        {
          title: "Mobile Development",
          desc: "Native and cross-platform mobile apps for iOS and Android.",
        },
        {
          title: "API Development",
          desc: "Robust, scalable APIs that power your applications.",
        },
        {
          title: "Cloud Infrastructure",
          desc: "AWS, GCP, and Azure deployments with CI/CD pipelines.",
        },
        {
          title: "Product Strategy",
          desc: "From ideation to launch, we help define product roadmaps.",
        },
        {
          title: "Technical Consulting",
          desc: "Architecture reviews and technology selection.",
        },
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
      title: services[1],
      subtitle: "Data-driven campaigns that convert",
      description:
        "We run paid advertising campaigns that deliver measurable results. Our approach combines creative strategy with rigorous testing and optimization.",
      features: [
        {
          title: "Paid Social Advertising",
          desc: "Facebook, Instagram, LinkedIn, and TikTok campaigns.",
        },
        {
          title: "Google Ads Management",
          desc: "Search, display, and shopping campaigns optimized for conversions.",
        },
        {
          title: "Conversion Rate Optimization",
          desc: "Landing page optimization and A/B testing.",
        },
        {
          title: "Retargeting Campaigns",
          desc: "Strategic remarketing to re-engage visitors.",
        },
        {
          title: "Analytics & Attribution",
          desc: "Comprehensive tracking setup and reporting.",
        },
        {
          title: "Creative Strategy",
          desc: "Ad creative development and testing frameworks.",
        },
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
      title: services[2],
      subtitle: "Sustainable visibility that compounds",
      description:
        "We help businesses build organic search visibility that drives qualified traffic over time. Our SEO approach focuses on technical excellence and quality content.",
      features: [
        {
          title: "Technical SEO Audits",
          desc: "Comprehensive site audits to identify and fix issues.",
        },
        {
          title: "Content Strategy",
          desc: "Keyword research and content planning.",
        },
        {
          title: "On-Page Optimization",
          desc: "Page-level optimization for titles, meta descriptions.",
        },
        {
          title: "Link Building",
          desc: "White-hat link acquisition strategies.",
        },
        { title: "Local SEO", desc: "Google Business Profile optimization." },
        {
          title: "SEO Reporting",
          desc: "Monthly reporting on rankings and traffic.",
        },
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
      title: services[3],
      subtitle: "Roadmaps for sustainable growth",
      description:
        "We help businesses develop comprehensive digital strategies that align technology, marketing, and operations.",
      features: [
        {
          title: "Market Analysis",
          desc: "Competitive research and market opportunity assessment.",
        },
        {
          title: "Growth Roadmaps",
          desc: "Phased plans with clear milestones and metrics.",
        },
        {
          title: "Digital Transformation",
          desc: "Guidance on technology adoption.",
        },
        {
          title: "KPI Framework",
          desc: "Define and track the metrics that matter.",
        },
        {
          title: "Channel Strategy",
          desc: "Identify the right channels for your audience.",
        },
        {
          title: "Budget Allocation",
          desc: "Data-driven recommendations for spend.",
        },
      ],
      color: "#8B5CF6",
    },
    {
      id: "masterclass",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0v7" />,
      title: "Join the Masterclass & Private Group",
      subtitle: "Learn, connect, and grow together",
      description: "Exclusive masterclasses, practical opportunities, and a private community for ongoing support and growth.",
      features: [
        { title: "Expert Masterclasses", desc: "Learn directly from experienced practitioners." },
        { title: "Private Community", desc: "Get mentorship, networking, and direct support." },
      ],
      color: "#7C3AED",
    },
  ];

  return (
    <>
      <section className="pt-32 pb-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-white leading-tight">
              Solutions That Drive Results
            </h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              From building products to scaling businesses, we provide
              end-to-end digital services designed to help you compete and win.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-[#0A1628] px-4 pb-10 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-center">
          <button
            onClick={() => navigate("contact")}
            className="inline-flex items-center px-6 py-3 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-medium rounded-lg transition-all duration-200 shadow-lg shadow-blue-500/25"
          >
            Tell us what you like to learn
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
        </div>
      </div>

      {[...detailedServices]
        .sort((a, b) => Number(b.id === "masterclass") - Number(a.id === "masterclass"))
        .map((service, index) => (
        <section
          key={service.id}
          className={`py-24 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{
                    backgroundColor: `${service.color}15`,
                    color: service.color,
                  }}
                >
                  <svg
                    className="w-10 h-10"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {service.icon}
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h2>
                <p className="text-lg text-gray-500 mb-6">{service.subtitle}</p>
                <p className="text-gray-600 leading-relaxed mb-8">
                  {service.description}
                </p>

                <button
                  onClick={() => navigate("contact")}
                  className="inline-flex items-center px-6 py-3 text-white font-medium rounded-lg transition-all duration-200"
                  style={{ backgroundColor: service.color }}
                >
                  Discuss Your Project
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
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {service.features.map((feature) => (
                    <div
                      key={feature.title}
                      className="p-6 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-all duration-200"
                    >
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-gray-600">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        ))}

      <CTASection
        title="Ready to Get Started?"
        subtitle="Let's discuss your project and explore how we can help you achieve your goals."
      />
    </>
  );
};


export default ServicesPage;
