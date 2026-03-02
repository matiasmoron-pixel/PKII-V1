import { useState } from "react";

// Tipos básicos para evitar errores de TypeScript
type AnyData = any;

const C = {
  bg: "#0b0f14", card: "#131a24", card2: "#182030", accent: "#00e6b8",
  accentDim: "#00e6b822", warn: "#f5a623", warnDim: "#f5a62322",
  red: "#ef4444", redDim: "#ef444422", blue: "#38bdf8", blueDim: "#38bdf822",
  purple: "#a78bfa", purpleDim: "#a78bfa22", green: "#4ade80", greenDim: "#4ade8022",
  pink: "#f472b6", pinkDim: "#f472b622", orange: "#fb923c",
  text: "#e2e8f0", dim: "#64748b", border: "#1e293b", bg2: "#0f172a",
};
const TC = 1440;
const CUOTA = 80000;
const F = CUOTA / TC;
const CAP = 11667;
const SCOM = 3500000;

const pillarData: AnyData = {
  avicola: {
    name: "Avícola", icon: "🥚", color: C.accent,
    contexto: `Argentina es el mayor consumidor de huevos per cápita del mundo con 398 huevos por persona por año. El parque productivo alcanzó 62,7 millones de gallinas ponedoras en 2025, creciendo 6,5% interanual, y el 84% ya opera con sistemas modernos. La producción superó los 19.000 millones de huevos anuales.

En packaging, esto se traduce en un mínimo de 630 millones de maples de 30 unidades por año solo para la producción base. Buenos Aires concentra el 40% y Entre Ríos el 25% del parque productivo — entre las dos zonas tenemos el 65% del mercado accesible por ruta comercial.

Hay una oportunidad diferencial concreta: CAPIA está impulsando activamente el formato de 60 huevos. El 57% de los consumidores manifestó interés en este formato. Hoy ningún fabricante lo tiene en producción estándar. Si lo desarrollamos primero, tenemos un argumento comercial que ni Celulosa Moldeada ni Sanovo pueden ofrecer.

La coyuntura es dura: la rentabilidad del productor cayó fuerte — el precio del maple bajó un 60% desde mayo 2025 mientras los costos subieron un 40%. El 2026 se perfila complicado según CAPIA. Hay contrabando de 550.000 huevos por día entrando desde Brasil, Bolivia y Paraguay, lo que presiona todo el sistema. Para nosotros esto significa presión máxima sobre precios de packaging. Tenemos que ser competitivos en precio y al mismo tiempo ofrecer diferenciación real: el maple de 60, presencia en jornadas CAPIA, y servicio que los grandes no dan por escala.

Los competidores son tres: Celulosa Moldeada SA con ~40% de share desde Santa Fe (desde 1955, más de 200 productos), Sanovo Greenpack en Alto Valle operando con tecnología danesa, y MolEze en Ezeiza cubriendo el GBA. El mercado tiene demanda insatisfecha en picos estacionales — ahí está la entrada.`,
    productos: [
      { nombre: "Maple 30 N1", uds: 1500000, stx: 0.00158, costoU: 0.00158*F, precio: 0.15, molde: 0, nota: "Molde existente. Penetración difícil por precio" },
      { nombre: "Maple 30 N2", uds: 1200000, stx: 0.00158, costoU: 0.00158*F, precio: 0.15, molde: 28000, nota: "4 moldes × USD 7K. Prioridad si el mercado migra a N2" },
      { nombre: "Estuche 12 huevos", uds: 400000, stx: 0.00126, costoU: 0.00126*F, precio: 0.15, molde: 12000, nota: "4 moldes mínimo para producción constante. Requiere hot press" },
      { nombre: "Maple 60 (Q4)", uds: 150000, stx: 0.002, costoU: 0.002*F, precio: 0.20, molde: 18000, nota: "Diferencial — nadie lo produce. CAPIA lo impulsa activamente" },
    ],
    totalMolde: 58000,
    executor: "Comercial avícola nuevo (dedicado) + Matías supervisión",
    gantt: [
      { task: "Contratación comercial avícola", start: 3, end: 4, owner: "Matías/RRHH", color: C.warn },
      { task: "Compra moldes N2 (4 uds)", start: 3, end: 3, owner: "Matías", color: C.accent },
      { task: "Lead time moldes China", start: 3, end: 5, owner: "Proveedor", color: C.dim },
      { task: "Validación N1 vs N2 en mercado", start: 4, end: 5, owner: "Comercial nuevo", color: C.blue },
      { task: "Presentación CAPIA (jornada sectorial)", start: 4, end: 4, owner: "Matías", color: C.purple },
      { task: "Llegada moldes + setup", start: 6, end: 6, owner: "Planta", color: C.accent },
      { task: "Ramp-up: 300K maples/mes", start: 7, end: 8, owner: "Comercial + Planta", color: C.green },
      { task: "Ramp-up: 500K maples/mes", start: 9, end: 10, owner: "Comercial + Planta", color: C.green },
      { task: "Cruising: 700K maples/mes", start: 11, end: 12, owner: "Comercial + Planta", color: C.green },
      { task: "Desarrollo molde Maple 60", start: 7, end: 9, owner: "Diseñador industrial", color: C.orange },
    ],
  },
  frutas: {
    name: "Frutas & Agro", icon: "🫐", color: C.blue,
    contexto: `El Reglamento (UE) 2025/40 sobre envases y residuos de envases está cambiando las reglas para los exportadores argentinos de frutas. A partir de 2030, todo packaging tiene que ser reciclable de forma económicamente viable — no alcanza con que técnicamente se pueda reciclar, tiene que ser rentable hacerlo. Los clamshells plásticos PET para berries están en la mira directa: UK y varios países de la UE ya están prohibiendo envases plásticos de un solo uso para frutas frescas.

Argentina produce más de 20.000 toneladas de arándanos por año, con el 90% destinado a exportación. La cosecha va de octubre a enero, lo que nos define una ventana de compra de packaging con deadline en septiembre si queremos estar produciendo a tiempo. Tucumán, Entre Ríos y Buenos Aires son las zonas de concentración.

La cesta de arándanos es un producto donde el costo productivo con el STX estimado hoy (USD 0.22/ud) supera el rango de precios de referencia actual (USD 0.05-0.15). Esto la pone en negativo a precios de mercado doméstico. Pero hay dos lecturas: primero, las cestas de pulpa para exportación premium suelen ubicarse en rangos más altos (USD 0.35-0.50) por el valor que agrega el compliance regulatorio. Y segundo, hay que recalcular con los ritmos productivos reales de la PK II una vez operativa — el STX puede mejorar. En cualquier caso, incluso si el margen fuera negativo, la contribución marginal es positiva: es mejor producir absorbiendo costo fijo de máquina que tener horas ociosas.

Almácigos tiene una ecuación más clara: costo USD 0.078 contra un rango de precio de USD 0.05-0.15. A precio medio-alto (arriba de 0.10) el margen es positivo y el producto es simple. Argentina tiene más de 500.000 hectáreas de horticultura bajo manejo. El mercado de almácigos es masivo en viveros, agronomías y cooperativas, con estacionalidad fuerte donde primavera es el pico de demanda.`,
    productos: [
      { nombre: "Cesta arándanos export", uds: 200000, stx: 0.004, costoU: 0.004*F, precio: 0.40, molde: 14000, nota: "Costo supera precio doméstico. Apuntar a export premium (USD 0.35-0.50). Recalcular con PK II operativa", alert: true },
      { nombre: "Almácigos (viveros)", uds: 350000, stx: 0.0014, costoU: 0.0014*F, precio: 0.10, molde: 8000, nota: "Validado. Varios tipos de geometrías a explorar con Belén" },
    ],
    totalMolde: 22000,
    executor: "Matías (arándanos export) + Belén (almácigos — proyecto formativo)",
    gantt: [
      { task: "Belén: investigación tipos almácigos", start: 3, end: 4, owner: "Belén", color: C.blue },
      { task: "Contactar 5 exportadores arándanos", start: 4, end: 5, owner: "Matías", color: C.accent },
      { task: "Validación INTA almácigos", start: 4, end: 5, owner: "Belén + INTA", color: C.purple },
      { task: "Compra molde cesta (si precio valida)", start: 5, end: 5, owner: "Matías", color: C.warn },
      { task: "Compra molde almácigos", start: 5, end: 5, owner: "Matías", color: C.warn },
      { task: "Lead time moldes China", start: 5, end: 8, owner: "Proveedor", color: C.dim },
      { task: "Producción almácigos (primavera)", start: 8, end: 12, owner: "Planta", color: C.green },
      { task: "Producción cestas (temporada oct-ene)", start: 10, end: 12, owner: "Planta", color: C.green },
      { task: "One-pager PPWR para exportadores", start: 4, end: 4, owner: "Matías", color: C.orange },
    ],
  },
  vinos: {
    name: "Vinícola", icon: "🍷", color: C.purple,
    contexto: `El driver de este pilar es regulatorio, no de marketing verde. El Reglamento (UE) 2025/40 sobre envases exige que a partir de 2030 todo packaging sea reciclable de forma económicamente viable. Pero los plazos intermedios ya empezaron: desde agosto de 2026 se prohíben PFAS en contacto alimentario, la EPR queda eco-modulada (el EPS paga más tasa, la pulpa paga menos), y el espacio vacío en packaging queda limitado al 40%.

Las bodegas que exportan a la UE van a necesitar migrar del EPS. No es una cuestión de voluntad ni de imagen corporativa — es compliance obligatorio. La conversación comercial con las bodegas tiene que plantearse desde ahí.

Argentina exportó alrededor de 192 millones de botellas en 2025, un año complicado que fue el más bajo en volumen desde 2004. Aproximadamente el 15% va a la UE — Países Bajos, Alemania, Suecia, Dinamarca, Bélgica — lo que representa unos 29 millones de botellas, o 4,8 millones de cajas de 6. Cada caja necesita un separador interno.

La estrategia de penetración se apoya en 3 vectores simultáneos. Primero, venta directa con viaje a Mendoza visitando Catena, Trapiche, Norton, Zuccardi y Trivento — y en el mismo viaje explorar aceite de oliva premium, que tiene el mismo argumento regulatorio sin costo incremental. Segundo, membresía en Bodegas de Argentina: 250 socios que representan el 90% de la exportación fraccionada, con acceso al programa Red Sustenta Vitis financiado por la UE (€630K) enfocado en sustentabilidad vitivinícola. Tercero, vínculo con COVIAR como organismo público-privado del Plan Estratégico Vitivinícola, para presencia en jornadas sectoriales.

Si capturamos 3 a 5 bodegas exportadoras con volúmenes parciales de inicio, estamos hablando de 100.000 separadores de botella y 40.000 de estiba en el segundo semestre de 2026. El potencial a 12 meses con 5+ bodegas es de 300.000 a 500.000 separadores.`,
    productos: [
      { nombre: "Separador botellas 6-pack", uds: 100000, stx: 0.006, costoU: 0.006*F, precio: 0.694, molde: 16000, nota: "Target: 3-5 bodegas exportadoras. Potencial 300-500K/año" },
      { nombre: "Separador estiba (pallet)", uds: 40000, stx: 0.005, costoU: 0.005*F, precio: 0.45, molde: 10000, nota: "Complementario. Mismo cliente, misma visita comercial" },
    ],
    totalMolde: 26000,
    executor: "Matías directo — relación C-level con bodegas exportadoras",
    gantt: [
      { task: "Preparar dossier PPWR + comparativa EPS", start: 3, end: 4, owner: "Matías", color: C.purple },
      { task: "Evaluar membresía Bodegas de Argentina", start: 4, end: 4, owner: "Matías", color: C.blue },
      { task: "Viaje Mendoza: 4+ bodegas + aceite oliva", start: 5, end: 5, owner: "Matías", color: C.accent },
      { task: "Evaluación resultados viaje", start: 5, end: 6, owner: "Matías", color: C.warn },
      { task: "Compra moldes (si ≥1 carta intención)", start: 7, end: 7, owner: "Matías", color: C.warn },
      { task: "Lead time moldes China", start: 7, end: 9, owner: "Proveedor", color: C.dim },
      { task: "Primeras muestras a bodegas", start: 10, end: 10, owner: "Planta + Matías", color: C.green },
      { task: "Pedidos regulares Q4", start: 11, end: 12, owner: "Matías", color: C.green },
      { task: "Explorar Expo V&N Buenos Aires", start: 8, end: 8, owner: "Matías", color: C.orange },
    ],
  },
  lb: {
    name: "Línea Blanca", icon: "🧊", color: C.warn,
    contexto: `El sector de línea blanca en Argentina atraviesa una crisis documentada. Whirlpool cerró su planta de Buenos Aires. Las importaciones de lavarropas crecieron un 1.432%. La industria opera al 50-60% de capacidad instalada. Mabe fue absorbida, Electrolux tuvo suspensiones.

Esto obliga a reclasificar este pilar: no es el motor de volumen del plan, sino un complemento de margen estratégico con potencial de largo plazo. No vamos a llenar la máquina con línea blanca en 2026, pero sí podemos construir relaciones y validaciones que se conviertan en volumen estable para 2027.

Los fabricantes activos y viables son Escorial (que produjo 181.382 termotanques y 286.116 cocinas en 2022 y se mantiene sólida), GAFA/Patrick, Whirlpool (si sostiene ensamble), y Electrolux.

El argumento de venta tiene dos patas: sustentabilidad y stuffing. La pulpa moldeada permite más unidades por pallet y por contenedor que el EPS, lo que le baja el costo logístico al OEM. Y somos competitivos en precio contra el EPS.

Los productos se venden en sets — cada heladera lleva como mínimo dos piezas (inferior y superior), las cocinas igual. Las 15.000 unidades de heladeras son en realidad 30.000 piezas. El costo del set se calcula por la suma de piezas.

Los ciclos de validación son largos: drop test, vibración, humedad, aprobación de ingeniería. Mínimo 3 a 6 meses desde primer contacto hasta primer pedido en serie. Esto no es para apurados — es para construir una posición sólida.`,
    productos: [
      { nombre: "Almohadilla heladera (set 2p)", uds: 15000, stx: 0.012, costoU: 0.012*F*2, precio: 3.00, molde: 30000, nota: "Whirlpool, Electrolux, GAFA. Piezas × 2", piezasSet: 2 },
      { nombre: "Almohadilla cocina (set 2p)", uds: 10000, stx: 0.011, costoU: 0.011*F*2, precio: 2.25, molde: 37500, nota: "Longvie, Domec, Whirlpool. Piezas × 2", piezasSet: 2 },
      { nombre: "Almohadilla lavarropas (set 2p)", uds: 8000, stx: 0.01, costoU: 0.01*F*2, precio: 2.00, molde: 30000, nota: "Se suma sin esfuerzo comercial si entramos con heladera", piezasSet: 2 },
      { nombre: "Almohadilla termotanque (set 2p)", uds: 15000, stx: 0.008, costoU: 0.008*F*2, precio: 1.15, molde: 30000, nota: "Rheem, Señorial, Peisa — sustitución directa de EPS", piezasSet: 2 },
    ],
    totalMolde: 0,
    executor: "Victoria (apertura vía contactos actuales) + Matías (Whirlpool/Patrick estratégico)",
    gantt: [
      { task: "Contacto Whirlpool/Patrick compras", start: 3, end: 4, owner: "Matías", color: C.warn },
      { task: "Victoria: mapear oportunidades LB", start: 4, end: 5, owner: "Victoria", color: C.blue },
      { task: "Preparar kit muestras + propuesta técnica", start: 4, end: 5, owner: "Diseñador ind.", color: C.accent },
      { task: "Drop test heladera (primer OEM)", start: 5, end: 7, owner: "Planta + Ingeniería", color: C.purple },
      { task: "Contactar Escorial (termotanques+cocinas)", start: 5, end: 6, owner: "Matías", color: C.warn },
      { task: "Iteración diseño post-drop test", start: 7, end: 8, owner: "Diseñador ind.", color: C.orange },
      { task: "Validación serie (si aprueba drop test)", start: 8, end: 10, owner: "Planta + OEM", color: C.green },
      { task: "Primer pedido serie", start: 10, end: 12, owner: "Victoria + Planta", color: C.green },
    ],
  },
  nichos: {
    name: "Nichos & Oportunistas", icon: "🎯", color: C.pink,
    contexto: `Este es el vector oportunista del plan. Son productos que no justifican inversión especulativa en moldes pero que pueden sumarse rápido si aparece un cliente ancla confirmado.

Embalaje FLEX es un concepto de almohadilla modular genérica pensada para e-commerce. El mercado de e-commerce en Argentina sigue creciendo fuerte y la tendencia sustentable en fulfillment es global. Los targets son Mercado Libre, Andreani, OCA. Un solo molde que sirve para múltiples clientes, riesgo bajo. El margen depende del precio que el segmento esté dispuesto a pagar — en rango alto (USD 0.50+) funciona bien, en rango bajo no cierra. Hay que validar willingness-to-pay.

Portavasos para food service y delivery: ya tuvimos conversaciones previas con Alsea, pero el precio no cerraba con la máquina vieja. Con la PK II los costos bajan y hay que reproposar. El costo productivo estimado con el STX actual supera el rango de precios de referencia, pero la lógica de contribución marginal aplica: si hay volumen de cadena, es mejor producir absorbiendo costo fijo de máquina que tener horas ociosas. Además, el precio final con una cadena grande se negocia por volumen comprometido, y la referencia actual puede estar subvaluada. Asumimos un margen mínimo del 10% sobre la base de una negociación razonable.

Bandeja para piedras sanitarias (pets): el mercado pet crece más del 15% anual, con más de 9 millones de hogares con mascotas. Es un producto descartable, lo que significa volumen recurrente. Solo viable en rango alto de precio. Validar con una marca antes de invertir.`,
    productos: [
      { nombre: "Embalaje FLEX e-commerce", uds: 50000, stx: 0.007, costoU: 0.007*F, precio: 0.50, molde: 11500, nota: "Rango de precio USD 0.15-0.60. Viable en rango alto" },
      { nombre: "Portavasos (food service)", uds: 100000, stx: 0.004, costoU: 0.004*F, precio: 0.004*F / 0.9, molde: 16000, nota: "Margen 10% asumido. Reproposar a Alsea con costos PK II" },
      { nombre: "Bandeja piedras (pets)", uds: 50000, stx: 0.006, costoU: 0.006*F, precio: 0.40, molde: 14000, nota: "Mercado pet en expansión. Solo viable en rango alto de precio" },
    ],
    totalMolde: 41500,
    executor: "Belén (portavasos/food, piedras pet) + Diseñador ind. (FLEX prototipo)",
    gantt: [
      { task: "FLEX: prototipo modular", start: 4, end: 6, owner: "Diseñador ind.", color: C.pink },
      { task: "Presentar FLEX a MercadoLibre/Andreani", start: 6, end: 7, owner: "Matías", color: C.accent },
      { task: "Belén: contactar Alsea (portavasos)", start: 5, end: 6, owner: "Belén", color: C.blue },
      { task: "Validar precio portavasos con cadenas", start: 6, end: 7, owner: "Belén", color: C.warn },
      { task: "Contactar marcas piedras sanitarias", start: 5, end: 6, owner: "Belén", color: C.purple },
      { task: "Decisión GO/NO-GO por producto", start: 7, end: 7, owner: "Matías", color: C.red },
      { task: "Compra moldes (solo confirmados)", start: 8, end: 8, owner: "Matías", color: C.warn },
      { task: "Producción (si aprobado)", start: 10, end: 12, owner: "Planta", color: C.green },
    ],
  },
};

