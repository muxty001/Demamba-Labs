import React from "react";
import { useNavigation } from "@/features/app-layout/context/navigation";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

const CTASection: React.FC<CTASectionProps> = ({
  title = "Ready to Transform Your Digital Presence?",
  subtitle = "Let's discuss your goals and create a strategy that drives measurable growth for your business.",
}) => {
  const { navigate } = useNavigation();

  return (
    <section className="py-24 bg-gradient-to-br from-[#0A1628] via-[#1E293B] to-[#0A1628] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(37, 99, 235, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.3) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-white/10 border border-white/20 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
          <span className="text-white/80 text-sm">Available for New Projects</span>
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
          {["No commitment required", "Response within 24 hours", "50+ projects delivered"].map((item) => (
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

export default CTASection;
