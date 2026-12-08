"use client";

import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "../SocialIcons";
import ParticlesBackground from "../ParticlesBackground";

const taglines = [
  "Merancang dan membangun aplikasi web yang responsif, rapi, dan mudah digunakan.",
  "Mengembangkan antarmuka front-end modern sekaligus integrasi layanan back-end dan API.",
  "Mengubah kebutuhan pengguna menjadi produk digital yang fungsional dan terstruktur.",
  "Mengeksplorasi teknologi web, basis data, dan kecerdasan buatan untuk solusi nyata.",
];

export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = taglines[taglineIndex];

    if (!isDeleting && displayedText === current) {
      const pause = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
      return;
    }

    const timeout = setTimeout(
      () => {
        setDisplayedText((prev) =>
          isDeleting
            ? current.slice(0, prev.length - 1)
            : current.slice(0, prev.length + 1)
        );
      },
      isDeleting ? 22 : 40
    );

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, taglineIndex]);
  const socialLinks = [
    { icon: GithubIcon, href: "https://github.com/ilyfauzan/", label: "GitHub" },
    { icon: LinkedinIcon, href: "https://www.linkedin.com/in/ahmadfauzhanramadhanb/", label: "LinkedIn" },
    { icon: InstagramIcon, href: "https://www.instagram.com/znfaauzan", label: "Instagram" },
    { icon: Mail, href: "mailto:ahmdfauzanrr@gmail.com", label: "Email" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center bg-[#010736] pt-24 pb-16"
    >
      <ParticlesBackground />

      {/* Main content */}
      <div className="relative z-10 px-6 max-w-4xl mx-auto text-center">
        <p className="text-xs sm:text-sm font-mono tracking-wider text-[#FCF1D0]/70 mb-4">
          Makassar, Sulawesi Selatan &middot; S1 Sistem Informasi UNHAS
        </p>

        <h1
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#FCF1D0] mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Ahmad Fauzhan
        </h1>

        <p className="text-lg sm:text-xl text-[#FCF1D0]/90 font-medium mb-4">
          Front End Developer &amp; Tech Enthusiast
        </p>

        <div className="min-h-[3.75rem] sm:min-h-[3rem] flex items-center justify-center max-w-2xl mx-auto mb-8">
          <p className="text-sm sm:text-base text-[#FCF1D0]/70 leading-relaxed">
            {displayedText}
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-4 bg-[#FCF1D0]/70 ml-1 align-middle animate-pulse"
            />
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-4 justify-center items-center mb-10">
          <a
            href="#projects"
            className="px-6 py-3 bg-[#FCF1D0] text-[#010736] text-sm font-semibold rounded-lg hover:bg-[#22396F] hover:text-[#FCF1D0] transition-colors duration-200"
          >
            Lihat Proyek
          </a>
          <a
            href="/CV%20FAUZHAN.pdf"
            download="CV FAUZHAN.pdf"
            className="px-6 py-3 border border-[#22396F] bg-[#0D1C42]/50 text-[#FCF1D0] text-sm font-medium rounded-lg hover:border-[#FCF1D0]/60 hover:bg-[#0D1C42] transition-colors duration-200"
          >
            Unduh CV (PDF)
          </a>
        </div>

        {/* Social connections */}
        <div className="flex justify-center items-center gap-6 pt-4 border-t border-[#22396F]/30 text-xs text-[#FCF1D0]/70">
          <span>Temukan saya di:</span>
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
                className="flex items-center gap-1.5 text-[#FCF1D0]/80 hover:text-[#FCF1D0] transition-colors"
              >
                <Icon size={16} />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

