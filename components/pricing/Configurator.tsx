"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { configSteps, pricing, ConfigStep } from "./PricingConfig";

type Answers = Record<string, string | string[]>;

function calculatePrice(answers: Answers): { min: number; max: number; breakdown: string[] } {
  const buildType = (answers["build-type"] as string) || "Landing Page";
  const scope = (answers["scope"] as string) || "Frontend only";
  const pages = (answers["pages"] as string) || "1";
  const animLevel = (answers["animation-level"] as string) || "None";
  
  const animTypes = (answers["animation-types"] as string[]) || [];
  const customElements = (answers["custom-elements"] as string[]) || [];
  const cms = (answers["cms"] as string) || "No CMS";
  const threeD = (answers["3d-objects"] as string) || "No 3D";
  const audio = (answers["audio-interaction"] as string) || "No audio";
  const cursor = (answers["custom-cursor"] as string) || "No";
  const hosting = (answers["hosting-domain"] as string[]) || [];

  const base = pricing.base[buildType] ?? 300;
  const scopeMult = pricing.scopeMultiplier[scope] ?? 1;
  const pageMult = pricing.pageMultiplier[pages] ?? 1;
  const animAdd = pricing.animationAddOn[animLevel] ?? 0;

  let animTypeFee = 0;
  animTypes.forEach((type) => {
    animTypeFee += pricing.animationTypeFee[type] ?? 0;
  });

  let elementFee = 0;
  customElements.forEach((el) => {
    elementFee += pricing.customElementFee[el] ?? 0;
  });

  const cmsFee = cms.includes("Yes") ? pricing.cmsFee : 0;
  const threeDFee = threeD.includes("Yes") ? pricing.threeDFee : 0;
  const audioFee = audio.includes("Yes") ? pricing.audioInteractionFee : 0;
  const cursorFee = cursor.includes("Yes") ? pricing.customCursorFee : 0;
  const hostingFee = hosting.includes("Manage hosting for me") ? pricing.hostingFee : 0;
  const domainFee = hosting.includes("Manage domain for me") ? pricing.domainFee : 0;

  const subtotal = base * scopeMult * pageMult + animAdd + animTypeFee + elementFee + cmsFee + threeDFee + audioFee + cursorFee + hostingFee + domainFee;
  const min = Math.floor(subtotal * 0.9 / 50) * 50;
  const max = Math.ceil(subtotal * 1.15 / 50) * 50;

  const breakdown = [
    `Base (${buildType}): $${base}`,
    `Scope (${scope}): ×${scopeMult}`,
    `Pages (${pages}): ×${pageMult}`,
    ...(animAdd ? [`Animation Tier (${animLevel}): +$${animAdd}`] : []),
    ...(animTypeFee ? [`Animation Styles (${animTypes.length}): +$${animTypeFee}`] : []),
    ...(elementFee ? [`Custom elements (${customElements.length}): +$${elementFee}`] : []),
    ...(cmsFee ? [`CMS integration: +$${cmsFee}`] : []),
    ...(threeDFee ? [`3D WebGL scenes: +$${threeDFee}`] : []),
    ...(audioFee ? [`Interactive audio: +$${audioFee}`] : []),
    ...(cursorFee ? [`Custom cursor: +$${cursorFee}`] : []),
    ...(hostingFee ? [`Managed hosting: +$${hostingFee}`] : []),
    ...(domainFee ? [`Managed domain: +$${domainFee}`] : []),
  ];

  return { min, max, breakdown };
}

