import { useState } from "react";
import {
  Trophy,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Info,
  Star,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface ScoreMetric {
  label: string;
  value: string | number;
  good: boolean;
  barValue?: number;
}

interface PlatformScore {
  name: string;
  borderColor: string;
  headerBg: string;
  nameColor: string;
  wave: ScoreMetric[];
  lighthouse: ScoreMetric[];
  rating: number;
  maxRating: number;
  ratingLabel: string;
  failsAt: string;
}

const platforms: PlatformScore[] = [
  {
    name: "freeCodeCamp",
    borderColor: "border-blue-300",
    headerBg: "bg-blue-50",
    nameColor: "text-blue-800",
    wave: [
      { label: "Errores", value: 0, good: true },
      { label: "Alertas", value: "1 (label ausente campo código)", good: true },
      { label: "Features", value: "✓ Correctas", good: true },
    ],
    lighthouse: [
      { label: "Accesibilidad", value: "~85/100", good: true, barValue: 85 },
      { label: "Best Practices", value: "~90/100", good: true, barValue: 90 },
    ],
    rating: 4,
    maxRating: 5,
    ratingLabel: "4/5",
    failsAt: "Retroalimentación post-inscripción",
  },
  {
    name: "Coursera",
    borderColor: "border-red-300",
    headerBg: "bg-red-50",
    nameColor: "text-red-800",
    wave: [
      { label: "Errores", value: "2 (labels ausentes)", good: false },
      { label: "Alertas", value: "11 (contraste insuficiente)", good: false },
      { label: "Features", value: "✗ Parcial", good: false },
    ],
    lighthouse: [
      { label: "Accesibilidad", value: "~62/100", good: false, barValue: 62 },
      { label: "Best Practices", value: "~70/100", good: false, barValue: 70 },
    ],
    rating: 2.5,
    maxRating: 5,
    ratingLabel: "2.5/5",
    failsAt: "Accesibilidad, flujo de pago, feedback",
  },
];

const comparisonRows = [
  { dimension: "Eficiencia en búsqueda", fcc: { text: "Dropdown directo, 0 clics extra", good: true }, cou: { text: "+2 clics, página intermedia", good: false } },
  { dimension: "Prevención de errores", fcc: { text: "Placeholder descriptivo", good: true }, cou: { text: "Placeholder genérico, falsa expectativa", good: false } },
  { dimension: "Claridad del formulario", fcc: { text: "Funcional, 1 alerta WAVE", good: true }, cou: { text: "Labels ausentes, 3 intentos necesarios", good: false } },
  { dimension: "Accesibilidad WAVE", fcc: { text: "1 alerta · fácil corrección", good: true }, cou: { text: "11 alertas · incumple WCAG AA", good: false } },
  { dimension: "Proceso de inscripción", fcc: { text: "1 clic, sin barreras de pago", good: true }, cou: { text: "Tarjeta obligatoria, flujo bloqueante", good: false } },
  { dimension: "Retroalimentación", fcc: { text: "Inscripción silenciosa", good: false }, cou: { text: "Sin confirmación clara", good: false } },
  { dimension: "Visibilidad del estado", fcc: { text: "Sin badge \"Inscrito\"", good: false }, cou: { text: "Sin badge \"Inscrito\"", good: false } },
  { dimension: "Carga cognitiva", fcc: { text: "Minimalista, directa", good: true }, cou: { text: "Densa, puede abrumar", good: false } },
];

interface MatrixDot {
  id: string;
  label: string;
  x: number;
  y: number;
  zone: "do-first" | "plan" | "fill";
  platform: string;
}

const matrixDots: MatrixDot[] = [
  { id: "P1", label: "Cambiar placeholder buscador", x: 15, y: 82, zone: "do-first", platform: "COU" },
  { id: "P2", label: "Agregar label campo código", x: 25, y: 76, zone: "do-first", platform: "fCC" },
  { id: "P3", label: "Toast confirmación fCC", x: 32, y: 70, zone: "do-first", platform: "fCC" },
  { id: "P4", label: "Mejorar contraste textos", x: 22, y: 32, zone: "fill", platform: "COU" },
  { id: "P5", label: "Eliminar tarjeta obligatoria", x: 72, y: 88, zone: "plan", platform: "COU" },
  { id: "P6", label: "Enriquecer dropdown", x: 78, y: 80, zone: "plan", platform: "COU" },
  { id: "P7", label: "Badge \"Inscrito\" catálogo", x: 63, y: 74, zone: "plan", platform: "Both" },
];

const zoneColors: Record<string, string> = {
  "do-first": "#1D4ED8",
  plan: "#334155",
  fill: "#94A3B8",
};

const zoneLabels: Record<MatrixDot["zone"], string> = {
  "do-first": "Alto impacto + Bajo esfuerzo",
  plan: "Alto impacto + Alto esfuerzo",
  fill: "Bajo impacto + Bajo esfuerzo",
};

function StarRating({ rating, max }: { rating: number; max: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < Math.floor(rating);
        const half = !filled && i < rating;
        return (
          <Star
            key={i}
            size={14}
            className={
              filled
                ? "text-blue-500 fill-blue-500"
                : half
                  ? "text-blue-300 fill-blue-100"
                  : "text-gray-200"
            }
          />
        );
      })}
    </div>
  );
}