function calcPillar(p: AnyData) {
  let totalHrs = 0, totalFact = 0, totalCosto = 0;
  const prods = p.productos.map((pr: AnyData) => {
    const hrsUnit = pr.stx * (pr.piezasSet || 1);
    const hrs = pr.uds * hrsUnit;
    const fact = pr.uds * pr.precio;
    const cost = pr.uds * pr.costoU;
    totalHrs += hrs;
    totalFact += fact;
    totalCosto += cost;
    const margen = fact - cost;
    return { ...pr, hrs, fact, cost, margen, margenPct: fact > 0 ? (margen / fact) * 100 : 0 };
  });
  const margen = totalFact - totalCosto;
  const roiMolde = p.totalMolde > 0 ? margen / p.totalMolde : Infinity;
  const repayMonths = p.totalMolde > 0 && margen > 0 ? p.totalMolde / (margen / 7) : 0;
  return { ...p, prods, totalHrs, totalFact, totalCosto, margen, margenPct: totalFact > 0 ? (margen / totalFact) * 100 : 0, roiMolde, repayMonths };
}

const pillars = ["avicola", "frutas", "vinos", "lb", "nichos"];
const computed: AnyData = {};
pillars.forEach(k => { computed[k] = calcPillar(pillarData[k]); });

const allHrs = pillars.reduce((a, k) => a + computed[k].totalHrs, 0);
const pctTotal = (allHrs / CAP) * 100;
const allMolde = pillars.reduce((a, k) => a + computed[k].totalMolde, 0);
const totalFact = pillars.reduce((a, k) => a + computed[k].totalFact, 0);
const totalMargen = pillars.reduce((a, k) => a + computed[k].margen, 0);
const recursosCom = (SCOM * 7) / TC;

