"use client";
import { useState, useEffect } from "react";
import { about, getLatestAbout } from "../action/about";

interface FormDataState {
  text1: string;
  text2: string;
  lokasi: string;
  email: string;
  kotak1_1: string;
  kotak1_2: string;
  kotak2_1: string;
  kotak2_2: string;
  kotak3_1: string;
  kotak3_2: string;
  kotak4_1: string;
  kotak4_2: string;
}

interface AboutResponse {
  status: string;
  text1: string;
  text2: string;
  lokasi: string;
  email: string;
  kotak1_1: string;
  kotak1_2: string;
  kotak2_1: string;
  kotak2_2: string;
  kotak3_1: string;
  kotak3_2: string;
  kotak4_1: string;
  kotak4_2: string;
}

export default function About() {
  const [formData, setFormData] = useState<FormDataState>({
    text1: "",
    text2: "",
    lokasi: "",
    email: "",
    kotak1_1: "",
    kotak1_2: "",
    kotak2_1: "",
    kotak2_2: "",
    kotak3_1: "",
    kotak3_2: "",
    kotak4_1: "",
    kotak4_2: "",
  });
  const [result, setResult] = useState<AboutResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load initial data from getLatestAbout
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);
        setError(null);

        const latestAbout = await getLatestAbout();
        if (latestAbout) {
          setFormData({
            text1:
              latestAbout.text1 ||
              "Saya adalah seorang fullstack developer dengan pengalaman lebih dari 5 tahun dalam membangun aplikasi web yang efisien dan user-friendly.",
            text2:
              latestAbout.text2 ||
              "Dengan keahlian di frontend dan backend development, saya mampu menangani proyek dari konsep hingga deployment. Saya selalu mengikuti perkembangan teknologi terbaru dan menerapkan best practices dalam setiap proyek.",
            lokasi: latestAbout.lokasi || "Indonesia",
            email: latestAbout.email || "muhammaddzakihasyim@gmail.com",
            kotak1_1: latestAbout.kotak1_1 || "Frontend",
            kotak1_2:
              latestAbout.kotak1_2 || "UI/UX yang responsif dan interaktif",
            kotak2_1: latestAbout.kotak2_1 || "Backend",
            kotak2_2: latestAbout.kotak2_2 || "API yang robust dan scalable",
            kotak3_1: latestAbout.kotak3_1 || "Database",
            kotak3_2: latestAbout.kotak3_2 || "Desain dan optimasi database",
            kotak4_1: latestAbout.kotak4_1 || "Deployment",
            kotak4_2: latestAbout.kotak4_2 || "Cloud hosting dan DevOps",
          });
        } else {
          setFormData({
            text1:
              "Saya adalah seorang fullstack developer dengan pengalaman lebih dari 5 tahun dalam membangun aplikasi web yang efisien dan user-friendly.",
            text2:
              "Dengan keahlian di frontend dan backend development, saya mampu menangani proyek dari konsep hingga deployment. Saya selalu mengikuti perkembangan teknologi terbaru dan menerapkan best practices dalam setiap proyek.",
            lokasi: "Indonesia",
            email: "muhammaddzakihasyim@gmail.com",
            kotak1_1: "Frontend",
            kotak1_2: "UI/UX yang responsif dan interaktif",
            kotak2_1: "Backend",
            kotak2_2: "API yang robust dan scalable",
            kotak3_1: "Database",
            kotak3_2: "Desain dan optimasi database",
            kotak4_1: "Deployment",
            kotak4_2: "Cloud hosting dan DevOps",
          });
        }
      } catch (err: any) {
        console.error("Error loading initial data:", err);
        setError("Failed to load initial data. Using default values.");
        setFormData({
          text1:
            "Saya adalah seorang fullstack developer dengan pengalaman lebih dari 5 tahun dalam membangun aplikasi web yang efisien dan user-friendly.",
          text2:
            "Dengan keahlian di frontend dan backend development, saya mampu menangani proyek dari konsep hingga deployment. Saya selalu mengikuti perkembangan teknologi terbaru dan menerapkan best practices dalam setiap proyek.",
          lokasi: "Indonesia",
          email: "muhammaddzakihasyim@gmail.com",
          kotak1_1: "Frontend",
          kotak1_2: "UI/UX yang responsif dan interaktif",
          kotak2_1: "Backend",
          kotak2_2: "API yang robust dan scalable",
          kotak3_1: "Database",
          kotak3_2: "Desain dan optimasi database",
          kotak4_1: "Deployment",
          kotak4_2: "Cloud hosting dan DevOps",
        });
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updatedData = { ...prev, [name]: value };
      localStorage.setItem("aboutFormData", JSON.stringify(updatedData));
      return updatedData;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = new FormData();
    Object.entries(formData).forEach(([key, value]) => form.append(key, value));

    try {
      setLoading(true);
      setError(null);
      const response = await about(form);
      setResult(response);
    } catch (err: any) {
      setError(err.message || "An error occurred during submission");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-teal-900 to-blue-900 text-white font-poppins flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <svg
            className="animate-spin h-8 w-8 text-teal-400"
            xmlns="http://www.w3.org/2000/svg"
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
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            ></path>
          </svg>
          <span>Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-teal-900 to-blue-900 text-white font-poppins">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');
        
        body {
          font-family: 'Poppins', sans-serif;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out;
        }

        .form-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
        }
      `}</style>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent animate-fadeInUp">
          Edit About Section
        </h1>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-800/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700 form-card transition-all duration-300 animate-fadeInUp"
        >
          <div className="space-y-4">
            <div>
              <label
                htmlFor="text1"
                className="block text-sm font-medium text-slate-200"
              >
                Text 1
              </label>
              <input
                type="text"
                name="text1"
                value={formData.text1}
                onChange={handleChange}
                placeholder="Text 1"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="text2"
                className="block text-sm font-medium text-slate-200"
              >
                Text 2
              </label>
              <input
                type="text"
                name="text2"
                value={formData.text2}
                onChange={handleChange}
                placeholder="Text 2"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="lokasi"
                className="block text-sm font-medium text-slate-200"
              >
                Lokasi
              </label>
              <input
                type="text"
                name="lokasi"
                value={formData.lokasi}
                onChange={handleChange}
                placeholder="Lokasi"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-200"
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="kotak1_1"
                className="block text-sm font-medium text-slate-200"
              >
                Kotak 1.1
              </label>
              <input
                type="text"
                name="kotak1_1"
                value={formData.kotak1_1}
                onChange={handleChange}
                placeholder="Kotak 1.1"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="kotak1_2"
                className="block text-sm font-medium text-slate-200"
              >
                Kotak 1.2
              </label>
              <input
                type="text"
                name="kotak1_2"
                value={formData.kotak1_2}
                onChange={handleChange}
                placeholder="Kotak 1.2"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="kotak2_1"
                className="block text-sm font-medium text-slate-200"
              >
                Kotak 2.1
              </label>
              <input
                type="text"
                name="kotak2_1"
                value={formData.kotak2_1}
                onChange={handleChange}
                placeholder="Kotak 2.1"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="kotak2_2"
                className="block text-sm font-medium text-slate-200"
              >
                Kotak 2.2
              </label>
              <input
                type="text"
                name="kotak2_2"
                value={formData.kotak2_2}
                onChange={handleChange}
                placeholder="Kotak 2.2"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="kotak3_1"
                className="block text-sm font-medium text-slate-200"
              >
                Kotak 3.1
              </label>
              <input
                type="text"
                name="kotak3_1"
                value={formData.kotak3_1}
                onChange={handleChange}
                placeholder="Kotak 3.1"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="kotak3_2"
                className="block text-sm font-medium text-slate-200"
              >
                Kotak 3.2
              </label>
              <input
                type="text"
                name="kotak3_2"
                value={formData.kotak3_2}
                onChange={handleChange}
                placeholder="Kotak 3.2"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="kotak4_1"
                className="block text-sm font-medium text-slate-200"
              >
                Kotak 4.1
              </label>
              <input
                type="text"
                name="kotak4_1"
                value={formData.kotak4_1}
                onChange={handleChange}
                placeholder="Kotak 4.1"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="kotak4_2"
                className="block text-sm font-medium text-slate-200"
              >
                Kotak 4.2
              </label>
              <input
                type="text"
                name="kotak4_2"
                value={formData.kotak4_2}
                onChange={handleChange}
                placeholder="Kotak 4.2"
                className="w-full p-3 border border-slate-700 rounded bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="col-span-1 md:col-span-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-full font-semibold hover:from-teal-700 hover:to-blue-700 disabled:bg-teal-400 disabled:cursor-not-allowed transition-all"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin h-5 w-5 mr-2 text-white"
                  xmlns="http://www.w3.org/2000/svg"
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
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  ></path>
                </svg>
                Loading...
              </span>
            ) : (
              "Submit"
            )}
          </button>
        </form>
        {error && (
          <div
            className="text-red-500 text-center mt-4 bg-red-900/20 p-3 rounded border border-red-700 animate-fadeInUp"
            role="alert"
          >
            {error}
          </div>
        )}
        {result && (
          <div className="mt-8 bg-slate-800/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700 animate-fadeInUp">
            <h3 className="text-2xl font-semibold text-teal-400 mb-4">
              Result
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-200">
              <p>Text 1: {result.text1}</p>
              <p>Text 2: {result.text2}</p>
              <p>Lokasi: {result.lokasi}</p>
              <p>Email: {result.email}</p>
              <p>Kotak 1.1: {result.kotak1_1}</p>
              <p>Kotak 1.2: {result.kotak1_2}</p>
              <p>Kotak 2.1: {result.kotak2_1}</p>
              <p>Kotak 2.2: {result.kotak2_2}</p>
              <p>Kotak 3.1: {result.kotak3_1}</p>
              <p>Kotak 3.2: {result.kotak3_2}</p>
              <p>Kotak 4.1: {result.kotak4_1}</p>
              <p>Kotak 4.2: {result.kotak4_2}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}