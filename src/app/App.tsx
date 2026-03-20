import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  Lightbulb,
  BarChart2,
  ChevronRight,
  Filter,
  Sparkles,
  ShieldCheck,
  FolderKanban,
} from "lucide-react";
import { Tab1Hallazgos } from "./components/tab1-hallazgos";
import { Tab2Soluciones } from "./components/tab2-soluciones";
import { Tab3Conclusion } from "./components/tab3-conclusion";

type TabId = "hallazgos" | "soluciones" | "conclusion";
type PlatformFilter = "all" | "freeCodeCamp" | "Coursera";
type SeverityFilter = "all" | "Alta" | "Media";

const tabs: { id: TabId; label: string; detail: string; icon: ReactNode }[] = [
  { id: "hallazgos", label: "Hallazgos", detail: "Métricas y problemas detectados", icon: <LayoutDashboard size={14} /> },
  { id: "soluciones", label: "Plan de Soluciones", detail: "Acciones priorizadas por plataforma", icon: <Lightbulb size={14} /> },
  { id: "conclusion", label: "Conclusión", detail: "Veredicto y roadmap de impacto", icon: <BarChart2 size={14} /> },
];

const platformOptions: { value: PlatformFilter; label: string }[] = [
  { value: "all", label: "Todas las plataformas" },
  { value: "freeCodeCamp", label: "Solo freeCodeCamp" },
  { value: "Coursera", label: "Solo Coursera" },
];

const severityOptions: { value: SeverityFilter; label: string; dot: string }[] = [
  { value: "all", label: "Todas", dot: "bg-slate-400" },
  { value: "Alta", label: "Severidad Alta", dot: "bg-red-500" },
  { value: "Media", label: "Severidad Media", dot: "bg-amber-500" },
];