function StepSlider({ step, value, onChange }: { step: ConfigStep; value: string; onChange: (v: string) => void }) {
  const idx = step.options.indexOf(value);
  const activeIdx = idx === -1 ? 0 : idx;

  return (
    <div className="w-full max-w-md mx-auto mt-8 px-2">
      <div className="flex justify-between mb-4">
        {step.options.map((opt, i) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className="text-[10px] font-mono uppercase tracking-widest transition-all duration-300"
            style={{ opacity: i === activeIdx ? 1 : 0.35, fontWeight: i === activeIdx ? 700 : 400 }}
          >
            {opt}
          </button>
        ))}
      </div>
      <div className="relative h-px bg-border w-full">
        <div
          className="absolute top-0 left-0 h-px bg-foreground transition-all duration-300"
          style={{ width: `${(activeIdx / (step.options.length - 1)) * 100}%` }}
        />
        <div className="flex justify-between absolute inset-x-0 -top-1.5">
          {step.options.map((opt, i) => (
            <button
              key={opt}
              onClick={() => onChange(opt)}
              className="w-3 h-3 rounded-full border transition-all duration-200"
              style={{ 
                borderColor: i <= activeIdx ? "var(--foreground)" : "var(--border)",
                backgroundColor: i <= activeIdx ? "var(--foreground)" : "var(--background)" 
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PlanPopup({ answers, onClose }: { answers: Answers; onClose: () => void }) {
  const { min, max, breakdown } = calculatePrice(answers);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!popupRef.current) return;
    gsap.fromTo(popupRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" });
  }, []);

  const handleClose = () => {
    if (!popupRef.current) { onClose(); return; }
    gsap.to(popupRef.current, {
      y: 60, opacity: 0, duration: 0.35, ease: "power3.in",
      onComplete: onClose,
    });
  };

  const buildType = (answers["build-type"] as string) || "Landing Page";
  const scope = (answers["scope"] as string) || "Frontend only";
  const pages = (answers["pages"] as string) || "1";
  const animLevel = (answers["animation-level"] as string) || "None";

  const planText = `Project: ${buildType} — ${scope}
Pages: ${pages} | Animation: ${animLevel}
Estimated range: $${min.toLocaleString()} – $${max.toLocaleString()}

This is a custom estimate based on your selected options. The final price is confirmed after a quick consultation.`;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center bg-black/70 backdrop-blur-xs px-4 pb-8 md:pb-0"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div
        ref={popupRef}
        className="w-full max-w-lg bg-background border border-border text-foreground overflow-hidden"
        style={{ maxHeight: "90vh", overflowY: "auto" }}
      >
        {/* Header */}
        <div className="bg-foreground text-background px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[9px] font-mono uppercase tracking-[0.3em] opacity-60 mb-1">Your Project Plan</p>
            <h3 className="text-2xl font-black uppercase tracking-tight font-syne leading-none">
              ${min.toLocaleString()} – ${max.toLocaleString()}
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="text-background/60 hover:text-background font-mono text-xs mt-1 border border-background/25 px-3 py-1.5 transition-colors hover:border-background"
          >
            CLOSE
          </button>
        </div>

        {/* Answers */}
        <div className="px-6 py-5 border-b border-border">
          <p className="text-[9px] font-mono uppercase tracking-[0.3em] opacity-50 mb-4">Selected Options</p>
          <div className="space-y-2">
            {configSteps.map((step) => {
              const val = answers[step.id];
              if (!val || (Array.isArray(val) && val.length === 0)) return null;
              return (
                <div key={step.id} className="flex justify-between gap-4 text-sm">
                  <span className="font-mono text-[10px] uppercase tracking-wider opacity-50">{step.question}</span>
                  <span className="font-bold text-right text-[11px] uppercase tracking-wide">
                    {Array.isArray(val) ? val.join(", ") : val}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Price breakdown */}
        <div className="px-6 py-5 border-b border-border">
          <p className="text-[9px] font-mono uppercase tracking-[0.3em] opacity-50 mb-4">Price Breakdown</p>
          <div className="space-y-1.5">
            {breakdown.map((line, i) => (
              <p key={i} className="text-[11px] font-mono text-muted-foreground">{line}</p>
            ))}
          </div>
        </div>

        {/* Plan text */}
        <div className="px-6 py-5 border-b border-border">
          <p className="text-[9px] font-mono uppercase tracking-[0.3em] opacity-50 mb-3">Your Plan Summary</p>
          <pre className="text-[11px] font-mono whitespace-pre-wrap leading-relaxed text-foreground/80">{planText}</pre>
        </div>

        {/* Actions */}
        <div className="px-6 py-5 flex flex-col sm:flex-row gap-3">
          <a
            href="https://whatsapp.com/channel/0029VbBUVv35fM5eAnXw3w2D"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-foreground text-background py-3.5 text-center text-[10px] font-mono uppercase tracking-widest hover:opacity-90 transition-opacity"
          >
            Talk to Zain
          </a>
          <button
            onClick={() => {
              navigator.clipboard.writeText(planText).catch(() => {});
            }}
            className="flex-1 border border-border py-3.5 text-[10px] font-mono uppercase tracking-widest hover:bg-muted transition-colors"
          >
            Copy Plan
          </button>
        </div>
      </div>
    </div>
  );
}

export function Configurator() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [showPopup, setShowPopup] = useState(false);
  const stepRef = useRef<HTMLDivElement>(null);
  const total = configSteps.length;

  const { contextSafe } = useGSAP({ scope: stepRef });

  const animateStep = useCallback(
    contextSafe((dir: "in" | "out", onDone?: () => void) => {
      if (!stepRef.current) { onDone?.(); return; }
      if (dir === "out") {
        gsap.to(stepRef.current, {
          opacity: 0, y: -20, duration: 0.25, ease: "power2.in",
          onComplete: onDone,
        });
      } else {
        gsap.fromTo(stepRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", onComplete: onDone }
        );
      }
    }),
    [contextSafe]
  );

  const goNext = () => {
    animateStep("out", () => {
      setStep((s) => Math.min(s + 1, total - 1));
      setTimeout(() => animateStep("in"), 30);
    });
  };

  const goBack = () => {
    animateStep("out", () => {
      setStep((s) => Math.max(s - 1, 0));
      setTimeout(() => animateStep("in"), 30);
    });
  };

  useEffect(() => {
    animateStep("in");
  }, []);

  const currentStep = configSteps[step];

  const handleSelect = (opt: string) => {
    if (currentStep.type === "multi-select") {
      const prev = (answers[currentStep.id] as string[]) || [];
      const next = prev.includes(opt) ? prev.filter((v) => v !== opt) : [...prev, opt];
      setAnswers((a) => ({ ...a, [currentStep.id]: next }));
    } else {
      setAnswers((a) => ({ ...a, [currentStep.id]: opt }));
    }
  };

  const currentValue = answers[currentStep.id];
  const hasAnswer =
    currentStep.type === "multi-select"
      ? (currentValue as string[] || []).length > 0
      : !!currentValue;

  return (
    <section className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6 py-24 border-t border-border relative overflow-hidden transition-colors duration-300">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none dark:hidden"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none hidden dark:block"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="w-full max-w-2xl mx-auto relative z-10">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="text-[9px] font-mono uppercase tracking-[0.4em] opacity-40 mb-4 animate-pulse">Configure Your Build</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight font-syne leading-none">
            Get Your Plan
          </h2>
        </div>

        {/* Progress bar */}
        <div className="flex gap-1.5 mb-12 w-full">
          {configSteps.map((_, i) => (
            <div
              key={i}
              className="h-px flex-1 transition-all duration-500"
              style={{ backgroundColor: i <= step ? "var(--foreground)" : "var(--border)" }}
            />
          ))}
        </div>

        {/* Step content */}
        <div ref={stepRef} className="min-h-[280px] flex flex-col justify-between">
          <div>
            <p className="text-[9px] font-mono uppercase tracking-[0.35em] opacity-40 mb-3">
              Step {step + 1} of {total}
            </p>
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight font-syne leading-tight mb-2">
              {currentStep.question}
            </h3>
            {currentStep.hint && (
              <p className="text-[11px] font-mono text-muted-foreground mb-8">{currentStep.hint}</p>
            )}

            {/* Slider */}
            {currentStep.type === "slider" && (
              <StepSlider
                step={currentStep}
                value={(currentValue as string) || currentStep.options[0]}
                onChange={(v) => setAnswers((a) => ({ ...a, [currentStep.id]: v }))}
              />
            )}

            {/* Single / Multi select / Toggle */}
            {(currentStep.type === "single-select" || currentStep.type === "multi-select" || currentStep.type === "toggle") && (
              <div className="flex flex-wrap gap-3 mt-6">
                {currentStep.options.map((opt) => {
                  const selected =
                    currentStep.type === "multi-select"
                      ? (currentValue as string[] || []).includes(opt)
                      : currentValue === opt;

                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelect(opt)}
                      className="px-5 py-3 text-[11px] font-mono uppercase tracking-widest border transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground"
                      style={{
                        backgroundColor: selected ? "var(--foreground)" : "var(--background)",
                        color: selected ? "var(--background)" : "var(--foreground)",
                        borderColor: selected ? "var(--foreground)" : "var(--border)",
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <button
              onClick={goBack}
              disabled={step === 0}
              className="text-[10px] font-mono uppercase tracking-widest border px-5 py-3 transition-all duration-200 disabled:opacity-20 border-border hover:bg-muted focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground"
            >
              ← Back
            </button>

            {step < total - 1 ? (
              <button
                onClick={goNext}
                className="text-[10px] font-mono uppercase tracking-widest bg-foreground text-background px-8 py-3 transition-all duration-200 hover:opacity-90 focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={() => setShowPopup(true)}
                className="text-[10px] font-mono uppercase tracking-widest bg-foreground text-background px-8 py-3 transition-all duration-200 hover:opacity-90 focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground"
              >
                Get My Custom Plan →
              </button>
            )}
          </div>
        </div>
      </div>

      {showPopup && (
        <PlanPopup answers={answers} onClose={() => setShowPopup(false)} />
      )}
    </section>
  );
}
