import { AlertCircle, AlertTriangle, ArrowRight, Tag } from "lucide-react";

type Priority = "Alta" | "Media";
type Platform = "freeCodeCamp" | "Coursera" | "Ambas";

interface SolutionCard {
  id: string;
  platform: Platform;
  priority: Priority;
  title: string;
  task: string;
  tool: string;
  problem: string;
  solutions: string[];
  criteria: string;
}

const cards: SolutionCard[] = [
  {
    id: "FCC-1",
    platform: "freeCodeCamp",
    priority: "Media",
    title: "Etiqueta ausente en campo de código",
    task: "T2",
    tool: "WAVE",
    problem: "Campo de verificación sin label visible. Afecta lectores de pantalla.",
    solutions: [
      "Agregar <label> permanente: \"Código de verificación\" sobre el campo",
      "Mejorar jerarquía visual entre campos del formulario",
      "Validar con WAVE: 0 errores de label ausente",
    ],
    criteria: "WCAG 1.3.1 · Heurística #6 Reconocimiento",
  },
  {
    id: "FCC-2",
    platform: "freeCodeCamp",
    priority: "Media",
    title: "Inscripción silenciosa sin confirmación",
    task: "T3",
    tool: "WAVE",
    problem: "\"Start learning\" redirige sin Toast. Usuario no sabe si quedó inscrito.",
    solutions: [
      "Implementar notificación Toast: \"Inscripción completada correctamente\"",
      "Cambiar estado visual del botón tras inscripción (color + texto)",
      "Añadir badge \"En curso\" en tarjeta del catálogo",
    ],
    criteria: "Heurística #1 Visibilidad del estado · WCAG 4.1.3",
  },
  {
    id: "COU-1",
    platform: "Coursera",
    priority: "Alta",
    title: "Placeholder ambiguo en buscador",
    task: "T1",
    tool: "WAVE",
    problem: "\"¿Qué deseas aprender?\" no informa los formatos disponibles.",
    solutions: [
      "Cambiar a: \"Buscar cursos, certificados y proyectos\"",
      "Documentar catálogo disponible en microcopy del campo",
      "Lighthouse: mejorar accesibilidad label del input de búsqueda",
    ],
    criteria: "Heurística #5 Prevención de errores · #6 Reconocimiento",
  },
  {
    id: "COU-2",
    platform: "Coursera",
    priority: "Alta",
    title: "Autocompletado no enlaza a contenido",
    task: "T1",
    tool: "WAVE",
    problem: "Dropdown sugiere términos, no resultados. +2 clics extra.",
    solutions: [
      "Enriquecer dropdown con top 3 cursos más relevantes",
      "Añadir miniaturas + título + duración en cada sugerencia",
      "Eliminar página de resultados intermedia para búsquedas directas",
    ],
    criteria: "Heurística #7 Eficiencia · #1 Visibilidad del estado",
  },
  {
    id: "COU-3",
    platform: "Coursera",
    priority: "Alta",
    title: "Campos sin labels permanentes",
    task: "T2",
    tool: "WAVE",
    problem: "Labels desaparecen al escribir. Afecta comprensión y accesibilidad cognitiva.",
    solutions: [
      "Implementar floating labels o labels fijas encima de cada campo",
      "WAVE target: 0 alertas de \"Missing form label\"",
      "Lighthouse Accessibility score target: ≥ 90",
    ],
    criteria: "WCAG 1.3.1 · Heurística #6 Reconocimiento",
  },
  {
    id: "COU-4",
    platform: "Coursera",
    priority: "Alta",
    title: "Mensajes de error genéricos",
    task: "T2",
    tool: "WAVE",
    problem: "Errores no dicen qué campo falló ni cómo corregirlo.",
    solutions: [
      "Mensaje por campo: \"La contraseña debe tener mín. 8 caracteres y un número\"",
      "Mostrar requisitos inline antes del envío",
      "Resaltar campo con error en rojo + ícono de alerta",
    ],
    criteria: "Heurística #9 Recuperarse de errores · WCAG 3.3.1",
  },
  {
    id: "COU-5",
    platform: "Coursera",
    priority: "Alta",
    title: "Tarjeta de crédito obligatoria para auditoría",
    task: "T3",
    tool: "WAVE",
    problem: "Barrera infranqueable para acceder a cursos gratuitos.",
    solutions: [
      "Permitir \"Auditar gratis\" sin solicitar datos de pago",
      "Destacar opción gratuita con igual jerarquía visual que planes de pago",
      "Rediseñar flujo: botón \"Auditar\" en primer nivel, no oculto",
    ],
    criteria: "Heurística #4 Consistencia · #10 Ayuda y documentación",
  },
  {
    id: "COU-6",
    platform: "Coursera",
    priority: "Alta",
    title: "11 alertas de contraste (WAVE)",
    task: "T3",
    tool: "WAVE + Lighthouse",
    problem: "Textos legales y etiquetas con contraste insuficiente. Incumple WCAG AA.",
    solutions: [
      "Cambiar grises claros (#9E9E9E) por texto oscuro (#3D3D3D o más)",
      "Target: ratio de contraste ≥ 4.5:1 para texto normal (WCAG 1.4.3)",
      "WAVE target: 0 alertas · Lighthouse Accessibility: ≥ 90",
    ],
    criteria: "WCAG 1.4.3 Contraste Mínimo · Nivel AA",
  },
];

