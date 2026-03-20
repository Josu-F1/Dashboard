import { Trophy, AlertTriangle, CheckCircle2, XCircle, Info, Star } from "lucide-react";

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
    nameColor: "text-blue-900",
    wave: [
      { label: "Errores",  value: 0, good: true },
      { label: "Alertas",  value: "1  (label ausente campo código)", good: true },
      { label: "Features", value: "✓ Correctas", good: true },
    ],
    lighthouse: [
      { label: "Accesibilidad",   value: "~85/100", good: true,  barValue: 85 },
      { label: "Best Practices",  value: "~90/100", good: true,  barValue: 90 },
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
      { label: "Errores",  value: "2  (labels ausentes)", good: false },
      { label: "Alertas",  value: "11 (contraste insuficiente)", good: false },
      { label: "Features", value: "✗ Parcial", good: false },
    ],
    lighthouse: [
      { label: "Accesibilidad",  value: "~62/100", good: false, barValue: 62 },
      { label: "Best Practices", value: "~70/100", good: false, barValue: 70 },
    ],
    rating: 2.5,
    maxRating: 5,
    ratingLabel: "2.5/5",
    failsAt: "Accesibilidad, flujo de pago, feedback",
  },
];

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
              filled ? "text-blue-500 fill-blue-500"
              : half   ? "text-blue-300 fill-blue-100"
              :           "text-gray-200"
            }
          />
        );
      })}
    </div>
  );
}

const comparisonRows = [
  { dimension: "Eficiencia en búsqueda",    fcc: { text: "Dropdown directo, 0 clics extra",  good: true  }, cou: { text: "+2 clics, página intermedia",              good: false } },
  { dimension: "Prevención de errores",     fcc: { text: "Placeholder descriptivo",          good: true  }, cou: { text: "Placeholder genérico, falsa expectativa",  good: false } },
  { dimension: "Claridad del formulario",   fcc: { text: "Funcional, 1 alerta WAVE",         good: true  }, cou: { text: "Labels ausentes, 3 intentos necesarios",   good: false } },
  { dimension: "Accesibilidad WAVE",        fcc: { text: "1 alerta · fácil corrección",      good: true  }, cou: { text: "11 alertas · incumple WCAG AA",            good: false } },
  { dimension: "Proceso de inscripción",    fcc: { text: "1 clic, sin barreras de pago",     good: true  }, cou: { text: "Tarjeta obligatoria, flujo bloqueante",     good: false } },
  { dimension: "Retroalimentación",         fcc: { text: "Inscripción silenciosa",            good: false }, cou: { text: "Sin confirmación clara",                   good: false } },
  { dimension: "Visibilidad del estado",    fcc: { text: "Sin badge \"Inscrito\"",            good: false }, cou: { text: "Sin badge \"Inscrito\"",                   good: false } },
  { dimension: "Carga cognitiva",           fcc: { text: "Minimalista, directa",             good: true  }, cou: { text: "Densa, puede abrumar",                     good: false } },
];

interface MatrixDot {
  label: string;
  x: number;
  y: number;
  zone: "do-first" | "plan" | "fill";
  platform: string;
}

const matrixDots: MatrixDot[] = [
  { label: "Cambiar placeholder buscador", x: 15, y: 82, zone: "do-first", platform: "COU" },
  { label: "Agregar label campo código",   x: 25, y: 76, zone: "do-first", platform: "fCC" },
  { label: "Toast confirmación fCC",       x: 32, y: 70, zone: "do-first", platform: "fCC" },
  { label: "Mejorar contraste textos",     x: 22, y: 32, zone: "fill",     platform: "COU" },
  { label: "Eliminar tarjeta obligatoria", x: 72, y: 88, zone: "plan",     platform: "COU" },
  { label: "Enriquecer dropdown",          x: 78, y: 80, zone: "plan",     platform: "COU" },
  { label: "Badge \"Inscrito\" catálogo",  x: 63, y: 74, zone: "plan",     platform: "Both" },
];

const zoneColors: Record<string, string> = {
  "do-first": "#2563EB",
  "plan":     "#1E40AF",
  "fill":     "#94A3B8",
};

