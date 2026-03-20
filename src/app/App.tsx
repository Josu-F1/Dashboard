import { useState } from "react";
import { LayoutDashboard, Lightbulb, BarChart2, ChevronRight, Filter } from "lucide-react";
import { Tab1Hallazgos } from "./components/tab1-hallazgos";
import { Tab2Soluciones } from "./components/tab2-soluciones";
import { Tab3Conclusion } from "./components/tab3-conclusion";

type TabId = "hallazgos" | "soluciones" | "conclusion";
type PlatformFilter = "all" | "freeCodeCamp" | "Coursera";
type SeverityFilter = "all" | "Alta" | "Media";

const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "hallazgos", label: "Hallazgos", icon: <LayoutDashboard size={14} /> },
  { id: "soluciones", label: "Plan de Soluciones", icon: <Lightbulb size={14} /> },
  { id: "conclusion", label: "Conclusión", icon: <BarChart2 size={14} /> },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("hallazgos");
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>("all");
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("all");

  return (
    <div
      className="flex flex-col min-h-screen"
      style={{ fontFamily: "'IBM Plex Sans', sans-serif", background: "#F8F9FA" }}
    >
      {/* HEADER */}
      <header
        className="flex-shrink-0 flex items-center gap-3 px-6 py-3.5 border-b border-slate-700"
        style={{ background: "#1E293B" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-blue-500 flex items-center justify-center flex-shrink-0">
            <BarChart2 size={15} className="text-white" />
          </div>
          <div>
            <div className="text-white text-[14px] font-semibold leading-tight">
              Usability Audit Dashboard · freeCodeCamp vs Coursera
            </div>
            <div className="text-slate-400 text-[11px] leading-tight">
              IHC · Nivel 6 · Herramientas: WAVE + Lighthouse
            </div>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-[10px] text-slate-400 bg-slate-700 px-2 py-1 rounded border border-slate-600">
            Saimol Steph Jimenez Chango
          </span>
          <span className="text-[10px] text-slate-400 bg-slate-700 px-2 py-1 rounded border border-slate-600">
            Docente: Ing. José Ruben Caiza Caizabuano, Mg.
          </span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* SIDEBAR */}
        <aside
          className="flex-shrink-0 flex flex-col gap-6 py-5 px-4 border-r border-slate-700 overflow-y-auto"
          style={{ width: 210, background: "#111827" }}
        >
          {/* Nav tabs in sidebar */}
          <div>
            <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2 px-1">Navegación</div>
            <div className="flex flex-col gap-0.5">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded text-[12px] font-medium w-full text-left transition-colors ${
                    activeTab === tab.id
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                  {activeTab === tab.id && <ChevronRight size={12} className="ml-auto" />}
                </button>
              ))}
            </div>
          </div>

          {/* Platform filter */}
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2 px-1">
              <Filter size={9} />
              Plataforma
            </div>
            <div className="flex flex-col gap-0.5">
              {[
                { value: "all", label: "Todas las plataformas" },
                { value: "freeCodeCamp", label: "Solo freeCodeCamp" },
                { value: "Coursera", label: "Solo Coursera" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setPlatformFilter(opt.value as PlatformFilter)}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded text-[12px] w-full text-left transition-colors ${
                    platformFilter === opt.value
                      ? "text-slate-100 bg-slate-700"
                      : "text-slate-400 hover:text-slate-300 hover:bg-slate-800/60"
                  }`}
                >
                  <span
                    className={`w-3 h-3 rounded-sm border flex-shrink-0 flex items-center justify-center transition-colors ${
                      platformFilter === opt.value
                        ? "bg-blue-500 border-blue-500"
                        : "border-slate-600 bg-transparent"
                    }`}
                  >
                    {platformFilter === opt.value && (
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-700 -mx-4" />

          {/* Severity filter */}
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2 px-1">
              <Filter size={9} />
              Severidad
            </div>
            <div className="flex flex-col gap-0.5">
              {[
                { value: "all", label: "Todas", dot: "bg-slate-500" },
                { value: "Alta", label: "Severidad Alta", dot: "bg-red-500" },
                { value: "Media", label: "Severidad Media", dot: "bg-blue-400" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSeverityFilter(opt.value as SeverityFilter)}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded text-[12px] w-full text-left transition-colors ${
                    severityFilter === opt.value
                      ? "text-slate-100 bg-slate-700"
                      : "text-slate-400 hover:text-slate-300 hover:bg-slate-800/60"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${opt.dot}`} />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom info */}
          <div className="mt-auto">
            <div className="rounded border border-slate-700 bg-slate-800/50 px-3 py-2.5">
              <div className="text-[10px] text-slate-500 leading-relaxed">
                <div className="font-semibold text-slate-400 mb-1">Herramientas</div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    <span>WAVE Accessibility</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-300" />
                    <span>Google Lighthouse</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                    <span>WCAG 2.1 Nivel AA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto">
          {/* Tab bar */}
          <div className="border-b border-gray-200 bg-white px-6 flex items-center gap-1 sticky top-0 z-10 shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-3 text-[12px] font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content area */}
          <div className="p-6">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-[11px] text-gray-400 mb-5">
              <span>Audit Dashboard</span>
              <ChevronRight size={10} />
              <span className="text-gray-600 font-medium">{tabs.find((t) => t.id === activeTab)?.label}</span>
              {platformFilter !== "all" && (
                <>
                  <ChevronRight size={10} />
                  <span className="text-blue-500">{platformFilter}</span>
                </>
              )}
              {severityFilter !== "all" && (
                <>
                  <ChevronRight size={10} />
                  <span className={severityFilter === "Alta" ? "text-red-500" : "text-blue-500"}>
                    {severityFilter}
                  </span>
                </>
              )}
            </div>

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