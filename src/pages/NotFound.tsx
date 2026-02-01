import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A1628]">
      <div className="text-center px-4">
        <div className="mb-8">
          <span className="text-9xl font-bold bg-gradient-to-r from-[#2563EB] to-[#F97316] bg-clip-text text-transparent">
            404
          </span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a 
          href="/" 
          className="px-6 py-3 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-medium rounded-lg transition-colors inline-block"
        >
          Go to Homepage
        </a>
      </div>
    </div>
  );
};

export default NotFound;
