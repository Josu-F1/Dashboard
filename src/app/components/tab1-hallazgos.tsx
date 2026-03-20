import { AlertTriangle, AlertCircle, BarChart2, Eye, Flame } from "lucide-react";

type Platform = "Coursera" | "freeCodeCamp" | "Ambas";
type Severity = "Alta" | "Media";

interface Problem {
  id: number;
  platform: Platform;
  task: string;
  problem: string;
  tool: string;
  severity: Severity;
  frequency: string;
}

const problems: Problem[] = [
  { id: 1, platform: "Coursera", task: "T1 – Barra de búsqueda", problem: "Placeholder genérico \"¿Qué deseas aprender?\" genera falsa expectativa. No informa qué formatos existen.", tool: "WAVE", severity: "Alta", frequency: "1/1" },
  { id: 2, platform: "Coursera", task: "T1 – Barra de búsqueda", problem: "Autocompletado sugiere términos clave, no contenido directo. Requiere 2 clics extra + página intermedia.", tool: "WAVE", severity: "Alta", frequency: "1/1" },
  { id: 3, platform: "Ambas", task: "T2 – Formulario de registro", problem: "Campos sin etiquetas (labels) visibles permanentes. Placeholder desaparece al escribir.", tool: "WAVE", severity: "Media", frequency: "2/2" },
  { id: 4, platform: "Coursera", task: "T2 – Formulario de registro", problem: "Mensajes de error genéricos. No indican qué campo falla ni cómo corregirlo. Usuario repitió 3 veces.", tool: "WAVE", severity: "Alta", frequency: "1/1" },
  { id: 5, platform: "freeCodeCamp", task: "T3 – Inscripción a curso", problem: "Inscripción silenciosa. Sin Toast ni confirmación al pulsar \"Start learning\". Genera incertidumbre.", tool: "WAVE", severity: "Media", frequency: "1/1" },
  { id: 6, platform: "Coursera", task: "T3 – Inscripción a curso", problem: "Obliga a ingresar tarjeta de crédito para auditoría gratuita. Barrera infranqueable para muchos usuarios.", tool: "WAVE", severity: "Alta", frequency: "1/1" },
  { id: 7, platform: "Coursera", task: "T3 – Inscripción a curso", problem: "11 alertas de contraste insuficiente en formulario de pago. Incumple WCAG 2.1 ratio 4.5:1.", tool: "WAVE + Lighthouse", severity: "Media", frequency: "1/1" },
  { id: 8, platform: "Ambas", task: "T4 – Catálogo", problem: "Sin indicador \"Inscrito\" en tarjetas del catálogo. Usuario abre cada curso para verificar estado.", tool: "WAVE", severity: "Alta", frequency: "2/2" },
];

function PlatformBadge({ platform }: { platform: Platform }) {
  const styles: Record<Platform, string> = {
    Coursera: "bg-orange-50 text-orange-700 border border-orange-200",
    freeCodeCamp: "bg-[#0A0A23] text-[#99C9FF] border border-[#1a1a4a]",
    Ambas: "bg-gray-100 text-gray-600 border border-gray-200",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium whitespace-nowrap ${styles[platform]}`}>
      {platform}
    </span>
  );
}

function SeverityBadge({ severity }: { severity: Severity }) {
  const styles: Record<Severity, string> = {
    Alta: "bg-red-50 text-red-700 border border-red-200",
    Media: "bg-amber-50 text-amber-700 border border-amber-200",
  };
  const dots: Record<Severity, string> = {
    Alta: "bg-red-500",
    Media: "bg-amber-500",
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold ${styles[severity]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[severity]}`} />
      {severity}
    </span>
  );
}

interface KPICardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  iconBg: string;
  valueColor?: string;
}

function KPICard({ icon, value, label, iconBg, valueColor = "text-gray-900" }: KPICardProps) {
  return (
    <div className="kpi-card p-4 flex items-center gap-4 min-w-0 animate-rise">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${iconBg}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <div className={`text-2xl font-bold leading-none ${valueColor}`}>{value}</div>
        <div className="text-[11px] text-gray-400 mt-1 leading-tight">{label}</div>
      </div>
    </div>
  );
}

