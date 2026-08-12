"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/providers/language-provider";
import { BlurReveal } from "@/components/effects/blur-reveal";
import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "@/components/ui/hover-card";
import type { StackItem } from "@/types/stack";
import {
    Settings,
    Compass,
    Cpu,
    Sun,
    Leaf,
    FlaskConical,
    Flame,
    Atom,
    Gauge,
    Activity,
    Zap,
    Grid,
    LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
    SolidWorks: Settings,
    AutoCAD: Compass,
    MATLAB: Cpu,
    Helioscope: Sun,
    "Bio-digester Design": Leaf,
    "Photo-Bioreactor Loop": FlaskConical,
    "Biodiesel Transesterification": Flame,
    "Hydrogen Catalysis Reactor": Atom,
    "Commercial Energy Audit": Gauge,
    "Load Calculation": Activity,
    "Energy Conservation": Zap,
    "Solar PV Grid Design": Grid,
};

function StackItemIcon({ item, size = 20 }: { item: StackItem; size?: number }) {
    const [imgError, setImgError] = useState(false);
    const FallbackIcon = iconMap[item.name] || Zap;

    if (imgError || !item.icon) {
        return <FallbackIcon size={size} className="text-primary opacity-80" />;
    }

    return (
        <Image
            src={item.icon}
            alt={item.name}
            width={size}
            height={size}
            onError={() => setImgError(true)}
            unoptimized={item.icon.endsWith(".svg") || item.icon.startsWith("http")}
        />
    );
}

export default function Stack() {
    const { content, dict } = useLanguage();

    const stackContent = content.stack as any;

    const categories = [
        {
            title: "CAD & 3D Simulation",
            items: stackContent?.cad_simulation || stackContent?.frontend || [],
        },
        {
            title: "Bioenergy & Hydrogen Engineering",
            items: stackContent?.bioenergy_engineering || stackContent?.backend || [],
        },
        {
            title: "Energy Audit & Load Management",
            items: stackContent?.audit_management || stackContent?.database || [],
        },
    ].filter((cat) => cat.items && cat.items.length > 0);

    return (
        <section className="w-full bg-background text-foreground overflow-hidden relative py-16 md:py-24 lg:py-32 xl:py-40 2xl:py-36">
            <div className="h-full flex flex-col px-container container mx-auto">
                <div className="flex flex-col gap-4 mb-16">
                    <BlurReveal>
                        <span className="title-counter">[002]</span>
                    </BlurReveal>

                    <BlurReveal>
                        <h2 className="title">{dict.title.stack}</h2>
                    </BlurReveal>
                </div>

                <div className="flex flex-col gap-container mb-6">
                    {categories.map((category, catIndex) => (
                        <BlurReveal key={category.title}>
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="text-[10px] font-mono tracking-widest text-muted-foreground/40">
                                        0{catIndex + 1}
                                    </span>
                                    <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
                                        {category.title}
                                    </h3>
                                </div>

                                <div className="flex items-center gap-6 flex-wrap mb-6">
                                    {category.items.map((item: StackItem) => (
                                        <HoverCard key={item.name} openDelay={50} closeDelay={50}>
                                            <HoverCardTrigger asChild>
                                                <div className="group flex items-center gap-3 py-2.5 px-1 shrink-0 cursor-default">
                                                    <div className="transition-all duration-500 ease-out opacity-80 grayscale-0 group-hover:opacity-100 group-hover:scale-110">
                                                        <StackItemIcon item={item} size={20} />
                                                    </div>
                                                    <span className="text-sm tracking-wide text-muted-foreground transition-colors duration-500 ease-out group-hover:text-foreground">
                                                        {item.name}
                                                    </span>
                                                </div>
                                            </HoverCardTrigger>
                                            <HoverCardContent
                                                side="top"
                                                align="center"
                                                className="w-auto p-4 flex flex-col items-center justify-center gap-4 bg-background/95 backdrop-blur-xl border border-border/50 shadow-2xl rounded-2xl overflow-hidden"
                                            >
                                                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />
                                                <div className="absolute inset-0 bg-linear-to-tr from-foreground/5 to-transparent pointer-events-none" />

                                                <div className="relative p-3 rounded-xl bg-secondary/50 ring-1 ring-border/50 shadow-inner group-hover:scale-110 transition-transform duration-500 flex items-center justify-center">
                                                    <StackItemIcon item={item} size={36} />
                                                </div>
                                                <div className="flex flex-col items-center justify-center gap-1 z-10">
                                                    <span className="text-sm font-bold tracking-[0.15em] uppercase text-foreground">
                                                        {item.name}
                                                    </span>
                                                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">
                                                        {category.title}
                                                    </span>
                                                </div>
                                            </HoverCardContent>
                                        </HoverCard>
                                    ))}
                                </div>
                            </div>
                        </BlurReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