function CheckMark({ active }: { active: boolean }) {
  if (!active) {
    return <span className="w-3.5 h-3.5 rounded border border-slate-300 bg-white" />;
  }

  return (
    <span className="w-3.5 h-3.5 rounded border border-blue-500 bg-blue-500 flex items-center justify-center">
      <svg width="8" height="6" viewBox="0 0 8 6" fill="none" aria-hidden="true">
        <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("hallazgos");
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>("all");
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("all");
  const contentRef = useRef<HTMLDivElement | null>(null);

  const activeMeta = useMemo(() => tabs.find((t) => t.id === activeTab), [activeTab]);

  useEffect(() => {
    if (!contentRef.current) {
      return;
    }

    contentRef.current.scrollTo({ top: 0, behavior: "auto" });
  }, [activeTab]);

  return (
    <div className="dashboard-shell text-slate-900">
      <header className="mx-4 mt-4 glass-panel overflow-hidden">
        <div className="px-5 py-4 md:px-6 md:py-5 border-b border-white/70 bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/25 backdrop-blur flex items-center justify-center flex-shrink-0">
                <FolderKanban size={18} className="text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-white text-[16px] md:text-[18px] font-semibold leading-tight tracking-tight">
                  Usability Audit Dashboard · freeCodeCamp vs Coursera
                </div>
                <div className="text-blue-100/85 text-[12px] mt-1">
                  IHC Nivel 6 · Evaluación con WAVE + Lighthouse
                </div>
              </div>
            </div>

            <div className="lg:ml-auto flex flex-wrap items-center gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/25 text-blue-50 bg-white/10">
                <Sparkles size={12} />
                Dashboard de auditoría UX
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/25 text-blue-50 bg-white/10">
                <ShieldCheck size={12} />
                Objetivo WCAG 2.1 AA
              </span>
            </div>
          </div>
        </div>

        <div className="px-5 py-3 md:px-6 bg-white/85 border-b border-slate-200/80 text-[11px] text-slate-500 flex flex-wrap items-center gap-2">
          <span className="px-2 py-1 rounded-md border border-slate-200 bg-white">Grupo 6</span>
          <span className="px-2 py-1 rounded-md border border-slate-200 bg-white">Docente: Ing. Jose Ruben Caiza Caizabuano, Mg.</span>
          <span className="px-2 py-1 rounded-md border border-slate-200 bg-amber-50 text-amber-700">Proyecto de comparación de usabilidad</span>
        </div>
      </header>

      <div className="p-4 pt-4 pb-5 flex flex-col lg:flex-row lg:items-stretch gap-4 min-h-[calc(100vh-152px)]">
        <aside className="glass-panel w-full lg:w-[270px] lg:h-[calc(100vh-172px)] p-4 flex lg:flex-col gap-4 overflow-auto soft-scrollbar stable-scroll">
          <div className="min-w-[220px] flex-1">
            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-semibold mb-2">Navegación</div>
            <div className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full rounded-xl border px-3 py-2.5 text-left transition-all ${
                    activeTab === tab.id
                      ? "border-blue-300 bg-blue-50/90 shadow-sm"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-800">
                    {tab.icon}
                    <span>{tab.label}</span>
                    {activeTab === tab.id && <ChevronRight size={12} className="ml-auto text-blue-500" />}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-500">{tab.detail}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-[220px] flex-1">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-slate-400 font-semibold mb-2">
              <Filter size={11} />
              Plataforma
            </div>
            <div className="space-y-1.5">
              {platformOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setPlatformFilter(option.value)}
                  className={`filter-item ${platformFilter === option.value ? "is-active" : ""}`}
                >
                  <span className="inline-flex items-center gap-2">
                    <CheckMark active={platformFilter === option.value} />
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-[220px] flex-1">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-slate-400 font-semibold mb-2">
              <Filter size={11} />
              Severidad
            </div>
            <div className="space-y-1.5">
              {severityOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSeverityFilter(option.value)}
                  className={`filter-item ${severityFilter === option.value ? "is-active" : ""}`}
                >
                  <span className="inline-flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${option.dot}`} />
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-[220px] lg:mt-auto">
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <div className="text-[10px] uppercase tracking-[0.14em] text-slate-400 font-semibold mb-2">Stack de evaluación</div>
              <div className="space-y-1 text-[11px] text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  WAVE Accessibility
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Lighthouse Benchmarks
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-slate-500" />
                  WCAG 2.1 Nivel AA
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="glass-panel flex-1 flex flex-col min-h-0 lg:h-[calc(100vh-172px)] overflow-hidden">
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-slate-200/80 px-4 py-4 md:px-6">
            <div className="flex flex-nowrap gap-2 overflow-x-auto soft-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`tab-pill inline-flex items-center gap-1.5 whitespace-nowrap ${activeTab === tab.id ? "is-active" : ""}`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
              <span className="text-slate-400">Audit Dashboard</span>
              <ChevronRight size={11} />
              <span className="font-semibold text-slate-700">{activeMeta?.label}</span>
              {platformFilter !== "all" && (
                <>
                  <ChevronRight size={11} />
                  <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">{platformFilter}</span>
                </>
              )}
              {severityFilter !== "all" && (
                <>
                  <ChevronRight size={11} />
                  <span className={`px-1.5 py-0.5 rounded border ${severityFilter === "Alta" ? "bg-red-50 text-red-700 border-red-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>
                    {severityFilter}
                  </span>
                </>
              )}
            </div>
          </div>

          <div ref={contentRef} className="flex-1 overflow-y-scroll soft-scrollbar stable-scroll p-4 md:p-6">
            {activeTab === "hallazgos" && (
              <Tab1Hallazgos platformFilter={platformFilter} severityFilter={severityFilter} />
            )}
            {activeTab === "soluciones" && (
              <Tab2Soluciones platformFilter={platformFilter} severityFilter={severityFilter} />
            )}
            {activeTab === "conclusion" && <Tab3Conclusion />}
          </div>
        </main>
      </div>
    </div>
  );
}