const sharedCard: SolutionCard = {
  id: "SHARED",
  platform: "Ambas",
  priority: "Alta",
  title: "Sin indicador \"Inscrito\" en catálogo — Ambas plataformas",
  task: "T4",
  tool: "WAVE",
  problem: "Usuario no puede diferenciar cursos inscritos de explorados sin abrirlos uno a uno.",
  solutions: [
    "Añadir badge \"Inscrito\" o \"En progreso\" en miniatura del curso",
    "3 estados visuales: No iniciado / En progreso / Completado",
    "Icono + tono diferenciado por estado en la tarjeta del catálogo",
  ],
  criteria: "Heurística #1 Visibilidad del estado del sistema · WCAG 1.3.3",
};

function CardComponent({ card }: { card: SolutionCard }) {
  const isAlta = card.priority === "Alta";

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col animate-rise">
      <div className={`h-1.5 w-full ${isAlta ? "bg-gradient-to-r from-red-500 to-red-400" : "bg-gradient-to-r from-amber-500 to-amber-400"}`} />

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
              <span className="text-[10px] font-mono text-gray-300 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">{card.id}</span>
              <span className="text-[10px] font-medium bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200">{card.task}</span>
              <span className="text-[10px] font-medium bg-slate-50 text-slate-500 px-1.5 py-0.5 rounded border border-slate-100">{card.tool}</span>
            </div>
            <h3 className="text-[13px] font-semibold text-gray-900 leading-tight">{card.title}</h3>
          </div>
          <span className={`flex-shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold ${
            isAlta
              ? "bg-red-50 text-red-600 border border-red-200"
              : "bg-amber-50 text-amber-700 border border-amber-200"
          }`}>
            {isAlta ? <AlertCircle size={9} /> : <AlertTriangle size={9} />}
            {card.priority}
          </span>
        </div>

        <p className="text-[12px] italic text-slate-500 border-l-2 border-slate-200 pl-2 leading-snug">{card.problem}</p>

        <div className="flex flex-col gap-1.5">
          {card.solutions.map((sol, i) => (
            <div key={i} className="flex items-start gap-2 text-[12px] text-gray-700">
              <ArrowRight size={11} className="text-blue-500 flex-shrink-0 mt-0.5" />
              <span>{sol}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-2 border-t border-slate-100 flex items-center gap-1.5">
          <Tag size={10} className="text-gray-300 flex-shrink-0" />
          <span className="text-[10px] text-gray-400">{card.criteria}</span>
        </div>
      </div>
    </div>
  );
}

interface Tab2Props {
  platformFilter: string;
  severityFilter: string;
}

export function Tab2Soluciones({ platformFilter, severityFilter }: Tab2Props) {
  const fccCards = cards.filter((c) => c.platform === "freeCodeCamp");
  const courCards = cards.filter((c) => c.platform === "Coursera");

  const filterCard = (card: SolutionCard) => {
    const matchPlatform =
      platformFilter === "all" ||
      (platformFilter === "freeCodeCamp" && (card.platform === "freeCodeCamp" || card.platform === "Ambas")) ||
      (platformFilter === "Coursera" && (card.platform === "Coursera" || card.platform === "Ambas"));
    const matchSeverity = severityFilter === "all" || card.priority === severityFilter;
    return matchPlatform && matchSeverity;
  };

  const filteredFcc = fccCards.filter(filterCard);
  const filteredCour = courCards.filter(filterCard);
  const showShared = filterCard(sharedCard);

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-r from-white via-slate-50 to-amber-50 px-5 py-4 animate-rise">
        <h2 className="text-[19px] font-semibold text-slate-900 leading-tight">Plan de soluciones priorizado</h2>
        <p className="text-[13px] text-slate-600 mt-1">
          Cada tarjeta resume problema, propuesta de mejora y criterio heurístico/WCAG para implementación directa.
        </p>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#0A0A23]/10 bg-[#0A0A23]/5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#0A0A23]" />
          <span className="text-[13px] font-semibold text-[#0A0A23]">freeCodeCamp</span>
          <span className="ml-auto text-[11px] text-[#0A0A23] bg-[#99C9FF]/30 px-1.5 py-0.5 rounded">{filteredFcc.length} soluciones</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-orange-200 bg-orange-50/80">
          <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
          <span className="text-[13px] font-semibold text-orange-700">Coursera</span>
          <span className="ml-auto text-[11px] text-orange-700 bg-orange-100 px-1.5 py-0.5 rounded">{filteredCour.length} soluciones</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
        <div className="flex flex-col gap-4">
          {filteredFcc.length > 0
            ? filteredFcc.map((card) => <CardComponent key={card.id} card={card} />)
            : (
              <div className="bg-gray-50 border border-dashed border-gray-200 rounded-lg p-6 text-center text-[12px] text-gray-300">
                Sin resultados para el filtro seleccionado.
              </div>
            )}
        </div>

        <div className="flex flex-col gap-4">
          {filteredCour.length > 0
            ? filteredCour.map((card) => <CardComponent key={card.id} card={card} />)
            : (
              <div className="bg-gray-50 border border-dashed border-gray-200 rounded-lg p-6 text-center text-[12px] text-gray-300">
                Sin resultados para el filtro seleccionado.
              </div>
            )}
        </div>
      </div>

      {showShared && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-3">
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-slate-200 bg-white mb-3">
            <div className="w-2 h-2 rounded-full bg-gray-400" />
            <span className="text-[13px] font-semibold text-gray-600">Problema compartido — Ambas plataformas</span>
          </div>
          <CardComponent card={sharedCard} />
        </div>
      )}
    </div>
  );
}