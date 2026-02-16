import React, { useState } from "react";
import CTASection from "@/features/app-layout/components/CTASection";

const PROJECT_IMAGES = [
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168553630_9ea14e34.jpg",
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168562647_b25ebddb.png",
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168556227_8976b699.jpg",
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168557425_dd370652.jpg",
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168558074_e27ef5ab.jpg",
  "https://d64gsuwffb70l.cloudfront.net/69641be8a4a1db3176b42ee7_1768168565180_5b8b4113.png",
];

// Portfolio Page
const PortfolioPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Software", "Marketing", "SEO", "Strategy"];

  const projects = [
    {
      image: PROJECT_IMAGES[0],
      title: "E-Commerce Platform Rebuild",
      category: "Software",
      description:
        "Complete redesign and development of a multi-vendor e-commerce platform.",
      technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
      outcomes: [
        "Page load time reduced by 60%",
        "Mobile conversion rate increased by 35%",
      ],
    },
    {
      image: PROJECT_IMAGES[1],
      title: "SaaS Growth Campaign",
      category: "Marketing",
      description:
        "Multi-channel paid advertising campaign for a B2B SaaS company.",
      technologies: ["Google Ads", "LinkedIn Ads", "HubSpot"],
      outcomes: [
        "Cost per lead reduced by 45%",
        "ROAS improved from 2.1x to 4.8x",
      ],
    },
    {
      image: PROJECT_IMAGES[2],
      title: "Healthcare Portal",
      category: "Software",
      description: "Patient management system with telemedicine integration.",
      technologies: ["Next.js", "TypeScript", "MongoDB"],
      outcomes: [
        "Patient wait times reduced by 40%",
        "HIPAA-compliant architecture",
      ],
    },
    {
      image: PROJECT_IMAGES[3],
      title: "Organic Traffic Recovery",
      category: "SEO",
      description:
        "Technical SEO overhaul and content strategy for a media company.",
      technologies: ["Technical SEO", "Content Strategy"],
      outcomes: [
        "Organic traffic grew by 180%",
        "Domain authority improved by 15 points",
      ],
    },
    {
      image: PROJECT_IMAGES[4],
      title: "Fintech Mobile App",
      category: "Software",
      description:
        "Cross-platform mobile application for personal finance management.",
      technologies: ["React Native", "Firebase", "Redux"],
      outcomes: [
        "50,000+ downloads in first 6 months",
        "4.7 star rating on app stores",
      ],
    },
    {
      image: PROJECT_IMAGES[5],
      title: "Digital Transformation Strategy",
      category: "Strategy",
      description:
        "Comprehensive digital strategy for a traditional retail company.",
      technologies: ["Market Analysis", "Roadmapping"],
      outcomes: [
        "E-commerce revenue reached 30% of total sales",
        "Customer acquisition cost reduced by 40%",
      ],
    },
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <section className="pt-32 pb-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">
              Our Work
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-white leading-tight">
              Projects That Deliver
            </h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              A selection of projects showcasing our approach to building
              products and growing businesses.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeFilter === category
                    ? "bg-[#2563EB] text-white shadow-lg shadow-blue-500/25"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                      Key Outcomes
                    </h4>
                    <ul className="space-y-1">
                      {project.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start text-sm text-gray-600"
                        >
                          <svg
                            className="w-4 h-4 mr-2 text-green-500 flex-shrink-0 mt-0.5"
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

      <CTASection
        title="Have a Project in Mind?"
        subtitle="We'd love to hear about your project and explore how we can help bring it to life."
      />
    </>
  );
};


export default PortfolioPage;
