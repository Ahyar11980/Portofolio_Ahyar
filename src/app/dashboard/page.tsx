"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { login } from "@/app/action/auth";
import { getLatestImage } from "@/app/action/foto";
import { about, getLatestAbout } from "@/app/action/about";
import { getLatestSkills } from "@/app/action/skills";
import { getLatestProjects } from "@/app/action/Projects";
import { getLatestContact } from "@/app/action/Contact";
import {
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Code,
  Server,
  Database,
  Globe,
} from "lucide-react";

interface ProjectData {
  gambar: string;
  judul: string;
  sub_judul: string;
  bahasa: string;
}

interface ProjectsResult {
  project1: ProjectData | null;
  project2: ProjectData | null;
  project3: ProjectData | null;
}

export default function PortfolioWebsite() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [latestData, setLatestData] = useState<{
    foto: string;
    judul: string;
    sub_judul: string;
  } | null>(null);
  const [latestAbout, setLatestAbout] = useState<{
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
  } | null>(null);
  const [latestSkills, setLatestSkills] = useState<{
    keterangan1: string | null;
    keterangan2: string | null;
    keterangan3: string | null;
    keterangan4: string | null;
  } | null>(null);
  const [latestProjects, setLatestProjects] = useState<ProjectsResult | null>(
    null
  );
  const [latestContact, setLatestContact] = useState<{
    email: string;
    nomor: string;
    lokasi: string;
  } | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const loginRef = useRef<HTMLDivElement>(null);

  // Fetch data functions
  const fetchLatestData = async () => {
    try {
      setIsImageLoading(true);
      const data = await getLatestImage();
      setLatestData(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsImageLoading(false);
    }
  };

  const fetchLatestAboutData = async () => {
    try {
      const data = await getLatestAbout();
      setLatestAbout(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const fetchLatestSkillsData = async () => {
    try {
      const data = await getLatestSkills();
      setLatestSkills(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const fetchLatestProjectsData = async () => {
    try {
      const data = await getLatestProjects();
      setLatestProjects(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const fetchLatestContactData = async () => {
    try {
      const data = await getLatestContact();
      setLatestContact(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchLatestData();
    fetchLatestAboutData();
    fetchLatestSkillsData();
    fetchLatestProjectsData();
    fetchLatestContactData();
    window.addEventListener("imageUploaded", fetchLatestData);
    window.addEventListener("projectsUploaded", fetchLatestProjectsData);
    return () => {
      window.removeEventListener("imageUploaded", fetchLatestData);
      window.removeEventListener("projectsUploaded", fetchLatestProjectsData);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    try {
      const response = await login(form);
      if (response?.error) {
        setError(response.error);
      } else {
        router.push("/dashboard");
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleAboutSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    try {
      await about(form);
      fetchLatestAboutData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        loginRef.current &&
        !loginRef.current.contains(event.target as Node)
      ) {
        setShowLogin(false);
      }
    }
    if (showLogin) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showLogin]);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(sectionId);
  };

  const skills = {
    frontend: latestSkills?.keterangan1
      ?.split(",")
      .map((item) => item.trim())
      .filter((item) => item) || [
      "React",
      "Next.js",
      "Vue.js",
      "TypeScript",
      "Tailwind CSS",
      "HTML5/CSS3",
    ],
    backend: latestSkills?.keterangan2
      ?.split(",")
      .map((item) => item.trim())
      .filter((item) => item) || [
      "Node.js",
      "Express.js",
      "Python",
      "Django",
      "PHP",
      "Laravel",
    ],
    database: latestSkills?.keterangan3
      ?.split(",")
      .map((item) => item.trim())
      .filter((item) => item) || [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Firebase",
    ],
    tools: latestSkills?.keterangan4
      ?.split(",")
      .map((item) => item.trim())
      .filter((item) => item) || [
      "Git",
      "Docker",
      "AWS",
      "Vercel",
      "Figma",
      "Postman",
    ],
  };

  const projects = latestProjects
    ? [
        latestProjects.project1 && {
          id: 1,
          title: latestProjects.project1.judul || "Project 1",
          description:
            latestProjects.project1.sub_judul || "No description available",
          tech: latestProjects.project1.bahasa
            ?.split(",")
            .map((item) => item.trim())
            .filter((item) => item) || ["Unknown"],
          image: latestProjects.project1.gambar || "/placeholder.jpg",
        },
        latestProjects.project2 && {
          id: 2,
          title: latestProjects.project2.judul || "Project 2",
          description:
            latestProjects.project2.sub_judul || "No description available",
          tech: latestProjects.project2.bahasa
            ?.split(",")
            .map((item) => item.trim())
            .filter((item) => item) || ["Unknown"],
          image: latestProjects.project2.gambar || "/placeholder.jpg",
        },
        latestProjects.project3 && {
          id: 3,
          title: latestProjects.project3.judul || "Project 3",
          description:
            latestProjects.project3.sub_judul || "No description available",
          tech: latestProjects.project3.bahasa
            ?.split(",")
            .map((item) => item.trim())
            .filter((item) => item) || ["Unknown"],
          image: latestProjects.project3.gambar || "/placeholder.jpg",
        },
      ].filter(
        (project): project is NonNullable<typeof project> => project !== null
      )
    : [];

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

        .project-card:hover {
          transform: scale(1.05) translateY(-10px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
        }

        @media (min-width: 640px) and (max-width: 768px) {
          .project-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-slate-900/95 backdrop-blur-md shadow-md"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex justify-between items-center relative">
            <div className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
              Muhammad Ahyar Rauf
            </div>
            <div className="flex items-center space-x-6">
              <div className="hidden md:flex space-x-6">
                {["home", "about", "skills", "projects", "contact"].map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => scrollToSection(item)}
                      className={`capitalize hover:text-teal-400 transition-colors ${
                        activeSection === item ? "text-teal-400" : ""
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
              <div className="relative" ref={loginRef}>
                <button
                  className="px-5 py-2 bg-teal-600 hover:bg-blue-600 text-white rounded-full font-semibold shadow transition-all"
                  onClick={() => setShowLogin((prev) => !prev)}
                >
                  Login
                </button>
                {showLogin && (
                  <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-lg p-6 z-50">
                    <h3 className="text-lg font-semibold mb-4 text-teal-400">
                      Login
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <input
                          type="email"
                          name="email"
                          placeholder="Email"
                          value={loginData.email}
                          onChange={(e) =>
                            setLoginData({
                              ...loginData,
                              email: e.target.value,
                            })
                          }
                          className="w-full px-4 py-2 rounded bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-teal-400"
                        />
                      </div>
                      <div>
                        <input
                          type="password"
                          name="password"
                          placeholder="Password"
                          value={loginData.password}
                          onChange={(e) =>
                            setLoginData({
                              ...loginData,
                              password: e.target.value,
                            })
                          }
                          className="w-full px-4 py-2 rounded bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-teal-400"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2 bg-teal-600 hover:bg-blue-600 rounded text-white font-semibold transition-all"
                      >
                        Masuk
                      </button>
                      {error && <p className="text-red-500 text-sm">{error}</p>}
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-teal-600/20 animate-pulse"></div>
        <div className="text-center z-10 px-6 animate-fadeInUp">
          <div className="mb-8">
            <div className="relative w-40 h-40 mx-auto mb-6 rounded-full shadow-2xl overflow-hidden border-4 border-teal-400">
              {isImageLoading ? (
                <div className="w-full h-full flex items-center justify-center bg-slate-800">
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
                </div>
              ) : (
                <Image
                  src={latestData?.foto || "/portofolio.png"}
                  alt="Profile Picture"
                  fill
                  className="object-cover"
                />
              )}
            </div>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-teal-400 via-blue-400 to-teal-400 bg-clip-text text-transparent animate-pulse">
            {latestData?.judul || "Fullstack Developer"}
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-8 max-w-2xl mx-auto">
            {latestData?.sub_judul ||
              "Membangun solusi web modern dengan teknologi terdepan dan pengalaman pengguna yang luar biasa"}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-4 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full font-semibold hover:from-teal-700 hover:to-blue-700 transform hover:scale-105 transition-all shadow-lg"
            >
              Lihat Proyek Saya
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 border-2 border-teal-400 rounded-full font-semibold hover:bg-teal-400 hover:text-slate-900 transition-all"
            >
              Hubungi Saya
            </button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-teal-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent animate-fadeInUp">
            Tentang Saya
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-slate-200 leading-relaxed">
                {latestAbout?.text1 ||
                  "Saya adalah seorang fullstack developer dengan pengalaman lebih dari 5 tahun dalam membangun aplikasi web yang efisien dan user-friendly."}
              </p>
              <p className="text-lg text-slate-200 leading-relaxed">
                {latestAbout?.text2 ||
                  "Dengan keahlian di frontend dan backend development, saya mampu menangani proyek dari konsep hingga deployment. Saya selalu mengikuti perkembangan teknologi terbaru dan menerapkan best practices dalam setiap proyek."}
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-teal-400" />
                  <span>{latestAbout?.lokasi || "Indonesia"}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-5 h-5 text-teal-400" />
                  <span>
                    {latestAbout?.email || "muhammaddzakihasyim@gmail.com"}
                  </span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-800/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700 animate-fadeInUp">
                <Code className="w-10 h-10 text-teal-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  {latestAbout?.kotak1_1 || "Frontend"}
                </h3>
                <p className="text-slate-400">
                  {latestAbout?.kotak1_2 ||
                    " UI/UX yang responsif dan interaktif"}
                </p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700 animate-fadeInUp">
                <Server className="w-10 h-10 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  {latestAbout?.kotak2_1 || "Backend"}
                </h3>
                <p className="text-slate-400">
                  {latestAbout?.kotak2_2 || "API yang robust dan scalable"}
                </p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700 animate-fadeInUp">
                <Database className="w-10 h-10 text-teal-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  {latestAbout?.kotak3_1 || "Database"}
                </h3>
                <p className="text-slate-400">
                  {latestAbout?.kotak3_2 || "Desain dan optimasi database"}
                </p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700 animate-fadeInUp">
                <Globe className="w-10 h-10 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  {latestAbout?.kotak4_1 || "Deployment"}
                </h3>
                <p className="text-slate-400">
                  {latestAbout?.kotak4_2 || "Cloud hosting dan DevOps"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent animate-fadeInUp">
            Keahlian
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div
                key={category}
                className="bg-slate-800/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700 animate-fadeInUp"
              >
                <h3 className="text-xl font-semibold mb-4 capitalize text-teal-400">
                  {category}
                </h3>
                <div className="space-y-2">
                  {skillList.map((skill, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gradient-to-r from-teal-400 to-blue-400 rounded-full"></div>
                      <span className="text-slate-200">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent animate-fadeInUp">
            Proyek
          </h2>
          {error && <p className="text-red-500 text-center mb-4">{error}</p>}
          {projects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 project-grid">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-slate-800/50 rounded-xl overflow-hidden backdrop-blur-sm border border-slate-700 project-card transition-all duration-300"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-teal-600/20 text-teal-300 rounded-full text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-slate-400">
              Tidak ada proyek yang tersedia saat ini.
            </p>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent animate-fadeInUp">
            Berkolaborasi
          </h2>
          <p className="text-xl text-slate-200 mb-12">
            Punya proyek menarik? Mari diskusikan bagaimana saya bisa membantu
            mewujudkan ide Anda
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center space-y-3 animate-fadeInUp">
              <div className="w-16 h-16 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full flex items-center justify-center">
                <Mail className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-slate-400">
                  {latestContact?.email || "developer@email.com"}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center space-y-3 animate-fadeInUp">
              <div className="w-16 h-16 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full flex items-center justify-center">
                <Phone className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-semibold">WhatsApp</h3>
                <p className="text-slate-400">
                  {latestContact?.nomor || "+62 123 456 7890"}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center space-y-3 animate-fadeInUp">
              <div className="w-16 h-16 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full flex items-center justify-center">
                <MapPin className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-semibold">Lokasi</h3>
                <p className="text-slate-400">
                  {latestContact?.lokasi || "Indonesia"}
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-center space-x-6">
            <a
              href="#"
              className="w-14 h-14 bg-slate-700 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors transform hover:scale-110"
            >
              <Github className="w-7 h-7" />
            </a>
            <a
              href="#"
              className="w-14 h-14 bg-slate-700 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors transform hover:scale-110"
            >
              <Linkedin className="w-7 h-7" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}