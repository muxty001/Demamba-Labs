import React from "react";
import CTASection from "@/features/app-layout/components/CTASection";
import { useNavigation } from "@/features/app-layout/context/navigation";

// Training Page
const TrainingPage: React.FC = () => {
  const { navigate } = useNavigation();

  const programs = [
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      ),
      title: "Full-Stack Web Development",
      description: "Learn to build modern web applications from scratch.",
      duration: "12 Weeks",
      level: "Beginner to Intermediate",
      topics: [
        "HTML, CSS, JavaScript",
        "React.js",
        "Node.js & Express",
        "Database design",
        "API development",
      ],
      color: "#2563EB",
    },
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      ),
      title: "Data Analytics & Visualization",
      description:
        "Master data analysis techniques and create compelling visualizations.",
      duration: "8 Weeks",
      level: "Beginner to Intermediate",
      topics: [
        "Python for data analysis",
        "Pandas & NumPy",
        "Data visualization",
        "Statistical analysis",
        "Dashboard creation",
      ],
      color: "#10B981",
    },
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
      ),
      title: "Digital Marketing Fundamentals",
      description:
        "Learn core skills for effective digital marketing campaigns.",
      duration: "6 Weeks",
      level: "Beginner",
      topics: [
        "Digital strategy",
        "Social media marketing",
        "Google Ads basics",
        "Email marketing",
        "Analytics",
      ],
      color: "#F97316",
    },
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      ),
      title: "SEO Masterclass",
      description: "Deep dive into search engine optimization strategies.",
      duration: "6 Weeks",
      level: "Intermediate",
      topics: [
        "Technical SEO",
        "Keyword research",
        "On-page optimization",
        "Link building",
        "SEO tools",
      ],
      color: "#8B5CF6",
    },
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      ),
      title: "Corporate Tech Training",
      description: "Customized training programs for your team.",
      duration: "Custom",
      level: "All Levels",
      topics: [
        "Tailored curriculum",
        "Hands-on workshops",
        "Real-world projects",
        "Best practices",
        "Ongoing support",
      ],
      color: "#EC4899",
    },
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 14l9-5-9-5-9 5 9 5zm0 0v7m-5-4v3c3 2 7 2 10 0v-3"
        />
      ),
      title: "Get Remote Jobs",
      description:
        "Build the skills and confidence to land remote roles and excel in interviews.",
      duration: "4 Weeks",
      level: "Career Boost",
      topics: [
        "Secure Remote jobs of atleast $2000 per-month",
        "CV drafting",
        "Remote job search strategy",
        "Hands-on job Experience",
        "CV and portfolio review",
        "Interview preparation",
        "Mock interview practice",
        "Salary negotiation",
      ],
      color: "#0EA5E9",
    },
    {
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 8c-2.21 0-4 1.34-4 3v2c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2v-2c0-1.66-1.79-3-4-3zm0 0V5m-3 14h6m-8 0h10"
        />
      ),
      title: "Join the Masterclass & Private Group",
      description:
        "Receive practical opportunities, insights and resources for earning in dollars while learning with experts in an exclusive private community.",
      duration: "Ongoing",
      level: "All Levels",
      topics: [
        "Dollar-paying opportunities of $2000 per-month",
        "We give early updates on thing that pay in dollars",
        "Freelance platform updates",
        "Global career insights",
        "Remote work resources",
        "Income growth tips",
        "Private group & mentorship access",
        "Exclusive learning updates",
        "Peer networking",
        "Direct community support",
      ],
      color: "#16A34A",
    },
  ];

  return (
    <>
      <section className="pt-32 pb-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">
              Tech Education
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-white leading-tight">
              Learn Skills That Matter
            </h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              Practical training programs designed to equip you with in-demand
              technical skills.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Training Programs
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Choose from our range of programs designed for different skill
              levels and career goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div
                key={program.title}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
              >
                <div className="flex items-start justify-between mb-6">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${program.color}15` }}
                  >
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      style={{ color: program.color }}
                    >
                      {program.icon}
                    </svg>
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                      {program.duration}
                    </span>
                    <span className="text-xs text-gray-500">
                      {program.level}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {program.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {program.description}
                </p>

                <div className="flex-grow">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">
                    What You'll Learn
                  </h4>
                  <ul className="space-y-2">
                    {program.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start text-sm text-gray-600"
                      >
                        <svg
                          className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5"
                          style={{ color: program.color }}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <button
                    onClick={() => navigate("contact")}
                    className="w-full inline-flex items-center justify-center px-6 py-3 text-white font-medium rounded-lg transition-all duration-200"
                    style={{ backgroundColor: program.color }}
                  >
                    Enroll Now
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
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "200+", label: "Students Trained" },
              { value: "85%", label: "Completion Rate" },
              { value: "70%", label: "Career Advancement" },
              { value: "4.8/5", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Start Learning?"
        subtitle="Enroll in a program or get in touch to discuss custom training for your team."
      />
    </>
  );
};


export default TrainingPage;
