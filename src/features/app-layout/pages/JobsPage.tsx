import React, { useState } from "react";

const APPS_SCRIPT_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbx-DT-Y3bbioEmD31p7aj2bUxaqaik59YQin9skkQKIeu9TPi_C-zFAZqK4ydmdzp45/exec";

const fileToBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== "string") {
        reject(new Error("Failed to read resume file"));
        return;
      }
      const base64Data = result.split(",")[1];
      resolve(base64Data ?? "");
    };
    reader.onerror = () => reject(new Error("Failed to read resume file"));
    reader.readAsDataURL(file);
  });

const JobsPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    experience: "",
    linkedin: "",
    portfolio: "",
    coverLetter: "",
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const jobRoles = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "UI/UX Designer",
    "Digital Marketer",
    "SEO Specialist",
    "Product Manager",
    "Other",
  ];
  const experienceLevels = ["0-1 years", "2-4 years", "5-7 years", "8+ years"];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Please enter a valid email";
    if (!formData.role) newErrors.role = "Please select a role";
    if (!resumeFile) newErrors.resume = "Please upload your resume";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError("");
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setResumeFile(null);
      return;
    }

    const isValidType = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ].includes(file.type);
    const isValidSize = file.size <= 5 * 1024 * 1024;

    if (!isValidType) {
      setErrors((prev) => ({
        ...prev,
        resume: "Resume must be a PDF or Word document",
      }));
      e.target.value = "";
      setResumeFile(null);
      return;
    }

    if (!isValidSize) {
      setErrors((prev) => ({ ...prev, resume: "Resume must be 5MB or less" }));
      e.target.value = "";
      setResumeFile(null);
      return;
    }

    setResumeFile(file);
    if (submitError) setSubmitError("");
    if (errors.resume) setErrors((prev) => ({ ...prev, resume: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!resumeFile) return;
    if (!APPS_SCRIPT_WEB_APP_URL) {
      setSubmitError(
        "Submission endpoint is not configured. Add your Google Apps Script Web App URL.",
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const base64Data = await fileToBase64(resumeFile);
      const payload = {
        Name: formData.fullName,
        Email: formData.email,
        Message: formData.coverLetter,
        Phone: formData.phone,
        Role: formData.role,
        Experience: formData.experience,
        LinkedIn: formData.linkedin,
        Portfolio: formData.portfolio,
        fileName: resumeFile.name,
        mimeType: resumeFile.type,
        base64Data,
      };

      const response = await fetch(APPS_SCRIPT_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to submit application");
      }

      setIsSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        role: "",
        experience: "",
        linkedin: "",
        portfolio: "",
        coverLetter: "",
      });
      setResumeFile(null);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong while submitting your application.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="pt-32 pb-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#2563EB] font-medium text-sm uppercase tracking-wider">
              Careers
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-white leading-tight">
              Join Our Team
            </h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              We are always looking for talented people. Submit your resume and
              we will contact you when a suitable role opens up.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {isSubmitted ? (
            <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-green-500"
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
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Application Submitted
              </h3>
              <p className="text-gray-600 mb-6">
                Thanks for applying. Our team will review your resume and reach
                out if your profile matches an opening.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setSubmitError("");
                }}
                className="px-6 py-3 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-medium rounded-lg transition-colors"
              >
                Submit Another Resume
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              {submitError && (
                <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {submitError}
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.fullName ? "border-red-300" : "border-gray-200"} focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent`}
                    placeholder="Jane Doe"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.email ? "border-red-300" : "border-gray-200"} focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent`}
                    placeholder="jane@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label
                    htmlFor="role"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Role Applying For <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.role ? "border-red-300" : "border-gray-200"} focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent bg-white`}
                  >
                    <option value="">Select a role</option>
                    {jobRoles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                  {errors.role && (
                    <p className="mt-1 text-sm text-red-500">{errors.role}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="experience"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Experience Level
                  </label>
                  <select
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent bg-white"
                  >
                    <option value="">Select experience</option>
                    {experienceLevels.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="linkedin"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    LinkedIn Profile
                  </label>
                  <input
                    type="url"
                    id="linkedin"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="portfolio"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Portfolio / GitHub URL
                  </label>
                  <input
                    type="url"
                    id="portfolio"
                    name="portfolio"
                    value={formData.portfolio}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                    placeholder="https://github.com/username"
                  />
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="resume"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Resume <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="file"
                    id="resume"
                    name="resume"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.resume ? "border-red-300" : "border-gray-200"} focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent bg-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-[#2563EB]/10 file:text-[#2563EB] file:text-sm file:font-medium`}
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    Accepted formats: PDF, DOC, DOCX (max 5MB)
                  </p>
                  {resumeFile && (
                    <p className="mt-1 text-sm text-gray-700">
                      Selected: {resumeFile.name}
                    </p>
                  )}
                  {errors.resume && (
                    <p className="mt-1 text-sm text-red-500">{errors.resume}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="coverLetter"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Cover Letter / Notes
                  </label>
                  <textarea
                    id="coverLetter"
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent resize-none"
                    placeholder="Tell us why you are a good fit for DeMamba Labs."
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full px-6 py-4 bg-[#2563EB] hover:bg-[#1d4ed8] disabled:bg-[#2563EB]/70 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Resume
                    <svg
                      className="w-5 h-5 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
};

export default JobsPage;
