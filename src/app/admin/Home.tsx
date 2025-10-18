"use client";
import { useState, useEffect } from "react";
import { uploadFile, getLatestImage } from "../action/foto";

interface UploadResult {
  foto: string;
  judul: string;
  sub_judul: string;
}

function Home() {
  const [hasil, setHasil] = useState<UploadResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch the latest data from tb_home
  const fetchLatestData = async () => {
    try {
      setError(null);
      const data = await getLatestImage();
      if (data) {
        setHasil({
          foto: data.foto,
          judul: data.judul || "",
          sub_judul: data.sub_judul || "",
        });
      } else {
        setHasil(null);
      }
    } catch (error: any) {
      setError(error.message || "Failed to fetch latest data");
    }
  };

  // Fetch data on mount and listen for new uploads
  useEffect(() => {
    fetchLatestData();
    window.addEventListener("imageUploaded", fetchLatestData);
    return () => window.removeEventListener("imageUploaded", fetchLatestData);
  }, []);

  const handleSubmit = async (form: FormData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await uploadFile(form);
      setHasil({
        foto: response.foto,
        judul: response.judul || "",
        sub_judul: response.sub_judul || "",
      });
      window.dispatchEvent(new Event("imageUploaded"));
    } catch (error: any) {
      setError(error.message || "An error occurred during upload");
    } finally {
      setLoading(false);
    }
  };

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

      <div className="mx-auto max-w-2xl p-6">
        <div className="flex justify-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent animate-fadeInUp">
            Upload Foto
          </h1>
        </div>
        <div className="flex justify-center mt-6">
          <form
            className="flex flex-col space-y-4 w-full max-w-md bg-slate-800/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700 form-card transition-all duration-300 animate-fadeInUp"
            action={handleSubmit}
          >
            <div>
              <label
                htmlFor="judul"
                className="block text-sm font-medium text-slate-200"
              >
                Judul
              </label>
              <input
                type="text"
                id="judul"
                name="judul"
                placeholder="Judul Gambar"
                className="border border-slate-700 p-3 rounded w-full bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="sub_judul"
                className="block text-sm font-medium text-slate-200"
              >
                Sub Judul
              </label>
              <input
                type="text"
                id="sub_judul"
                name="sub_judul"
                placeholder="Sub Judul Gambar"
                className="border border-slate-700 p-3 rounded w-full bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="foto"
                className="block text-sm font-medium text-slate-200"
              >
                Pilih Foto
              </label>
              <input
                type="file"
                id="foto"
                name="foto"
                accept="image/*"
                required
                className="border border-slate-700 p-3 rounded w-full bg-slate-900 text-white"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-teal-600 to-blue-600 text-white p-3 rounded hover:from-teal-700 hover:to-blue-700 disabled:bg-teal-400 disabled:cursor-not-allowed transition-all"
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
                  Uploading...
                </span>
              ) : (
                "Upload"
              )}
            </button>
          </form>
        </div>
        {error && (
          <div
            className="text-red-500 text-center mt-4 bg-red-900/20 p-3 rounded border border-red-700 animate-fadeInUp"
            role="alert"
          >
            {error}
          </div>
        )}
        {hasil && (
          <div className="mt-8 bg-slate-800/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700 animate-fadeInUp">
            <h2 className="text-2xl font-semibold text-teal-400 mb-4">
              Data Terbaru
            </h2>
            <p className="text-lg text-slate-200">
              Judul: {hasil.judul || "Tidak ada judul"}
            </p>
            <p className="text-lg text-slate-200 mb-4">
              Sub Judul: {hasil.sub_judul || "Tidak ada sub judul"}
            </p>
            <img
              src={hasil.foto}
              alt="Uploaded image"
              className="w-full max-w-md mt-2 rounded-lg shadow-lg border border-teal-400"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;