interface Tab1Props {
  platformFilter: string;
  severityFilter: string;
}

export function Tab1Hallazgos({ platformFilter, severityFilter }: Tab1Props) {
  const filtered = problems.filter((p) => {
    const matchPlatform =
      platformFilter === "all" ||
      (platformFilter === "freeCodeCamp" && (p.platform === "freeCodeCamp" || p.platform === "Ambas")) ||
      (platformFilter === "Coursera" && (p.platform === "Coursera" || p.platform === "Ambas"));
    const matchSeverity = severityFilter === "all" || p.severity === severityFilter;
    return matchPlatform && matchSeverity;
  });

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900 px-5 py-5 text-white animate-rise">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px]">
            <Flame size={12} className="text-amber-300" />
            Vista de hallazgos críticos
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px]">
            {filtered.length} visibles de {problems.length}
          </span>
        </div>
        <h2 className="mt-3 text-[20px] font-semibold leading-tight">Resumen de problemas por tarea y severidad</h2>
        <p className="mt-1 text-[13px] text-blue-100/90 max-w-4xl">
          Este panel concentra los incidentes detectados en búsqueda, formularios, inscripción y catálogo para comparar fricciones entre plataformas.
        </p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KPICard
          icon={<BarChart2 size={18} className="text-blue-600" />}
          value={8}
          label="Hallazgos totales"
          iconBg="bg-blue-50"
          valueColor="text-blue-700"
        />
        <KPICard
          icon={<AlertCircle size={18} className="text-red-500" />}
          value={5}
          label="Problemas críticos"
          iconBg="bg-red-50"
          valueColor="text-red-600"
        />
        <KPICard
          icon={<AlertTriangle size={18} className="text-amber-500" />}
          value={3}
          label="Problemas moderados"
          iconBg="bg-amber-50"
          valueColor="text-amber-600"
        />
        <KPICard
          icon={<Eye size={18} className="text-orange-500" />}
          value={11}
          label="Alertas de contraste (Coursera)"
          iconBg="bg-orange-50"
          valueColor="text-orange-600"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-rise delay-1">
        <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <h2 className="text-[14px] font-semibold text-gray-800">Problemas detectados</h2>
          <span className="text-[11px] text-gray-400">{filtered.length} de {problems.length} hallazgos</span>
        </div>

        <div className="overflow-auto soft-scrollbar max-h-[540px]">
          <table className="w-full text-[13px]">
            <thead className="sticky top-0 z-10">
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide w-8">#</th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Plataforma</th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Tarea</th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Problema detectado</th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Herramienta</th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Severidad</th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Frec.</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => (
                <tr
                  key={row.id}
                  className={`group border-b border-slate-100 transition-colors hover:bg-blue-50/40 ${
                    i % 2 === 0 ? "bg-white" : "bg-gray-50/40"
                  } ${row.severity === "Alta" ? "border-l-[3px] border-l-red-300" : "border-l-[3px] border-l-amber-300"}`}
                >
                  <td className="px-4 py-3 text-gray-300 font-mono text-[11px]">{row.id}</td>
                  <td className="px-4 py-3"><PlatformBadge platform={row.platform} /></td>
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap text-[12px]">{row.task}</td>
                  <td className="px-4 py-3 text-gray-700 max-w-xs">{row.problem}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-50 text-slate-500 text-[11px] font-medium border border-slate-200 whitespace-nowrap">
                      {row.tool}
                    </span>
                  </td>
                  <td className="px-4 py-3"><SeverityBadge severity={row.severity} /></td>
                  <td className="px-4 py-3 text-gray-400 text-[12px] font-mono">{row.frequency}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-9 text-center text-gray-400 text-[13px]">
                    No hay hallazgos para los filtros seleccionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}