function PriorityMatrix() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 animate-rise">
      <h3 className="text-[14px] font-semibold text-gray-800 mb-4">Matriz de Prioridades · Impacto vs. Esfuerzo</h3>

      <div className="grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-4">
        <div className="relative h-[360px] rounded-xl border border-slate-200 overflow-hidden bg-white">
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
            <div className="bg-blue-50/70 border-b border-r border-blue-100" />
            <div className="bg-slate-50/80 border-b border-slate-200" />
            <div className="bg-gray-50/70 border-r border-slate-200" />
            <div className="bg-red-50/50" />
          </div>

          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/2 top-0 bottom-0 border-l border-dashed border-slate-300" />
            <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-slate-300" />
          </div>

          <span className="absolute top-2 left-[42%] text-[10px] font-semibold text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded">Do First</span>
          <span className="absolute top-2 right-[30%] text-[10px] font-semibold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">Planificar</span>
          <span className="absolute bottom-2 left-[42%] text-[10px] font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">Fill-in</span>

          <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-[10px] font-semibold tracking-[0.18em] uppercase text-slate-500">
            Impacto
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-semibold tracking-[0.18em] uppercase text-slate-500">
            Esfuerzo
          </div>
          <span className="absolute bottom-2 left-8 text-[10px] text-slate-400">Bajo</span>
          <span className="absolute bottom-2 right-3 text-[10px] text-slate-400">Alto</span>
          <span className="absolute left-10 top-3 text-[10px] text-slate-400">Alto</span>
          <span className="absolute left-10 bottom-8 text-[10px] text-slate-400">Bajo</span>

          {matrixDots.map((dot) => (
            <div
              key={dot.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${dot.x}%`, top: `${100 - dot.y}%` }}
            >
              <div
                className="w-7 h-7 rounded-full text-white text-[10px] font-bold border-2 border-white shadow-md flex items-center justify-center"
                style={{ backgroundColor: zoneColors[dot.zone] }}
              >
                {dot.id.replace("P", "")}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-3">
          {(Object.keys(zoneLabels) as MatrixDot["zone"][]).map((zone) => (
            <div key={zone}>
              <div className="text-[11px] font-semibold text-slate-700 mb-1.5">{zoneLabels[zone]}</div>
              <div className="space-y-1.5">
                {matrixDots.filter((dot) => dot.zone === zone).map((dot) => (
                  <div key={dot.id} className="flex items-start gap-2 rounded-md border border-slate-200 bg-white p-2">
                    <span
                      className="mt-0.5 inline-flex w-5 h-5 items-center justify-center rounded-full text-[10px] font-bold text-white"
                      style={{ backgroundColor: zoneColors[dot.zone] }}
                    >
                      {dot.id.replace("P", "")}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-700 leading-snug">{dot.label}</div>
                      <div className="text-[10px] text-slate-500 font-semibold">{dot.platform}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionHeader({
  title,
  open,
  onToggle,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between px-4 py-3 text-left bg-slate-50 border-b border-slate-200 rounded-t-2xl"
    >
      <span className="text-[13px] font-semibold text-slate-800">{title}</span>
      <span className="text-slate-500">{open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</span>
    </button>
  );
}

export function Tab3Conclusion() {
  const [openScore, setOpenScore] = useState(true);
  const [openTable, setOpenTable] = useState(false);
  const [openMatrix, setOpenMatrix] = useState(false);
  const [openNarrative, setOpenNarrative] = useState(true);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="rounded-2xl px-5 py-4 flex items-center gap-4 shadow-sm bg-gradient-to-r from-slate-800 via-blue-900 to-blue-700">
          <Trophy size={26} className="flex-shrink-0 text-blue-100" />
          <div>
            <div className="text-[15px] font-bold text-white leading-snug">
              freeCodeCamp presenta MEJOR nivel de usabilidad general
            </div>
            <div className="text-[12px] text-blue-100 mt-0.5">
              Eficiencia · Minimalismo · Sin barreras de pago · Menor carga cognitiva
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-blue-50 border border-blue-200 px-5 py-3 flex items-center gap-3">
          <AlertTriangle size={16} className="flex-shrink-0 text-blue-600" />
          <div className="text-[12px] text-blue-800">
            <span className="font-semibold">Ambas plataformas</span> comparten una debilidad crítica: ausencia de indicadores de estado "Inscrito" en el catálogo
          </div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
        <SectionHeader title="Scorecard comparativo" open={openScore} onToggle={() => setOpenScore((v) => !v)} />
        {openScore && (
          <div className="p-4 grid grid-cols-1 xl:grid-cols-2 gap-4">
            {platforms.map((p) => (
              <div key={p.name} className={`bg-white rounded-2xl border-2 ${p.borderColor} shadow-sm overflow-hidden`}>
                <div className={`px-4 py-2.5 border-b border-gray-100 ${p.headerBg}`}>
                  <span className={`text-[14px] font-bold ${p.nameColor}`}>{p.name}</span>
                </div>
                <div className="p-4 flex flex-col gap-4">
                  <div>
                    <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">WAVE Results</div>
                    <div className="flex flex-col gap-1.5">
                      {p.wave.map((m) => (
                        <div key={m.label} className="flex items-center justify-between text-[12px]">
                          <span className="text-gray-500">{m.label}</span>
                          <span className={`font-medium ${m.good ? "text-blue-700" : "text-red-500"}`}>{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Lighthouse (estimado)</div>
                    <div className="flex flex-col gap-1.5">
                      {p.lighthouse.map((m) => (
                        <div key={m.label} className="flex items-center justify-between text-[12px]">
                          <span className="text-gray-500">{m.label}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                              <div
                                className={m.good ? "h-full rounded-full bg-blue-600" : "h-full rounded-full bg-red-400"}
                                style={{ width: `${m.barValue ?? 0}%` }}
                              />
                            </div>
                            <span className={`font-medium w-14 text-right ${m.good ? "text-blue-700" : "text-red-500"}`}>
                              {m.value}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Usabilidad general</div>
                      <StarRating rating={p.rating} max={p.maxRating} />
                      <div className="text-[11px] text-gray-400 mt-0.5">{p.ratingLabel}</div>
                    </div>
                    <div className="text-right max-w-[140px]">
                      <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Falla en</div>
                      <div className="text-[11px] text-red-500 leading-snug">{p.failsAt}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
        <SectionHeader title="Tabla comparativa por dimensión" open={openTable} onToggle={() => setOpenTable((v) => !v)} />
        {openTable && (
          <div className="overflow-x-auto soft-scrollbar max-h-[460px]">
            <table className="w-full text-[12px]">
              <thead className="sticky top-0 z-10">
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide w-1/4">Dimensión</th>
                  <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-blue-800 uppercase tracking-wide w-[38%]">freeCodeCamp</th>
                  <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-blue-700 uppercase tracking-wide w-[38%]">Coursera</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i} className={`border-b border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/40"}`}>
                    <td className="px-4 py-3 text-gray-700 font-medium text-[12px]">{row.dimension}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-1.5">
                        {row.fcc.good ? <CheckCircle2 size={13} className="text-blue-600 flex-shrink-0 mt-0.5" /> : <XCircle size={13} className="text-red-400 flex-shrink-0 mt-0.5" />}
                        <span className={row.fcc.good ? "text-gray-700" : "text-red-500"}>{row.fcc.text}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-1.5">
                        {row.cou.good ? <CheckCircle2 size={13} className="text-blue-600 flex-shrink-0 mt-0.5" /> : <XCircle size={13} className="text-red-400 flex-shrink-0 mt-0.5" />}
                        <span className={row.cou.good ? "text-gray-700" : "text-red-500"}>{row.cou.text}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
        <SectionHeader title="Matriz de prioridades" open={openMatrix} onToggle={() => setOpenMatrix((v) => !v)} />
        {openMatrix && (
          <div className="p-4">
            <PriorityMatrix />
          </div>
        )}
      </div>

      <div className="border border-blue-200 rounded-2xl overflow-hidden bg-blue-50/60">
        <SectionHeader title="Conclusión narrativa" open={openNarrative} onToggle={() => setOpenNarrative((v) => !v)} />
        {openNarrative && (
          <div className="p-5">
            <div className="text-[13px] text-gray-700 leading-relaxed space-y-3">
              <p>
                Con base en la inspección heurística y validación con WAVE, <span className="font-semibold text-gray-900">freeCodeCamp supera a Coursera</span> en eficiencia,
                accesibilidad y reducción de barreras de acceso. Su diseño minimalista permite alcanzar el contenido con menos pasos y menor carga cognitiva.
              </p>
              <p>
                <span className="font-semibold text-red-600">Coursera requiere mejoras urgentes:</span> corregir 11
                alertas WAVE (contraste WCAG 4.5:1), eliminar la barrera de tarjeta de crédito para auditoría
                gratuita y añadir mensajes de error descriptivos por campo.
              </p>
              <p>
                <span className="font-semibold text-gray-900">Debilidad compartida:</span> ambas plataformas carecen
                de indicadores de estado "Inscrito" en el catálogo, afectando la heurística #1 de Nielsen
                (Visibilidad del estado del sistema).
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-blue-200 flex items-center gap-2">
              <Info size={11} className="text-blue-500 flex-shrink-0" />
              <span className="text-[10px] text-blue-700">
                Evaluado con WAVE · Objetivo Lighthouse Accesibilidad ≥ 90 · WCAG 2.1 Nivel AA
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}