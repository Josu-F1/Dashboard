import { AlertTriangle, AlertCircle, BarChart2, Eye } from "lucide-react";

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

// Paleta unificada: azules + grises. Rojo solo para Alta (señal crítica).
function PlatformBadge({ platform }: { platform: Platform }) {
  const styles: Record<Platform, string> = {
    Coursera:      "bg-blue-100 text-blue-700 border border-blue-200",
    freeCodeCamp:  "bg-blue-900 text-blue-100 border border-blue-800",
    Ambas:         "bg-gray-100 text-gray-500 border border-gray-200",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium whitespace-nowrap ${styles[platform]}`}>
      {platform}
    </span>
  );
}

function SeverityBadge({ severity }: { severity: Severity }) {
  const styles: Record<Severity, string> = {
    Alta:  "bg-red-50 text-red-700 border border-red-200",
    Media: "bg-blue-50 text-blue-600 border border-blue-200",
  };
  const dots: Record<Severity, string> = {
    Alta:  "bg-red-500",
    Media: "bg-blue-400",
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
    <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-4 shadow-sm flex-1 min-w-0">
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
    const matchSeverity =
      severityFilter === "all" || p.severity === severityFilter;
    return matchPlatform && matchSeverity;
  });

  return (
    <div className="flex flex-col gap-5">
      {/* KPI Cards */}
      <div className="flex gap-4">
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
          icon={<AlertTriangle size={18} className="text-blue-400" />}
          value={3}
          label="Problemas moderados"
          iconBg="bg-blue-50"
          valueColor="text-blue-500"
        />
        <KPICard
          icon={<Eye size={18} className="text-slate-500" />}
          value={11}
          label="Alertas de contraste (Coursera)"
          iconBg="bg-slate-100"
          valueColor="text-slate-600"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-[14px] font-semibold text-gray-800">Problemas detectados</h2>
          <span className="text-[11px] text-gray-400">{filtered.length} de {problems.length} hallazgos</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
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
                  className={`group border-b border-gray-100 transition-colors hover:bg-blue-50/50 ${
                    i % 2 === 0 ? "bg-white" : "bg-gray-50/40"
                  } ${row.severity === "Alta" ? "border-l-[3px] border-l-red-300" : "border-l-[3px] border-l-blue-200"}`}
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
                  <td colSpan={7} className="px-4 py-8 text-center text-gray-300 text-[13px]">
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
