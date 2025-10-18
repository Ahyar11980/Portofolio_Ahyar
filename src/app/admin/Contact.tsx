"use client";

import { useState, useEffect } from "react";
import { updateContact, getLatestContact } from "@/app/action/Contact";

function ContactAdmin() {
  const [formData, setFormData] = useState({
    email: "",
    nomor: "",
    lokasi: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Fetch data terbaru saat komponen dimuat
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getLatestContact();
        if (data) {
          setFormData({
            email: data.email || "",
            nomor: data.nomor || "",
            lokasi: data.lokasi || "",
          });
        }
      } catch (err: any) {
        setError(err.message || "Gagal memuat data kontak");
      }
    };
    fetchData();
  }, []);

  // Handle perubahan input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle submit form
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const submitForm = new FormData();
    submitForm.append("email", formData.email);
    submitForm.append("nomor", formData.nomor);
    submitForm.append("lokasi", formData.lokasi);

    try {
      const response = await updateContact(submitForm);
      if (response.status === "success") {
        setSuccess("Data kontak berhasil disimpan");
      }
    } catch (err: any) {
      setError(err.message || "Gagal menyimpan data");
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

      <div className="mx-auto max-w-4xl p-6">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent animate-fadeInUp">
          Update Contact
        </h1>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-6 w-full max-w-md mx-auto bg-slate-800/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700 form-card transition-all duration-300 animate-fadeInUp"
        >
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-200"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Contact"
              className="border border-slate-700 p-3 rounded w-full bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              required
            />
          </div>
          <div>
            <label
              htmlFor="nomor"
              className="block text-sm font-medium text-slate-200"
            >
              Nomor Telepon
            </label>
            <input
              type="text"
              id="nomor"
              name="nomor"
              value={formData.nomor}
              onChange={handleChange}
              placeholder="Nomor Telepon"
              className="border border-slate-700 p-3 rounded w-full bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              required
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
              id="lokasi"
              name="lokasi"
              value={formData.lokasi}
              onChange={handleChange}
              placeholder="Lokasi"
              className="border border-slate-700 p-3 rounded w-full bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-teal-600 to-blue-600 text-white p-3 rounded-full font-semibold hover:from-teal-700 hover:to-blue-700 disabled:bg-teal-400 disabled:cursor-not-allowed transition-all"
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
                Saving...
              </span>
            ) : (
              "Simpan Perubahan"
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
        {success && (
          <div
            className="text-green-500 text-center mt-4 bg-green-900/20 p-3 rounded border border-green-700 animate-fadeInUp"
            role="alert"
          >
            {success}
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactAdmin;