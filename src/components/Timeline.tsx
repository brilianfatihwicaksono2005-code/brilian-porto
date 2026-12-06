"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";
import { useIsPinnedDesktop } from "@/lib/use-media-query";
import Reveal from "./Reveal";

type TimelineCategory = "education" | "project";
type FilterTab = "all" | "project" | "education";

type TimelineEntry = {
  id: string;
  category: TimelineCategory;
  period: string;
  title: string;
  subtitle: string;
  status: "current" | "past";
  summary: string;
  highlights?: string[];
};

const timelineEntries: TimelineEntry[] = [
  {
    id: "sem5-smartfarm",
    category: "project",
    period: "Semester 5 (2026)",
    title: "Smartfarm Broiler IoT & Web Dashboard (PMLD)",
    subtitle: "Software Developer & UI/UX Designer",
    status: "current",
    summary: "Real-time Next.js monitoring, IoT ingest API & multi-coop UI",
    highlights: [
      "Membangun dashboard monitoring smart farming berbasis Next.js untuk visualisasi data real-time.",
      "Mengembangkan REST API endpoints (termasuk arsitektur ingest data IoT) dan modul multi-coop switcher untuk metrik suhu serta amonia.",
      "Merancang UI/UX yang mudah dipantau peternak serta melakukan pengujian integrasi hardware-software langsung di lapangan.",
    ],
  },
  {
    id: "sem5-shadow-clash",
    category: "project",
    period: "Semester 5 (2026)",
    title: "SHADOW CLASH: ARENA OF FATE (Unreal Engine 5)",
    subtitle: "Game Artist (Arena Environment)",
    status: "current",
    summary: "1v1 local PvP arena environment composition in UE5",
    highlights: [
      "Menyusun arena environment game pertarungan jarak dekat 1v1 PvP lokal offline (keyboard/gamepad).",
      "Mengambil aset arena dari Fab dan menatanya di level map dengan fokus komposisi lingkungan dan kelancaran alur visual.",
    ],
  },
  {
    id: "exp-cvat",
    category: "education",
    period: "Sep 2025 – Nov 2025",
    title: "Computer Vision Data Annotator",
    subtitle:
      "Wind Turbine Blade Defect Detection Project (CVAT) · 3-Month Contract",
    status: "past",
    summary: "14 defect classes · 25 fph polygonal segmentation",
    highlights: [
      "Executed high-precision polygonal segmentation in CVAT across 14 wind turbine blade defect classes at a target throughput of 25 frames per hour.",
      "Performed multi-angle visual verification across Suction Side, Pressure Side, Leading Edge, and Trailing Edge views to maintain cross-frame labeling consistency.",
      "Used AI-assisted tools (Segment Anything Model / SAM anchors and OpenCV) to refine coarse pre-annotations and filter edge cases involving shadows, backlighting, and repair coatings.",
      "Collaborated with project maintainers on quality validation and documented ambiguous defect cases for model training readiness.",
    ],
  },
  {
    id: "sem4-borneo",
    category: "project",
    period: "Semester 4",
    title: "Borneo Alat Berat Mobile App",
    subtitle: "Front-End Mobile Developer",
    status: "past",
    summary: "Cross-platform Flutter UI & responsive state management",
    highlights: [
      "Mengembangkan antarmuka aplikasi mobile lintas platform yang responsif memakai Flutter.",
      "Menerapkan state management dan integrasi UI yang rapi di berbagai ukuran layar serta berkontribusi pada siklus pengembangan sistem skala industri.",
    ],
  },
  {
    id: "sem4-java-swing",
    category: "project",
    period: "Semester 4",
    title: "Enterprise Java Swing Online Shop",
    subtitle: "Software Engineer",
    status: "past",
    summary: "ACID transactions, DAO/Singleton, HikariCP & audit trail",
    highlights: [
      "Membangun aplikasi desktop manajemen toko online skala enterprise menggunakan Java Swing dan MySQL.",
      "Menerapkan arsitektur bersih dengan pola DAO dan Singleton untuk memisahkan logika bisnis dari UI.",
      "Mengoptimalkan integritas data & performa lewat transaksi ACID, connection pooling HikariCP, serta audit trail aktivitas admin.",
    ],
  },
  {
    id: "sem3-pendadaran",
    category: "project",
    period: "Semester 3",
    title: "Thesis Defense (Pendadaran) Scheduling System – DTEDI",
    subtitle: "UI/UX Designer",
    status: "past",
    summary: "Interactive Figma prototype & academic scheduling flow",
    highlights: [
      "Merancang prototipe interaktif sistem penjadwalan akademik di Figma.",
      "Memetakan user flow dan hierarki informasi agar navigasi jelas bagi mahasiswa dan dosen, dengan fokus pada usabilitas serta konsistensi visual.",
    ],
  },
  {
    id: "sem2-android",
    category: "project",
    period: "Semester 2",
    title: "Android Online Shop App",
    subtitle: "Mobile Developer",
    status: "past",
    summary: "Native Java Android catalog, checkout & lifecycle",
    highlights: [
      "Membangun aplikasi e-commerce native Android menggunakan Java.",
      "Mengimplementasikan alur transaksi dasar, layout katalog produk, dan prinsip dasar Application Lifecycle Android.",
    ],
  },
  {
    id: "sem2-bolshop",
    category: "project",
    period: "Semester 2",
    title: "B'OLSHOP - E-Commerce Platform",
    subtitle: "Fullstack Developer",
    status: "past",
    summary: "Full-stack HTML, CSS & native PHP catalog and cart",
    highlights: [
      "Mengembangkan website toko online full-stack menggunakan HTML, CSS, dan native PHP.",
      "Mengimplementasikan manajemen katalog produk, keranjang belanja, operasi CRUD data, serta UI responsif.",
    ],
  },
  {
    id: "edu-ugm",
    category: "education",
    period: "2024 – Present",
    title: "Universitas Gadjah Mada",
    subtitle: "Software Engineering Technology (D-IV TRPL) — IPK 3.70 / 4.00",
    status: "current",
    summary: "D-IV TRPL · Cumulative GPA 3.70 / 4.00",
  },
  {
    id: "org-imagamade",
    category: "education",
    period: "2024 – Present",
    title: "Imagamade (Ikatan Mahasiswa Gadjah Mada Demak)",
    subtitle: "Head of Talents & Interests Division",
    status: "current",
    summary: "Student organization leadership & talent programs",
  },
  {
    id: "edu-sman1",
    category: "education",
    period: "2021 – 2024",
    title: "SMA Negeri 1 Demak",
    subtitle: "Mathematics and Natural Sciences (MIPA)",
    status: "past",
    summary: "Natural Sciences Track (MIPA)",
  },
  {
    id: "org-osis",
    category: "education",
    period: "2021 – 2023",
    title: "OSIS SMA Negeri 1 Demak",
    subtitle: "Publication, Documentation, and Decoration (PDD)",
    status: "past",
    summary: "Event documentation, publication & video editing",
  },
];

const FILTER_TABS: { id: FilterTab; label: string; count: number }[] = [
  { id: "all", label: "All", count: timelineEntries.length },
  {
    id: "project",
    label: "Projects Sem 2–5",
    count: timelineEntries.filter((item) => item.category === "project").length,
  },
  {
    id: "education",
    label: "Education & Org / Work",
    count: timelineEntries.filter((item) => item.category === "education")
      .length,
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Timeline() {
  const motionOn = useMotionEnabled();
  const isPinnedDesktop = useIsPinnedDesktop();
  const usePinnedTimeline = motionOn && isPinnedDesktop;
  const runwayRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [filter, setFilter] = useState<FilterTab>("all");
  const [activeId, setActiveId] = useState<string>(timelineEntries[0].id);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    [timelineEntries[0].id]: true,
  });
  const [maxTranslate, setMaxTranslate] = useState(0);

  const filteredEntries = useMemo(() => {
    if (filter === "all") return timelineEntries;
    return timelineEntries.filter((item) => item.category === filter);
  }, [filter]);

  const activeIndex = useMemo(() => {
    const idx = filteredEntries.findIndex((item) => item.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [filteredEntries, activeId]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxTranslate(distance);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);

    return () => ro.disconnect();
  }, [filteredEntries]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!usePinnedTimeline || filteredEntries.length === 0) return;
    if (latest <= 0 || latest >= 1) return;
    const nextIdx = Math.min(
      filteredEntries.length - 1,
      Math.floor(latest * filteredEntries.length),
    );
    const nextEntry = filteredEntries[nextIdx];
    if (nextEntry && nextEntry.id !== activeId) {
      setActiveId(nextEntry.id);
    }
  });

  function handleFilterChange(nextFilter: FilterTab) {
    setFilter(nextFilter);
    viewportRef.current?.scrollTo({ left: 0, behavior: "auto" });
    const nextList =
      nextFilter === "all"
        ? timelineEntries
        : timelineEntries.filter((item) => item.category === nextFilter);
    if (nextList.length > 0) {
      const stillVisible = nextList.some((item) => item.id === activeId);
      if (!stillVisible) {
        setActiveId(nextList[0].id);
      }
    }
  }

  function handleCardClick(entry: TimelineEntry) {
    setActiveId(entry.id);
    if (entry.highlights && entry.highlights.length > 0) {
      setExpandedIds((prev) => ({
        ...prev,
        [entry.id]: !prev[entry.id],
      }));
    }
  }

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-border-hairline"
    >
      <div className="container-shell section-y">
        <div className="grid gap-6 md:grid-cols-12 md:gap-x-[3.5vw]">
          <div className="md:col-span-5">
            <Reveal>
              <p className="meta-label font-semibold text-ochre">
                CHAPTER .05 // EXPERIENCE &amp; TIMELINE
              </p>
              <h2 className="mt-4 max-w-[16ch] text-balance text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink-primary">
                How I got here.
              </h2>
            </Reveal>
          </div>
          <p className="max-w-[48ch] self-end text-sm leading-[1.7] text-ink-secondary sm:text-base md:col-span-5 md:col-start-8">
            Chronological record of education, student leadership, contract
            computer vision annotation, and shipped projects across Semesters
            2–5.
          </p>
        </div>

        <div
          ref={runwayRef}
          className={cn(
            "relative mt-10 md:mt-14",
            usePinnedTimeline && "h-[250vh]",
          )}
        >
          <div
            className={cn(
              usePinnedTimeline &&
                "sticky top-[var(--spacing-header)] flex h-[calc(100dvh_-_var(--spacing-header))] flex-col justify-center py-4 pb-14 xl:pb-16",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3">
                <p className="meta-label font-semibold text-ink-primary">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredEntries.length).padStart(2, "0")} Records
                </p>
                {usePinnedTimeline ? (
                  <span className="meta-label hidden font-semibold text-ochre lg:inline">
                    · Scroll to pan horizontally
                  </span>
                ) : (
                  <span className="meta-label font-semibold text-ochre">
                    · Swipe cards
                  </span>
                )}
              </div>

              <div
                role="tablist"
                aria-label="Filter experience records"
                className="editorial-card inline-flex max-w-full flex-wrap items-center gap-1 rounded-[10px] p-1"
              >
                {FILTER_TABS.map((tab) => {
                  const selected = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      data-no-magnetic
                      onClick={() => handleFilterChange(tab.id)}
                      className={cn(
                        "relative inline-flex items-center gap-1.5 rounded-[7px] px-2.5 py-1.5 text-[11px] font-medium transition-colors duration-[var(--dur-fast)] sm:gap-2 sm:px-3 sm:text-xs",
                        selected
                          ? "text-ink-inverse"
                          : "text-ink-secondary hover:text-ink-primary",
                      )}
                    >
                      {selected ? (
                        <motion.span
                          layoutId="experience-filter-pill"
                          className="absolute inset-0 rounded-[7px] bg-ink-primary"
                          transition={
                            motionOn
                              ? { type: "spring", stiffness: 380, damping: 32 }
                              : { duration: 0 }
                          }
                        />
                      ) : null}
                      <span className="relative">{tab.label}</span>
                      <span
                        className={cn(
                          "relative font-mono text-[10px] tabular-nums",
                          selected ? "text-ink-inverse-soft" : "text-ink-muted",
                        )}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {usePinnedTimeline ? (
              <div
                aria-hidden="true"
                className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-border-hairline"
              >
                <motion.div
                  style={{ scaleX: scrollYProgress }}
                  className="h-full origin-left bg-ochre"
                />
              </div>
            ) : null}

            <div
              ref={viewportRef}
              className={cn(
                "mt-5 pb-4",
                usePinnedTimeline
                  ? "overflow-hidden pb-0"
                  : "overflow-x-auto snap-x snap-mandatory",
              )}
            >
              <motion.div
                key={usePinnedTimeline ? `pinned-${filter}` : `swipe-${filter}`}
                ref={trackRef}
                style={usePinnedTimeline ? { x } : undefined}
                className="flex w-max gap-4 will-change-transform"
              >
                {filteredEntries.map((item, index) => {
                  const isCurrent = item.status === "current";
                  const isSelected =
                    filteredEntries[activeIndex]?.id === item.id;
                  const hasHighlights = Boolean(item.highlights?.length);
                  const isExpanded = Boolean(expandedIds[item.id]);

                  return (
                    <motion.div
                      key={`${filter}-${item.id}`}
                      initial={
                        motionOn ? { opacity: 0, y: 24, scale: 0.95 } : false
                      }
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: false, amount: 0.14 }}
                      transition={{
                        duration: motionOn ? 0.48 : 0,
                        ease: EASE,
                        delay: motionOn ? Math.min((index % 3) * 0.05, 0.1) : 0,
                      }}
                      className={cn(
                        "flex shrink-0 will-change-transform",
                        !usePinnedTimeline && "snap-start",
                      )}
                    >
                      <article
                        className={cn(
                          "editorial-card relative flex w-[min(84vw,25.5rem)] shrink-0 flex-col overflow-hidden rounded-[12px] p-5 transition-[transform,border-color,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out-expo)] sm:p-6",
                          isSelected
                            ? cn(
                                "border-ochre shadow-[0_14px_34px_-10px_rgb(23_22_20/0.12)]",
                                usePinnedTimeline && "-translate-y-1.5",
                              )
                            : "hover:border-border-strong",
                        )}
                      >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 top-0 h-[3px]",
                          isCurrent ? "bg-forest" : "bg-border-hairline",
                        )}
                      />

                      <div className="flex items-center justify-between gap-3 border-b border-border-hairline pb-3">
                        <span
                          className={cn(
                            "meta-label font-semibold",
                            isSelected ? "text-ochre" : "text-ink-secondary",
                          )}
                        >
                          {String(index + 1).padStart(2, "0")} · {item.period}
                        </span>
                        <span
                          className={cn(
                            "meta-label inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold",
                            isCurrent
                              ? "border border-forest/25 bg-forest/10 text-forest"
                              : "bg-surface-stone text-ink-secondary",
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "size-1.5 rounded-full",
                              isCurrent ? "bg-forest" : "bg-ink-muted",
                            )}
                          />
                          {isCurrent ? "CURRENT" : "PAST"}
                        </span>
                      </div>

                      <div className="mt-4">
                        <h3
                          translate="no"
                          className={cn(
                            "notranslate text-lg font-semibold leading-snug tracking-[-0.01em] transition-colors",
                            isSelected ? "text-vermilion" : "text-ink-primary",
                          )}
                        >
                          {item.title}
                        </h3>
                        <p
                          translate="no"
                          className="notranslate mt-1 text-sm font-medium leading-relaxed text-ink-secondary"
                        >
                          {item.subtitle}
                        </p>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                        {item.summary}
                      </p>

                      {hasHighlights ? (
                        <div className="mt-auto pt-4">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => handleCardClick(item)}
                            className="meta-label inline-flex items-center gap-1.5 text-[10px] font-semibold text-cobalt transition-colors hover:text-vermilion"
                          >
                            {isExpanded ? "Hide details" : "View details"}
                            <ChevronDown
                              aria-hidden="true"
                              size={13}
                              strokeWidth={1.75}
                              className={cn(
                                "transition-transform duration-[var(--dur-fast)]",
                                isExpanded && "rotate-180",
                              )}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded ? (
                              <motion.ul
                                key="highlights"
                                initial={
                                  motionOn ? { opacity: 0, y: -4 } : false
                                }
                                animate={{ opacity: 1, y: 0 }}
                                exit={
                                  motionOn ? { opacity: 0, y: -4 } : undefined
                                }
                                transition={{
                                  duration: motionOn ? 0.22 : 0,
                                  ease: EASE,
                                }}
                                className="mt-3 space-y-1.5 border-t border-border-hairline pt-3 text-xs leading-relaxed text-ink-secondary"
                              >
                                {item.highlights!.map((highlight) => (
                                  <li key={highlight} className="flex gap-2">
                                    <span
                                      aria-hidden="true"
                                      className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-ochre"
                                    />
                                    <span>{highlight}</span>
                                  </li>
                                ))}
                              </motion.ul>
                            ) : null}
                          </AnimatePresence>
                        </div>
                      ) : null}
                      </article>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
