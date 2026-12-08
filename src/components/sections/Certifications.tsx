"use client";

import { Download, ExternalLink, FileText } from "lucide-react";

interface Certification {
  title: string;
  focus: string;
  file: string;
}

const certifications: Certification[] = [
  {
    title: "Belajar Pengembangan Web Intermediate",
    focus: "Web Development",
    file: "Belajar Pengembangan Web Intermediate.pdf",
  },
  {
    title: "Belajar Fundamental Front-End Web Development",
    focus: "Front-End",
    file: "Belajar Fundamental Front-End Web Development.pdf",
  },
  {
    title: "Belajar Back-End Pemula dengan JavaScript",
    focus: "Back-End",
    file: "Belajar Back-End Pemula dengan JavaScript.pdf",
  },
  {
    title: "Belajar Membuat Front-End Web untuk Pemula",
    focus: "Front-End",
    file: "Belajar Membuat Front-End Web untuk Pemula.pdf",
  },
  {
    title: "Belajar Dasar Git dengan GitHub",
    focus: "Version Control",
    file: "Belajar Dasar Git dengan GitHub.pdf",
  },
  {
    title: "Memulai Dasar Pemrograman untuk Menjadi Pengembang",
    focus: "Dasar Pemrograman",
    file: "Memulai Dasar Pemrograman untuk Menjadi Pengembang.pdf",
  },
  {
    title: "Pengenalan ke Logika Pemrograman (Programming Logic 101)",
    focus: "Logika Pemrograman",
    file: "Pengenalan ke Logika Pemrograman (Programming Logic 101).pdf",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-[#0D1C42]/50 border-b border-[#22396F]/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-widest text-[#FCF1D0]/60 mb-2 font-mono">
            Kredensial &amp; Pelatihan
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#FCF1D0]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Sertifikasi
          </h2>
        </div>

        <div className="space-y-3">
          {certifications.map((cert) => {
            const pdfHref = `/${encodeURIComponent(cert.file)}`;
            return (
              <div
                key={cert.file}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[#010736] border border-[#22396F]/40 hover:border-[#FCF1D0]/40 transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  <FileText size={18} className="text-[#FCF1D0]/70 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#FCF1D0]">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-mono text-[#FCF1D0]/60 mt-1">
                      {cert.focus} &middot; PDF
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 pl-8 sm:pl-0">
                  <a
                    href={pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#0D1C42] border border-[#22396F]/50 text-[#FCF1D0]/85 hover:text-[#FCF1D0] hover:border-[#FCF1D0]/50 transition-colors"
                  >
                    <ExternalLink size={13} />
                    <span>Lihat</span>
                  </a>
                  <a
                    href={pdfHref}
                    download={cert.file}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#FCF1D0] text-[#010736] hover:bg-[#22396F] hover:text-[#FCF1D0] transition-colors"
                  >
                    <Download size={13} />
                    <span>Unduh</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