const months = ["", "", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

function Metric({ label, val, sub, color = C.accent, small }: AnyData) {
  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: small ? "10px 12px" : "14px 18px", flex: 1, minWidth: small ? 115 : 145 }}>
      <div style={{ fontSize: 9, color: C.dim, textTransform: "uppercase", letterSpacing: 0.8 }}>{label}</div>
      <div style={{ fontSize: small ? 18 : 24, fontWeight: 800, color, lineHeight: 1.1, marginTop: 2 }}>{val}</div>
      {sub && <div style={{ fontSize: 10, color: C.dim, marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function Bar({ data, maxVal }: AnyData) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {data.map((d: AnyData, i: number) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 85, textAlign: "right", fontSize: 11, color: C.dim, flexShrink: 0 }}>{d.label}</div>
          <div style={{ flex: 1, background: C.card2, borderRadius: 5, height: 24, overflow: "hidden" }}>
            <div style={{ width: `${Math.min((d.value / maxVal) * 100, 100)}%`, height: "100%", background: `linear-gradient(90deg, ${d.color}88, ${d.color})`, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 8 }}>
              {d.value / maxVal > 0.1 && <span style={{ fontSize: 10, fontWeight: 700, color: C.bg }}>{d.tag}</span>}
            </div>
          </div>
          {d.value / maxVal <= 0.1 && <span style={{ fontSize: 10, color: d.color, fontWeight: 600 }}>{d.tag}</span>}
        </div>
      ))}
    </div>
  );
}

