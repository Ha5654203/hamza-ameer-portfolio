"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BlurReveal } from "@/components/effects/blur-reveal";
import { Award, ExternalLink, X, ZoomIn } from "lucide-react";

const CERTIFICATES = [
  {
    id: 1,
    title: "Best Research Project",
    issuer: "USPCAS-E, UET Peshawar · 11 June 2026",
    src: "/Certificates/named/01-best-research-project-2026.jpg",
  },
  {
    id: 2,
    title: "Student Member International",
    issuer: "Association of Energy Engineers (AEE) · 22 November 2022",
    src: "/Certificates/named/02-aee-student-member-international-2022.jpg",
  },
  {
    id: 3,
    title: "Common Technical Mistakes in Solar Installation — Workshop Organizing",
    issuer: "SunSaviour Pvt. Ltd · 20 September 2024",
    src: "/Certificates/named/03-sunsaviour-solar-workshop-2024.jpg",
  },
  {
    id: 4,
    title: "ICSET-23 — Certificate of Appreciation for Organizing",
    issuer: "USPCAS-E, UET Peshawar · 14–15 December 2023",
    src: "/Certificates/named/04-icset-23-organizing-2023.jpg",
  },
  {
    id: 5,
    title: "National Conference on Biogas Technologies — Participation",
    issuer: "USPCAS-E, UET Peshawar · 25 April 2024",
    src: "/Certificates/named/05-national-biogas-conference-2024.jpg",
  },
  {
    id: 6,
    title: "ISO 9001:2026 Foundation — Certificate of Completion",
    issuer: "ISOhelpline · 21 December 2026",
    src: "/Certificates/named/06-iso-9001-2026-foundation.jpg",
  },
  {
    id: 7,
    title: "ISO 14001:2026 Foundation — Certificate of Completion",
    issuer: "ISOhelpline · 25 December 2026",
    src: "/Certificates/named/07-iso-14001-2026-foundation.jpg",
  },
  {
    id: 8,
    title: "ICSET-22 — Certificate of Participation",
    issuer: "USPCAS-E, UET Peshawar · 5–6 December 2022",
    src: "/Certificates/named/08-icset-22-participation-2022.jpg",
  },
  {
    id: 9,
    title: "OEC Soft Skills Training — Certificate of Completion",
    issuer: "Overseas Employment Corporation (OEC) · December 2026",
    src: "/Certificates/named/09-oec-soft-skills-2026.jpg",
  },
  {
    id: 10,
    title: "Dalda Foundation Scholarships Program — Participation",
    issuer: "Dalda Foundation Trust · 11 March 2023",
    src: "/Certificates/named/10-dalda-foundation-2023.jpg",
  },
  {
    id: 11,
    title: "UET Interdepartmental Sports Championship — Football",
    issuer: "Directorate of Sports, UET Peshawar · 2022/23",
    src: "/Certificates/named/11-uet-sports-football-2022-23.jpg",
  },
];

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<typeof CERTIFICATES[0] | null>(null);

  return (
    <section id="certificates" className="w-full bg-background text-foreground py-16 md:py-24 lg:py-32 relative border-t border-border/50">
      <div className="container mx-auto px-container">
        <div className="flex flex-col gap-4 mb-16">
          <BlurReveal>
            <span className="title-counter">[004]</span>
          </BlurReveal>

          <BlurReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="title">CERTIFICATES & HONORS</h2>
                <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-xl">
                  Named certificates and honors in energy research, solar, bioenergy, quality, environment, and professional development.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-muted-foreground uppercase">
                <Award className="w-4 h-4 text-primary" />
                <span>{CERTIFICATES.length} Named Credentials</span>
              </div>
            </div>
          </BlurReveal>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {CERTIFICATES.map((cert, index) => (
            <BlurReveal key={cert.id}>
              <div
                onClick={() => setSelectedCert(cert)}
                className="group relative cursor-pointer rounded-2xl overflow-hidden border border-border/60 bg-secondary/20 hover:border-foreground/40 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-background">
                  <Image
                    src={cert.src}
                    alt={cert.title}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  <div className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                    <ZoomIn className="w-4 h-4 text-foreground" />
                  </div>
                </div>

                <div className="p-5 flex flex-col gap-1.5">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground font-bold">
                    Certificate 0{index + 1}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            </BlurReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl animate-in fade-in duration-300"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-background border border-border/80 rounded-3xl overflow-hidden shadow-2xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
              <div>
                <h3 className="text-base sm:text-xl font-bold uppercase tracking-tight text-foreground">
                  {selectedCert.title}
                </h3>
                <p className="text-xs font-mono text-muted-foreground">
                  {selectedCert.issuer}
                </p>
              </div>

              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-full border border-border hover:bg-foreground hover:text-background transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-4/3 max-h-[70vh] rounded-2xl overflow-hidden border border-border/40">
              <Image
                src={selectedCert.src}
                alt={selectedCert.title}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