function PriorityMatrix() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
      <h3 className="text-[14px] font-semibold text-gray-800 mb-4">Matriz de Prioridades · Impacto vs. Esfuerzo</h3>
      <div className="relative" style={{ height: 320 }}>
        {/* Quadrant backgrounds */}
        <div
          className="absolute grid grid-cols-2 grid-rows-2 rounded overflow-hidden"
          style={{ top: 0, left: 32, right: 0, bottom: 24 }}
        >
          <div className="bg-blue-50 border border-blue-100 flex items-start justify-end p-2">
            <span className="text-[10px] font-semibold text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded">⚡ Do First</span>
          </div>
          <div className="bg-slate-50 border border-slate-100 flex items-start justify-start p-2">
            <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">Planificar</span>
          </div>
          <div className="bg-gray-50 border border-gray-100 flex items-end justify-end p-2">
            <span className="text-[10px] font-semibold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">Fill-in</span>
          </div>
          <div className="bg-red-50/60 border border-red-100 flex items-end justify-start p-2">
            <span className="text-[10px] font-semibold text-red-300 bg-red-50 px-1.5 py-0.5 rounded">Reconsiderar</span>
          </div>
        </div>

        {/* Y axis */}
        <div className="absolute left-0 top-0 bottom-6 flex items-center justify-center" style={{ width: 28 }}>
          <span
            className="text-[9px] text-gray-400 font-semibold tracking-widest uppercase"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Impacto en usabilidad
          </span>
        </div>

        {/* X axis */}
        <div className="absolute bottom-0 left-8 right-0 flex items-center justify-center" style={{ height: 20 }}>
          <span className="text-[9px] text-gray-400 font-semibold tracking-widest uppercase">
            Esfuerzo de implementación →
          </span>
        </div>

        {/* Dots */}
        <svg
          className="absolute"
          style={{ left: 32, top: 0, right: 0, bottom: 24, width: "calc(100% - 32px)", height: "calc(100% - 24px)" }}
        >
          {matrixDots.map((dot, i) => {
            const cx = `${dot.x}%`;
            const cy = `${100 - dot.y}%`;
            const color = zoneColors[dot.zone];
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r={7} fill={color} fillOpacity={0.85} stroke="white" strokeWidth={1.5} />
                <foreignObject x={`${dot.x + 2.5}%`} y={`${100 - dot.y - 8}%`} width="130" height="44">
                  <div style={{
                    fontSize: 9,
                    color: "#374151",
                    background: "rgba(255,255,255,0.92)",
                    borderRadius: 3,
                    padding: "2px 5px",
                    whiteSpace: "nowrap",
                    border: "1px solid #e5e7eb",
                    lineHeight: 1.5,
                  }}>
                    {dot.label}
                    <span style={{ display: "block", color, fontWeight: 600 }}>{dot.platform}</span>
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex gap-5 mt-2 flex-wrap">
        {[
          { color: "#2563EB", label: "Alto impacto + Bajo esfuerzo (Do First)" },
          { color: "#1E40AF", label: "Alto impacto + Alto esfuerzo (Planificar)" },
          { color: "#94A3B8", label: "Bajo impacto + Bajo esfuerzo (Fill-in)" },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
            <span className="text-[10px] text-gray-400">{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Tab3Conclusion() {
  return (
    <div className="flex flex-col gap-5">
      {/* Verdict banners */}
      <div className="flex flex-col gap-2">
        <div className="rounded-lg px-5 py-4 flex items-center gap-4" style={{ background: "#1E3A8A" }}>
          <Trophy size={26} className="flex-shrink-0 text-blue-200" />
          <div>
            <div className="text-[15px] font-bold text-white leading-snug">
              freeCodeCamp presenta MEJOR nivel de usabilidad general
            </div>
            <div className="text-[12px] text-blue-200 mt-0.5">
              Eficiencia · Minimalismo · Sin barreras de pago · Menor carga cognitiva
            </div>
          </div>
        </div>
        <div className="rounded-lg bg-slate-100 border border-slate-200 px-5 py-3 flex items-center gap-3">
          <AlertTriangle size={16} className="flex-shrink-0 text-slate-500" />
          <div className="text-[12px] text-slate-600">
            <span className="font-semibold text-slate-800">Ambas plataformas</span> comparten una debilidad crítica: ausencia de indicadores de estado "Inscrito" en el catálogo
          </div>
        </div>
      </div>

      {/* Scorecard comparativo */}
      <div className="grid grid-cols-2 gap-4">
        {platforms.map((p) => (
          <div key={p.name} className={`bg-white rounded-lg border-2 ${p.borderColor} shadow-sm overflow-hidden`}>
            <div className={`px-4 py-2.5 border-b border-gray-100 ${p.headerBg}`}>
              <span className={`text-[14px] font-bold ${p.nameColor}`}>{p.name}</span>
            </div>
            <div className="p-4 flex flex-col gap-4">
              {/* WAVE */}
              <div>
                <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">WAVE Results</div>
                <div className="flex flex-col gap-1.5">
                  {p.wave.map((m) => (
                    <div key={m.label} className="flex items-center justify-between text-[12px]">
                      <span className="text-gray-500">{m.label}</span>
                      <span className={`font-medium ${m.good ? "text-blue-600" : "text-red-500"}`}>{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lighthouse */}
              <div>
                <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Lighthouse (estimado)</div>
                <div className="flex flex-col gap-1.5">
                  {p.lighthouse.map((m) => (
                    <div key={m.label} className="flex items-center justify-between text-[12px]">
                      <span className="text-gray-500">{m.label}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                          <div
                            className={m.good ? "h-full rounded-full bg-blue-500" : "h-full rounded-full bg-red-400"}
                            style={{ width: `${m.barValue ?? 0}%` }}
                          />
                        </div>
                        <span className={`font-medium w-14 text-right ${m.good ? "text-blue-600" : "text-red-500"}`}>
                          {m.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rating */}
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

      {/* Comparison table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-100">
          <h3 className="text-[14px] font-semibold text-gray-800">Tabla comparativa por dimensión</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide w-1/4">Dimensión</th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-blue-900 uppercase tracking-wide w-[38%]">
                  freeCodeCamp
                </th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-blue-600 uppercase tracking-wide w-[38%]">
                  Coursera
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr key={i} className={`border-b border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/40"}`}>
                  <td className="px-4 py-3 text-gray-700 font-medium text-[12px]">{row.dimension}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-start gap-1.5">
                      {row.fcc.good
                        ? <CheckCircle2 size={13} className="text-blue-400 flex-shrink-0 mt-0.5" />
                        : <XCircle     size={13} className="text-red-400 flex-shrink-0 mt-0.5" />
                      }
                      <span className={row.fcc.good ? "text-gray-700" : "text-red-500"}>{row.fcc.text}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-start gap-1.5">
                      {row.cou.good
                        ? <CheckCircle2 size={13} className="text-blue-400 flex-shrink-0 mt-0.5" />
                        : <XCircle     size={13} className="text-red-400 flex-shrink-0 mt-0.5" />
                      }
                      <span className={row.cou.good ? "text-gray-700" : "text-red-500"}>{row.cou.text}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Priority Matrix */}
      <PriorityMatrix />

      {/* Narrative conclusion */}
      <div className="rounded-lg border border-blue-100 bg-blue-50/40 p-5">
        <div className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider mb-3">Conclusión narrativa</div>
        <div className="text-[13px] text-gray-700 leading-relaxed space-y-3">
          <p>
            Con base en la inspección heurística y validación con WAVE,{" "}
            <span className="font-semibold text-gray-900">freeCodeCamp supera a Coursera</span> en eficiencia,
            accesibilidad y reducción de barreras de acceso. Su diseño minimalista permite alcanzar el contenido
            con menos pasos y menor carga cognitiva.
          </p>
          <p>
            <span className="font-semibold text-red-600">Coursera requiere mejoras urgentes:</span> corregir 11
            alertas WAVE (contraste WCAG 4.5:1), eliminar la barrera de tarjeta de crédito para auditoría
            gratuita, y añadir mensajes de error descriptivos por campo.
          </p>
          <p>
            <span className="font-semibold text-gray-900">Debilidad compartida:</span> ambas plataformas carecen
            de indicadores de estado "Inscrito" en el catálogo, afectando la heurística #1 de Nielsen
            (Visibilidad del estado del sistema).
          </p>
        </div>
        <div className="mt-4 pt-3 border-t border-blue-100 flex items-center gap-2">
          <Info size={11} className="text-blue-400 flex-shrink-0" />
          <span className="text-[10px] text-blue-500">
            Evaluado con WAVE · Objetivo Lighthouse Accesibilidad ≥ 90 · WCAG 2.1 Nivel AA
          </span>
        </div>
      </div>
    </div>
  );
}