function Section({ title, children, alert }: AnyData) {
  return (
    <div style={{ marginBottom: 26 }}>
      <h2 style={{ fontSize: 15, fontWeight: 700, color: alert ? C.red : C.text, marginBottom: 12, paddingBottom: 6, borderBottom: `2px solid ${alert ? C.red : C.accent}33`, display: "flex", alignItems: "center", gap: 8 }}>
        {alert && <span style={{ fontSize: 12, background: C.redDim, color: C.red, padding: "2px 8px", borderRadius: 4, fontWeight: 800 }}>⚠️</span>}
        {title}
      </h2>
      {children}
    </div>
  );
}

function Pill({ color, children }: AnyData) {
  return <span style={{ fontSize: 9, padding: "2px 8px", borderRadius: 5, background: color + "22", color, fontWeight: 700, whiteSpace: "nowrap" }}>{children}</span>;
}

function GanttChart({ tasks }: AnyData) {
  const minM = 3, maxM = 12;
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{ minWidth: 600 }}>
        <div style={{ display: "flex", borderBottom: `1px solid ${C.border}`, paddingBottom: 4, marginBottom: 6 }}>
          <div style={{ width: 200, flexShrink: 0 }} />
          {months.slice(minM, maxM + 1).map((m, i) => (
            <div key={i} style={{ flex: 1, textAlign: "center", fontSize: 10, color: C.dim, fontWeight: 600 }}>{m}</div>
          ))}
        </div>
        {tasks.map((t: AnyData, i: number) => (
          <div key={i} style={{ display: "flex", alignItems: "center", marginBottom: 4 }}>
            <div style={{ width: 200, flexShrink: 0, fontSize: 10, color: C.text, paddingRight: 8, lineHeight: 1.3 }}>
              {t.task}
              <span style={{ fontSize: 9, color: C.dim, marginLeft: 4 }}>({t.owner})</span>
            </div>
            <div style={{ flex: 1, display: "flex", position: "relative", height: 20 }}>
              {months.slice(minM, maxM + 1).map((_, ci) => (
                <div key={ci} style={{ flex: 1, borderLeft: `1px solid ${C.border}22` }} />
              ))}
              <div style={{
                position: "absolute",
                left: `${((t.start - minM) / (maxM - minM + 1)) * 100}%`,
                width: `${((t.end - t.start + 1) / (maxM - minM + 1)) * 100}%`,
                height: 16, top: 2,
                background: `${t.color}cc`,
                borderRadius: 3,
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PillarSlide({ p }: AnyData) {
  const d = computed[p];
  return (
    <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
        <Metric label="Horas periodo" val={Math.round(d.totalHrs).toLocaleString()} sub={`${((d.totalHrs / CAP) * 100).toFixed(1)}% capacidad`} color={d.color} small />
        <Metric label="Facturación est." val={`$${Math.round(d.totalFact).toLocaleString()}`} sub="USD periodo" color={d.color} small />
        <Metric label="Margen bruto" val={`$${Math.round(d.margen).toLocaleString()}`} sub={`${d.margenPct.toFixed(0)}% promedio`} color={d.margen > 0 ? C.green : C.red} small />
        <Metric label="Inversión moldes" val={d.totalMolde > 0 ? `$${d.totalMolde.toLocaleString()}` : "—"} sub={d.totalMolde > 0 && d.margen > 0 ? `Repago: ${d.repayMonths.toFixed(1)} meses` : d.totalMolde > 0 ? "Revisar con PK II operativa" : "Moldes existentes / a cargo del OEM"} color={C.warn} small />
      </div>

      <Section title="Contexto estratégico & mercado">
        <div style={{ background: C.card, borderRadius: 10, padding: 16, border: `1px solid ${C.border}`, fontSize: 12, color: C.text, lineHeight: 1.7, whiteSpace: "pre-line" }}>
          {d.contexto}
        </div>
      </Section>

      <Section title="Productos — análisis de rentabilidad">
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                {["Producto", "Uds", "STX", "Hrs", "Costo/u", "Precio/u", "Margen%", "Fact.USD", "Margen USD"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "7px 5px", color: C.dim, fontWeight: 600, fontSize: 9, textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {d.prods.map((pr: AnyData, i: number) => (
                <tr key={i} style={{ borderBottom: `1px solid ${C.border}22`, background: pr.alert ? C.redDim : "transparent" }}>
                  <td style={{ padding: "7px 5px", fontWeight: 600, color: pr.alert ? C.red : C.text, maxWidth: 160 }}>
                    {pr.nombre}
                    {pr.nota && <div style={{ fontSize: 9, color: pr.alert ? C.red : C.dim, fontWeight: 400, marginTop: 2, lineHeight: 1.3 }}>{pr.nota}</div>}
                  </td>
                  <td style={{ padding: "7px 5px" }}>{pr.uds.toLocaleString()}</td>
                  <td style={{ padding: "7px 5px", color: C.dim }}>{pr.stx}</td>
                  <td style={{ padding: "7px 5px", color: d.color, fontWeight: 700 }}>{Math.round(pr.hrs).toLocaleString()}</td>
                  <td style={{ padding: "7px 5px", color: C.warn }}>${pr.costoU.toFixed(4)}</td>
                  <td style={{ padding: "7px 5px" }}>${pr.precio.toFixed(2)}</td>
                  <td style={{ padding: "7px 5px", color: pr.margenPct > 30 ? C.green : pr.margenPct > 15 ? C.warn : pr.margenPct > 0 ? C.orange : C.red, fontWeight: 700 }}>{pr.margenPct.toFixed(0)}%</td>
                  <td style={{ padding: "7px 5px" }}>${Math.round(pr.fact).toLocaleString()}</td>
                  <td style={{ padding: "7px 5px", color: pr.margen > 0 ? C.green : C.red, fontWeight: 600 }}>${Math.round(pr.margen).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {d.totalMolde > 0 && (
        <Section title="ROI inversión en moldes">
          <div style={{ background: C.card, borderRadius: 10, padding: 14, border: `1px solid ${C.border}`, fontSize: 12, color: C.text, lineHeight: 1.8 }}>
            Inversión: <b style={{ color: C.warn }}>USD {d.totalMolde.toLocaleString()}</b><br />
            Margen bruto periodo (7 meses): <b style={{ color: d.margen > 0 ? C.green : C.red }}>USD {Math.round(d.margen).toLocaleString()}</b><br />
            {d.margen > 0 ? (
              <>ROI moldes: <b style={{ color: C.accent }}>{d.roiMolde === Infinity ? "∞" : d.roiMolde.toFixed(1)}x</b> en el periodo<br />
              Repago: <b style={{ color: C.accent }}>{d.repayMonths.toFixed(1)} meses</b></>
            ) : (
              <span style={{ color: C.warn }}>Margen negativo a precios de referencia actuales. Recalcular con ritmos productivos de PK II operativa y evaluar contribución marginal: producir absorbiendo costo fijo es preferible a mantener la máquina parada.</span>
            )}
          </div>
        </Section>
      )}

      <Section title="Gantt de trabajo">
        <div style={{ background: C.card, borderRadius: 10, padding: 14, border: `1px solid ${C.border}` }}>
          <GanttChart tasks={d.gantt} />
        </div>
        <div style={{ marginTop: 8, fontSize: 10, color: C.dim }}>Ejecutores: {d.executor}</div>
      </Section>
    </>
  );
}

const team = [
  { nombre: "Matías", rol: "Gerente Comercial", pilares: ["Vinos — relación directa C-level con bodegas exportadoras", "Arándanos export — contacto con exportadores", "Línea Blanca — apertura Whirlpool/Patrick", "Supervisión general de todos los pilares"], costo: "—" },
  { nombre: "Comercial nuevo", rol: "Hunter avícola dedicado", pilares: ["Avícola 100% — ruta granjas BA, Entre Ríos, Santa Fe", "Presentación CAPIA en jornada sectorial", "Validación N1 vs N2 en campo"], costo: `ARS ${(SCOM/1e6).toFixed(1)}M/mes`, prioridad: "Contratar en abril. Sin este recurso el pilar avícola — que representa el 47% de la capacidad target — no se activa." },
  { nombre: "Victoria", rol: "Cuentas electrónica/TV", pilares: ["Electrónica actual (PK I, no migra)", "Apertura Línea Blanca vía contactos actuales del grupo"], costo: "Existente" },
  { nombre: "Belén", rol: "PM Junior", pilares: ["Almácigos — proyecto formativo, investigar tipos y geometrías", "Portavasos/Food service — solo con validación de precio", "Bandeja piedras pet — contacto con marcas"], costo: "Existente", prioridad: "Evaluar en 90 días: si gestiona bien almácigos, escalar responsabilidades hacia arándanos en H2." },
  { nombre: "Diseñador industrial", rol: "Desarrollo producto", pilares: ["Molde Maple 60 — diseño y prototipo", "FLEX e-commerce — prototipo modular", "Soporte técnico drop tests Línea Blanca"], costo: "Existente" },
];

export default function App() {
  const [view, setView] = useState("overview");

  const views = [
    { id: "overview", label: "📊 Resumen" },
    ...pillars.map(k => ({ id: k, label: `${pillarData[k].icon} ${pillarData[k].name}` })),
    { id: "equipo", label: "👥 Equipo" },
  ];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif", padding: "20px 14px" }}>
      <div style={{ maxWidth: 940, margin: "0 auto" }}>

        <div style={{ marginBottom: 18 }}>
          <h1 style={{ fontSize: 21, fontWeight: 800, margin: 0, letterSpacing: -0.5 }}>
            <span style={{ color: C.accent }}>PULPAK PK II</span> — Estrategia de Llenado
          </h1>
          <p style={{ fontSize: 11, color: C.dim, margin: "3px 0 0" }}>
            Jun-Dic 2026 · {CAP.toLocaleString()} hrs disponibles · Target 70%+ ocupación · Solo PK II nueva
          </p>
        </div>

        <div style={{ display: "flex", gap: 4, marginBottom: 20, flexWrap: "wrap" }}>
          {views.map(v => (
            <button key={v.id} onClick={() => setView(v.id)} style={{
              background: view === v.id ? C.accent : C.card,
              color: view === v.id ? C.bg : C.dim,
              border: "none", borderRadius: 6, padding: "6px 11px", fontSize: 11, fontWeight: 700, cursor: "pointer",
            }}>{v.label}</button>
          ))}
        </div>

        {view === "overview" && (
          <>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
              <Metric label="Target horas" val={Math.round(allHrs).toLocaleString()} sub={`${pctTotal.toFixed(0)}% de ${CAP.toLocaleString()}`} color={pctTotal >= 65 ? C.accent : C.warn} />
              <Metric label="Facturación est." val={`$${Math.round(totalFact).toLocaleString()}`} sub="USD periodo" color={C.accent} />
              <Metric label="Margen bruto" val={`$${Math.round(totalMargen).toLocaleString()}`} sub={`${((totalMargen / totalFact) * 100).toFixed(0)}% promedio`} color={C.green} />
              <Metric label="Inversión moldes" val={`$${allMolde.toLocaleString()}`} sub={`ROI: ${(totalMargen / allMolde).toFixed(1)}x`} color={C.warn} />
            </div>

            <Section title="Horas por pilar (jun-dic 2026)">
              <Bar maxVal={CAP} data={[
                ...pillars.map(k => ({ label: computed[k].name, value: computed[k].totalHrs, color: computed[k].color, tag: `${Math.round(computed[k].totalHrs).toLocaleString()} hrs` })),
                { label: "OCIOSO", value: Math.max(0, CAP - allHrs), color: "#334155", tag: `${Math.round(Math.max(0, CAP - allHrs)).toLocaleString()} hrs` },
              ]} />
            </Section>

            <Section title="Composición de capacidad">
              <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
                <div style={{ position: "relative", width: 160, height: 160, flexShrink: 0 }}>
                  <svg viewBox="0 0 36 36" style={{ width: 160, height: 160, transform: "rotate(-90deg)" }}>
                    {(() => { let off = 0; return pillars.map((k, i) => { const pct = (computed[k].totalHrs / CAP) * 100; const el = <circle key={i} cx="18" cy="18" r="15.915" fill="none" stroke={computed[k].color} strokeWidth="3.5" strokeDasharray={`${pct} ${100-pct}`} strokeDashoffset={-off} />; off += pct; return el; }); })()}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#334155" strokeWidth="3.5" strokeDasharray={`${Math.max(0,100-pctTotal)} ${pctTotal}`} strokeDashoffset={-pctTotal} />
                  </svg>
                  <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
                    <div style={{ fontSize: 24, fontWeight: 800, color: pctTotal >= 65 ? C.accent : C.warn }}>{Math.round(pctTotal)}%</div>
                    <div style={{ fontSize: 9, color: C.dim }}>ocupación</div>
                  </div>
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 5 }}>
                  {pillars.map(k => (
                    <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => setView(k)}>
                      <div style={{ width: 10, height: 10, borderRadius: 3, background: computed[k].color }} />
                      <div style={{ fontSize: 11, flex: 1 }}>{computed[k].icon} {computed[k].name}</div>
                      <div style={{ fontSize: 11, color: computed[k].color, fontWeight: 700 }}>{Math.round(computed[k].totalHrs).toLocaleString()}</div>
                      <div style={{ fontSize: 10, color: C.dim }}>{((computed[k].totalHrs / CAP) * 100).toFixed(0)}%</div>
                    </div>
                  ))}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4, paddingTop: 4, borderTop: `1px solid ${C.border}` }}>
                    <div style={{ width: 10, height: 10, borderRadius: 3, background: "#334155" }} />
                    <div style={{ fontSize: 11, flex: 1, color: C.dim }}>Ocioso</div>
                    <div style={{ fontSize: 11, color: C.red, fontWeight: 700 }}>{Math.round(Math.max(0, CAP - allHrs)).toLocaleString()}</div>
                    <div style={{ fontSize: 10, color: C.dim }}>{Math.max(0, 100 - Math.round(pctTotal))}%</div>
                  </div>
                </div>
              </div>
            </Section>

            <Section title="Rentabilidad por pilar">
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                      {["Pilar", "Hrs", "Facturación", "Costo", "Margen", "%", "Molde", "ROI"].map(h => (
                        <th key={h} style={{ textAlign: "left", padding: "7px 5px", color: C.dim, fontWeight: 600, fontSize: 9, textTransform: "uppercase" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pillars.map(k => { const d = computed[k]; return (
                      <tr key={k} style={{ borderBottom: `1px solid ${C.border}22`, cursor: "pointer" }} onClick={() => setView(k)}>
                        <td style={{ padding: "7px 5px", fontWeight: 700 }}><span style={{ color: d.color }}>{d.icon}</span> {d.name}</td>
                        <td style={{ padding: "7px 5px", color: d.color, fontWeight: 700 }}>{Math.round(d.totalHrs).toLocaleString()}</td>
                        <td style={{ padding: "7px 5px" }}>${Math.round(d.totalFact).toLocaleString()}</td>
                        <td style={{ padding: "7px 5px", color: C.dim }}>${Math.round(d.totalCosto).toLocaleString()}</td>
                        <td style={{ padding: "7px 5px", color: d.margen > 0 ? C.green : C.red, fontWeight: 600 }}>${Math.round(d.margen).toLocaleString()}</td>
                        <td style={{ padding: "7px 5px", color: d.margenPct > 30 ? C.green : d.margenPct > 15 ? C.warn : C.red }}>{d.margenPct.toFixed(0)}%</td>
                        <td style={{ padding: "7px 5px", color: C.warn }}>{d.totalMolde > 0 ? `$${d.totalMolde.toLocaleString()}` : "—"}</td>
                        <td style={{ padding: "7px 5px", color: d.roiMolde > 2 ? C.accent : d.roiMolde > 0 ? C.warn : C.red, fontWeight: 700 }}>{d.totalMolde > 0 ? (d.roiMolde === Infinity ? "∞" : `${d.roiMolde.toFixed(1)}x`) : "∞"}</td>
                      </tr>
                    ); })}
                    <tr style={{ borderTop: `2px solid ${C.accent}44` }}>
                      <td style={{ padding: "9px 5px", fontWeight: 800, color: C.accent }}>TOTAL</td>
                      <td style={{ padding: "9px 5px", fontWeight: 800, color: C.accent }}>{Math.round(allHrs).toLocaleString()}</td>
                      <td style={{ padding: "9px 5px", fontWeight: 800 }}>${Math.round(totalFact).toLocaleString()}</td>
                      <td style={{ padding: "9px 5px", fontWeight: 800, color: C.dim }}>${Math.round(pillars.reduce((a,k)=>a+computed[k].totalCosto,0)).toLocaleString()}</td>
                      <td style={{ padding: "9px 5px", fontWeight: 800, color: C.green }}>${Math.round(totalMargen).toLocaleString()}</td>
                      <td style={{ padding: "9px 5px", fontWeight: 800, color: C.green }}>{((totalMargen / totalFact) * 100).toFixed(0)}%</td>
                      <td style={{ padding: "9px 5px", fontWeight: 800, color: C.warn }}>${allMolde.toLocaleString()}</td>
                      <td style={{ padding: "9px 5px", fontWeight: 800, color: C.accent }}>{(totalMargen / allMolde).toFixed(1)}x</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop: 6, fontSize: 10, color: C.dim }}>Clic en cualquier fila para ver detalle del pilar</div>
            </Section>

            <Section title="Costo de la inacción">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div style={{ background: C.redDim, borderRadius: 10, padding: 14, border: `1px solid ${C.red}33` }}>
                  <div style={{ fontSize: 12, color: C.red, fontWeight: 700, marginBottom: 6 }}>❌ Sin recursos nuevos</div>
                  <div style={{ fontSize: 11, color: C.text, lineHeight: 1.7 }}>
                    Horas vendidas: ~1.850<br />
                    Horas ociosas: {(CAP - 1850).toLocaleString()}<br />
                    Costo fijo sin absorber: <b style={{ color: C.red }}>USD {Math.round((CAP - 1850) * F).toLocaleString()}</b><br />
                    Ocupación: 16%
                  </div>
                </div>
                <div style={{ background: C.accentDim, borderRadius: 10, padding: 14, border: `1px solid ${C.accent}33` }}>
                  <div style={{ fontSize: 12, color: C.accent, fontWeight: 700, marginBottom: 6 }}>✓ Con plan completo</div>
                  <div style={{ fontSize: 11, color: C.text, lineHeight: 1.7 }}>
                    Horas vendidas: {Math.round(allHrs).toLocaleString()}<br />
                    Horas ociosas: {Math.round(Math.max(0, CAP - allHrs)).toLocaleString()}<br />
                    Costo fijo sin absorber: <b style={{ color: C.accent }}>USD {Math.round(Math.max(0, CAP - allHrs) * F).toLocaleString()}</b><br />
                    Ocupación: {Math.round(pctTotal)}%
                  </div>
                </div>
              </div>
              <div style={{ background: C.card, borderRadius: 10, padding: 14, marginTop: 10, border: `1px solid ${C.border}`, fontSize: 12 }}>
                Ahorro en costo fijo absorbido: <b style={{ color: C.accent }}>USD {Math.round((allHrs - 1850) * F).toLocaleString()}</b><br />
                Inversión total (moldes + comercial 7 meses): <b style={{ color: C.warn }}>USD {Math.round(allMolde + recursosCom).toLocaleString()}</b><br />
                ROI inversión total: <b style={{ color: C.accent }}>{(totalMargen / (allMolde + recursosCom)).toFixed(1)}x</b>
              </div>
            </Section>
          </>
        )}

        {pillars.includes(view) && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <span style={{ fontSize: 28 }}>{computed[view].icon}</span>
              <div>
                <h2 style={{ fontSize: 19, fontWeight: 800, margin: 0, color: computed[view].color }}>{computed[view].name}</h2>
                <div style={{ fontSize: 10, color: C.dim, marginTop: 2, display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {pillars.map(k => <Pill key={k} color={view === k ? computed[k].color : C.dim}>{computed[k].icon} {((computed[k].totalHrs / CAP) * 100).toFixed(0)}%</Pill>)}
                </div>
              </div>
            </div>
            <PillarSlide p={view} />
          </div>
        )}

        {view === "equipo" && (
          <>
            <Section title="Estructura del equipo">
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {team.map((t, i) => (
                  <div key={i} style={{ background: C.card, borderRadius: 10, padding: 14, border: `1px solid ${C.border}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 6, flexWrap: "wrap", gap: 6 }}>
                      <div>
                        <span style={{ fontSize: 13, fontWeight: 800 }}>{t.nombre}</span>
                        <span style={{ fontSize: 11, color: C.dim, marginLeft: 8 }}>{t.rol}</span>
                      </div>
                      <Pill color={t.costo === "Existente" || t.costo === "—" ? C.accent : C.warn}>{t.costo}</Pill>
                    </div>
                    {t.pilares.map((p, j) => (
                      <div key={j} style={{ fontSize: 11, color: C.text, lineHeight: 1.5, paddingLeft: 10, borderLeft: `2px solid ${C.accent}44` }}>→ {p}</div>
                    ))}
                    {t.prioridad && <div style={{ fontSize: 11, color: C.warn, marginTop: 6, fontStyle: "italic" }}>{t.prioridad}</div>}
                  </div>
                ))}
              </div>
            </Section>

            <Section title="ROI del comercial avícola">
              <div style={{ background: C.card, borderRadius: 10, padding: 14, border: `1px solid ${C.border}`, fontSize: 12, lineHeight: 1.8 }}>
                Sueldo: ARS {(SCOM / 1e6).toFixed(1)}M/mes × 7 meses = <b style={{ color: C.warn }}>USD {Math.round(recursosCom).toLocaleString()}</b><br />
                Horas avícola generadas: <b style={{ color: C.accent }}>{Math.round(computed.avicola.totalHrs).toLocaleString()}</b><br />
                Margen bruto avícola: <b style={{ color: C.green }}>USD {Math.round(computed.avicola.margen).toLocaleString()}</b><br />
                <span style={{ color: C.accent, fontWeight: 700 }}>
                  ROI del puesto: {(computed.avicola.margen / recursosCom).toFixed(1)}x sobre su costo. Se repaga con ~3 granjas medianas con pedido recurrente.
                </span>
              </div>
            </Section>

            <Section title="Gantt consolidado">
              <div style={{ background: C.card, borderRadius: 10, padding: 14, border: `1px solid ${C.border}` }}>
                <GanttChart tasks={[
                  { task: "── AVÍCOLA ──", start: 3, end: 3, owner: "", color: "transparent" },
                  ...pillarData.avicola.gantt,
                  { task: "── FRUTAS & AGRO ──", start: 3, end: 3, owner: "", color: "transparent" },
                  ...pillarData.frutas.gantt,
                  { task: "── VINÍCOLA ──", start: 3, end: 3, owner: "", color: "transparent" },
                  ...pillarData.vinos.gantt,
                  { task: "── LÍNEA BLANCA ──", start: 3, end: 3, owner: "", color: "transparent" },
                  ...pillarData.lb.gantt,
                  { task: "── NICHOS ──", start: 3, end: 3, owner: "", color: "transparent" },
                  ...pillarData.nichos.gantt,
                ]} />
              </div>
            </Section>
          </>
        )}

        <div style={{ marginTop: 24, padding: 10, background: C.card2, borderRadius: 7, fontSize: 10, color: C.dim, textAlign: "center" }}>
          TC: {TC} ARS/USD · Cuota industrial: {CUOTA.toLocaleString()} ARS/hr · Fórmula costo: STX × cuota ÷ TC · Solo PK II nueva · MP asegurada: 1.200 tn/año
        </div>
      </div>
    </div>
  );
}