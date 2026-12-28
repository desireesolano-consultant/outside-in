// CONTENIDO del sitio: carta de bienvenida, industrias, temas y hallazgos.
// Los hallazgos son reales; la portada de tendencias (no visible) sigue siendo EJEMPLO.
// Nada de eso es un dato real. Regla del proyecto: nunca inventar cifras, estudios
// ni fuentes — ese contenido se reemplaza con datos verificados más adelante.

const EJEMPLO = "[EJEMPLO – NO ES UN DATO REAL]";
const EJEMPLO_EN = "[EXAMPLE – NOT REAL DATA]";

// Carta de bienvenida completa. El resumen corto que se ve en la sección
// "Sobre Outside-In" se construye a partir de estos mismos párrafos (ver app.js),
// y el texto completo aparece al hacer clic en "Por qué creé Outside-In".
const INTRO = {
  es: {
    parrafos: [
      "Comprender el contexto permite a una organización mirarse con perspectiva y reconocer en qué punto de su transformación se encuentra.",
      "Desirée Solano acompaña a empresas en transformaciones de negocio que impactan en sus personas: en sus estrategias internas, su cultura, sus formas de trabajo y su comunicación. En ese rol, contar con una visión integral resulta esencial. Quien asesora a una organización necesita saber qué ocurre más allá de su cliente, conocer las tendencias que mueven a las industrias y ser una fuente de información confiable. Outside-In nace de esa convicción.",
      "Outside-In reúne **en un solo lugar** las perspectivas y los datos relevantes que se publican sobre las organizaciones. Leídos en conjunto, ofrecen una visión que ningún estudio aporta por sí solo: **un contexto más amplio** para entender lo que ocurre y anticipar hacia dónde se dirigen las organizaciones. La plataforma funciona sobre un sistema automatizado desarrollado con Claude Code, que **cada semana** identifica estudios nuevos, verifica sus datos en la **fuente original** y publica los que cumplen **los criterios definidos por Desirée Solano**.",
      "Outside-In no busca prescribir decisiones. Es un espacio para mantenerse informado, identificar los hallazgos más relevantes para cada organización y llevarlos a las conversaciones sobre su estrategia, su rumbo y su comunicación.",
      "Las organizaciones que mejor se transforman son las que se mantienen curiosas y comprenden su contexto antes de que el cambio las alcance. Outside-In está pensado para quienes lideran con esa visión.",
    ],
    firma_nombre: "Desirée Solano",
    firma_cargo: "Consultora en estrategia de comunicación y transformación",
  },
  en: {
    parrafos: [
      "Understanding context allows an organization to see itself with perspective and recognize where it stands in its transformation.",
      "Desiree Solano works with companies through business transformations that affect their people: their internal strategies, their culture, their ways of working and their communication. In that role, having a complete view is essential. Anyone advising an organization needs to know what is happening beyond their client, understand the trends shaping industries and be a reliable source of information. Outside-In was born from that conviction.",
      "Outside-In brings together **in one place** the perspectives and relevant data published about organizations. Read together, they offer a view that no single study provides on its own: **a broader context** to understand what is happening and anticipate where organizations are heading. The platform runs on an automated system built with Claude Code, which **every week** identifies new studies, verifies their data against the **original source** and publishes those that meet **the criteria defined by Desiree Solano**.",
      "Outside-In does not set out to prescribe decisions. It is a space to stay informed, identify the findings most relevant to each organization and bring them into conversations about its strategy, direction and communication.",
      "The organizations that transform best are those that stay curious and understand their context before change reaches them. Outside-In is designed for those who lead with that perspective.",
    ],
    firma_nombre: "Desiree Solano",
    firma_cargo: "Communication Strategy & Transformation Consultant",
  },
};

const LINK_LINKEDIN = "https://www.linkedin.com/in/desiree-solano-baba59131/";

// Cita destacada del banner. Es la misma frase real de la carta de
// bienvenida (INTRO), no un texto nuevo.
const CITA_BANNER = {
  es: "Más que darte respuestas, busco darte el contexto para que encuentres tu propio camino.",
  en: "More than giving you answers, I aim to give you the context to find your own path.",
};

// Segunda versión del sitio: foco reducido a 3 industrias reales.
// "frase" es la forma corta en minúscula que se usa dentro de la bajada
// rotativa del hero ("...qué pasa con [tema] en [industria]...").
const INDUSTRIAS = [
  {
    id: "life_sciences",
    es: "Salud y farmacéutica",
    en: "Life Sciences",
    frase_es: "salud y farmacéutica",
    frase_en: "Life Sciences",
  },
  {
    id: "servicios_financieros",
    es: "Servicios financieros (banca, pagos y seguros)",
    en: "Financial services (banking, payments & insurance)",
    frase_es: "servicios financieros",
    frase_en: "financial services",
  },
  {
    id: "consumo_masivo",
    es: "Consumo masivo",
    en: "Consumer goods",
    frase_es: "consumo masivo",
    frase_en: "consumer goods",
  },
];

// Foco reducido a 3 temas reales.
const TEMAS = [
  {
    id: "gestion_cambio",
    es: "Gestión del cambio",
    en: "Change management",
    frase_es: "la gestión del cambio",
    frase_en: "change management",
    desc_es: "Cómo las organizaciones diseñan, lideran y sostienen procesos de cambio.",
    desc_en: "How organizations design, lead, and sustain change processes.",
  },
  {
    id: "ia_personas",
    es: "IA y personas",
    en: "AI and people",
    frase_es: "la IA y las personas",
    frase_en: "AI and people",
    desc_es: "Cómo la IA está cambiando el trabajo, las habilidades y las decisiones de las personas en las organizaciones.",
    desc_en: "How AI is changing work, skills, and people's decisions inside organizations.",
  },
  {
    id: "liderazgo_cultura",
    es: "Liderazgo, cultura y comunicación",
    en: "Leadership, culture & communication",
    frase_es: "el liderazgo y la cultura",
    frase_en: "leadership and culture",
    desc_es: "Cómo se lidera, se construye cultura y se comunica una organización en momentos de cambio.",
    desc_en: "How an organization leads, builds culture, and communicates in moments of change.",
  },
];

// Portada de "5 tendencias": todavía no se muestra en el sitio (ver nota en
// app.js), pero se conserva aquí para no perder el contenido de ejemplo.
const TENDENCIAS = [
  {
    id: 1,
    titular_es: `Titular de tendencia de ejemplo 1 ${EJEMPLO}`,
    titular_en: `Example trend headline 1 ${EJEMPLO_EN}`,
    dato_es: EJEMPLO,
    dato_en: EJEMPLO_EN,
    fuente_es: EJEMPLO,
    fuente_en: EJEMPLO_EN,
    implicancia_es: EJEMPLO,
    implicancia_en: EJEMPLO_EN,
  },
  {
    id: 2,
    titular_es: `Titular de tendencia de ejemplo 2 ${EJEMPLO}`,
    titular_en: `Example trend headline 2 ${EJEMPLO_EN}`,
    dato_es: EJEMPLO,
    dato_en: EJEMPLO_EN,
    fuente_es: EJEMPLO,
    fuente_en: EJEMPLO_EN,
    implicancia_es: EJEMPLO,
    implicancia_en: EJEMPLO_EN,
  },
  {
    id: 3,
    titular_es: `Titular de tendencia de ejemplo 3 ${EJEMPLO}`,
    titular_en: `Example trend headline 3 ${EJEMPLO_EN}`,
    dato_es: EJEMPLO,
    dato_en: EJEMPLO_EN,
    fuente_es: EJEMPLO,
    fuente_en: EJEMPLO_EN,
    implicancia_es: EJEMPLO,
    implicancia_en: EJEMPLO_EN,
  },
  {
    id: 4,
    titular_es: `Titular de tendencia de ejemplo 4 ${EJEMPLO}`,
    titular_en: `Example trend headline 4 ${EJEMPLO_EN}`,
    dato_es: EJEMPLO,
    dato_en: EJEMPLO_EN,
    fuente_es: EJEMPLO,
    fuente_en: EJEMPLO_EN,
    implicancia_es: EJEMPLO,
    implicancia_en: EJEMPLO_EN,
  },
  {
    id: 5,
    titular_es: `Titular de tendencia de ejemplo 5 ${EJEMPLO}`,
    titular_en: `Example trend headline 5 ${EJEMPLO_EN}`,
    dato_es: EJEMPLO,
    dato_en: EJEMPLO_EN,
    fuente_es: EJEMPLO,
    fuente_en: EJEMPLO_EN,
    implicancia_es: EJEMPLO,
    implicancia_en: EJEMPLO_EN,
  },
];


// HALLAZGOS REALES. Cada uno viene de un estudio público, verificado en su
// fuente original. La lista completa de campos está en web/README.md (repositorio privado).
//
// "tema" e "industria" son OPCIONALES, pero un hallazgo necesita al menos
// uno de los dos:
// - Solo tema o solo industria -> "lectura individual", sección "Entender".
// - Tema E industria -> "conexión", sección "Conectar".
//
// "Mi lectura" (implicancia_es / implicancia_en) la escribe SOLO Desiree.
// Mientras no exista, queda en null y lecturaEstado: "pendiente": la ficha
// se publica igual, con la etiqueta "Mi lectura: en camino".
const HALLAZGOS = [
  // ---------- Entender ----------
  {
    id: "h-2026-10-accenture-supply-chain",
    industria: null,
    tema: "gestion_cambio",
    subtema: "Rediseño del trabajo",
    esEjemplo: false,
    publicado: "2026-10-21",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-05-14",
    anio: "2026",
    fuente: "Accenture",
    estudio_es: "Turning the supply chain talent shortage into strength",
    estudio_en: "Turning the supply chain talent shortage into strength",
    link: "https://www.accenture.com/en/insights/supply-chain/talent-supply-chain",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "La demanda de personal en las cadenas de suministro de EE.UU. crecerá 19% hacia 2035",
    hallazgo_en: "Demand for workers in US supply chains will grow 19% by 2035",
    dato_clave_es: "Entre 2026 y 2035, la demanda en ocupaciones clave de la cadena de suministro de EE.UU. sumará 1.34 millones de puestos, mientras la fuerza laboral crecerá en apenas unos 221,000 trabajadores, una brecha de casi 1.1 millones. Para las organizaciones, significa que crecer dependerá de rediseñar el trabajo, porque la contratación por sí sola no cerrará esa distancia.",
    dato_clave_en: "Between 2026 and 2035, demand in core US supply chain occupations will add 1.34 million roles, while the labor force will grow by only about 221,000 workers, a gap of nearly 1.1 million. For organizations, it means that growth will depend on redesigning work, because hiring alone will not close that distance.",
    contexto_es: "Proyección de Accenture sobre la oferta y la demanda de talento en las cadenas de suministro de Estados Unidos, elaborada con un modelo propio de planificación de escenarios que vincula el crecimiento del sector con los roles y tareas que se requerirán. Horizonte de la proyección: de 2026 a 2035. Publicación: mayo de 2026.",
    contexto_en: "Accenture projection of talent supply and demand in US supply chains, built on a proprietary scenario-planning model that links the sector's growth to the roles and tasks that will be required. Projection horizon: 2026 to 2035. Published: May 2026.",
    puntos_es: [
      "**Contratar más ya no alcanza para crecer.** La demanda en ocupaciones clave aumentará en 1.34 millones de puestos (19%) entre 2026 y 2035.",
      "**La brecha de talento es estructural, no cíclica.** En el mismo periodo, la fuerza laboral solo crecería alrededor de 3.2%, unos 221,000 trabajadores, lo que deja casi 1.1 millones de puestos sin cubrir.",
      "**La automatización ayuda, pero solo si las tecnologías se integran.** Hasta 48% del trabajo rutinario y frecuente podría automatizarse por completo en algunos casos, siempre que varias tecnologías operen en conjunto.",
      "**El rediseño de roles cambia la ecuación de plantilla.** Cuando la tecnología se combina con un rediseño deliberado del trabajo, el crecimiento proyectado de la plantilla pasa de +18.7% a cerca de -3.0% en el periodo.",
      "**La planificación del talento es una responsabilidad compartida.** Accenture plantea tres prioridades: anticipar las necesidades de talento, rediseñar el trabajo conforme avanza la automatización y desarrollar habilidades de forma continua."
    ],
    puntos_en: [
      "**Hiring more is no longer enough to grow.** Demand in core occupations will increase by 1.34 million roles (19%) between 2026 and 2035.",
      "**The talent gap is structural, not cyclical.** Over the same period, the labor force would grow by only about 3.2%, or roughly 221,000 workers, leaving nearly 1.1 million roles unfilled.",
      "**Automation helps, but only when technologies are integrated.** In some cases, up to 48% of routine, high-frequency work could be fully automated, provided several technologies operate together.",
      "**Role redesign changes the workforce equation.** When technology is combined with deliberate work redesign, projected workforce growth shifts from +18.7% to about -3.0% over the period.",
      "**Talent planning is a shared responsibility.** Accenture sets out three priorities: build talent foresight, redesign work as automation advances and develop skills continuously."
    ],
    articulo_es: {
      "bajada": "Las cadenas de suministro de EE.UU. necesitarán mucho más talento del que el mercado laboral podrá ofrecer, y Accenture sostiene que esa brecha ya no se cerrará solo con contratación.",
      "parrafos": [
        "Accenture proyecta para las cadenas de suministro de EE.UU. una escasez de personal que la contratación no podrá cubrir. En su estudio Turning the supply chain talent shortage into strength, la consultora estima que entre 2026 y 2035 la demanda en ocupaciones clave crecerá 19%, mientras la fuerza laboral solo aumentará 3.2%. La diferencia equivale a casi 1.1 millones de puestos y cuestiona la respuesta habitual ante una operación más compleja: sumar personas.",
        "La brecha es estructural, no cíclica. En cifras absolutas, la demanda sumaría 1.34 millones de puestos y la fuerza laboral, apenas unos 221,000 trabajadores. Además, las fuerzas que expanden las cadenas, como más nodos, más compromisos con clientes y más regulación, también elevan la coordinación que exige cada rol. En conjunto, estos datos muestran que faltarán personas y que cada puesto será más exigente.",
        "La tecnología ayuda, pero no resuelve el déficit por sí sola. En algunos casos, hasta 48% del trabajo rutinario podría automatizarse por completo, siempre que varias tecnologías operen en conjunto. Cuando además se rediseñan los roles de forma deliberada, el crecimiento proyectado de la plantilla pasa de +18.7% a cerca de -3.0% en el periodo. El factor decisivo deja de ser cuánta tecnología se incorpora y pasa a ser cómo se reorganiza el trabajo a su alrededor.",
        "Para el negocio, la planificación del talento se convierte en una decisión compartida de la alta dirección. Accenture propone anticipar las necesidades de talento, rediseñar el trabajo conforme avanza la automatización y desarrollar habilidades de manera continua. En ese esquema, el líder de la cadena de suministro define el trabajo y el de Recursos Humanos prepara a las personas para realizarlo. La capacidad de crecer depende de que ambas áreas planifiquen juntas.",
        "El informe ubica en el rediseño del trabajo el punto donde se gana o se pierde la confianza de los equipos. La reconversión profesional solo escala cuando las personas ven en ella una trayectoria real. Así, la escasez de talento es tanto un reto de confianza como de capacidad."
      ]
    },
    articulo_en: {
      "bajada": "US supply chains will need far more talent than the labor market can supply, and Accenture argues that the gap will no longer be closed through hiring alone.",
      "parrafos": [
        "Accenture projects a labor shortfall in US supply chains that hiring will not be able to cover. In its study Turning the supply chain talent shortage into strength, the firm estimates that between 2026 and 2035 demand in core occupations will grow 19%, while the labor force will expand by only 3.2%. The difference amounts to nearly 1.1 million roles and challenges the usual response to a more complex operation: adding people.",
        "The gap is structural, not cyclical. In absolute terms, demand would add 1.34 million roles, while the labor force would add only about 221,000 workers. In addition, the forces expanding supply chains, such as more nodes, more customer commitments and more regulation, also increase the coordination each role requires. Together, these data show that people will be missing and that each role will become more demanding.",
        "Technology helps, but it does not close the shortfall on its own. In some cases, up to 48% of routine work could be fully automated, provided several technologies operate together. When roles are also deliberately redesigned, projected workforce growth shifts from +18.7% to about -3.0% over the period. The decisive factor is no longer how much technology is added but how work is reorganized around it.",
        "For the business, talent planning becomes a shared decision for senior leadership. Accenture proposes building talent foresight, redesigning work as automation advances and developing skills continuously. In that model, the supply chain leader defines the work and the HR leader prepares people to do it. The capacity to grow depends on both functions planning together.",
        "The report places work redesign at the point where teams' trust is won or lost. Reskilling only scales when people see a genuine career path in it. The talent shortage is therefore as much a challenge of trust as of capacity."
      ]
    },
    cita: {
      "original": "Technology adoption is inevitable. Workforce redesign is the choice",
      "traduccion_es": "La adopción de tecnología es inevitable. El rediseño de la fuerza laboral es la decisión",
      "autor_es": "Accenture",
      "autor_en": "Accenture"
    },
    preguntas_es: [
      "¿Qué áreas de la operación dependen hoy de perfiles que el mercado laboral no podrá cubrir en los próximos años?",
      "¿Cómo se coordina la planificación del talento entre la dirección de operaciones y Recursos Humanos?",
      "¿Qué información reciben los equipos de operaciones sobre cómo cambiarán sus roles con la automatización?"
    ],
    preguntas_en: [
      "Which areas of the operation currently depend on profiles the labor market will not be able to supply in the coming years?",
      "How is talent planning coordinated between operations leadership and Human Resources?",
      "What information do operations teams receive about how their roles will change with automation?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-mckinsey-inversionistas",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Comunicación",
    esEjemplo: false,
    publicado: "2026-10-21",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-06-29",
    anio: "2026",
    fuente: "McKinsey & Company",
    estudio_es: "What a new investor survey reveals about consensus estimates",
    estudio_en: "What a new investor survey reveals about consensus estimates",
    link: "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/what-a-new-investor-survey-reveals-about-consensus-estimates",
    region_es: "Norteamérica y Europa",
    region_en: "North America and Europe",
    hallazgo_es: "62% de los inversionistas de largo plazo prefiere el valor sostenido a los resultados trimestrales",
    hallazgo_en: "62% of long-term investors prefer lasting value to quarterly results",
    dato_clave_es: "62% de los inversionistas prefiere que una empresa incumpla en ocasiones el consenso, es decir, las estimaciones de resultados del mercado, si crea valor sostenido; solo 17% prioriza cumplirlo siempre. Para las organizaciones, significa que la credibilidad de la gerencia y la coherencia de su relato pesan más que un trimestre perfecto.",
    dato_clave_en: "62% of investors prefer that a company occasionally miss consensus, meaning the market's earnings estimates, if it creates sustained value; only 17% prioritize always meeting it. For organizations, it means that management credibility and a consistent narrative weigh more than a perfect quarter.",
    contexto_es: "Encuesta de McKinsey & Company a 112 inversionistas de Norteamérica y Europa, en su mayoría de largo plazo, sobre el valor que asignan al cumplimiento del consenso de resultados y a la comunicación con el mercado. Trabajo de campo: del 20 de enero al 9 de febrero de 2026. Publicación: junio de 2026.",
    contexto_en: "McKinsey & Company survey of 112 investors in North America and Europe, most of them long-term, on the value they place on meeting earnings consensus and on communication with the market. Fieldwork: January 20 to February 9, 2026. Published: June 2026.",
    puntos_es: [
      "**El consenso importa, pero no a cualquier costo.** 59% de los inversionistas considera importante o muy importante cumplir o superar el consenso de resultados.",
      "**El valor de largo plazo pesa más que el trimestre.** 62% prefiere \"incumplimientos ocasionales con una sólida creación de valor de largo plazo\", frente a solo 17% que opta por el cumplimiento constante.",
      "**Lo que se castiga es el patrón, no el tropiezo.** 73% interpreta los incumplimientos repetidos como una señal negativa sobre la transparencia o el control de la empresa.",
      "**Los inversionistas quieren conversación, no guion.** Casi 9 de cada 10 piden más tiempo de preguntas en las presentaciones de resultados, y las presentaciones más ensayadas son la mejora menos solicitada.",
      "**La IA vuelve visible cualquier inconsistencia del relato.** 47% ya usa IA generativa con frecuencia en su análisis, lo que facilita comparar documentos de una misma empresa."
    ],
    puntos_en: [
      "**Consensus matters, but not at any cost.** 59% of investors consider meeting or beating consensus important or very important.",
      "**Long-term value outweighs the quarter.** 62% prefer \"occasional misses but strong long-term value creation\", compared with only 17% who favor consistently meeting consensus.",
      "**The pattern is penalized, not the stumble.** 73% read repeated misses as a negative signal about a company's transparency or control.",
      "**Investors want conversation, not a script.** Nearly 9 in 10 want more Q&A time on earnings calls, and more rehearsed presentations are the least requested improvement.",
      "**AI makes any inconsistency in the narrative visible.** 47% already use generative AI frequently in their analysis, which makes it easier to compare a company's documents."
    ],
    articulo_es: {
      "bajada": "Los inversionistas de largo plazo penalizan menos un resultado por debajo de lo esperado que la pérdida de credibilidad de la gerencia.",
      "parrafos": [
        "Cumplir cada trimestre no es lo que más valoran los inversionistas de largo plazo. Una encuesta de McKinsey a 112 inversionistas de Norteamérica y Europa muestra que 62% prefiere una empresa que a veces no alcanza el consenso de resultados, pero crea valor sólido a largo plazo. Solo 17% elige a la que cumple siempre. El hallazgo pone en duda una de las presiones más arraigadas sobre la alta dirección.",
        "Lo que el mercado castiga es el patrón, no el tropiezo aislado. Cuando una empresa supera las estimaciones de forma sistemática, solo 49% de los encuestados lo considera una buena señal, y una parte sospecha que la guía era conservadora. En cambio, ante incumplimientos reiterados, 73% percibe un problema de transparencia o de control. Para estos inversionistas, la consistencia en el tiempo pesa más que la cifra de un trimestre.",
        "El consenso conserva su peso, pero como señal de lo que viene. 59% sigue considerando importante o muy importante cumplirlo o superarlo. Investigaciones previas de McKinsey precisan que el precio de la acción cae tras un incumplimiento solo cuando los analistas también reducen sus proyecciones para los años siguientes, y en cerca de 40% de los casos incluso sube. Así, el resultado trimestral importa en la medida en que anticipa el desempeño futuro.",
        "Para el negocio, la exigencia sobre la comunicación financiera aumenta. 47% de los inversionistas ya usa IA generativa con frecuencia en su análisis, lo que facilita detectar inconsistencias entre documentos. A la vez, casi nueve de cada diez piden más tiempo de preguntas, y para 86% la profundidad de la información es lo que distingue una buena comunicación. El mercado premia la conversación con sustancia por encima de un guion pulido.",
        "Aunque el estudio se centra en la relación con inversionistas, describe cómo se construye la credibilidad de un equipo directivo. Una estrategia explicada con claridad, las malas noticias comunicadas a tiempo y los compromisos verificables pesan más que un trimestre impecable."
      ]
    },
    articulo_en: {
      "bajada": "Long-term investors penalize a below-expectation result less than they penalize a loss of management credibility.",
      "parrafos": [
        "Hitting every quarter is not what long-term investors value most. A McKinsey survey of 112 investors in North America and Europe shows that 62% prefer a company that occasionally misses consensus but creates strong long-term value. Only 17% choose the one that always delivers. The finding challenges one of the most deeply rooted pressures on senior leadership.",
        "What the market penalizes is the pattern, not the isolated stumble. When a company consistently beats estimates, only 49% of respondents see it as a positive signal, and some suspect the guidance was conservative. By contrast, when it misses repeatedly, 73% see a problem of transparency or control. For these investors, consistency over time weighs more than any single quarter's figure.",
        "Consensus still matters, but as a signal of what lies ahead. 59% still consider meeting or beating it important or very important. Earlier McKinsey research shows that share prices fall after a miss only when analysts also cut their forecasts for the following years, and in about 40% of cases the price actually rises. The quarterly result therefore matters insofar as it anticipates future performance.",
        "For the business, the bar for financial communication is rising. 47% of investors already use generative AI frequently in their analysis, which makes it easier to detect inconsistencies across documents. At the same time, nearly nine in ten want more Q&A time, and for 86% depth of information is what distinguishes good communication. The market rewards substantive conversation over a polished script.",
        "Although the study focuses on investor relations, it describes how a leadership team builds credibility. A clearly explained strategy, bad news communicated early and verifiable commitments carry more weight than a flawless quarter."
      ]
    },
    cita: {
      "original": "a market that uses consensus as a lens into management credibility",
      "traduccion_es": "un mercado que usa el consenso como una lente para evaluar la credibilidad de la gerencia",
      "autor_es": "McKinsey & Company",
      "autor_en": "McKinsey & Company"
    },
    preguntas_es: [
      "¿Qué tan consistente es el relato de la empresa entre sus reportes financieros, sus presentaciones y su comunicación interna?",
      "¿Con cuánta anticipación se comunican las malas noticias al mercado y a los equipos?",
      "¿Qué compromisos públicos de la dirección pueden verificarse hoy con datos?"
    ],
    preguntas_en: [
      "How consistent is the company's narrative across its financial reports, presentations and internal communication?",
      "How far in advance is bad news communicated to the market and to teams?",
      "Which of leadership's public commitments can be verified with data today?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-deloitte-consumo-eeuu",
    industria: "consumo_masivo",
    tema: null,
    subtema: null,
    esEjemplo: false,
    publicado: "2026-10-21",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-09-29",
    anio: "2026",
    fuente: "Deloitte",
    estudio_es: "United States Economic Forecast Q3 2026",
    estudio_en: "United States Economic Forecast Q3 2026",
    link: "https://www.deloitte.com/us/en/insights/topics/economy/us-economic-forecast/united-states-outlook-analysis.html",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "Las familias de EE.UU. ahorran 3% o menos de sus ingresos, un nivel inusualmente bajo",
    hallazgo_en: "US households save 3% or less of their income, an unusually low level",
    dato_clave_es: "En julio, el gasto de consumo de EE.UU. creció 5.9% interanual frente a 4.5% del ingreso disponible, y la tasa de ahorro se mantiene en 3% o menos desde abril de 2026, algo que solo había ocurrido en 41 de 807 meses con datos. Para las organizaciones de consumo, significa que la demanda actual descansa en hogares con poco margen financiero y que el ajuste esperado llegará por el lado del gasto.",
    dato_clave_en: "In July, US consumer spending grew 5.9% year over year versus 4.5% for disposable income, and the saving rate has been at 3% or lower since April 2026, which had happened in only 41 of 807 months on record. For consumer companies, it means that current demand rests on households with little financial room and that the expected adjustment will come from spending.",
    contexto_es: "Pronóstico económico trimestral de Deloitte para Estados Unidos, correspondiente al tercer trimestre de 2026. Se basa principalmente en datos oficiales del gobierno de ese país e incluye proyecciones de consumo, inflación y empleo bajo distintos escenarios. Publicación: septiembre de 2026.",
    contexto_en: "Deloitte's quarterly economic forecast for the United States for Q3 2026. It is based mainly on official US government data and includes projections for consumption, inflation and employment under different scenarios. Published: September 2026.",
    puntos_es: [
      "**El consumo avanza más rápido que el bolsillo.** En julio, el gasto de consumo creció 5.9% interanual en términos nominales, frente a 4.5% del ingreso disponible y 3.5% de los salarios.",
      "**No es un episodio aislado, sino una tendencia.** El gasto supera el crecimiento de los ingresos desde junio de 2024, y esa brecha se amplió este año.",
      "**El colchón financiero de los hogares es mínimo.** La tasa de ahorro personal se mantiene en 3% o menos desde abril de 2026, algo que antes solo había ocurrido en 41 de 807 meses con datos.",
      "**Se anticipa una desaceleración, no un quiebre.** Deloitte proyecta que el consumo real crecerá 2% en 2026 y 1.4% en 2027.",
      "**La señal es de cautela, no de alarma.** La firma precisa que no hay necesariamente una burbuja, aunque tasas de ahorro tan bajas son poco frecuentes."
    ],
    puntos_en: [
      "**Spending is outpacing income.** In July, nominal consumer spending grew 5.9% year over year, compared with 4.5% for disposable income and 3.5% for wages.",
      "**This is a trend, not an isolated episode.** Spending has outpaced income growth since June 2024, and that gap widened this year.",
      "**Households' financial cushion is minimal.** The personal saving rate has stayed at 3% or lower since April 2026, which had previously happened in only 41 of 807 months on record.",
      "**A slowdown is expected, not a break.** Deloitte projects real consumer spending to grow 2% in 2026 and 1.4% in 2027.",
      "**The signal is caution, not alarm.** The firm notes there is not necessarily a bubble, although saving rates this low are uncommon."
    ],
    articulo_es: {
      "bajada": "Las familias de EE.UU. sostienen su consumo gastando más de lo que ganan, y Deloitte anticipa que el ajuste llegará por el lado del gasto.",
      "parrafos": [
        "El consumidor estadounidense gasta a un ritmo mayor que el de sus ingresos. El pronóstico económico de Deloitte para el tercer trimestre de 2026 muestra que, en julio, el gasto de consumo creció 5.9% interanual, frente a 4.5% del ingreso disponible y 3.5% de los salarios. La señal es relevante porque el consumo sostiene buena parte de la economía y hoy lo hace con un respaldo financiero cada vez menor.",
        "El fenómeno se arrastra desde hace más de dos años y ya agotó buena parte del ahorro. El gasto supera a los ingresos desde junio de 2024, y la brecha se amplió este año. En consecuencia, la tasa de ahorro personal está en 3% o menos desde abril de 2026, una situación registrada solo en 41 de los 807 meses con datos, casi todos entre 2005 y 2008. Los hogares sostienen su nivel de gasto a costa de su colchón financiero.",
        "El escenario central es de desaceleración, no de quiebre. Deloitte aclara que no hay necesariamente una burbuja y espera que el gasto vuelva a alinearse con los ingresos en los próximos trimestres. Ese ajuste vendría del consumo, porque los salarios por hora se desaceleran y la demografía limita el crecimiento del empleo. Por ello, la firma proyecta que el consumo real crezca 2% en 2026 y 1.4% en 2027.",
        "Para el negocio, el margen de error se reduce. Parte del dinamismo económico proviene de la inversión en inteligencia artificial y del efecto riqueza de la bolsa, mientras la inflación sigue por encima de la meta, con un alza de 3.4% en el índice PCE subyacente en agosto. En el escenario más pesimista de Deloitte, una corrección de 35% en la bolsa elevaría el desempleo a 7.2%. Con tan poco ahorro, cualquier debilitamiento de esos soportes impactaría de inmediato en la demanda.",
        "Para el consumo masivo, la señal es de cautela: el comprador que hoy sostiene las ventas gasta más de lo que gana, y Deloitte no considera sostenible ese ritmo. Aunque los datos corresponden a Estados Unidos, reflejan el pulso del mercado de consumo más grande del mundo."
      ]
    },
    articulo_en: {
      "bajada": "US households are sustaining their consumption by spending more than they earn, and Deloitte expects the adjustment to come from spending.",
      "parrafos": [
        "The US consumer is spending faster than income is growing. Deloitte's economic forecast for Q3 2026 shows that in July consumer spending grew 5.9% year over year, compared with 4.5% for disposable income and 3.5% for wages. The signal matters because consumption drives much of the economy, and today it does so with a shrinking financial cushion.",
        "The trend has lasted more than two years and has already eroded much of households' savings. Spending has outpaced income since June 2024, and the gap widened this year. As a result, the personal saving rate has been at 3% or lower since April 2026, a situation recorded in only 41 of the 807 months on record, almost all between 2005 and 2008. Households are sustaining their spending at the expense of their financial cushion.",
        "The central scenario is a slowdown, not a break. Deloitte clarifies that there is not necessarily a bubble and expects spending to realign with income in the coming quarters. That adjustment would come from consumption, because hourly wage growth is slowing and demographics limit job growth. The firm therefore projects real consumer spending growth of 2% in 2026 and 1.4% in 2027.",
        "For the business, the margin for error is narrowing. Part of the economy's momentum comes from investment in artificial intelligence and the stock-market wealth effect, while inflation remains above target, with core PCE prices up 3.4% in August. In Deloitte's most pessimistic scenario, a 35% stock-market correction would push unemployment to 7.2%. With savings this low, any weakening of those supports would hit demand immediately.",
        "For consumer goods, the signal is caution: the shopper sustaining sales today is spending more than they earn, and Deloitte does not consider that pace sustainable. Although the data is for the United States, it reflects the pulse of the world's largest consumer market."
      ]
    },
    cita: {
      "original": "such low saving rates are unusual",
      "traduccion_es": "tasas de ahorro tan bajas son poco frecuentes",
      "autor_es": "Deloitte",
      "autor_en": "Deloitte"
    },
    preguntas_es: [
      "¿Qué supuestos de demanda incluyen los planes comerciales para 2027 si el consumidor reduce su gasto?",
      "¿Qué categorías del portafolio son más sensibles a un ajuste en el gasto de los hogares?",
      "¿Cómo se prepara a los equipos comerciales para un cambio de ciclo después de un periodo de crecimiento?"
    ],
    preguntas_en: [
      "What demand assumptions do the commercial plans for 2027 include if consumers reduce their spending?",
      "Which categories in the portfolio are most sensitive to an adjustment in household spending?",
      "How are commercial teams prepared for a turn in the cycle after a period of growth?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-deloitte-human-capital",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Cultura",
    esEjemplo: false,
    publicado: "2026-10-21",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-03-04",
    anio: "2026",
    fuente: "Deloitte",
    estudio_es: "2026 Global Human Capital Trends",
    estudio_en: "2026 Global Human Capital Trends",
    link: "https://www.deloitte.com/us/en/insights/topics/talent/human-capital-trends.html",
    region_es: "Global (89 países)",
    region_en: "Global (89 countries)",
    hallazgo_es: "7 de cada 10 líderes ven la velocidad y la agilidad como su principal estrategia competitiva",
    hallazgo_en: "7 in 10 leaders see speed and agility as their main competitive strategy",
    dato_clave_es: "7 de cada 10 líderes apuestan por la velocidad y la agilidad como principal estrategia competitiva, pero las empresas con un enfoque de IA centrado solo en la tecnología tienen 1.6 veces más probabilidad de no superar sus expectativas de retorno que las que priorizan a las personas. Para las organizaciones, significa que la velocidad que genera valor depende de cómo las personas trabajan con la tecnología, no solo de adoptarla.",
    dato_clave_en: "7 in 10 leaders are betting on speed and agility as their main competitive strategy, but companies with a technology-only approach to AI are 1.6 times more likely to miss their return expectations than those that prioritize people. For organizations, it means that value-creating speed depends on how people work with technology, not just on adopting it.",
    contexto_es: "Informe 2026 Global Human Capital Trends de Deloitte, elaborado con Oxford Economics. Encuesta a más de 9,000 líderes de negocio y de recursos humanos en 89 países, complementada con encuestas a colaboradores, gerentes y ejecutivos, con más de 50 entrevistas y con una investigación adicional a 100 altos ejecutivos. Publicación: marzo de 2026.",
    contexto_en: "Deloitte's 2026 Global Human Capital Trends report, produced with Oxford Economics. Survey of more than 9,000 business and HR leaders in 89 countries, complemented by surveys of workers, managers and executives, more than 50 interviews and additional research with 100 C-suite executives. Published: March 2026.",
    puntos_es: [
      "**La velocidad se convierte en la principal ventaja competitiva.** 7 de cada 10 líderes afirman que su estrategia para los próximos tres años es ganar velocidad y agilidad.",
      "**La mayoría aborda la IA desde la tecnología.** En una investigación complementaria con 100 altos ejecutivos, 59% aplica un enfoque de IA centrado en la tecnología.",
      "**Ese enfoque se asocia con un menor retorno.** Esas empresas tienen 1.6 veces más probabilidad de no superar sus expectativas de retorno de la IA que las que priorizan a las personas; se trata de una asociación, no de una relación causal.",
      "**La IA genera un costo cultural poco visible.** Deloitte describe una \"deuda cultural\": la desalineación y la desconfianza que se acumulan cuando la IA cambia el trabajo sin conversaciones sobre esfuerzo, autoría y confianza.",
      "**El valor está en rediseñar el trabajo, no solo en hacerlo más eficiente.** El informe propone tres giros: de humano + máquina a humano x máquina, de la eficiencia a la creación de valor y de los planes estáticos a la gestión dinámica de capacidades."
    ],
    puntos_en: [
      "**Speed becomes the main competitive advantage.** 7 in 10 leaders say their strategy for the next three years is to be fast and nimble.",
      "**Most approach AI from a technology angle.** In complementary research with 100 C-suite executives, 59% take a technology-centered approach to AI.",
      "**That approach is associated with lower returns.** Those companies are 1.6 times more likely to miss their AI return expectations than those that prioritize people; this is an association, not a causal link.",
      "**AI creates a hidden cultural cost.** Deloitte describes \"cultural debt\": the misalignment and distrust that build up when AI changes work without conversations about effort, ownership and trust.",
      "**Value lies in redesigning work, not just making it more efficient.** The report proposes three shifts: from human + machine to human x machine, from efficiency to value creation and from static plans to dynamic management of capabilities."
    ],
    articulo_es: {
      "bajada": "Las organizaciones buscan acelerar con la IA, pero Deloitte concluye que la ventaja competitiva no está en la tecnología, que cualquiera puede replicar, sino en cómo las personas trabajan con ella.",
      "parrafos": [
        "La velocidad se ha convertido en la principal apuesta competitiva de las organizaciones. El informe 2026 Global Human Capital Trends de Deloitte, basado en más de 9,000 líderes de negocio y de recursos humanos de 89 países, muestra que 7 de cada 10 tienen como estrategia para los próximos tres años ganar velocidad y agilidad. Según la firma, la IA comprime la curva de crecimiento de los negocios: acelera el ascenso y adelanta el estancamiento, por lo que el tiempo para capturar valor en cada etapa se acorta.",
        "La forma de ganar esa velocidad, sin embargo, no es la que la mayoría eligió. En una investigación complementaria con 100 altos ejecutivos, 59% aplica un enfoque de IA centrado en la tecnología. Esas empresas tienen 1.6 veces más probabilidad de no superar sus expectativas de retorno que las que priorizan a las personas. Aunque se trata de una asociación y no de una relación causal, el dato indica que apostar solo por la tecnología no asegura resultados, porque la IA está al alcance de todos y es fácil de replicar.",
        "Detrás de esa brecha aparece un costo menos visible, que Deloitte denomina \"deuda cultural\". Es la desalineación y la desconfianza que se acumulan cuando la IA modifica el trabajo sin que se converse sobre qué cuenta como esfuerzo, quién responde por un resultado o qué es justo. De acuerdo con el informe, la mayoría de las organizaciones rara vez evalúa estos efectos. En consecuencia, el costo de la IA se mide también en confianza, no solo en inversión.",
        "Para el negocio, el informe plantea tres cambios de enfoque. El primero es pasar de humano + máquina a humano x máquina, es decir, rediseñar el trabajo para que ambos se potencien. Los otros dos son pasar de la eficiencia de costos a la creación de valor, y de los planes estáticos a una gestión dinámica de capacidades. Deloitte cuestiona además la gestión del cambio tradicional y propone aprender en el propio flujo de trabajo, con la IA como apoyo.",
        "La conclusión del informe es directa: la tecnología se puede replicar, la forma en que las personas trabajan con ella no. Esa diferencia es la que convierte la velocidad en ventaja competitiva."
      ]
    },
    articulo_en: {
      "bajada": "Organizations want to accelerate with AI, but Deloitte concludes that competitive advantage lies not in the technology, which anyone can replicate, but in how people work with it.",
      "parrafos": [
        "Speed has become organizations' main competitive bet. Deloitte's 2026 Global Human Capital Trends report, based on more than 9,000 business and HR leaders in 89 countries, shows that 7 in 10 name being fast and nimble as their strategy for the next three years. According to the firm, AI compresses the business growth curve: it speeds up the climb and brings the plateau forward, so the window to capture value at each stage is shrinking.",
        "The way to gain that speed, however, is not the one most have chosen. In complementary research with 100 C-suite executives, 59% take a technology-centered approach to AI. Those companies are 1.6 times more likely to miss their return expectations than those that prioritize people. Although this is an association rather than a causal link, it indicates that betting on technology alone does not guarantee results, because AI is within everyone's reach and easy to replicate.",
        "Behind that gap lies a less visible cost, which Deloitte calls \"cultural debt.\" It is the misalignment and distrust that build up when AI changes work without conversations about what counts as effort, who is accountable for an outcome or what is fair. According to the report, most organizations rarely assess these effects. As a result, the cost of AI is also measured in trust, not only in investment.",
        "For the business, the report sets out three shifts in approach. The first is moving from human + machine to human x machine, that is, redesigning work so that each strengthens the other. The other two are moving from cost efficiency to value creation, and from static plans to dynamic management of capabilities. Deloitte also questions traditional change management and proposes learning in the flow of work, with AI as support.",
        "The report's conclusion is direct: technology can be replicated, but the way people work with it cannot. That difference is what turns speed into competitive advantage."
      ]
    },
    cita: {
      "original": "Technology—especially something as increasingly ubiquitous as AI—is replicable. People aren't.",
      "traduccion_es": "La tecnología, sobre todo algo tan omnipresente como la IA, se puede replicar. Las personas no.",
      "autor_es": "Deloitte",
      "autor_en": "Deloitte"
    },
    preguntas_es: [
      "¿Qué peso tienen las personas y la cultura en los indicadores con que hoy se evalúa el retorno de la IA?",
      "¿Qué instancia de la organización revisa los efectos culturales de la IA sobre el esfuerzo, la autoría y la confianza?",
      "¿Cómo se integra el aprendizaje en el trabajo diario cuando la capacitación tradicional no sigue el ritmo del cambio?"
    ],
    preguntas_en: [
      "How much weight do people and culture carry in the indicators currently used to assess AI's return?",
      "Which body in the organization reviews AI's cultural effects on effort, ownership and trust?",
      "How is learning built into daily work when traditional training cannot keep pace with change?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },

  // ---------- Conectar ----------
  {
    id: "h-2026-10-pwc-fs-cambio",
    industria: "servicios_financieros",
    tema: "gestion_cambio",
    subtema: "Adopción",
    esEjemplo: false,
    publicado: "2026-10-21",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-08-03",
    anio: "2026",
    fuente: "PwC",
    estudio_es: "2026 Financial Services Workforce AI Survey",
    estudio_en: "2026 Financial Services Workforce AI Survey",
    link: "https://www.pwc.com/us/en/industries/financial-services/library/ai-workforce-gap-financial-services.html",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "4 de cada 10 líderes de servicios financieros en EE.UU. ven a sus equipos abrumados por el ritmo de cambio de la IA",
    hallazgo_en: "4 in 10 US financial services leaders see their teams overwhelmed by the pace of AI-driven change",
    dato_clave_es: "40% de los ejecutivos de servicios financieros percibe a sus equipos abrumados por el ritmo del cambio, y 34% identifica la fatiga de cambio, el desgaste que produce encadenar cambios sin pausa, como una barrera para escalar la IA. Para las organizaciones, significa que la capacidad de las personas para asimilar el cambio se ha convertido en un límite real para la velocidad de adopción.",
    dato_clave_en: "40% of financial services executives see their teams as overwhelmed by the pace of change, and 34% cite change fatigue, the strain of back-to-back change, as a barrier to scaling AI. For organizations, it means that people's capacity to absorb change has become a real limit on the speed of adoption.",
    contexto_es: "Encuesta de PwC (2026 Financial Services Workforce AI Survey) a 1,004 ejecutivos con cargo de director o superior en firmas de servicios financieros de EE.UU. con ingresos de al menos US$500 millones, de los segmentos de gestión de activos, banca, seguros y fondos de capital privado. Trabajo de campo: del 12 al 22 de mayo de 2026. Publicación: agosto de 2026.",
    contexto_en: "PwC survey (2026 Financial Services Workforce AI Survey) of 1,004 executives at director level or above at US financial services firms with at least US$500 million in revenue, across asset management, banking, insurance and private equity. Fieldwork: May 12–22, 2026. Published: August 2026.",
    puntos_es: [
      "**La inseguridad laboral frena la adopción.** 44% de los ejecutivos señala que sus colaboradores temen perder su empleo o que la IA cambie su rol.",
      "**La IA se usa por obligación más que por convicción.** 43% indica que sus equipos usan IA solo cuando se les exige, no por iniciativa propia.",
      "**El ritmo del cambio supera la capacidad de los equipos.** 40% afirma que sus colaboradores se sienten abrumados por la velocidad de los cambios.",
      "**El desgaste ya limita la escala de la IA.** 34% identifica la fatiga de cambio como una barrera clave para escalar la tecnología.",
      "**La presión por acelerar es casi unánime.** 90% considera que las firmas deben habituarse a moverse rápido, y 77% percibe que su organización no avanza al ritmo de la innovación en IA."
    ],
    puntos_en: [
      "**Job insecurity is slowing adoption.** 44% of executives say employees fear losing their jobs or having AI change their roles.",
      "**AI is used out of obligation more than conviction.** 43% say their teams use AI only when required, not on their own initiative.",
      "**The pace of change exceeds teams' capacity.** 40% say employees feel overwhelmed by the speed of change.",
      "**Strain is already limiting AI at scale.** 34% cite change fatigue as a key barrier to scaling the technology.",
      "**Pressure to accelerate is nearly unanimous.** 90% believe firms need to get used to moving quickly, and 77% feel their organization is not keeping pace with AI innovation."
    ],
    articulo_es: {
      "bajada": "Las firmas financieras de EE.UU. quieren acelerar la adopción de la IA, pero su principal límite es interno: equipos que la viven con temor, cansancio y más por obligación que por convicción.",
      "parrafos": [
        "La adopción de la IA en servicios financieros enfrenta un freno interno. La encuesta de PwC a más de mil ejecutivos de firmas de EE.UU. muestra que 40% percibe a sus colaboradores abrumados por el ritmo del cambio. La señal pesa porque surge en un sector que quiere acelerar: 90% considera que las firmas deben habituarse a moverse rápido y 77% percibe que la suya no avanza al ritmo de la innovación.",
        "El malestar se traduce en una adopción por obligación más que por convicción. 44% de los ejecutivos señala que sus colaboradores temen perder el empleo o que su rol cambie, y 43% que solo usan IA cuando se les exige. Además, 34% identifica la fatiga de cambio como una barrera para escalar la tecnología. En conjunto, estas cifras muestran que la velocidad buscada supera la capacidad de los equipos para acompañarla.",
        "Esos temores tienen fundamento en las propias expectativas de la dirección. Casi ocho de cada diez ejecutivos esperan que su plantilla se reduzca al menos 20% en cinco años. PwC advierte contra los recortes apresurados basados en modelos que podrían no cumplirse, y sostiene que cualquier reducción debe derivarse de la estrategia, no sustituirla. Por lo tanto, la inquietud de los colaboradores es una lectura razonable del contexto, no un problema de actitud.",
        "Para el negocio, el cambio sin gestionar también se convierte en un riesgo de control. Más de la mitad de los ejecutivos reconoce que sus colaboradores usan herramientas no aprobadas al menos de forma moderada, práctica conocida como IA \"en la sombra\", y 90% considera que genera riesgo regulatorio. En un sector tan regulado, esa exposición se suma a la pérdida de productividad. Por ello, PwC propone un programa formal con reglas claras sobre quién usa qué herramientas y con qué fin.",
        "La primera recomendación de PwC es brindar tranquilidad: aclarar expectativas, explicar cómo funcionará la organización con IA y asegurar las habilidades para esa transición. La velocidad que buscan las firmas depende, en buena medida, de que sus equipos comprendan el rumbo."
      ]
    },
    articulo_en: {
      "bajada": "US financial firms want to accelerate AI adoption, but their main constraint is internal: teams experiencing it with fear, fatigue and more out of obligation than conviction.",
      "parrafos": [
        "AI adoption in financial services faces an internal brake. PwC's survey of more than a thousand executives at US firms shows that 40% see their employees as overwhelmed by the pace of change. The signal carries weight because it comes from a sector intent on speed: 90% believe firms need to get used to moving quickly, and 77% feel their own is not keeping pace with innovation.",
        "The unease translates into adoption driven by obligation rather than conviction. 44% of executives say employees fear losing their jobs or seeing their roles change, and 43% that they use AI only when required. In addition, 34% cite change fatigue as a barrier to scaling the technology. Together, these figures show that the desired speed exceeds teams' capacity to keep up.",
        "Those fears are grounded in leadership's own expectations. Nearly eight in ten executives expect their workforce to shrink by at least 20% within five years. PwC warns against hasty cuts based on models that may not materialize and argues that any reduction should follow from strategy rather than replace it. Employees' concern is therefore a reasonable reading of the context, not an attitude problem.",
        "For the business, unmanaged change also becomes a control risk. More than half of executives acknowledge that employees use non-approved tools at least to a moderate extent, a practice known as \"shadow AI\", and 90% believe it creates regulatory risk. In such a heavily regulated sector, that exposure adds to lost productivity. PwC therefore proposes a formal program with clear rules on who uses which tools and for what purpose.",
        "PwC's first recommendation is to provide reassurance: clarify expectations, explain how the organization will operate with AI and secure the skills for that transition. The speed these firms seek depends largely on their teams understanding the direction."
      ]
    },
    cita: {
      "original": "Reassure your people.",
      "traduccion_es": "Tranquilizar a su gente.",
      "autor_es": "PwC, primera recomendación del estudio",
      "autor_en": "PwC, the study's first recommendation"
    },
    preguntas_es: [
      "¿Qué relato sobre el futuro de los roles con IA conocen hoy los equipos, y quién lo comunica?",
      "¿Cómo se distingue en la organización la resistencia al cambio de la fatiga que produce acumular iniciativas?",
      "¿Qué revela el uso de herramientas no aprobadas sobre la utilidad y la confianza en las herramientas oficiales?"
    ],
    preguntas_en: [
      "What narrative about the future of roles with AI do teams know today, and who communicates it?",
      "How does the organization distinguish resistance to change from the fatigue caused by stacking initiatives?",
      "What does the use of non-approved tools reveal about the usefulness of, and trust in, official tools?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-pwc-fs-ia",
    industria: "servicios_financieros",
    tema: "ia_personas",
    subtema: "Rediseño de roles y habilidades",
    esEjemplo: false,
    publicado: "2026-10-21",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-08-03",
    anio: "2026",
    fuente: "PwC",
    estudio_es: "2026 Financial Services Workforce AI Survey",
    estudio_en: "2026 Financial Services Workforce AI Survey",
    link: "https://www.pwc.com/us/en/industries/financial-services/library/ai-workforce-gap-financial-services.html",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "8 de cada 10 líderes de servicios financieros en EE.UU. prevén que la IA reduzca su personal al menos 20%",
    hallazgo_en: "8 in 10 US financial services leaders expect AI to reduce their workforce by at least 20%",
    dato_clave_es: "Casi 8 de cada 10 ejecutivos de servicios financieros anticipan una plantilla al menos 20% más pequeña en cinco años, pero entre quienes ya proyectaron el impacto de la IA, solo 50% analizó cómo rediseñar los procesos. Para las organizaciones, significa que el recorte se está calculando antes de definir cómo será el trabajo que permanece.",
    dato_clave_en: "Nearly 8 in 10 financial services executives expect a workforce at least 20% smaller within five years, but among those who have already modeled AI's impact, only 50% have analyzed how to redesign processes. For organizations, it means that cuts are being calculated before defining what the remaining work will look like.",
    contexto_es: "Encuesta de PwC (2026 Financial Services Workforce AI Survey) a 1,004 ejecutivos con cargo de director o superior en firmas de servicios financieros de EE.UU. con ingresos de al menos US$500 millones. Trabajo de campo: del 12 al 22 de mayo de 2026. Publicación: agosto de 2026.",
    contexto_en: "PwC survey (2026 Financial Services Workforce AI Survey) of 1,004 executives at director level or above at US financial services firms with at least US$500 million in revenue. Fieldwork: May 12–22, 2026. Published: August 2026.",
    puntos_es: [
      "**El sector ya da por hecho una organización más pequeña.** Casi 8 de cada 10 ejecutivos esperan que su plantilla se reduzca al menos 20% en los próximos cinco años.",
      "**Se planifica el tamaño, pero no el trabajo.** 42% ya elaboró un modelo general del impacto de la IA en toda la empresa, aunque solo 50% de ese grupo analizó cómo rediseñar procesos.",
      "**Los recortes se concentran en la base de la futura cantera de líderes.** Los puestos de entrada (30%) y la gerencia media (26%) se consideran los más expuestos.",
      "**Las habilidades en IA ya se pagan con prima.** 91% está elevando la compensación de quienes tienen habilidades en IA, y 86% considera que, para muchos nuevos ingresos, la formación en IA vale más que un MBA.",
      "**El talento se busca afuera y se desarrolla adentro.** 62% planea contratar talento con habilidades en IA y 61% prevé capacitar o reconvertir a sus colaboradores actuales."
    ],
    puntos_en: [
      "**The sector already assumes a smaller organization.** Nearly 8 in 10 executives expect their workforce to shrink by at least 20% over the next five years.",
      "**Size is being planned, but work is not.** 42% have built a high-level, enterprise-wide model of AI's impact, but only 50% of that group have analyzed how to redesign processes.",
      "**Cuts are concentrated where future leaders come from.** Entry-level roles (30%) and middle management (26%) are considered the most exposed.",
      "**AI skills already command a premium.** 91% are raising pay for employees with AI skills, and 86% believe that, for many new hires, AI training is worth more than an MBA.",
      "**Talent is sought outside and developed inside.** 62% plan to hire talent with AI skills and 61% plan to upskill or reskill current employees."
    ],
    articulo_es: {
      "bajada": "Las firmas financieras anticipan una plantilla mucho más reducida por efecto de la IA, pero pocas han definido cómo se organizará el trabajo después.",
      "parrafos": [
        "El sector financiero de EE.UU. ya da por hecho que la IA reducirá sus equipos. La encuesta de PwC a más de mil ejecutivos de firmas del sector muestra que casi ocho de cada diez esperan una plantilla al menos 20% más pequeña en cinco años. No es un ajuste marginal, sino un cambio de escala en toda la organización, lo que vuelve clave saber cómo se trabajará después.",
        "La planificación, sin embargo, se queda en el cálculo. 42% ya elaboró un modelo general del impacto de la IA en toda la empresa, pero solo 50% de ese grupo analizó cómo rediseñar procesos y flujos de trabajo. A ello se suma la principal barrera para escalar la IA: 41% menciona datos fragmentados o de baja calidad, lo que dificulta incluso conocer qué roles y habilidades existen hoy. Las firmas saben cuánto reducir, pero no cómo será el trabajo que permanece.",
        "El impacto se concentra donde se forman los líderes del futuro. 30% de los ejecutivos identifica los puestos de entrada como los más vulnerables, seguidos por la gerencia media (26%). PwC advierte que menos puestos de entrada hoy implican una base más reducida de la cual surgirán los gerentes de mañana. Un recorte que hoy parece eficiente puede debilitar la sucesión de liderazgo.",
        "Para el negocio, la IA ya modifica el valor del talento antes de demostrar su retorno. 91% está elevando la compensación de quienes tienen habilidades en IA, y 86% considera que, para muchos nuevos ingresos, esa formación vale más que un MBA. Sin embargo, 77% reconoce que la mayoría de sus inversiones en IA todavía no genera un retorno medible. Las firmas invierten con fuerza en estas habilidades sin evidencia aún de su rendimiento.",
        "El estudio describe un avance a dos velocidades: rapidez para proyectar recortes y pagar más por la IA, lentitud para rediseñar el trabajo. De esa distancia dependerá que la reducción de plantilla genere eficiencia o solo una organización más pequeña."
      ]
    },
    articulo_en: {
      "bajada": "Financial firms expect a much smaller workforce as a result of AI, but few have defined how work will be organized afterwards.",
      "parrafos": [
        "The US financial sector already takes for granted that AI will shrink its teams. PwC's survey of more than a thousand executives at firms in the sector shows that nearly eight in ten expect a workforce at least 20% smaller within five years. This is not a marginal adjustment but a change in scale across the organization, which makes it critical to know how work will be done afterwards.",
        "Planning, however, stops at the calculation. 42% have built a high-level model of AI's impact across the company, but only 50% of that group have analyzed how to redesign processes and workflows. Added to this is the main barrier to scaling AI: 41% cite fragmented or low-quality data, which makes it difficult even to know which roles and skills exist today. Firms know how much to cut, but not what the remaining work will look like.",
        "The impact is concentrated where future leaders are developed. 30% of executives identify entry-level roles as the most vulnerable, followed by middle management (26%). PwC warns that fewer entry-level roles today mean a smaller base from which tomorrow's managers will emerge. A cut that looks efficient today may weaken leadership succession.",
        "For the business, AI is already changing the value of talent before proving its return. 91% are raising pay for employees with AI skills, and 86% believe that, for many new hires, that training is worth more than an MBA. However, 77% acknowledge that most of their AI investments are not yet delivering a measurable return. Firms are investing heavily in these skills without yet having evidence of their payoff.",
        "The study describes progress at two speeds: quick to model cuts and pay more for AI, slow to redesign work. Whether workforce reduction brings efficiency or simply a smaller organization will depend on that gap."
      ]
    },
    cita: {
      "original": "They're often planning for a smaller workforce—and hoping AI fills the gap.",
      "traduccion_es": "Con frecuencia planifican una fuerza laboral más pequeña y esperan que la IA cubra la brecha.",
      "autor_es": "PwC",
      "autor_en": "PwC"
    },
    preguntas_es: [
      "¿Qué procesos se han rediseñado antes de definir las metas de reducción de plantilla?",
      "¿Cómo se asegura la formación de futuros líderes si se reducen los puestos de entrada y la gerencia media?",
      "¿Qué se comunica a los equipos cuando la organización ya proyectó recortes que aún no ha anunciado?"
    ],
    preguntas_en: [
      "Which processes have been redesigned before workforce reduction targets are set?",
      "How is the development of future leaders secured if entry-level and middle-management roles are reduced?",
      "What is communicated to teams when the organization has already modeled cuts it has not yet announced?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-bain-life-sciences",
    industria: "life_sciences",
    tema: "liderazgo_cultura",
    subtema: "Comunicación interna",
    esEjemplo: false,
    publicado: "2026-10-21",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-02-11",
    anio: "2026",
    fuente: "Bain & Company",
    estudio_es: "Life Sciences' AI Momentum Requires a Workforce Redesign",
    estudio_en: "Life Sciences' AI Momentum Requires a Workforce Redesign",
    link: "https://www.bain.com/insights/life-sciences-ai-momentum-requires-a-workforce-redesign-snap-chart/",
    region_es: "Global",
    region_en: "Global",
    hallazgo_es: "80% de las empresas farmacéuticas y de salud que escalan la IA explica a sus equipos cómo cambiarán sus roles",
    hallazgo_en: "80% of life sciences companies scaling AI explain to their teams how roles will change",
    dato_clave_es: "80% de las empresas farmacéuticas y de salud que escalan la IA comunica a sus equipos cómo cambiarán los roles, frente a 7% de las que recién la exploran; aun así, solo 20% de las más avanzadas convirtió esa visión en decisiones para toda la organización. Para las organizaciones, significa que explicar el futuro del trabajo es condición para escalar la IA, y que el reto siguiente es traducir ese relato en decisiones.",
    dato_clave_en: "80% of life sciences companies scaling AI tell their teams how roles will change, compared with 7% of those just exploring it; even so, only 20% of the most advanced have turned that vision into organization-wide decisions. For organizations, it means that explaining the future of work is a condition for scaling AI, and that the next challenge is turning that narrative into decisions.",
    contexto_es: "Gráfico de investigación de Bain & Company basado en su encuesta Scaling AI in Life Sciences, aplicada a 133 ejecutivos de la industria farmacéutica y de salud. Trabajo de campo: cuarto trimestre de 2025. Publicación: febrero de 2026.",
    contexto_en: "Bain & Company research chart based on its Scaling AI in Life Sciences survey of 133 executives in the life sciences industry. Fieldwork: Q4 2025. Published: February 2026.",
    puntos_es: [
      "**Explicar el futuro de los roles distingue a quienes escalan la IA.** 80% de las empresas que escalan con éxito comunica cómo evolucionarán los roles, las habilidades y los equipos mixtos de personas e IA.",
      "**Entre las rezagadas, esa conversación casi no existe.** Solo 7% de las empresas que recién exploran la IA comunica esa visión.",
      "**La visión todavía no se traduce en decisiones.** Solo 20% de las empresas que escalan convirtió esa visión en decisiones para toda la organización.",
      "**Las más avanzadas forman talento en lugar de esperarlo.** Más de la mitad de las que escalan ya capacitó a sus equipos, contrató talento en IA o trasladó personas entre áreas, frente a 20% o menos de las que exploran.",
      "**La escasez de talento sigue siendo el freno principal.** La falta global de especialistas en IA es uno de los mayores obstáculos para escalar."
    ],
    puntos_en: [
      "**Explaining the future of roles sets AI scalers apart.** 80% of companies successfully scaling AI communicate how roles, skills and hybrid human-AI teams will evolve.",
      "**Among laggards, that conversation barely exists.** Only 7% of companies just exploring AI communicate that vision.",
      "**The vision has not yet turned into decisions.** Only 20% of scaling companies have translated that vision into organization-wide decisions.",
      "**The most advanced build talent instead of waiting for it.** More than half of scalers have trained their teams, hired AI talent or moved people across functions, compared with 20% or fewer of explorers.",
      "**Talent scarcity remains the main constraint.** The global shortage of AI specialists is one of the biggest obstacles to scaling."
    ],
    articulo_es: {
      "bajada": "En el sector farmacéutico y de salud, las empresas que escalan la IA explican a sus equipos cómo cambiarán sus roles, pero pocas han traducido esa visión en decisiones concretas.",
      "parrafos": [
        "Explicar el futuro de los roles distingue a las empresas que logran escalar la IA. La investigación Life Sciences' AI Momentum Requires a Workforce Redesign, de Bain & Company, se basa en una encuesta a 133 ejecutivos del sector. Entre las empresas que escalan con éxito, 80% comunica cómo evolucionarán los roles, las habilidades y los equipos mixtos de personas e IA; entre las que recién exploran, solo 7% lo hace. La comunicación sobre el trabajo aparece así como una de las diferencias más marcadas entre ambos grupos.",
        "Esa visión va acompañada de decisiones sobre el talento. Más de la mitad de las empresas que escalan ya capacitó a sus equipos, contrató talento en IA o trasladó personas entre áreas, frente a 20% o menos de las que exploran. Ante la escasez global de especialistas en IA, uno de los principales obstáculos para escalar, las más avanzadas no esperan a contratar: también forman. Explicar el rumbo y movilizar a las personas avanzan de manera conjunta.",
        "Tener una visión, sin embargo, no equivale a ejecutarla. Solo 20% de las empresas que escalan convirtió esa visión en decisiones concretas para toda la organización. Bain concluye que la planificación estratégica de la fuerza laboral todavía está en una etapa temprana en toda la industria. Incluso entre las más avanzadas, la comunicación del rumbo va por delante de la organización del trabajo.",
        "Para el negocio, el desafío es pasar de los pilotos a cambios a escala. En una investigación relacionada, Bain señala la falta de respaldo de la alta dirección como una de las razones por las que muchas empresas no logran escalar la IA. En un sector con escasez de talento especializado, la claridad sobre el futuro de cada rol incide directamente en la capacidad de atraer y retener a quienes asumirán el trabajo nuevo.",
        "Las empresas que avanzan con la IA no solo cambian sistemas: explican a sus equipos hacia dónde va su trabajo. El paso pendiente, incluso para ellas, es convertir ese relato en decisiones."
      ]
    },
    articulo_en: {
      "bajada": "In life sciences, companies scaling AI explain to their teams how their roles will change, but few have translated that vision into concrete decisions.",
      "parrafos": [
        "Explaining the future of roles sets apart the companies that manage to scale AI. Bain & Company's research Life Sciences' AI Momentum Requires a Workforce Redesign is based on a survey of 133 industry executives. Among companies scaling successfully, 80% communicate how roles, skills and hybrid human-AI teams will evolve; among those just exploring, only 7% do. Communication about work thus stands out as one of the sharpest differences between the two groups.",
        "That vision is accompanied by decisions on talent. More than half of scaling companies have trained their teams, hired AI talent or moved people across functions, compared with 20% or fewer of explorers. Facing a global shortage of AI specialists, one of the main obstacles to scaling, the most advanced do not wait to hire: they also develop. Explaining the direction and mobilizing people advance together.",
        "Having a vision, however, is not the same as executing it. Only 20% of scaling companies have turned that vision into concrete organization-wide decisions. Bain concludes that strategic workforce planning is still at an early stage across the industry. Even among the most advanced, communication of the direction is ahead of the organization of work.",
        "For the business, the challenge is moving from pilots to change at scale. In related research, Bain points to a lack of senior leadership backing as one reason many companies fail to scale AI. In a sector short on specialized talent, clarity about the future of each role directly affects the ability to attract and retain those who will take on the new work.",
        "Companies advancing with AI do not only change systems: they explain to their teams where their work is headed. The pending step, even for them, is turning that narrative into decisions."
      ]
    },
    cita: {
      "original": "AI scalers aren't waiting for new talent—they're building it.",
      "traduccion_es": "Las empresas que escalan la IA no esperan nuevo talento: lo están construyendo.",
      "autor_es": "Bain & Company",
      "autor_en": "Bain & Company"
    },
    preguntas_es: [
      "¿Qué saben hoy los equipos sobre cómo la IA cambiará sus roles en los próximos años?",
      "¿Qué decisiones concretas de talento se han derivado de la visión de IA de la organización?",
      "¿Cómo se reparten la dirección, Recursos Humanos y Tecnología la responsabilidad de comunicar ese rumbo?"
    ],
    preguntas_en: [
      "What do teams know today about how AI will change their roles in the coming years?",
      "Which concrete talent decisions have followed from the organization's AI vision?",
      "How do leadership, Human Resources and Technology share responsibility for communicating that direction?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-deloitte-consumo-ia",
    industria: "consumo_masivo",
    tema: "ia_personas",
    subtema: "Rediseño de roles y habilidades",
    esEjemplo: false,
    publicado: "2026-10-21",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-03-01",
    anio: "2026",
    fuente: "Deloitte AI Institute",
    estudio_es: "State of AI in the Consumer Industry",
    estudio_en: "State of AI in the Consumer Industry",
    link: "https://www.deloitte.com/content/dam/assets-shared/docs/about/2026/state-of-ai-consumer.pdf",
    region_es: "Global (24 países)",
    region_en: "Global (24 countries)",
    hallazgo_es: "82% de las empresas de consumo masivo no ha rediseñado sus puestos de trabajo en torno a la IA",
    hallazgo_en: "82% of consumer companies have not redesigned their jobs around AI",
    dato_clave_es: "82% de las empresas de consumo masivo no ha rediseñado sus puestos en torno a la IA, aunque el acceso a herramientas aprobadas pasó de menos de 30% a cerca de 60% de los colaboradores en un año; solo 25% de quienes tienen acceso la usa en más del 60% de su trabajo diario. Para las organizaciones, significa que la inversión en herramientas no rendirá todo su valor mientras el trabajo siga organizado como antes.",
    dato_clave_en: "82% of consumer companies have not redesigned jobs around AI, even though access to approved tools rose from under 30% to around 60% of employees in a year; only 25% of those with access use it in more than 60% of their daily work. For organizations, it means that the investment in tools will not deliver its full value while work remains organized as before.",
    contexto_es: "Edición para la industria de consumo masivo del informe State of AI in the Enterprise del Deloitte AI Institute. Se basa en 963 líderes de negocio y de tecnología de empresas de consumo masivo, dentro de una encuesta a 3,235 ejecutivos en 24 países. Trabajo de campo: agosto y septiembre de 2025. Publicación: marzo de 2026.",
    contexto_en: "Consumer-industry edition of the Deloitte AI Institute's State of AI in the Enterprise report. It is based on 963 business and IT leaders at consumer companies, within a survey of 3,235 executives in 24 countries. Fieldwork: August and September 2025. Published: March 2026.",
    puntos_es: [
      "**El acceso a la IA se duplicó en un año.** Las herramientas de IA aprobadas pasaron de llegar a menos de 30% a cerca de 60% de los colaboradores.",
      "**El uso intensivo sigue siendo minoritario.** Solo 25% de quienes tienen acceso utiliza la IA en más del 60% de su trabajo diario.",
      "**Se forma a las personas, pero no se rediseña el trabajo.** 82% no ha rediseñado los puestos en torno a la IA, y 54% concentra su esfuerzo en capacitar a sus colaboradores.",
      "**La resistencia es minoritaria.** Entre los colaboradores no técnicos, 69% está entusiasmado (13%) o abierto a explorar la IA (56%), mientras que 24% la usa solo si se le exige (19%) o la evita (5%).",
      "**La adopción de agentes avanza más rápido que su gobierno.** 73% planea usar agentes de IA en dos años, pero solo 20% cuenta con un modelo maduro para gobernarlos."
    ],
    puntos_en: [
      "**Access to AI doubled in a year.** Approved AI tools went from reaching under 30% to around 60% of employees.",
      "**Intensive use remains a minority.** Only 25% of those with access use AI in more than 60% of their daily work.",
      "**People are trained, but work is not redesigned.** 82% have not redesigned jobs around AI, and 54% focus their efforts on training employees.",
      "**Resistance is a minority.** Among non-technical employees, 69% are enthusiastic (13%) or open to exploring AI (56%), while 24% use it only if required (19%) or avoid it (5%).",
      "**Agent adoption is moving faster than governance.** 73% plan to use AI agents within two years, but only 20% have a mature model to govern them."
    ],
    articulo_es: {
      "bajada": "Las empresas de consumo masivo ampliaron con rapidez el acceso de sus colaboradores a la IA, pero casi ninguna cambió la forma en que se organiza el trabajo.",
      "parrafos": [
        "Las empresas de consumo masivo entregan herramientas de IA sin rediseñar el trabajo que las rodea. La edición para la industria de consumo masivo del informe State of AI in the Enterprise de Deloitte, basada en 963 líderes de negocio y de tecnología, muestra que 82% no ha rediseñado sus puestos en torno a la IA. La acción más frecuente, adoptada por 54%, es capacitar a los colaboradores. Esa respuesta es necesaria, pero no modifica por sí sola cómo se organiza el trabajo diario.",
        "El acceso creció mucho más que el uso. En un año, las herramientas de IA aprobadas pasaron de llegar a menos de 30% a cerca de 60% de los colaboradores. Sin embargo, solo 25% de quienes tienen acceso utiliza la IA en más del 60% de su trabajo diario. En conjunto, estas cifras muestran que el acceso se duplicó mientras el uso intensivo sigue siendo minoritario.",
        "La brecha no responde a un rechazo generalizado de las personas. Entre los colaboradores no técnicos, 69% está entusiasmado o abierto a explorar la IA, mientras que 24% la usa solo si se le exige o la evita. El informe señala además que, aunque la dirección identifica la falta de habilidades como la principal barrera, menos de la mitad de las empresas hace ajustes importantes en su estrategia de talento. La distancia entre acceso y uso refleja, sobre todo, puestos que no han cambiado.",
        "Para el negocio, el impacto alcanza la estructura de puestos y las trayectorias profesionales. 82% espera que al menos 10% de sus puestos se automatice por completo en tres años, comenzando por tareas de entrada como el registro de datos o la atención básica al cliente. Los líderes entrevistados se preguntan dónde comenzarán entonces las carreras que antes empezaban en esos puestos. Para quienes permanecen, el trabajo ya cambia: un responsable de categoría recibe ahora recomendaciones de precio y surtido de la IA y debe decidir cuándo confiar en ellas.",
        "La industria avanzó con rapidez en la entrega de herramientas y con lentitud en la transformación del trabajo. Lo que falta ahora es definir qué función cumple cada persona con la tecnología que ya tiene."
      ]
    },
    articulo_en: {
      "bajada": "Consumer companies quickly expanded employee access to AI, but almost none changed the way work is organized.",
      "parrafos": [
        "Consumer companies are providing AI tools without redesigning the work around them. The consumer-industry edition of Deloitte's State of AI in the Enterprise report, based on 963 business and technology leaders, shows that 82% have not redesigned jobs around AI. The most common action, taken by 54%, is training employees. That response is necessary, but it does not by itself change how daily work is organized.",
        "Access has grown far more than use. In one year, approved AI tools went from reaching under 30% to around 60% of employees. However, only 25% of those with access use AI in more than 60% of their daily work. Together, these figures show that access doubled while intensive use remains a minority.",
        "The gap does not stem from widespread rejection by employees. Among non-technical employees, 69% are enthusiastic or open to exploring AI, while 24% use it only if required or avoid it. The report also notes that, although leadership identifies the lack of skills as the main barrier, fewer than half of companies are making significant changes to their talent strategy. The distance between access and use mainly reflects jobs that have not changed.",
        "For the business, the impact extends to job structures and career paths. 82% expect at least 10% of their jobs to be fully automated within three years, starting with entry-level tasks such as data entry or basic customer support. The leaders interviewed ask where careers that used to start in those roles will begin. For those who remain, work is already changing: a category manager now receives AI pricing and assortment recommendations and must decide when to trust them.",
        "The industry moved quickly to provide tools and slowly to transform work. What is needed now is to define the role each person plays with the technology already in place."
      ]
    },
    cita: {
      "original": "We thought we were going to automate jobs. The truth is, you're not.",
      "traduccion_es": "Creíamos que íbamos a automatizar puestos de trabajo. La verdad es que no.",
      "autor_es": "Exvicepresidente de una organización global, entrevistado por Deloitte",
      "autor_en": "Former vice president at a major global organization, interviewed by Deloitte"
    },
    preguntas_es: [
      "¿Qué puestos de la organización deberían rediseñarse primero para que el acceso a la IA se traduzca en valor?",
      "¿Dónde comenzarán las trayectorias profesionales si se automatizan las tareas de entrada?",
      "¿Qué acompañamiento reciben los colaboradores que hoy usan la IA solo porque se les exige?"
    ],
    preguntas_en: [
      "Which roles in the organization should be redesigned first so that access to AI translates into value?",
      "Where will career paths begin if entry-level tasks are automated?",
      "What support do employees who use AI only because it is required receive today?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  // ---------- Búsqueda semanal del 26 de octubre de 2026 ----------
  {
    id: "h-2026-10-deloitte-cambio",
    industria: null,
    tema: "gestion_cambio",
    subtema: "Gestión del cambio",
    esEjemplo: false,
    publicado: "2026-10-26",
    fecha: "2026-10-19",
    anio: "2026",
    fuente: "Deloitte",
    estudio_es: "Estudio de Gestión del Cambio 2026: el retorno de la inversión en el cambio",
    estudio_en: "2026 Change Management Study: The ROI of change",
    link: "https://www.deloitte.com/global/en/insights/topics/business-strategy-growth/change-management-roi.html",
    region_es: "Estados Unidos, Reino Unido, Australia y Canadá",
    region_en: "United States, United Kingdom, Australia and Canada",
    hallazgo_es: "70% de los líderes de cambio afirma que su última transformación no generó el valor esperado",
    hallazgo_en: "70% of change leaders say their latest transformation did not deliver the expected value",
    dato_clave_es: "70% de los líderes de cambio afirma que su transformación más reciente no generó el valor de negocio previsto, mientras que cada US$1 invertido en gestión del cambio se asocia con una mediana de US$4 de valor realizado. Para las organizaciones, significa que la gestión del cambio es una palanca de retorno y no un costo accesorio del proyecto.",
    dato_clave_en: "70% of change leaders say their most recent transformation fell short of its intended business value, while every US$1 invested in change management is associated with a median of US$4 in realized value. For organizations, it means that change management is a lever for returns, not an add-on project cost.",
    contexto_es: "Estudio de Gestión del Cambio 2026 de Deloitte, desarrollado con Workplace Intelligence y aplicado por Walr a 1,000 líderes de gestión del cambio en roles ejecutivos (51% de alta dirección, 37% directores o vicepresidentes y 12% otros ejecutivos) de Estados Unidos, Reino Unido, Australia y Canadá. Todos lideraron en los últimos dos años al menos una iniciativa de gran escala, con un presupuesto de US$1 millón o más o con alcance sobre varios equipos, funciones o unidades; la mediana del presupuesto de la iniciativa más reciente fue de US$10.6 millones. Trabajo de campo: junio y julio de 2026. Publicación: octubre de 2026.",
    contexto_en: "Deloitte's 2026 Change Management Study, developed with Workplace Intelligence and fielded by Walr among 1,000 change management leaders in executive roles (51% C-suite, 37% directors or vice presidents and 12% other executives) in the United States, United Kingdom, Australia and Canada. All had led at least one large-scale initiative in the past two years, with a budget of US$1 million or more or spanning multiple teams, functions or units; the median budget of the most recent initiative was US$10.6 million. Fieldwork: June and July 2026. Published: October 2026.",
    puntos_es: [
      "**La mayoría de las transformaciones no cumple su promesa de valor.** 70% afirma que su transformación más reciente no generó el valor previsto, y 55% tuvo que reiniciarla o corregir su rumbo de manera significativa.",
      "**La gestión del cambio tiene un retorno medible.** La mediana del retorno es de 4:1, y las empresas que más invierten tienen 1.7 veces más probabilidades de reportar una adopción superior a lo esperado.",
      "**Aun así, se presupuesta como un gasto y no como una capacidad.** 60% indica que su empresa trata la gestión del cambio como un costo de proyecto y no como una capacidad permanente del negocio.",
      "**Acumular iniciativas multiplica el desgaste.** 73% reporta fatiga de cambio, es decir, desgaste por la sucesión de cambios, y con cuatro o más iniciativas simultáneas la probabilidad de fatiga alta se multiplica por 6.4.",
      "**La IA acelera más rápido de lo que los equipos pueden asimilar.** 61% percibe que la transformación con IA supera la capacidad de sus colaboradores, y 43% desconoce cómo los está afectando.",
      "**El ejemplo de la dirección duplica las probabilidades de éxito.** Cuando la dirección practica el cambio que pide, la probabilidad de reportar un retorno claramente positivo y una adopción superior a lo esperado es al menos el doble."
    ],
    puntos_en: [
      "**Most transformations fail to deliver their promised value.** 70% say their most recent transformation fell short of its intended value, and 55% had to restart it or significantly correct its course.",
      "**Change management delivers a measurable return.** The median return is 4:1, and the companies that invest most are 1.7 times more likely to report adoption above expectations.",
      "**Yet it is budgeted as an expense, not a capability.** 60% say their company treats change management as a project cost rather than a permanent business capability.",
      "**Stacking initiatives multiplies strain.** 73% report change fatigue, meaning strain from successive changes, and with four or more concurrent initiatives the likelihood of high fatigue rises 6.4 times.",
      "**AI is accelerating faster than teams can absorb.** 61% feel AI transformation exceeds employees' capacity, and 43% do not know how it is affecting them.",
      "**Leading by example doubles the odds of success.** When leadership practices the change it asks for, organizations are at least twice as likely to report clearly positive ROI and adoption above expectations."
    ],
    articulo_es: {
      "bajada": "Deloitte asocia una buena gestión del cambio con mayor valor de negocio, pero la mayoría de las empresas la sigue tratando como un gasto mientras acumula transformaciones simultáneas.",
      "parrafos": [
        "La mayoría de las grandes transformaciones no cumple su promesa de valor. El Estudio de Gestión del Cambio 2026 de Deloitte, basado en 1,000 ejecutivos que lideran cambios de gran escala en Estados Unidos, Reino Unido, Australia y Canadá, muestra que 70% considera que su iniciativa más reciente no generó el valor de negocio esperado. Además, 55% tuvo que reiniciarla o corregir su rumbo de manera significativa. Con presupuestos de esa escala, el resultado representa un costo relevante para el negocio.",
        "La gestión del cambio aparece a la vez como causa del problema y como palanca de retorno. 83% de los líderes considera que una gestión deficiente contribuyó a que su última iniciativa no alcanzara sus metas. En contraste, cada US$1 invertido en gestión del cambio se asocia con una mediana de US$4 de valor realizado, y las empresas que más invierten tienen 1.7 veces más probabilidades de reportar una adopción superior a lo esperado. Aunque se trata de asociaciones, las tres cifras apuntan en la misma dirección.",
        "Esa evidencia no se refleja en la forma en que se presupuesta el cambio. 60% indica que su empresa sigue tratando la gestión del cambio como un costo de proyecto y no como una capacidad permanente. Al mismo tiempo, 73% reporta fatiga de cambio, es decir, desgaste por la sucesión de cambios, y con cuatro o más iniciativas en paralelo la probabilidad de fatiga alta se multiplica por 6.4. El desafío ya no es solo cuánto se invierte en cada cambio, sino cuántos cambios recaen a la vez sobre los mismos equipos.",
        "Para el negocio, la IA intensifica esa presión. 61% percibe que la transformación con IA avanza más rápido de lo que sus colaboradores pueden asimilar, y 43% desconoce cómo los está afectando. Además, más de la mitad señala que nadie tiene autoridad para pausar una iniciativa por falta de capacidad. El riesgo es una organización que acelera sin medir el desgaste que genera ni contar con un mecanismo para regularlo.",
        "El estudio destaca también el peso del ejemplo: cuando la dirección practica el cambio que solicita, la probabilidad de un retorno claramente positivo es al menos el doble. Para Deloitte, el cambio ya no es un proyecto con fecha de cierre, sino una condición permanente del negocio que exige una capacidad permanente."
      ]
    },
    articulo_en: {
      "bajada": "Deloitte links strong change management to greater business value, yet most companies still treat it as an expense while accumulating simultaneous transformations.",
      "parrafos": [
        "Most large transformations do not deliver their promised value. Deloitte's 2026 Change Management Study, based on 1,000 executives leading large-scale change in the United States, United Kingdom, Australia and Canada, shows that 70% believe their most recent initiative fell short of its intended business value. In addition, 55% had to restart it or significantly correct its course. With budgets of that scale, the result represents a significant cost to the business.",
        "Change management emerges as both a cause of the problem and a lever for returns. 83% of leaders believe poor change management contributed to their latest initiative falling short. By contrast, every US$1 invested in change management is associated with a median of US$4 in realized value, and the companies that invest most are 1.7 times more likely to report adoption above expectations. Although these are associations, the three figures point in the same direction.",
        "That evidence is not reflected in how change is budgeted. 60% say their company still treats change management as a project cost rather than a permanent capability. At the same time, 73% report change fatigue, meaning strain from successive changes, and with four or more initiatives running in parallel the likelihood of high fatigue rises 6.4 times. The challenge is no longer only how much is invested in each change, but how many changes fall on the same teams at once.",
        "For the business, AI intensifies that pressure. 61% feel AI transformation is moving faster than employees can absorb, and 43% do not know how it is affecting them. In addition, more than half say no one has the authority to pause an initiative for lack of capacity. The risk is an organization that accelerates without measuring the strain it creates or having a mechanism to regulate it.",
        "The study also highlights the weight of example: when leadership practices the change it asks for, the likelihood of clearly positive ROI is at least double. For Deloitte, change is no longer a project with an end date but a permanent condition of the business that requires a permanent capability."
      ]
    },
    cita: {
      "original": "treating change management as a durable, always-on capability, not a one-off project cost",
      "traduccion_es": "tratar la gestión del cambio como una capacidad duradera y siempre activa, no como un costo puntual de proyecto",
      "autor_es": "Deloitte, 2026 Change Management Study",
      "autor_en": "Deloitte, 2026 Change Management Study"
    },
    preguntas_es: [
      "¿Cómo cambiaría el retorno de las transformaciones si la gestión del cambio se presupuestara como una capacidad permanente?",
      "¿Quién tiene hoy la autoridad y la información para pausar o secuenciar iniciativas que recaen sobre los mismos equipos?",
      "¿Qué señales concretas reciben los equipos de que la dirección practica el cambio que solicita?"
    ],
    preguntas_en: [
      "How would the return on transformations change if change management were budgeted as a permanent capability?",
      "Who currently has the authority and the information to pause or sequence initiatives that fall on the same teams?",
      "What concrete signals do teams receive that leadership practices the change it asks for?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-sia-cambio",
    industria: null,
    tema: "gestion_cambio",
    subtema: "Gestión del cambio",
    esEjemplo: false,
    publicado: "2026-10-26",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-10-02",
    anio: "2026",
    fuente: "Sia",
    estudio_es: "The Change Report 2026",
    estudio_en: "The Change Report 2026",
    link: "https://www.sia-partners.com/en/insights/publications/change-report-0",
    region_es: "Norteamérica, Asia-Pacífico, Europa, Reino Unido e Irlanda y Emiratos Árabes Unidos",
    region_en: "North America, Asia-Pacific, Europe, UK and Ireland and the UAE",
    hallazgo_es: "30% de los colaboradores atraviesa entre 3 y 5 cambios al mismo tiempo",
    hallazgo_en: "30% of employees are going through 3 to 5 changes at the same time",
    dato_clave_es: "85% de los colaboradores atraviesa al menos un cambio en su trabajo y 30% enfrenta entre 3 y 5 de manera simultánea, pero solo 18% considera que su organización sostiene \"extremadamente bien\" los resultados de esos cambios. Para las organizaciones, significa que el valor de las transformaciones se pierde menos en el lanzamiento que en la etapa de consolidación.",
    dato_clave_en: "85% of employees are going through at least one change at work and 30% face 3 to 5 simultaneously, but only 18% say their organization sustains the results of those changes \"extremely well\". For organizations, it means that the value of transformations is lost less at launch than in the consolidation stage.",
    contexto_es: "The Change Report 2026 de Sia. Encuesta a 1,450 colaboradores y líderes: 30% colaboradores individuales, 23% jefes de equipo, 25% líderes sénior y 22% altos ejecutivos. Por región: 30% de Norteamérica, 30% de Asia-Pacífico, 26% de Europa, 8% de Reino Unido e Irlanda y 6% de Emiratos Árabes Unidos. Trabajo de campo: inicios de 2026. Publicación: octubre de 2026.",
    contexto_en: "Sia's The Change Report 2026. Survey of 1,450 employees and leaders: 30% individual contributors, 23% people managers, 25% senior leaders and 22% senior executives. By region: 30% North America, 30% Asia-Pacific, 26% Europe, 8% UK and Ireland and 6% UAE. Fieldwork: early 2026. Published: October 2026.",
    puntos_es: [
      "**El cambio dejó de ser un evento y se volvió permanente.** 85% de los colaboradores atraviesa al menos un cambio en su trabajo y 30% enfrenta entre 3 y 5 de forma simultánea.",
      "**La IA es uno de los frentes de cambio que más crece.** 23% ya vive una transformación importante vinculada a IA, datos o analítica.",
      "**El problema es de foco, no de esfuerzo.** 41% afirma que su organización intenta \"hacer todo a la vez\" y 22% señala que hay iniciativas pausadas o retrasadas.",
      "**Sin prioridades claras, los equipos deciden solos.** 21% indica que los equipos deben resolver por su cuenta qué priorizar cuando las demandas entran en conflicto.",
      "**Lanzar es más fácil que sostener.** Solo 18% considera que su organización gestiona \"extremadamente bien\" los resultados y su sostenibilidad, y 35% opina que lo hace de forma apenas adecuada.",
      "**La disposición al cambio está dividida casi en partes iguales.** 48% se define como entusiasta (33%) o impulsor (15%), frente a 52% de escépticos (28%) u observadores (24%)."
    ],
    puntos_en: [
      "**Change is no longer an event but a permanent state.** 85% of employees are going through at least one change at work, and 30% are facing 3 to 5 simultaneously.",
      "**AI is one of the fastest-growing fronts of change.** 23% are already experiencing a major transformation related to AI, data or analytics.",
      "**The problem is focus, not effort.** 41% say their organization tries to \"do everything at once\", and 22% report that initiatives are paused or delayed.",
      "**Without clear priorities, teams decide on their own.** 21% say teams must work out priorities on their own when demands conflict.",
      "**Launching is easier than sustaining.** Only 18% say their organization manages outcomes and sustainability \"extremely well\", and 35% say it does so only adequately.",
      "**Readiness for change is split almost evenly.** 48% identify as enthusiasts (33%) or champions (15%), compared with 52% who are skeptics (28%) or bystanders (24%)."
    ],
    articulo_es: {
      "bajada": "Los colaboradores muestran disposición al cambio, pero enfrentan varios procesos a la vez en organizaciones que lanzan transformaciones con eficacia y las sostienen con dificultad.",
      "parrafos": [
        "El cambio dejó de ser un evento y se convirtió en una condición permanente del trabajo. The Change Report 2026 de Sia, basado en 1,450 colaboradores y líderes de cinco regiones, muestra que 85% atraviesa al menos un cambio en su trabajo y 30% enfrenta entre 3 y 5 al mismo tiempo. La consultora describe el fenómeno como una \"colisión\": reorganizaciones, nuevas tecnologías, relevos de liderazgo e IA llegan superpuestos. El desafío ya no es cada cambio por separado, sino la forma en que interactúan.",
        "Las organizaciones no fallan por falta de esfuerzo, sino por falta de foco. 41% afirma que su empresa intenta \"hacer todo a la vez\" y 22% señala que hay iniciativas pausadas o retrasadas. Además, 21% indica que los equipos deben resolver por su cuenta qué priorizar cuando las demandas entran en conflicto. En ese contexto, los mandos medios deben convertir las decisiones de la dirección en tareas concretas, aun cuando ellos mismos no tienen claro el rumbo.",
        "La disposición de las personas no es el principal obstáculo. 48% de los encuestados se define como entusiasta o impulsor del cambio, frente a 52% que se declara escéptico u observador. Para Sia, la fuerza laboral puede estar más preparada que las organizaciones que conducen el cambio. La limitación principal está, por tanto, en la forma en que se ordena y se secuencia la transformación.",
        "Para el negocio, el punto crítico es lograr que el cambio perdure. Solo 18% considera que su organización gestiona \"extremadamente bien\" los resultados y su sostenibilidad, y 35% opina que lo hace de forma apenas adecuada. Los sistemas se implementan con rapidez, pero el refuerzo, la capacitación, el retiro de procesos antiguos y la formación de hábitos quedan rezagados. A ello se suma la IA: 23% ya vive una transformación importante vinculada a IA, datos o analítica.",
        "Las demandas de los colaboradores son concretas: prioridades más claras, mayor apoyo de sus jefaturas, capacitación práctica y reglas transparentes frente a la IA. El cuello de botella no está en iniciar cambios, sino en consolidarlos."
      ]
    },
    articulo_en: {
      "bajada": "Employees are willing to change, but they face several processes at once in organizations that launch transformations effectively and struggle to sustain them.",
      "parrafos": [
        "Change is no longer an event but a permanent condition of work. Sia's The Change Report 2026, based on 1,450 employees and leaders across five regions, shows that 85% are going through at least one change at work and 30% are facing 3 to 5 at the same time. The firm describes this as a \"collision\": reorganizations, new technologies, leadership transitions and AI arrive on top of one another. The challenge is no longer each change on its own but how they interact.",
        "Organizations fail not for lack of effort but for lack of focus. 41% say their company tries to \"do everything at once\", and 22% report that initiatives are paused or delayed. In addition, 21% say teams must work out priorities on their own when demands conflict. In that context, middle managers must turn leadership decisions into concrete tasks, even when they themselves lack clarity on the direction.",
        "People's willingness is not the main obstacle. 48% of respondents identify as enthusiasts or champions of change, compared with 52% who describe themselves as skeptics or bystanders. For Sia, the workforce may be better prepared than the organizations leading the change. The main constraint therefore lies in how the transformation is ordered and sequenced.",
        "For the business, the critical point is making change last. Only 18% say their organization manages outcomes and sustainability \"extremely well\", and 35% say it does so only adequately. Systems are implemented quickly, but reinforcement, training, retiring legacy processes and building habits fall behind. AI adds to this: 23% are already experiencing a major transformation related to AI, data or analytics.",
        "Employees' requests are concrete: clearer priorities, more support from their managers, practical training and transparent rules on AI. The bottleneck lies not in starting change but in consolidating it."
      ]
    },
    cita: {
      "original": "Launching transformation is easier than sustaining it.",
      "traduccion_es": "Lanzar una transformación es más fácil que sostenerla.",
      "autor_es": "Sia, The Change Report 2026",
      "autor_en": "Sia, The Change Report 2026"
    },
    preguntas_es: [
      "¿Qué instancia tiene hoy una visión completa de todos los cambios que enfrenta un mismo equipo de forma simultánea?",
      "¿Quién responde por los resultados de una iniciativa después de su lanzamiento y con qué indicadores?",
      "¿Con qué criterio se decide qué iniciativas se priorizan, se secuencian o se detienen?"
    ],
    preguntas_en: [
      "Which body currently has a complete view of all the changes a single team is facing simultaneously?",
      "Who is accountable for an initiative's results after launch, and with which indicators?",
      "What criteria determine which initiatives are prioritized, sequenced or stopped?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-edelman-confianza",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Comunicación interna",
    esEjemplo: false,
    publicado: "2026-10-26",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-10-06",
    anio: "2026",
    fuente: "Edelman",
    estudio_es: "2026 Edelman Trust Barometer Special Report: Trust at Work",
    estudio_en: "2026 Edelman Trust Barometer Special Report: Trust at Work",
    link: "https://www.edelman.com/trust/2026/trust-barometer/special-report-work",
    region_es: "Global (10 países, incluidos Brasil, Canadá y EE.UU.)",
    region_en: "Global (10 countries, including Brazil, Canada and the US)",
    hallazgo_es: "Cuando una transformación se vive mal, la confianza en el CEO cae de 82% a 49%",
    hallazgo_en: "When a transformation goes badly, trust in the CEO falls from 82% to 49%",
    dato_clave_es: "76% de los colaboradores vivió al menos una transformación importante en el último año, y tras una experiencia negativa la confianza en el CEO cae 33 puntos, de 82% a 49%, y en el jefe directo, 25 puntos, de 85% a 60%. Para las organizaciones, significa que la forma de ejecutar y comunicar cada cambio define la credibilidad de toda la línea de mando.",
    dato_clave_en: "76% of employees went through at least one major transformation in the past year, and after a negative experience trust in the CEO falls 33 points, from 82% to 49%, and in the direct manager 25 points, from 85% to 60%. For organizations, it means that the way each change is carried out and communicated determines the credibility of the entire chain of command.",
    contexto_es: "2026 Edelman Trust Barometer Special Report: Trust at Work, quinta edición del reporte. Encuesta en línea del Edelman Trust Institute a 10,018 colaboradores, unos 1,000 por país, en 10 mercados: Brasil, Canadá, China, Alemania, India, Japón, Sudáfrica, Emiratos Árabes Unidos, Reino Unido y EE.UU. Trabajo de campo: del 14 al 31 de agosto de 2026. Publicación: octubre de 2026.",
    contexto_en: "2026 Edelman Trust Barometer Special Report: Trust at Work, the fifth edition of the report. Online survey by the Edelman Trust Institute of 10,018 employees, about 1,000 per country, in 10 markets: Brazil, Canada, China, Germany, India, Japan, South Africa, the UAE, the UK and the US. Fieldwork: August 14–31, 2026. Published: October 2026.",
    puntos_es: [
      "**La transformación ya es parte del trabajo cotidiano.** 76% de los colaboradores vivió al menos una transformación importante en los últimos 12 meses, y 42% vivió tres o más.",
      "**La IA lidera la agenda de cambio.** Su integración fue la transformación más frecuente (53%), seguida por los cambios de estrategia (47%) y de cultura (45%).",
      "**Una mala experiencia de cambio destruye confianza en toda la línea de mando.** Tras una transformación negativa, la confianza en el CEO cae de 82% a 49% y en el jefe directo, de 85% a 60%.",
      "**Los colaboradores valoran la transparencia más que las certezas.** 57% prefiere que el CEO comparta lo que sabe y lo que aún no sabe con certeza, y 64% que reconozca lo que sienten los equipos.",
      "**La inseguridad laboral va en aumento.** 77% teme perder su empleo, 4 puntos más que en agosto de 2024.",
      "**La confianza en el empleador se erosiona.** Se ubica en 74%, 5 puntos menos que en agosto de 2024, según el promedio de 7 mercados."
    ],
    puntos_en: [
      "**Transformation is now part of everyday work.** 76% of employees went through at least one major transformation in the past 12 months, and 42% went through three or more.",
      "**AI leads the change agenda.** AI integration was the most common transformation (53%), followed by strategy shifts (47%) and culture shifts (45%).",
      "**A bad change experience destroys trust across the chain of command.** After a negative transformation, trust in the CEO falls from 82% to 49% and in the direct manager from 85% to 60%.",
      "**Employees value transparency more than certainty.** 57% prefer that the CEO share what they know and what they do not yet know for certain, and 64% that the CEO acknowledge what teams are feeling.",
      "**Job insecurity is rising.** 77% worry about losing their job, up 4 points since August 2024.",
      "**Trust in the employer is eroding.** It stands at 74%, down 5 points since August 2024, based on a 7-market average."
    ],
    articulo_es: {
      "bajada": "El cambio ya forma parte habitual del trabajo, y la forma en que se ejecuta determina cuánta confianza conservan el CEO y los jefes directos.",
      "parrafos": [
        "La transformación ya es rutina, y su ejecución define la confianza en quienes la conducen. El 2026 Edelman Trust Barometer Special Report: Trust at Work, basado en 10,018 colaboradores de 10 países, muestra que 76% vivió al menos una transformación importante en el último año. El volumen de cambio no es el factor decisivo: lo determinante es cómo lo viven los equipos.",
        "Una mala experiencia de cambio erosiona la credibilidad de toda la línea de mando. Cerca de un tercio de los encuestados describe su transformación como no positiva. En ese grupo, la confianza en el CEO baja de 82% a 49%, y en el jefe directo, de 85% a 60%. Según Edelman, la carga de trabajo es el factor que más incide en ese resultado.",
        "Los colaboradores no piden certezas, sino transparencia. 57% prefiere que el CEO comparta lo que sabe y también lo que aún no sabe con certeza, y 64% espera que reconozca lo que sienten los equipos. Además, el jefe directo supera al CEO como la voz más confiable para explicar por qué ocurre un cambio en los cinco tipos de transformación evaluados. Explicar el cambio es, por tanto, una responsabilidad compartida entre la alta dirección y las jefaturas.",
        "Para el negocio, el desafío crece porque buena parte del cambio proviene de la IA. Su integración fue la transformación más frecuente (53%), y tras una experiencia negativa la disposición a adoptar un mayor uso de IA cae de 40% a 18%. Todo ello ocurre cuando 77% de los colaboradores teme perder su empleo, una proporción mayor que en agosto de 2024. Una transformación mal ejecutada hoy encarece la siguiente adopción tecnológica.",
        "Edelman concluye que la confianza no se pierde por el cambio en sí, sino por la forma en que se ejecuta y se comunica. Para la firma, la transformación debe gestionarse a escala humana, con el CEO y las jefaturas directas como responsables compartidos."
      ]
    },
    articulo_en: {
      "bajada": "Change is now a routine part of work, and the way it is carried out determines how much trust the CEO and direct managers retain.",
      "parrafos": [
        "Transformation is now routine, and how it is carried out determines trust in those leading it. The 2026 Edelman Trust Barometer Special Report: Trust at Work, based on 10,018 employees in 10 countries, shows that 76% went through at least one major transformation in the past year. The volume of change is not the decisive factor: what matters is how teams experience it.",
        "A bad change experience erodes credibility across the entire chain of command. About a third of respondents describe their transformation as not positive. In that group, trust in the CEO falls from 82% to 49%, and in the direct manager from 85% to 60%. According to Edelman, workload is the factor that most influences that result.",
        "Employees are not asking for certainty but for transparency. 57% prefer that the CEO share what they know and also what they do not yet know for certain, and 64% expect the CEO to acknowledge what teams are feeling. In addition, the direct manager ranks above the CEO as the most trusted voice to explain why a change is happening across all five types of transformation assessed. Explaining change is therefore a responsibility shared between senior leadership and managers.",
        "For the business, the challenge grows because much of the change comes from AI. AI integration was the most common transformation (53%), and after a negative experience, willingness to embrace greater AI use falls from 40% to 18%. All of this occurs while 77% of employees worry about losing their job, a higher share than in August 2024. A poorly executed transformation today makes the next technology adoption more costly.",
        "Edelman concludes that trust is lost not because of change itself but because of how it is carried out and communicated. For the firm, transformation must be managed at a human scale, with the CEO and direct managers sharing responsibility."
      ]
    },
    cita: {
      "original": "Employees are not opposed to change, but how they experience it matters.",
      "traduccion_es": "Los colaboradores no se oponen al cambio, pero importa cómo lo viven.",
      "autor_es": "Edelman, reporte Trust at Work 2026",
      "autor_en": "Edelman, 2026 Trust at Work report"
    },
    preguntas_es: [
      "¿Cómo se mide hoy la carga de trabajo que una transformación añade a los equipos antes de lanzarla?",
      "¿Qué espacio tiene la dirección para comunicar con transparencia lo que todavía no sabe sobre un cambio?",
      "¿Qué información y respaldo reciben los jefes directos para explicar las transformaciones a sus equipos?"
    ],
    preguntas_en: [
      "How is the workload a transformation adds to teams measured today before it is launched?",
      "How much room does leadership have to communicate transparently what it does not yet know about a change?",
      "What information and support do direct managers receive to explain transformations to their teams?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-gallagher-comunicacion",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Comunicación interna",
    esEjemplo: false,
    publicado: "2026-10-26",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-03-10",
    anio: "2026",
    fuente: "Gallagher",
    estudio_es: "Employee Communications Report 2026 (State of the Sector)",
    estudio_en: "Employee Communications Report 2026 (State of the Sector)",
    link: "https://www.ajg.com/employeeexperience/-/media/files/gallaghercomms/gcommssite/state-of-the-sector/gallagher-employee-communications-report-2026-global.pdf",
    region_es: "Global (40 países; 51% Norteamérica)",
    region_en: "Global (40 countries; 51% North America)",
    hallazgo_es: "61% de las organizaciones no tiene un método formal para comunicar el cambio",
    hallazgo_en: "61% of organizations have no formal method for communicating change",
    dato_clave_es: "61% de las organizaciones comunica el cambio sin un enfoque formal, el principal riesgo que identifican los propios profesionales de comunicación interna y recursos humanos, y aunque 87% considera la capacidad de los mandos medios un riesgo, solo 21% les entrega herramientas de apoyo de forma activa. Para las organizaciones, significa que las transformaciones se comunican sin método y a través de un canal, los mandos medios, que no recibe el respaldo necesario.",
    dato_clave_en: "61% of organizations communicate change without a formal approach, the top risk identified by internal communication and HR professionals themselves, and although 87% see managers' capability as a risk, only 21% actively provide them with support tools. For organizations, it means that transformations are communicated without a method and through a channel, middle managers, that lacks the support it needs.",
    contexto_es: "Employee Communications Report 2026 de Gallagher, de la serie State of the Sector. Encuesta a más de 1,300 profesionales de comunicación interna y recursos humanos de 40 países: 51% de Norteamérica, 36% de Reino Unido y Europa, 9% de Australia y Nueva Zelanda, 2% de Latinoamérica y 2% de Asia, África y Medio Oriente. Trabajo de campo: mesas redondas y grupos focales en septiembre y octubre de 2025, y encuesta en noviembre de 2025. Publicación: marzo de 2026.",
    contexto_en: "Gallagher's Employee Communications Report 2026, part of the State of the Sector series. Survey of more than 1,300 internal communication and HR professionals in 40 countries: 51% North America, 36% UK and Europe, 9% Australia and New Zealand, 2% Latin America and 2% Asia, Africa and the Middle East. Fieldwork: roundtables and focus groups in September and October 2025, and a survey in November 2025. Published: March 2026.",
    puntos_es: [
      "**Se comunica el cambio sin método.** 61% de las organizaciones no tiene un enfoque formal para comunicar el cambio, el principal riesgo que identifica el informe.",
      "**Los mandos medios son el eslabón más débil y el menos equipado.** 87% considera su capacidad un riesgo moderado o significativo, y solo 21% utiliza de forma activa kits de apoyo para ellos.",
      "**La función aspira a un rol estratégico que aún no ejerce.** 73% de los profesionales quiere que su área funcione como una consultoría estratégica, pero solo 18% afirma que esa es su situación actual.",
      "**La IA avanza más rápido que las capacidades de la función.** Solo 36% considera que cuenta con las habilidades para usar bien la IA, y 75% está en etapas reactivas o improvisadas de madurez en IA.",
      "**El exceso de mensajes también es un riesgo.** 81% considera el agotamiento de los colaboradores un riesgo moderado o significativo, y 83% señala que la sobrecarga de información es un problema creciente."
    ],
    puntos_en: [
      "**Change is communicated without a method.** 61% of organizations have no formal approach to communicating change, the main risk the report identifies.",
      "**Managers are the weakest and least equipped link.** 87% see their capability as a moderate or significant risk, and only 21% actively use support toolkits for them.",
      "**The function aspires to a strategic role it does not yet play.** 73% of professionals want their function to operate as a strategic consultancy, but only 18% say that is their current situation.",
      "**AI is moving faster than the function's capabilities.** Only 36% feel they have the skills to use AI well, and 75% are at reactive or ad hoc stages of AI maturity.",
      "**Too many messages is also a risk.** 81% see employee burnout as a moderate or significant risk, and 83% say information overload is a growing problem."
    ],
    articulo_es: {
      "bajada": "Comunicar el cambio es la principal prioridad de los equipos de comunicación interna, pero la mayoría lo hace sin un método formal y con mandos medios que carecen de herramientas.",
      "parrafos": [
        "La función de comunicación interna enfrenta una contradicción central. El Employee Communications Report de Gallagher, basado en más de 1,300 profesionales de comunicación interna y recursos humanos de 40 países, muestra que la gestión del cambio es la habilidad que más desean desarrollar, pero 61% no tiene un enfoque formal para comunicarlo. El propio informe identifica esa carencia como el principal riesgo de la función, en el momento en que una organización más necesita explicar sus decisiones.",
        "El eslabón más débil son los mandos medios, que el informe describe como el canal que falta. 87% de los encuestados considera su capacidad un riesgo moderado o significativo, pero solo 21% utiliza de forma activa kits de apoyo para ellos, y 37% no cuenta con ninguno. Además, muchas organizaciones los tratan como un canal uniforme, pese a sus diferencias de experiencia, confianza y carga de trabajo. El problema está identificado, pero recibe muy pocas herramientas.",
        "El riesgo no proviene solo de la falta de método, sino también del exceso de mensajes. 83% señala que la sobrecarga de información va en aumento. Según Gallagher, pasar de un volumen medio a uno alto de cambios eleva en 30% el riesgo de perder confianza en la dirección y en 24% el de agotamiento. Comunicar mejor exige, por tanto, comunicar con menos saturación.",
        "Para el negocio, está en juego el papel estratégico de la función. 73% de los profesionales quiere operar como una consultoría estratégica, pero solo 18% afirma lograrlo, y el modelo más común sigue siendo la difusión centralizada de mensajes. En IA se repite la brecha: solo 36% considera que cuenta con las habilidades para usarla bien. Los equipos con gobierno, políticas y formación claros avanzan más rápido, lo que demuestra que la distancia puede reducirse.",
        "La muestra está formada por profesionales de la propia función, y más de la mitad trabaja en Norteamérica. Se trata de una autoevaluación, y lo que reconoce es que la comunicación interna aún no cuenta con el método que el cambio exige."
      ]
    },
    articulo_en: {
      "bajada": "Communicating change is the top priority for internal communication teams, but most do so without a formal method and with managers who lack the tools.",
      "parrafos": [
        "The internal communication function faces a central contradiction. Gallagher's Employee Communications Report, based on more than 1,300 internal communication and HR professionals in 40 countries, shows that change management is the skill they most want to develop, yet 61% have no formal approach to communicating change. The report itself identifies that gap as the function's main risk, at the very moment an organization most needs to explain its decisions.",
        "The weakest link is middle managers, whom the report describes as the missing channel. 87% of respondents see their capability as a moderate or significant risk, but only 21% actively use support toolkits for them, and 37% have none. In addition, many organizations treat managers as a uniform channel, despite differences in experience, confidence and workload. The problem is recognized but receives very few tools.",
        "The risk comes not only from a lack of method but also from an excess of messages. 83% say information overload is increasing. According to Gallagher, moving from a medium to a high volume of change raises the risk of lost trust in leadership by 30% and the risk of burnout by 24%. Communicating better therefore requires communicating with less saturation.",
        "For the business, the function's strategic role is at stake. 73% of professionals want to operate as a strategic consultancy, but only 18% say they do, and the most common model is still centralized distribution of messages. The gap repeats with AI: only 36% feel they have the skills to use it well. Teams with clear governance, policies and training move faster, which shows that the distance can be reduced.",
        "The sample consists of professionals from the function itself, and more than half work in North America. It is a self-assessment, and what it acknowledges is that internal communication does not yet have the method that change requires."
      ]
    },
    cita: {
      "original": "Change is no longer a specialty; it's the job.",
      "traduccion_es": "El cambio ya no es una especialidad; es el trabajo.",
      "autor_es": "Gallagher, Employee Communications Report 2026",
      "autor_en": "Gallagher, Employee Communications Report 2026"
    },
    preguntas_es: [
      "¿Con qué método formal se planifica y se evalúa hoy la comunicación de cada transformación?",
      "¿Qué herramientas, información y tiempo reciben los mandos medios para comunicar el cambio a sus equipos?",
      "¿Quién regula el volumen de mensajes sobre el cambio que reciben los colaboradores al mismo tiempo?"
    ],
    preguntas_en: [
      "What formal method is used today to plan and evaluate the communication of each transformation?",
      "What tools, information and time do middle managers receive to communicate change to their teams?",
      "Who regulates the volume of change messages employees receive at the same time?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-pwc-hopes-fears",
    industria: null,
    tema: "ia_personas",
    subtema: "IA y trabajo",
    esEjemplo: false,
    publicado: "2026-10-26",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-09-29",
    anio: "2026",
    fuente: "PwC",
    estudio_es: "Global Workforce Hopes and Fears Survey 2026",
    estudio_en: "Global Workforce Hopes and Fears Survey 2026",
    link: "https://www.pwc.com/gx/en/1/issues/workforce/hopes-and-fears.html",
    region_es: "Global",
    region_en: "Global",
    hallazgo_es: "64% de los trabajadores ya usa IA, mientras su confianza en la gerencia cae 7 puntos",
    hallazgo_en: "64% of workers now use AI, while their trust in management falls 7 points",
    dato_clave_es: "64% de los trabajadores usó IA en su trabajo en el último año, 10 puntos más que el año anterior, mientras su confianza en la gerencia cayó 7 puntos y menos de la mitad confía en la alta dirección. Para las organizaciones, significa que la adopción tecnológica avanza más rápido que la confianza en quienes la conducen, y que sin esa confianza la IA difícilmente se traduce en resultados.",
    dato_clave_en: "64% of workers used AI in their jobs in the past year, up 10 points from the year before, while their trust in management fell 7 points and less than half trust top management. For organizations, it means that technology adoption is moving faster than trust in those leading it, and without that trust AI is unlikely to translate into results.",
    contexto_es: "Global Workforce Hopes and Fears Survey 2026 de PwC. Encuesta a 49,364 trabajadores de 48 países y regiones y 29 sectores, ponderada por género y edad; agrupa a los trabajadores en segmentos según la demanda de sus habilidades y el beneficio que obtienen de la IA. Trabajo de campo: mayo y junio de 2026. Publicación: septiembre de 2026.",
    contexto_en: "PwC's Global Workforce Hopes and Fears Survey 2026. Survey of 49,364 workers across 48 countries and regions and 29 sectors, weighted by gender and age; it groups workers into segments based on demand for their skills and the benefit they obtain from AI. Fieldwork: May and June 2026. Published: September 2026.",
    puntos_es: [
      "**La IA ya forma parte del trabajo de la mayoría.** 64% de los trabajadores usó IA en el trabajo en el último año, 10 puntos más que el año anterior.",
      "**El uso diario crece, pero sigue siendo minoritario.** El uso diario de IA generativa subió de 14% a 22% de la fuerza laboral.",
      "**La confianza en la dirección se mueve en sentido contrario.** La confianza en la gerencia cayó 7 puntos en un año, y menos de la mitad de los trabajadores confía en la alta dirección.",
      "**Una parte de la fuerza laboral no logra procesar el cambio.** 1 de cada 5 trabajadores afirma que le resulta difícil gestionar el cambio y 18% no comprende sus razones.",
      "**El apoyo al aprendizaje se percibe menor justo cuando más se necesita.** La valoración del acceso a recursos de aprendizaje y desarrollo bajó de 59% a 51%.",
      "**La brecha es más profunda en la base operativa.** En el segmento que PwC denomina \"engine room\" (56% de la fuerza laboral), solo 33% confía en la alta dirección y 11% usa IA generativa a diario."
    ],
    puntos_en: [
      "**AI is already part of most people's work.** 64% of workers used AI at work in the past year, up 10 points year on year.",
      "**Daily use is growing but remains a minority.** Daily GenAI use rose from 14% to 22% of the workforce.",
      "**Trust in leadership is moving the other way.** Trust in management fell 7 points in a year, and less than half of workers trust top management.",
      "**Part of the workforce is struggling to process change.** 1 in 5 workers say they find change difficult to manage, and 18% do not understand the reasons for it.",
      "**Learning support is perceived as weaker just when it is most needed.** Ratings of access to learning and development resources fell from 59% to 51%.",
      "**The gap is deepest in the operational core.** In the segment PwC calls the \"engine room\" (56% of the workforce), only 33% trust top management and 11% use GenAI daily."
    ],
    articulo_es: {
      "bajada": "Cada vez más trabajadores usan IA en su trabajo diario, mientras la confianza en quienes conducen ese cambio avanza en la dirección contraria.",
      "parrafos": [
        "La adopción de la IA y la confianza en la dirección se mueven en sentidos opuestos. La encuesta Hopes and Fears 2026 de PwC, aplicada a casi 50,000 trabajadores de todo el mundo, muestra que 64% usó IA en el trabajo en el último año. En el mismo periodo, la confianza en la gerencia cayó 7 puntos. La tecnología avanza más rápido que la relación con quienes deciden cómo utilizarla.",
        "La adopción se acelera, pero sus beneficios todavía no llegan a la mayoría. El uso de IA en el trabajo subió 10 puntos en un año, y el uso diario de IA generativa pasó de 14% a 22% de la fuerza laboral. En contraste, menos de la mitad de los trabajadores confía hoy en la alta dirección, y PwC advierte que solo una minoría obtiene beneficios reales de la IA. En conjunto, estos datos describen una adopción amplia que aún no se convierte en confianza ni en resultados.",
        "La brecha es más profunda en la base que sostiene la operación. Un grupo reducido, que PwC denomina \"front-runners\", cuenta con habilidades muy demandadas, usa mucho más la IA y confía mucho más en la alta dirección. En el otro extremo está el \"engine room\", la base operativa que representa 56% de la fuerza laboral: solo 11% usa IA generativa a diario y apenas 33% confía en la alta dirección. Los beneficios de la IA y la confianza se concentran en una minoría.",
        "Para el negocio, el límite es la capacidad de los equipos para procesar e incorporar el cambio. Uno de cada cinco trabajadores afirma que le resulta difícil gestionarlo, y 18% no comprende sus razones, una dificultad que reconocen también altos ejecutivos y gerentes. Al mismo tiempo, la valoración del acceso a recursos de aprendizaje bajó de 59% a 51%. Las personas necesitan aprender más rápido justo cuando perciben menos apoyo para hacerlo.",
        "Para PwC, incorporar IA a modelos operativos heredados no es suficiente. El retorno depende de que las personas comprendan el cambio, puedan aprender y confíen en quienes lo dirigen."
      ]
    },
    articulo_en: {
      "bajada": "More and more workers use AI in their daily work, while trust in those leading that change is moving in the opposite direction.",
      "parrafos": [
        "AI adoption and trust in leadership are moving in opposite directions. PwC's Hopes and Fears 2026 survey, covering nearly 50,000 workers worldwide, shows that 64% used AI at work in the past year. Over the same period, trust in management fell 7 points. The technology is advancing faster than the relationship with those who decide how to use it.",
        "Adoption is accelerating, but its benefits have yet to reach most people. AI use at work rose 10 points in a year, and daily GenAI use went from 14% to 22% of the workforce. By contrast, less than half of workers now trust top management, and PwC warns that only a minority are obtaining real benefits from AI. Together, these data describe broad adoption that has not yet turned into trust or results.",
        "The gap is deepest in the base that keeps operations running. A small group that PwC calls \"front-runners\" has highly sought-after skills, uses AI far more and trusts top management far more. At the other end is the \"engine room\", the operational core that makes up 56% of the workforce: only 11% use GenAI daily and just 33% trust top management. The benefits of AI and trust are concentrated in a minority.",
        "For the business, the limit is teams' capacity to process and incorporate change. One in five workers say they find it difficult to manage, and 18% do not understand the reasons for it, a difficulty that senior executives and managers also acknowledge. At the same time, ratings of access to learning resources fell from 59% to 51%. People need to learn faster just when they perceive less support to do so.",
        "For PwC, adding AI to legacy operating models is not enough. The return depends on people understanding the change, being able to learn and trusting those who lead it."
      ]
    },
    cita: {
      "original": "Injecting AI into legacy operating models isn't enough.",
      "traduccion_es": "Incorporar IA a modelos operativos heredados no es suficiente.",
      "autor_es": "PwC, Global Workforce Hopes and Fears Survey 2026",
      "autor_en": "PwC, Global Workforce Hopes and Fears Survey 2026"
    },
    preguntas_es: [
      "¿Qué factores explican que la confianza en la dirección disminuya mientras crece la adopción de la IA?",
      "¿Qué proporción de los cambios que se comunican llega acompañada de sus razones y no solo de instrucciones?",
      "¿Cómo se distribuyen los beneficios de la IA entre la base operativa y los perfiles más especializados?"
    ],
    preguntas_en: [
      "What factors explain why trust in leadership is declining while AI adoption grows?",
      "What share of the changes being communicated comes with its reasons, not only with instructions?",
      "How are the benefits of AI distributed between the operational core and the most specialized profiles?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-ey-ceo",
    industria: null,
    tema: "ia_personas",
    subtema: "Rediseño de roles y habilidades",
    esEjemplo: false,
    publicado: "2026-10-26",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-10-01",
    anio: "2026",
    fuente: "EY-Parthenon",
    estudio_es: "CEO Outlook Survey, octubre de 2026",
    estudio_en: "CEO Outlook Survey, October 2026",
    link: "https://www.ey.com/en_gl/ceo/ceo-outlook-global-report",
    region_es: "Global (21 países, incl. Brasil, Canadá, México y EE.UU.)",
    region_en: "Global (21 countries, incl. Brazil, Canada, Mexico and the US)",
    hallazgo_es: "Solo 15% de los CEOs reinvierte en su gente lo que gana en productividad con la IA",
    hallazgo_en: "Only 15% of CEOs reinvest AI productivity gains in their people",
    dato_clave_es: "80% de los CEOs espera que la IA cambie más los roles y las habilidades que el número de personas, pero solo 15% reinvierte las ganancias de productividad en desarrollar a sus equipos, frente a 48% que las destina a innovación y transformación. Para las organizaciones, significa que el recurso que más limitará el crecimiento, las capacidades de las personas, es el que menos inversión recibe.",
    dato_clave_en: "80% of CEOs expect AI to change roles and skills more than headcount, but only 15% reinvest productivity gains in developing their people, compared with 48% who channel them into innovation and transformation. For organizations, it means that the resource that will most constrain growth, people's capabilities, is the one receiving the least investment.",
    contexto_es: "CEO Outlook Survey de EY-Parthenon. Encuesta en línea y anónima a 1,200 CEOs de grandes empresas de 21 países, entre ellos Brasil, Canadá, México y EE.UU., y de cinco industrias; 30% de las empresas factura más de US$5,000 millones al año. Trabajo de campo: agosto y septiembre de 2026. Publicación: octubre de 2026.",
    contexto_en: "EY-Parthenon's CEO Outlook Survey. Anonymous online survey of 1,200 CEOs of large companies across 21 countries, including Brazil, Canada, Mexico and the US, and five industries; 30% of the companies have annual revenue above US$5 billion. Fieldwork: August and September 2026. Published: October 2026.",
    puntos_es: [
      "**La IA cambiará el contenido del trabajo más que su volumen.** 80% de los CEOs considera que en tres años la IA impactará más en los roles, las habilidades y la forma de trabajar que en el tamaño de la plantilla.",
      "**El desarrollo de habilidades va detrás de la tecnología.** 47% reconoce que su organización no desarrolla habilidades al ritmo de la innovación en IA.",
      "**El talento, no el capital, será el recurso escaso.** 72% prevé que en tres años la escasez de habilidades frenará el crecimiento más que el acceso a capital.",
      "**Las ganancias de la IA casi no vuelven a las personas.** Solo 15% afirma que las ganancias de productividad se reinvierten en el desarrollo de sus equipos.",
      "**La IA ya genera productividad, aunque parte se pierde en el camino.** 50% identifica a la IA como el principal motor de sus ganancias de productividad, pero 23% señala que esas ganancias suelen diluirse antes de reflejarse en el resultado final.",
      "**La recapacitación ya aporta productividad.** 33% de los CEOs la menciona como una fuente de sus ganancias de productividad."
    ],
    puntos_en: [
      "**AI will change the content of work more than its volume.** 80% of CEOs believe that within three years AI will affect roles, skills and ways of working more than workforce size.",
      "**Skills development lags behind technology.** 47% acknowledge their organization is not developing skills at the pace of AI innovation.",
      "**Talent, not capital, will be the scarce resource.** 72% expect skills shortages to hold back growth more than access to capital within three years.",
      "**AI gains rarely flow back to people.** Only 15% say productivity gains are reinvested in developing their people.",
      "**AI already drives productivity, though some is lost along the way.** 50% identify AI as the main driver of their productivity gains, but 23% say those gains are often absorbed before they reach the bottom line.",
      "**Reskilling is already delivering productivity.** 33% of CEOs cite it as a source of their productivity gains."
    ],
    articulo_es: {
      "bajada": "Los CEOs anticipan que la IA cambiará sobre todo los roles y las habilidades, pero muy pocos reinvierten en sus equipos las ganancias que la IA les genera.",
      "parrafos": [
        "Los CEOs esperan que la IA transforme el contenido del trabajo más que su volumen. El CEO Outlook de EY-Parthenon, publicado en octubre de 2026 y basado en 1,200 CEOs de grandes empresas, muestra que 80% considera que en tres años la IA impactará más en los roles, las habilidades y la forma de trabajar que en el tamaño de la plantilla. La cuestión de fondo para la alta dirección no es cuántas personas se necesitarán, sino qué harán y con qué capacidades.",
        "Las ganancias de productividad ya llegaron, pero el desarrollo de capacidades no sigue el ritmo. 50% identifica a la IA como el principal motor de sus ganancias de productividad. Sin embargo, 47% admite que su organización no desarrolla habilidades al ritmo de la innovación en IA, y 72% prevé que la escasez de habilidades frenará el crecimiento más que el acceso a capital. En conjunto, estas cifras indican que el recurso escaso ya no sería el capital financiero, sino el talento.",
        "El destino de los recursos contradice ese diagnóstico. Solo 15% afirma que las ganancias de productividad se reinvierten en el desarrollo de sus equipos, frente a 48% que las destina a innovación y transformación. Además, 23% reconoce que parte de lo obtenido con IA se diluye antes de reflejarse en el resultado final. Los CEOs identifican el cuello de botella, pero la inversión se orienta hacia otras prioridades.",
        "Para el negocio, el desafío es convertir la eficiencia en crecimiento, que según EY es el verdadero reto. La recapacitación ya figura entre las fuentes de productividad que mencionan los CEOs (33%). Si las habilidades no avanzan al ritmo de la tecnología, lo ganado con IA puede quedarse en ahorro y no convertirse en nuevas capacidades para el negocio.",
        "Como plantea Andrea Guerzoni, vicepresidente global de EY-Parthenon, la productividad por sí sola no constituye una estrategia. La ventaja dependerá del uso que se dé a esas ganancias."
      ]
    },
    articulo_en: {
      "bajada": "CEOs expect AI to change mainly roles and skills, yet very few reinvest in their people the gains that AI generates for them.",
      "parrafos": [
        "CEOs expect AI to transform the content of work more than its volume. EY-Parthenon's CEO Outlook, published in October 2026 and based on 1,200 CEOs of large companies, shows that 80% believe that within three years AI will affect roles, skills and ways of working more than workforce size. The underlying question for senior leadership is not how many people will be needed but what they will do and with which capabilities.",
        "Productivity gains have arrived, but capability development is not keeping pace. 50% identify AI as the main driver of their productivity gains. However, 47% admit their organization is not developing skills at the pace of AI innovation, and 72% expect skills shortages to hold back growth more than access to capital. Together, these figures indicate that the scarce resource would no longer be financial capital but talent.",
        "Where resources go contradicts that diagnosis. Only 15% say productivity gains are reinvested in developing their people, compared with 48% who direct them to innovation and transformation. In addition, 23% acknowledge that part of what is gained with AI is absorbed before it reaches the bottom line. CEOs identify the bottleneck, but investment is directed toward other priorities.",
        "For the business, the challenge is turning efficiency into growth, which EY describes as the real test. Reskilling already appears among the sources of productivity CEOs cite (33%). If skills do not advance at the pace of technology, AI gains may remain as savings rather than becoming new capabilities for the business.",
        "As Andrea Guerzoni, EY-Parthenon Global Vice Chair, argues, productivity alone is not a strategy. The advantage will depend on how those gains are used."
      ]
    },
    cita: {
      "original": "AI is creating real productivity gains, but productivity alone is not a strategy.",
      "traduccion_es": "La IA está generando ganancias reales de productividad, pero la productividad por sí sola no es una estrategia.",
      "autor_es": "Andrea Guerzoni, vicepresidente global de EY-Parthenon",
      "autor_en": "Andrea Guerzoni, EY-Parthenon Global Vice Chair"
    },
    preguntas_es: [
      "¿Qué proporción de las ganancias de productividad atribuidas a la IA se reinvierte hoy en desarrollar capacidades?",
      "¿Qué roles de la organización cambiarán más en los próximos tres años y qué plan de habilidades los acompaña?",
      "¿Cómo se comunica a los equipos el destino de las ganancias de productividad que contribuyen a generar?"
    ],
    preguntas_en: [
      "What share of the productivity gains attributed to AI is currently reinvested in building capabilities?",
      "Which roles in the organization will change most over the next three years, and what skills plan supports them?",
      "How is the use of the productivity gains teams help generate communicated to them?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-kpmg-ceo-eeuu",
    industria: null,
    tema: "ia_personas",
    subtema: "Rediseño de roles y habilidades",
    esEjemplo: false,
    publicado: "2026-10-26",
    fecha: "2026-10-15",
    anio: "2026",
    fuente: "KPMG",
    estudio_es: "2026 US CEO Outlook",
    estudio_en: "2026 US CEO Outlook",
    link: "https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/gated/2026/kpmg-2026-ceo-outlook.pdf",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "86% de los CEOs de grandes empresas de EE.UU. ya rediseña roles para que personas e IA trabajen juntas",
    hallazgo_en: "86% of CEOs at large US companies are already redesigning roles so people and AI work together",
    dato_clave_es: "86% de los CEOs de grandes empresas de EE.UU. reorganiza roles, trayectorias profesionales y equipos en torno a la colaboración entre personas e IA, y 75% replantea las habilidades que exige para los puestos de entrada. Para las organizaciones, significa que el rediseño del trabajo ya está en marcha y que su principal límite son las habilidades, no la tecnología.",
    dato_clave_en: "86% of CEOs at large US companies are reorganizing roles, career paths and teams around human-AI collaboration, and 75% are rethinking the skills they require for entry-level roles. For organizations, it means that the redesign of work is already under way and that its main constraint is skills, not technology.",
    contexto_es: "2026 US CEO Outlook de KPMG. Estudio anual a 400 CEOs de empresas de EE.UU. con ingresos anuales superiores a US$500 millones, de las cuales más de un tercio supera los US$10,000 millones; forma parte de una encuesta global a más de 1,300 CEOs de grandes empresas. Trabajo de campo: KPMG no detalla las fechas. Publicación: 15 de octubre de 2026.",
    contexto_en: "KPMG's 2026 US CEO Outlook. Annual study of 400 CEOs at US companies with annual revenues above US$500 million, more than a third of which exceed US$10 billion; it is part of a global survey of more than 1,300 CEOs at large companies. Fieldwork: KPMG does not disclose the dates. Published: October 15, 2026.",
    puntos_es: [
      "**La IA ya obliga a rediseñar la organización del trabajo.** 86% está rediseñando roles, trayectorias profesionales y estructuras de equipo para reflejar la colaboración entre personas e IA.",
      "**Retener, formar y contratar avanzan a la vez.** 83% se enfoca en retener y reentrenar a su talento de alto potencial, y 79% en contratar talento con capacidades en IA y tecnología.",
      "**El rediseño convive con reducciones.** 53% planea reducir su plantilla en algunas áreas.",
      "**La puerta de entrada al mundo laboral está cambiando.** 81% afirma que la IA lo llevó a replantear cómo forma a sus colaboradores, y 75%, qué habilidades exige para los puestos de entrada.",
      "**Las habilidades son el principal límite.** La brecha de habilidades (60%) encabeza los desafíos de talento, seguida por la capacitación en sistemas de IA (55%) y la atracción y retención de talento (49%).",
      "**Se invierte antes de comprobar el retorno.** 84% considera la IA una prioridad de inversión para los próximos tres años, pero solo 9% afirma que los agentes de IA ya transforman su organización."
    ],
    puntos_en: [
      "**AI is already forcing a redesign of how work is organized.** 86% are redesigning roles, career paths and team structures to reflect human-AI collaboration.",
      "**Retaining, training and hiring are moving in parallel.** 83% are focusing on retaining and retraining high-potential talent, and 79% on hiring talent with AI and technology capabilities.",
      "**Redesign coexists with reductions.** 53% plan to reduce their workforce in some areas.",
      "**The entry point to the workforce is changing.** 81% say AI has led them to rethink how they train employees, and 75% the skills they require for entry-level roles.",
      "**Skills are the main constraint.** The skills gap (60%) tops the list of talent challenges, followed by training on AI systems (55%) and attracting and retaining talent (49%).",
      "**Investment comes before proven returns.** 84% consider AI an investment priority for the next three years, yet only 9% say AI agents are already transforming their organization."
    ],
    articulo_es: {
      "bajada": "Los CEOs de grandes empresas de EE.UU. ya rediseñan el trabajo en torno a la IA, aunque aún no tienen aseguradas ni las habilidades ni el retorno de esa inversión.",
      "parrafos": [
        "La IA ya no se discute solo como tecnología, sino como una nueva forma de organizar el trabajo. El 2026 US CEO Outlook de KPMG, basado en 400 CEOs de empresas de EE.UU. con ingresos superiores a US$500 millones, muestra que 86% está rediseñando roles, trayectorias profesionales y estructuras de equipo para reflejar la colaboración entre personas e IA. La transformación ha pasado del plano tecnológico al organizacional.",
        "El rediseño avanza en varias direcciones a la vez. 83% de los CEOs se enfoca en retener y reentrenar a su talento de alto potencial, y 79% en contratar perfiles con capacidades en IA y tecnología. Al mismo tiempo, 53% planea reducir su plantilla en algunas áreas. Formar, contratar y reducir personal conviven en una misma agenda, lo que exige coherencia en cómo se explican esas decisiones.",
        "El cambio más profundo se concentra en la puerta de entrada al mundo laboral. 75% afirma que la IA lo llevó a replantear qué habilidades exige en los puestos de entrada, y 81%, cómo forma a sus colaboradores. En consecuencia, la brecha de habilidades (60%) se ubica como su principal desafío de talento. Si se automatizan las tareas con las que antes aprendían los profesionales nuevos, la organización debe definir dónde y cuándo se adquiere la experiencia.",
        "Para el negocio, el desafío es rediseñar sin un retorno asegurado. 84% considera la IA una de sus principales prioridades de inversión para los próximos tres años. Sin embargo, solo 9% afirma que los agentes de IA, sistemas que ejecutan tareas por sí solos, ya transforman su organización, y 68% espera ver retorno de la IA recién en uno a tres años. Las decisiones sobre las personas se toman antes de que el valor esté demostrado.",
        "Los CEOs ya decidieron cambiar la forma en que se organiza el trabajo, y el límite más claro son las habilidades. Esa conclusión sitúa a las áreas de personas en el centro de la transformación."
      ]
    },
    articulo_en: {
      "bajada": "CEOs at large US companies are already redesigning work around AI, although neither the skills nor the return on that investment are yet secured.",
      "parrafos": [
        "AI is no longer discussed only as a technology but as a new way of organizing work. KPMG's 2026 US CEO Outlook, based on 400 CEOs at US companies with revenues above US$500 million, shows that 86% are redesigning roles, career paths and team structures to reflect human-AI collaboration. The transformation has moved from the technological to the organizational level.",
        "The redesign is moving in several directions at once. 83% of CEOs are focusing on retaining and retraining high-potential talent, and 79% on hiring people with AI and technology capabilities. At the same time, 53% plan to reduce their workforce in some areas. Training, hiring and reducing headcount sit on the same agenda, which requires consistency in how those decisions are explained.",
        "The deepest change is concentrated at the entry point to the workforce. 75% say AI has led them to rethink the skills they require for entry-level roles, and 81% how they train employees. As a result, the skills gap (60%) ranks as their top talent challenge. If the tasks through which new professionals used to learn are automated, the organization must define where and when experience is acquired.",
        "For the business, the challenge is redesigning without a guaranteed return. 84% consider AI one of their top investment priorities for the next three years. However, only 9% say AI agents, systems that carry out tasks on their own, are already transforming their organization, and 68% expect AI returns only in one to three years. Decisions about people are being made before the value is proven.",
        "CEOs have already decided to change how work is organized, and the clearest limit is skills. That conclusion places people functions at the center of the transformation."
      ]
    },
    cita: {
      "original": "rethink how skills are developed, including what should be learned before entering the workforce",
      "traduccion_es": "repensar cómo se desarrollan las habilidades, incluido lo que debe aprenderse antes de entrar al mundo laboral",
      "autor_es": "Timothy J. Walsh, presidente y CEO de KPMG LLP",
      "autor_en": "Timothy J. Walsh, Chairman and CEO, KPMG LLP"
    },
    preguntas_es: [
      "¿Dónde y cómo adquirirán experiencia los profesionales que se incorporan si cambian los puestos de entrada?",
      "¿Cómo se comunica un rediseño de roles cuando, al mismo tiempo, se planean reducciones en algunas áreas?",
      "¿Qué indicadores permitirán saber si el rediseño del trabajo con IA está generando valor antes de escalarlo?"
    ],
    preguntas_en: [
      "Where and how will new professionals gain experience if entry-level roles change?",
      "How is a redesign of roles communicated when reductions are also planned in some areas?",
      "Which indicators will show whether redesigning work with AI is creating value before it is scaled?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-10-jll-latam-ia",
    industria: null,
    tema: "ia_personas",
    subtema: "IA y trabajo",
    esEjemplo: false,
    publicado: "2026-10-26",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-08-25",
    anio: "2026",
    fuente: "JLL",
    estudio_es: "Encuesta sobre el futuro del trabajo en Latinoamérica 2026",
    estudio_en: "2026 Latin America Future of Work Survey",
    link: "https://www.jll.com/es-mx/insights/latam-future-of-work-survey-es",
    region_es: "Latinoamérica (Argentina, Brasil, Colombia y México)",
    region_en: "Latin America (Argentina, Brazil, Colombia and Mexico)",
    hallazgo_es: "Para 47% de los líderes de Latinoamérica, transformar el trabajo con IA es la principal prioridad",
    hallazgo_en: "For 47% of Latin American leaders, transforming work with AI is the top priority",
    dato_clave_es: "47% de los líderes latinoamericanos considera la transformación del trabajo impulsada por IA su prioridad número uno, aunque es el escenario con menor preparación de los ocho evaluados, y la región percibe más riesgo que el promedio mundial: 49% frente a 40%. Para las organizaciones, significa que las decisiones sobre talento y espacios de trabajo se toman con alta incertidumbre y con capacidades aún por construir.",
    dato_clave_en: "47% of Latin American leaders see AI-driven workforce transformation as their number one priority, even though it is the scenario with the lowest readiness of the eight evaluated, and the region perceives more risk than the global average: 49% versus 40%. For organizations, it means that decisions about talent and workspaces are being made under high uncertainty and with capabilities still to be built.",
    contexto_es: "Capítulo latinoamericano de la encuesta global bienal de JLL sobre el futuro del trabajo, que se realiza desde 2011 entre responsables de decisiones sobre bienes raíces corporativos. La edición 2026 reúne a más de 2,200 participantes de 21 mercados, de los cuales 150 son de Latinoamérica, con representación de Argentina, Brasil, Colombia y México. Trabajo de campo: primer trimestre de 2026. Publicación: agosto de 2026.",
    contexto_en: "Latin American chapter of JLL's biennial global Future of Work Survey, conducted since 2011 among corporate real estate decision-makers. The 2026 edition gathers more than 2,200 participants across 21 markets, 150 of them in Latin America, with representation from Argentina, Brazil, Colombia and Mexico. Fieldwork: first quarter of 2026. Published: August 2026.",
    puntos_es: [
      "**La prioridad está definida, pero la capacidad de ejecución no.** 47% ubica la transformación de la fuerza laboral impulsada por IA como su principal prioridad estratégica, y es a la vez el escenario con menor preparación de los ocho evaluados.",
      "**La región se siente más expuesta que el resto del mundo.** 49% de los encuestados latinoamericanos considera un riesgo para su cartera la incertidumbre sobre el impacto de la IA en el espacio de trabajo, frente a 40% a nivel global.",
      "**La regulación es el primer freno en la región.** 35% identifica la complejidad regulatoria y de cumplimiento como la principal barrera.",
      "**La escasez de talento técnico es el segundo.** 33% señala la falta de mano de obra técnica especializada.",
      "**Las decisiones inmobiliarias no se detienen.** 65% de las organizaciones prioriza el posicionamiento estratégico de largo plazo y 64% la inversión transformadora en sus inmuebles corporativos."
    ],
    puntos_en: [
      "**The priority is set, but execution capacity is not.** 47% rank AI-driven workforce transformation as their top strategic priority, which is also the scenario with the lowest readiness of the eight evaluated.",
      "**The region feels more exposed than the rest of the world.** 49% of Latin American respondents see uncertainty about AI's impact on the workplace as a risk to their portfolio, compared with 40% globally.",
      "**Regulation is the region's first constraint.** 35% identify regulatory and compliance complexity as the main barrier.",
      "**The shortage of technical talent is the second.** 33% point to a lack of specialized technical labor.",
      "**Real estate decisions are not on hold.** 65% of organizations prioritize long-term strategic positioning and 64% transformational investment in their corporate real estate."
    ],
    articulo_es: {
      "bajada": "En Latinoamérica, transformar el trabajo con IA es la principal prioridad de los líderes y, al mismo tiempo, el escenario para el que se declaran menos preparados.",
      "parrafos": [
        "La región ya definió su apuesta por la IA, pero aún no cuenta con la capacidad para ejecutarla. El capítulo latinoamericano de la encuesta de JLL sobre el futuro del trabajo consulta a los responsables de bienes raíces corporativos, es decir, quienes deciden sobre oficinas y espacios de trabajo. Con 150 participantes de Argentina, Brasil, Colombia y México, muestra que 47% ubica la transformación de la fuerza laboral impulsada por IA como su principal prioridad estratégica. Sin embargo, de los ocho escenarios evaluados, es el que registra menor preparación.",
        "Latinoamérica se percibe más expuesta que el resto del mundo. 49% de los encuestados de la región considera un riesgo para su cartera la incertidumbre sobre el impacto de la IA en el espacio de trabajo, frente a 40% a nivel global. Esa incertidumbre abarca cuántas personas trabajarán dentro de unos años, en qué roles y en qué espacios. La falta de visibilidad sobre el futuro del trabajo pesa más en la región que en el promedio mundial.",
        "Los frenos regionales son distintos de los globales. A nivel mundial, JLL identifica la escasez de habilidades en IA como la principal limitación. En Latinoamérica, en cambio, el primer obstáculo es la complejidad regulatoria y de cumplimiento (35%), seguida por la escasez de mano de obra técnica especializada (33%). El ritmo del cambio en la región depende, por tanto, de factores que exceden las decisiones internas de las empresas.",
        "Para el negocio, la IA ya forma parte de las decisiones sobre oficinas, carteras inmobiliarias e inversión. Las organizaciones no están en pausa: 65% prioriza el posicionamiento estratégico de largo plazo y 64% la inversión transformadora en sus inmuebles corporativos. Esos espacios se planifican cuando aún no está claro cómo será el trabajo que albergarán, lo que exige coordinar la estrategia inmobiliaria con la de talento.",
        "El estudio retrata una región que busca avanzar con rapidez hacia un trabajo rediseñado por la IA. Lo que necesita es desarrollar las capacidades, en personas y en marcos regulatorios, para sostener ese cambio."
      ]
    },
    articulo_en: {
      "bajada": "In Latin America, transforming work with AI is leaders' top priority and, at the same time, the scenario they feel least prepared for.",
      "parrafos": [
        "The region has defined its bet on AI but does not yet have the capacity to execute it. The Latin American chapter of JLL's Future of Work Survey consults corporate real estate decision-makers, the people who decide on offices and workspaces. With 150 participants from Argentina, Brazil, Colombia and Mexico, it shows that 47% rank AI-driven workforce transformation as their top strategic priority. However, of the eight scenarios evaluated, it is the one with the lowest readiness.",
        "Latin America sees itself as more exposed than the rest of the world. 49% of the region's respondents see uncertainty about AI's impact on the workplace as a risk to their portfolio, compared with 40% globally. That uncertainty covers how many people will be working a few years from now, in what roles and in which spaces. The lack of visibility into the future of work weighs more heavily in the region than in the global average.",
        "The region's constraints differ from global ones. Worldwide, JLL identifies the shortage of AI skills as the main constraint. In Latin America, by contrast, the top obstacle is regulatory and compliance complexity (35%), followed by a shortage of specialized technical labor (33%). The pace of change in the region therefore depends on factors beyond companies' internal decisions.",
        "For the business, AI is already part of decisions about offices, real estate portfolios and investment. Organizations are not on hold: 65% prioritize long-term strategic positioning and 64% transformational investment in their corporate real estate. These spaces are being planned while it is still unclear what kind of work they will house, which requires aligning real estate strategy with talent strategy.",
        "The study portrays a region seeking to move quickly toward work redesigned by AI. What it needs is to build the capabilities, in people and in regulatory frameworks, to sustain that change."
      ]
    },
    cita: {
      "original": "La IA es una prioridad, pero la preparación es desigual.",
      "traduccion_es": "La IA es una prioridad, pero la preparación es desigual.",
      "traduccion_en": "AI is a priority, but readiness is uneven.",
      "autor_es": "JLL, principales hallazgos de la encuesta",
      "autor_en": "JLL, key findings of the survey"
    },
    preguntas_es: [
      "¿Qué capacidades le faltan hoy a la organización para ejecutar la transformación del trabajo que considera prioritaria?",
      "¿Cómo se coordinan las decisiones inmobiliarias con la planificación del talento y de la IA?",
      "¿Qué se comunica a los equipos sobre el futuro del trabajo cuando la propia organización enfrenta alta incertidumbre?"
    ],
    preguntas_en: [
      "Which capabilities does the organization currently lack to execute the workforce transformation it considers a priority?",
      "How are real estate decisions coordinated with talent and AI planning?",
      "What is communicated to teams about the future of work when the organization itself faces high uncertainty?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-gallup-compromiso-eeuu",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Liderazgo",
    esEjemplo: false,
    publicado: "2026-11-02",
    fecha: "2026-10-28",
    anio: "2026",
    fuente: "Gallup",
    estudio_es: "El compromiso de los empleados en EE.UU. cae por debajo de 30% por primera vez en 15 años",
    estudio_en: "U.S. Employee Engagement Below 30% for First Time in 15 Years",
    link: "https://gallup.com/workplace/716117/employee-engagement-below-30-first-time-years.aspx",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "Solo 29% de los empleados en EE.UU. está comprometido con su trabajo, la cifra más baja desde 2011",
    hallazgo_en: "Only 29% of US employees are engaged in their work, the lowest level since 2011",
    dato_clave_es: "29% de los empleados en EE.UU. está comprometido, es decir, psicológicamente involucrado con su trabajo y con su organización; la caída de 2 puntos en un solo trimestre equivale a unos 3.2 millones de trabajadores comprometidos menos. Para las organizaciones, significa que 7 de cada 10 personas sostienen la operación sin un vínculo sólido con lo que hacen.",
    dato_clave_en: "29% of U.S. employees are engaged, meaning psychologically involved in their work and their organization; the 2-point drop in a single quarter equals about 3.2 million fewer engaged workers. For organizations, it means that 7 in 10 people keep operations running without a strong connection to what they do.",
    contexto_es: "Medición trimestral de Gallup sobre el compromiso de los empleados en Estados Unidos, a cargo de Jim Harter, científico jefe de Gallup para el ámbito laboral. Encuesta web a 21,648 adultos del Gallup Panel, una muestra probabilística de Estados Unidos; el compromiso se calcula entre quienes trabajan. Trabajo de campo: del 5 al 19 de agosto de 2026. Publicación: 28 de octubre de 2026.",
    contexto_en: "Gallup's quarterly measurement of U.S. employee engagement, led by Jim Harter, Gallup's Chief Workplace Scientist. Web survey of 21,648 adults from the Gallup Panel, a probability-based U.S. sample; engagement is calculated among employed respondents. Fieldwork: August 5-19, 2026. Published: October 28, 2026.",
    puntos_es: [
      "**El compromiso toca su punto más bajo en 15 años.** Solo 29% de los empleados está involucrado con su trabajo y con su organización: 2 puntos menos que en el trimestre anterior y el nivel más bajo desde 2011.",
      "**7 de cada 10 empleados no tienen un vínculo sólido con su trabajo.** 53% no está comprometido y 18% está activamente desvinculado, un punto más que en el trimestre anterior.",
      "**Se pierde la claridad de expectativas, la base de la gestión del desempeño.** Solo 46% sabe qué se espera de su trabajo, frente a 49% en el primer semestre de 2026 y 61% en 2015.",
      "**Se debilita el cuidado, un indicador directo del liderazgo cercano.** 37% siente que su jefe o alguien en el trabajo se preocupa por él como persona, frente a 40% en el primer semestre y 47% en marzo de 2020.",
      "**El trabajo remoto pierde su ventaja.** El compromiso de quienes trabajan 100% en remoto bajó de 37% a 32%, y el de la modalidad híbrida, de 34% a 32%. La flexibilidad, por sí sola, ya no sostiene el vínculo con el trabajo.",
      "**La IA suma compromiso cuando se gestiona.** Según un análisis previo de Gallup, el compromiso es 15 puntos mayor en las organizaciones que comunicaron un plan claro de IA y 18 puntos mayor donde los jefes apoyan activamente su uso."
    ],
    puntos_en: [
      "**Engagement hits a 15-year low.** Only 29% of employees are involved in their work and their organization: 2 points lower than the previous quarter and the lowest level since 2011.",
      "**7 in 10 employees lack a strong connection to their work.** 53% are not engaged and 18% are actively disengaged, one point more than the previous quarter.",
      "**Clarity of expectations, the foundation of performance management, is eroding.** Only 46% know what is expected of them at work, down from 49% in the first half of 2026 and 61% in 2015.",
      "**Care, a direct indicator of close leadership, is weakening.** 37% feel that their supervisor or someone at work cares about them as a person, down from 40% in the first half and 47% in March 2020.",
      "**Remote work is losing its advantage.** Engagement among fully remote workers fell from 37% to 32%, and among hybrid workers from 34% to 32%. Flexibility alone no longer sustains people's connection to their work.",
      "**AI adds engagement when it is managed.** According to an earlier Gallup analysis, engagement is 15 points higher in organizations that have communicated a clear AI plan and 18 points higher where managers actively support its use."
    ],
    articulo_es: {
      "bajada": "El compromiso de los empleados en Estados Unidos retrocede a mínimos recientes, y sus causas están en lo más básico de la gestión de equipos: la claridad sobre lo que se espera y el cuidado por las personas.",
      "parrafos": [
        "El compromiso laboral en Estados Unidos retrocedió a su nivel más bajo desde 2011. Según la medición trimestral de Gallup, solo 29% de los empleados está involucrado con su trabajo y con su organización, 2 puntos menos que en el trimestre anterior. La caída equivale a unos 3.2 millones de personas comprometidas menos en apenas tres meses: una pérdida de energía productiva a escala nacional.",
        "El deterioro se concentra en los fundamentos de la gestión de equipos. Solo 46% de los empleados sabe con claridad qué se espera de su trabajo, frente a 61% en 2015. Además, apenas 37% siente que su jefe o alguien en el trabajo se preocupa por él como persona, frente a 47% en marzo de 2020. Ambos indicadores dependen directamente del liderazgo cotidiano, y ambos están en retroceso.",
        "La modalidad de trabajo agrega una señal relevante. El compromiso de quienes trabajan 100% en remoto bajó de 37% a 32% en un trimestre, y el de la modalidad híbrida, de 34% a 32%. Gallup recuerda que, entre 2020 y 2023, la claridad de expectativas ya había caído el doble en los equipos remotos e híbridos. La flexibilidad dejó de ser una ventaja por sí sola: sin una gestión que la acompañe, la distancia erosiona el vínculo con el trabajo.",
        "Para las organizaciones, el desafío se cruza con la adopción de la inteligencia artificial. Un análisis previo de Gallup encontró que el compromiso es 15 puntos mayor en las organizaciones que comunicaron un plan claro de IA, y 18 puntos mayor donde los jefes apoyan activamente su uso. En plena transformación tecnológica, la claridad del rumbo y el rol de los mandos medios pesan directamente en el compromiso.",
        "La cifra de 29% no describe un estado de ánimo pasajero, sino la calidad de la conducción de los equipos. En un entorno de cambio permanente, el compromiso sigue dependiendo de dos condiciones básicas: saber hacia dónde va la organización y sentir que esta se interesa por las personas."
      ]
    },
    articulo_en: {
      "bajada": "U.S. employee engagement has fallen to recent lows, and the causes lie in the most basic elements of managing teams: clarity about what is expected and care for people.",
      "parrafos": [
        "Employee engagement in the United States has fallen to its lowest level since 2011. According to Gallup's quarterly measurement, only 29% of employees are involved in their work and their organization, 2 points lower than the previous quarter. The drop equals about 3.2 million fewer engaged people in just three months: a loss of productive energy on a national scale.",
        "The decline is concentrated in the fundamentals of managing teams. Only 46% of employees clearly know what is expected of them at work, compared with 61% in 2015. In addition, just 37% feel that their manager or someone at work cares about them as a person, compared with 47% in March 2020. Both indicators depend directly on day-to-day leadership, and both are declining.",
        "Work arrangements add a relevant signal. Engagement among fully remote workers fell from 37% to 32% in one quarter, and among hybrid workers from 34% to 32%. Gallup notes that between 2020 and 2023, clarity of expectations had already fallen twice as much in remote and hybrid teams. Flexibility is no longer an advantage on its own: without management to support it, distance erodes people's connection to their work.",
        "For organizations, the challenge intersects with the adoption of artificial intelligence. An earlier Gallup analysis found that engagement is 15 points higher in organizations that have communicated a clear AI plan, and 18 points higher where managers actively support its use. In the midst of technological transformation, clarity of direction and the role of middle managers weigh directly on engagement.",
        "The 29% figure does not describe a passing mood but the quality of team leadership. In an environment of constant change, engagement still depends on two basic conditions: knowing where the organization is headed and feeling that it cares about its people."
      ]
    },
    cita: {
      "original": "Managers translate organizational plans into clear expectations and discuss how changes affect employees’ daily work.",
      "traduccion_es": "Los jefes traducen los planes de la organización en expectativas claras y conversan sobre cómo los cambios afectan el trabajo diario de los empleados.",
      "autor_es": "Jim Harter, científico jefe de Gallup para el ámbito laboral",
      "autor_en": "Jim Harter, Chief Workplace Scientist, Gallup"
    },
    preguntas_es: [
      "¿Qué tan claro es hoy, en cada área, lo que la organización espera de cada rol, y cómo se verifica?",
      "¿Qué prácticas concretas demuestran interés por las personas en los equipos remotos e híbridos?",
      "¿Qué preparación reciben los mandos medios para sostener el compromiso mientras la IA transforma el trabajo?"
    ],
    preguntas_en: [
      "How clear is it today, in each area, what the organization expects of each role, and how is that verified?",
      "Which concrete practices demonstrate care for people in remote and hybrid teams?",
      "What preparation do middle managers receive to sustain engagement while AI transforms work?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-gallup-ia-beneficios",
    industria: null,
    tema: "ia_personas",
    subtema: "IA y trabajo",
    esEjemplo: false,
    publicado: "2026-11-02",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-10-06",
    anio: "2026",
    fuente: "Gallup",
    estudio_es: "Los beneficios de la IA en el trabajo se reparten de forma desigual",
    estudio_en: "AI Benefits at Work Unevenly Distributed",
    link: "https://news.gallup.com/poll/714602/benefits-work-unevenly-distributed.aspx",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "63% de quienes usan IA trabaja más rápido, pero 31% recibió más responsabilidades por ello",
    hallazgo_en: "63% of AI users work faster, but 31% were given more responsibilities as a result",
    dato_clave_es: "63% de quienes usan IA en el trabajo afirma que les permite trabajar más rápido, pero 31% recibió más responsabilidades a cambio, y solo 28% de los empleados la usa al menos una vez por semana. Para las organizaciones, significa que el valor de la IA depende de decidir a dónde va el tiempo ahorrado y quiénes acceden a la tecnología.",
    dato_clave_en: "63% of those who use AI at work say it helps them work faster, but 31% received more responsibilities in return, and only 28% of employees use it at least once a week. For organizations, it means that AI's value depends on deciding where saved time goes and who gets access to the technology.",
    contexto_es: "Análisis de Gallup firmado por Jeffrey M. Jones, parte del American Job Quality Study, desarrollado con Jobs for the Future y The Families & Workers Fund. Encuestas web y por correo a 15,482 trabajadores de Estados Unidos, de los cuales 7,845 usaron IA en su trabajo. Trabajo de campo: del 26 de enero al 24 de marzo de 2026. Publicación: 6 de octubre de 2026.",
    contexto_en: "Gallup analysis by Jeffrey M. Jones, part of the American Job Quality Study, developed with Jobs for the Future and The Families & Workers Fund. Web and mail surveys of 15,482 U.S. workers, 7,845 of whom have used AI in their job. Fieldwork: January 26 to March 24, 2026. Published: October 6, 2026.",
    puntos_es: [
      "**La IA mejora la velocidad, la creatividad y la calidad del trabajo.** Entre quienes la usan, 63% trabaja más rápido, 56% encuentra soluciones más creativas y 46% realiza un trabajo de mayor calidad.",
      "**El tiempo ahorrado puede convertirse en más carga.** 31% afirma que la IA llevó a su empleador a pedirle más responsabilidades, y entre los usuarios de 18 a 24 años la cifra sube a 38%.",
      "**La adopción todavía es minoritaria.** Solo 28% de los empleados usa IA al menos una vez por semana y 54% no la ha usado en su puesto.",
      "**La formación académica marca la diferencia en el acceso.** 40% de los graduados universitarios usa IA a diario o cada semana, frente a 17% de quienes no tienen título universitario.",
      "**El uso de IA coincide con mejores empleos.** 52% de los usuarios semanales tiene lo que Gallup considera un empleo de calidad, frente a 32% de quienes no usan IA; el dato no demuestra causa y efecto."
    ],
    puntos_en: [
      "**AI improves speed, creativity and quality of work.** Among users, 63% work faster, 56% find more creative solutions and 46% produce higher-quality work.",
      "**Saved time can turn into more workload.** 31% say AI led their employer to ask them for more responsibilities, and among users aged 18 to 24 the figure rises to 38%.",
      "**Adoption is still a minority.** Only 28% of employees use AI at least once a week, and 54% have not used it in their role.",
      "**Education makes a difference in access.** 40% of college graduates use AI daily or weekly, compared with 17% of those without a degree.",
      "**AI use coincides with better jobs.** 52% of weekly users hold what Gallup considers a quality job, compared with 32% of non-users; the data do not prove cause and effect."
    ],
    articulo_es: {
      "bajada": "La IA agiliza el trabajo y favorece soluciones más creativas para quienes la usan, pero esos beneficios no se distribuyen por igual y, en ocasiones, vienen acompañados de mayor carga.",
      "parrafos": [
        "La IA mejora el trabajo de quienes la usan, pero no siempre les alivia la carga. El American Job Quality Study, que Gallup desarrolla con Jobs for the Future y The Families & Workers Fund, consultó a 15,482 trabajadores de Estados Unidos. Entre quienes usan IA, 63% afirma que les permite trabajar más rápido y 56% que les ayuda a encontrar soluciones más creativas. Sin embargo, 31% señala que esa rapidez llevó a su empleador a asignarles más responsabilidades.",
        "Los beneficios se concentran en un grupo reducido. Solo 28% de los empleados usa IA al menos una vez por semana, y 54% nunca la ha usado en su puesto. El uso frecuente llega a 40% entre los graduados universitarios y baja a 17% entre quienes no tienen título. En conjunto, estas cifras describen una adopción que avanza más rápido entre quienes ya contaban con ventajas.",
        "La diferencia se refleja también en la calidad del empleo. 52% de los usuarios semanales tiene lo que Gallup considera un empleo de calidad, frente a 32% de quienes no usan IA. La firma aclara que se trata de percepciones de los propios trabajadores y que el dato no demuestra causa y efecto. Aun así, el resultado indica que la IA puede ampliar brechas que ya existían dentro de las organizaciones.",
        "Para el negocio, la cuestión central es quién captura el valor de la IA. Si el tiempo ahorrado se convierte solo en más tareas, el beneficio se diluye, y entre los trabajadores de 18 a 24 años 38% ya reporta más responsabilidades. Si además el acceso y la formación se concentran en algunos perfiles, la tecnología divide a los equipos en lugar de fortalecerlos.",
        "Adoptar IA implica decidir cómo se distribuyen el tiempo, la carga de trabajo y las oportunidades que la tecnología genera. Esa decisión es de gestión, no de herramientas."
      ]
    },
    articulo_en: {
      "bajada": "AI speeds up work and supports more creative solutions for those who use it, but those benefits are unevenly distributed and sometimes come with a heavier workload.",
      "parrafos": [
        "AI improves the work of those who use it, but it does not always lighten their load. The American Job Quality Study, which Gallup conducts with Jobs for the Future and The Families & Workers Fund, surveyed 15,482 U.S. workers. Among AI users, 63% say it helps them work faster and 56% that it helps them find more creative solutions. However, 31% say that speed led their employer to give them more responsibilities.",
        "The benefits are concentrated in a small group. Only 28% of employees use AI at least once a week, and 54% have never used it in their role. Frequent use reaches 40% among college graduates and falls to 17% among those without a degree. Together, these figures describe adoption that moves faster among those who already had advantages.",
        "The difference is also reflected in job quality. 52% of weekly users hold what Gallup considers a quality job, compared with 32% of non-users. The firm notes that these are workers' own perceptions and that the data do not prove cause and effect. Even so, the result indicates that AI can widen gaps that already existed within organizations.",
        "For the business, the central question is who captures the value of AI. If saved time simply turns into more tasks, the benefit fades, and among workers aged 18 to 24, 38% already report more responsibilities. If access and training are also concentrated in certain profiles, the technology divides teams rather than strengthening them.",
        "Adopting AI involves deciding how the time, workload and opportunities that the technology creates are distributed. That decision is a management choice, not a matter of tools."
      ]
    },
    cita: {
      "original": "Regular AI users are substantially more likely to have quality jobs",
      "traduccion_es": "Los usuarios frecuentes de IA tienen muchas más probabilidades de tener empleos de calidad.",
      "autor_es": "Jeffrey M. Jones, Gallup",
      "autor_en": "Jeffrey M. Jones, Gallup"
    },
    preguntas_es: [
      "¿Qué destino tiene hoy el tiempo que la IA ahorra a los equipos: más tareas, aprendizaje o trabajo de mayor valor?",
      "¿Qué grupos de colaboradores tienen hoy menos acceso a la IA y a la formación para usarla?",
      "¿Cómo se revisa la carga de trabajo de los equipos cuando aumenta su productividad?"
    ],
    preguntas_en: [
      "Where does the time AI saves teams go today: more tasks, learning or higher-value work?",
      "Which groups of employees currently have the least access to AI and to training to use it?",
      "How is teams' workload reviewed when their productivity rises?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-bcg-ia-trabajo",
    industria: null,
    tema: "ia_personas",
    subtema: "Rediseño de roles y habilidades",
    esEjemplo: false,
    publicado: "2026-11-02",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-06-03",
    anio: "2026",
    fuente: "BCG",
    estudio_es: "AI at Work 2026: la estrategia importa más que las herramientas",
    estudio_en: "AI at Work 2026: Why Strategy Matters More Than Tools",
    link: "https://www.bcg.com/publications/2026/ai-at-work-why-strategy-matters-more-than-tools",
    region_es: "Global (14 mercados, incluidos EE.UU. y Brasil)",
    region_en: "Global (14 markets, including the U.S. and Brazil)",
    hallazgo_es: "74% de los empleados de primera línea usa IA, pero solo 36% se siente preparado para hacerlo",
    hallazgo_en: "74% of frontline employees use AI, but only 36% feel prepared to do so",
    dato_clave_es: "74% de los empleados de primera línea, es decir, personal de oficina sin colaboradores a cargo, usa IA a diario o varias veces por semana, frente a 51% en 2025, pero solo 36% considera que recibió la formación necesaria. Para las organizaciones, significa que la adopción ya no es el problema: el valor depende ahora de la formación, la orientación y la claridad sobre para qué se usa la IA.",
    dato_clave_en: "74% of frontline employees, meaning office staff with no direct reports, use AI daily or several times a week, up from 51% in 2025, but only 36% feel they received the training they need. For organizations, it means that adoption is no longer the problem: value now depends on training, guidance and clarity about what AI is used for.",
    contexto_es: "AI at Work 2026, cuarta edición del estudio de Boston Consulting Group (BCG). Encuesta a 11,749 líderes, mandos medios y empleados de primera línea en 14 mercados: Australia, Reino Unido, EE.UU., España, India, Japón, Brasil, Alemania, Francia, Italia, países nórdicos, Sudáfrica, Medio Oriente y Benelux. Trabajo de campo: el informe no indica las fechas. Publicación: junio de 2026.",
    contexto_en: "AI at Work 2026, the fourth edition of Boston Consulting Group's (BCG) study. Survey of 11,749 leaders, managers and frontline employees across 14 markets: Australia, the UK, the U.S., Spain, India, Japan, Brazil, Germany, France, Italy, the Nordics, South Africa, the Middle East and Benelux. Fieldwork: the report does not state the dates. Published: June 2026.",
    puntos_es: [
      "**La IA ya es una herramienta cotidiana.** 74% de los empleados de primera línea la usa con regularidad, 23 puntos más que en 2025.",
      "**El tiempo ahorrado no se gestiona.** 66% recibe poca o ninguna orientación sobre cómo emplear el tiempo que ahorra gracias a la IA.",
      "**Las habilidades exigidas cambian más rápido que la formación.** 72% afirma que cambiaron las habilidades que se esperan de su rol, y solo 36% considera que recibió la formación suficiente.",
      "**La comunicación sobre la IA no llega con claridad.** Solo 33% indica que la dirección comunica con claridad sobre la IA, y 28% percibe una conexión sólida entre lo que se comunica y lo que la organización hace.",
      "**La falta de claridad tiene un costo humano.** 41% de los usuarios frecuentes reporta mayor carga mental asociada al uso de la IA.",
      "**Los agentes de IA se expanden con rapidez.** 30% de las organizaciones ya los integró en sus procesos, frente a 13% el año anterior."
    ],
    puntos_en: [
      "**AI is now an everyday tool.** 74% of frontline employees use it regularly, up 23 points from 2025.",
      "**Saved time is not being managed.** 66% receive limited or no guidance on how to use the time AI saves them.",
      "**Required skills are changing faster than training.** 72% say the skills expected in their role have changed, and only 36% feel they received sufficient training.",
      "**Communication about AI is not landing clearly.** Only 33% say leadership communicates clearly about AI, and 28% see strong alignment between what is communicated and what the organization does.",
      "**Lack of clarity has a human cost.** 41% of regular users report increased mental strain associated with AI use.",
      "**AI agents are spreading quickly.** 30% of organizations have integrated them into their workflows, up from 13% the year before."
    ],
    articulo_es: {
      "bajada": "La IA ya forma parte del trabajo diario de la mayoría de los empleados, pero la formación, la orientación y la comunicación sobre su uso no avanzan al mismo ritmo.",
      "parrafos": [
        "La adopción individual de la IA dejó de ser el principal desafío. La cuarta edición del estudio AI at Work de BCG, basada en 11,749 líderes, mandos medios y empleados de 14 mercados, muestra que 74% de los empleados de primera línea ya usa IA a diario o varias veces por semana, 23 puntos más que en 2025. La cuestión ahora es si las organizaciones saben cómo aprovechar ese uso.",
        "El uso avanza más rápido que el acompañamiento. 72% de los empleados afirma que cambiaron las habilidades que se esperan de su rol, pero solo 36% considera que recibió la formación suficiente. Además, 66% recibe poca o ninguna orientación sobre cómo emplear el tiempo que ahorra. En conjunto, estas cifras indican que las personas usan la herramienta sin un propósito claramente definido.",
        "La comunicación sobre la IA presenta una brecha similar. Solo 33% de los empleados de primera línea indica que la dirección comunica con claridad sobre la IA, y 28% percibe una conexión sólida entre lo que se comunica y lo que la organización hace. A ello se suma que 41% de los usuarios frecuentes reporta mayor carga mental. La falta de claridad tiene, por tanto, un costo estratégico y también humano.",
        "Para el negocio, el desafío crece con los agentes de IA, que ya están integrados en los procesos de 30% de las organizaciones, frente a 13% el año anterior. BCG sostiene que el valor no proviene de sumar herramientas, sino de contar con claridad estratégica sobre dónde y cómo se usa la IA. Para los equipos, esa claridad se traduce en saber qué se espera de ellos en un trabajo que cambia con rapidez.",
        "La brecha que describe el estudio no es tecnológica. La IA ya llegó a los equipos; falta una dirección clara que oriente su uso hacia resultados."
      ]
    },
    articulo_en: {
      "bajada": "AI is now part of most employees' daily work, but training, guidance and communication about its use are not keeping pace.",
      "parrafos": [
        "Individual AI adoption is no longer the main challenge. The fourth edition of BCG's AI at Work study, based on 11,749 leaders, managers and employees across 14 markets, shows that 74% of frontline employees now use AI daily or several times a week, up 23 points from 2025. The question now is whether organizations know how to make the most of that use.",
        "Use is advancing faster than support. 72% of employees say the skills expected in their role have changed, but only 36% feel they received sufficient training. In addition, 66% receive limited or no guidance on how to use the time they save. Together, these figures indicate that people are using the tool without a clearly defined purpose.",
        "Communication about AI shows a similar gap. Only 33% of frontline employees say leadership communicates clearly about AI, and 28% see strong alignment between what is communicated and what the organization does. On top of that, 41% of regular users report increased mental strain. The lack of clarity therefore carries both a strategic and a human cost.",
        "For the business, the challenge grows with AI agents, which are already integrated into the workflows of 30% of organizations, up from 13% the year before. BCG argues that value comes not from adding tools but from strategic clarity about where and how AI is used. For teams, that clarity means knowing what is expected of them in work that is changing quickly.",
        "The gap the study describes is not technological. AI has already reached teams; what is missing is a clear direction that steers its use toward results."
      ]
    },
    cita: {
      "original": "Adoption tells you that people use AI, not whether it pays off.",
      "traduccion_es": "La adopción indica que las personas usan IA, no si esa inversión genera retorno.",
      "autor_es": "Informe AI at Work 2026, BCG",
      "autor_en": "AI at Work 2026 report, BCG"
    },
    preguntas_es: [
      "¿Qué objetivos de negocio persigue la organización con el uso de la IA y qué tan claros son para los equipos?",
      "¿Qué orientación reciben los colaboradores sobre cómo emplear el tiempo que la IA les ahorra?",
      "¿En qué medida coincide lo que se comunica sobre la IA con lo que los equipos observan en la práctica?"
    ],
    preguntas_en: [
      "What business goals is the organization pursuing with AI, and how clear are they to teams?",
      "What guidance do employees receive on how to use the time AI saves them?",
      "To what extent does what is communicated about AI match what teams observe in practice?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-kornferry-workforce",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Liderazgo",
    esEjemplo: false,
    publicado: "2026-11-02",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-09-08",
    anio: "2026",
    fuente: "Korn Ferry",
    estudio_es: "Workforce 2026: crecer sin avanzar",
    estudio_en: "Workforce 2026: Growing Nowhere",
    link: "https://www.kornferry.com/insights/featured-topics/workforce-management-articles/workforce-planning-insights#findings",
    region_es: "Global (11 mercados, incluidos EE.UU. y Brasil)",
    region_en: "Global (11 markets, including the U.S. and Brazil)",
    hallazgo_es: "61% de los profesionales asume el trabajo de más de un rol",
    hallazgo_en: "61% of professionals take on the work of more than one role",
    dato_clave_es: "La motivación de los profesionales cayó 9 puntos en un año, hasta 61%, mientras la misma proporción realiza el trabajo de más de un rol y más de la mitad de los jefes declara estar agotada. Para las organizaciones, significa que la eficiencia lograda con recortes y tecnología se está pagando con la energía de los equipos y de quienes los conducen.",
    dato_clave_en: "Professionals' motivation fell 9 points in a year to 61%, while the same share do the work of more than one role and more than half of managers report being exhausted. For organizations, it means that the efficiency achieved through cuts and technology is being paid for with the energy of teams and of those who lead them.",
    contexto_es: "Workforce 2026 de Korn Ferry, tercera edición de su encuesta global anual sobre la fuerza laboral. Reúne a más de 16,000 profesionales de todos los roles, desde puestos de entrada hasta CEO, en 11 mercados: Australia, Brasil, Francia, Alemania, India, Japón, Arabia Saudita, Singapur, Emiratos Árabes Unidos, Reino Unido y Estados Unidos. Trabajo de campo: el informe no indica las fechas. Publicación: 8 de septiembre de 2026.",
    contexto_en: "Korn Ferry's Workforce 2026, the third edition of its annual global workforce survey. It covers more than 16,000 professionals in every role, from entry-level positions to CEOs, across 11 markets: Australia, Brazil, France, Germany, India, Japan, Saudi Arabia, Singapore, the UAE, the UK and the United States. Fieldwork: the report does not state the dates. Published: September 8, 2026.",
    puntos_es: [
      "**La energía de la fuerza laboral se reduce con rapidez.** La motivación cayó 9 puntos en un año, y hoy 61% de los profesionales se siente motivado.",
      "**Los recortes trasladan la carga a quienes permanecen.** 61% afirma que realiza el trabajo de más de un rol.",
      "**Las jefaturas están al límite y con poco margen para innovar.** Más de la mitad de los jefes declara estar agotada, y solo 52% de los profesionales indica que su jefe lo anima a experimentar.",
      "**La IA promete eficiencia, pero sin formación suficiente.** 63% afirma que la IA aumenta su eficiencia, pero solo 52% se siente adecuadamente formado para usarla.",
      "**Los jefes de primera línea perciben más amenazado su rol.** En EE.UU., 55% de ellos cree que la IA o la tecnología reemplazará su rol en tres años, frente a 30% de los colaboradores individuales.",
      "**La dirección y los equipos ven realidades distintas.** En EE.UU., 85% de los CEO afirma que su organización se preocupa por sus colaboradores, frente a 46% de los colaboradores individuales: una brecha de 39 puntos."
    ],
    puntos_en: [
      "**Workforce energy is declining fast.** Motivation fell 9 points in one year, and 61% of professionals now feel motivated.",
      "**Cuts shift the load onto those who remain.** 61% say they do the work of more than one role.",
      "**Managers are at their limit, with little room to innovate.** More than half of managers report being exhausted, and only 52% of professionals say their manager encourages them to experiment.",
      "**AI promises efficiency, but without enough training.** 63% say AI increases their efficiency, but only 52% feel adequately trained to use it.",
      "**First-level managers see their roles as more at risk.** In the U.S., 55% of them expect AI or technology to replace their role within three years, compared with 30% of individual contributors.",
      "**Leadership and teams see different realities.** In the U.S., 85% of CEOs say their organization cares about its people, compared with 46% of individual contributors: a 39-point gap."
    ],
    articulo_es: {
      "bajada": "Las organizaciones invierten en IA y reducen costos para crecer, mientras sus profesionales asumen más carga, pierden motivación y trabajan con jefaturas al límite de su capacidad.",
      "parrafos": [
        "Las empresas buscan crecer con equipos que llegan a ese desafío con menos energía. La encuesta Workforce de Korn Ferry, basada en más de 16,000 profesionales de 11 mercados, muestra que la motivación de la fuerza laboral cayó 9 puntos en un solo año, y hoy solo 61% se siente motivado. El informe se titula \"crecer sin avanzar\" precisamente por esa brecha entre las metas de crecimiento y la capacidad de quienes deben alcanzarlas.",
        "La carga de trabajo se acumula sobre quienes permanecen. 61% de los profesionales afirma que realiza el trabajo de más de un rol, porque cuando un puesto se elimina o se \"reemplaza con IA\", sus tareas suelen pasar al resto del equipo. Korn Ferry advierte que las personas aceptan un esfuerzo adicional temporal, pero no uno permanente sin reconocimiento ni rumbo claro. Lo que comienza como un ajuste termina en desgaste y rotación.",
        "La IA, que debía aliviar esa carga, todavía no lo consigue. 63% afirma que la IA aumenta su eficiencia, pero solo 52% se siente adecuadamente formado para usarla. Según el informe, para muchos profesionales la IA consume tiempo en lugar de ahorrarlo, porque se suma al trabajo habitual. Sin un rediseño del trabajo, la herramienta se convierte en una tarea adicional.",
        "Para el negocio, la situación de las jefaturas es el punto crítico. Más de la mitad de los jefes declara estar agotada, presionada por la dirección y a cargo de equipos cansados, y solo 52% de los profesionales indica que su jefe lo anima a experimentar, justo cuando crecer exige probar nuevas formas de trabajo. En Estados Unidos, la brecha es también de percepción: 85% de los CEO considera que su organización se preocupa por sus colaboradores, frente a 46% de los colaboradores individuales.",
        "La eficiencia por sí sola no genera crecimiento. Sin capacidad disponible, sin motivación y sin jefaturas con margen para conducir a sus equipos, el esfuerzo aumenta, pero los resultados no lo acompañan."
      ]
    },
    articulo_en: {
      "bajada": "Organizations are investing in AI and cutting costs to grow, while their professionals take on more work, lose motivation and report to managers stretched to their limit.",
      "parrafos": [
        "Companies are seeking growth with teams that are facing that challenge with less energy. Korn Ferry's Workforce survey, based on more than 16,000 professionals across 11 markets, shows that workforce motivation fell 9 points in a single year, and only 61% now feel motivated. The report is titled \"Growing Nowhere\" precisely because of that gap between growth targets and the capacity of those who must deliver them.",
        "Workload is piling up on those who remain. 61% of professionals say they do the work of more than one role, because when a position is eliminated or \"replaced by AI,\" its tasks usually shift to the rest of the team. Korn Ferry warns that people accept temporary extra effort, but not a permanent one without recognition or clear direction. What begins as an adjustment ends in burnout and attrition.",
        "AI, which was supposed to ease that load, is not yet doing so. 63% say AI increases their efficiency, but only 52% feel adequately trained to use it. According to the report, for many professionals AI takes up time rather than saving it, because it is added on top of existing work. Without a redesign of work, the tool becomes one more task.",
        "For the business, the situation of managers is the critical point. More than half of managers report being exhausted, under pressure from leadership and in charge of tired teams, and only 52% of professionals say their manager encourages them to experiment, just when growth requires trying new ways of working. In the United States, the gap is also one of perception: 85% of CEOs believe their organization cares about its people, compared with 46% of individual contributors.",
        "Efficiency alone does not create growth. Without available capacity, motivation and managers with room to lead their teams, effort increases but results do not follow."
      ]
    },
    cita: {
      "original": "When managers burn out, you lose the glue that holds everything together.",
      "traduccion_es": "Cuando los jefes se agotan, se pierde el pegamento que mantiene todo unido.",
      "autor_es": "Roger Philby, líder global de Estrategia y Desempeño de Personas, Korn Ferry",
      "autor_en": "Roger Philby, Global Lead, People Strategy and Performance, Korn Ferry"
    },
    preguntas_es: [
      "¿Cómo se redistribuyeron las tareas de los puestos que se eliminaron o se automatizaron, y quién las asumió?",
      "¿Qué respaldo y qué margen de decisión reciben hoy las jefaturas que conducen equipos con alta carga?",
      "¿Qué explica la distancia entre la percepción de la alta dirección y la de los colaboradores sobre el cuidado de las personas?"
    ],
    preguntas_en: [
      "How were the tasks of eliminated or automated roles redistributed, and who took them on?",
      "What support and decision-making room do managers leading heavily loaded teams receive today?",
      "What explains the gap between senior leadership's and employees' perceptions of how the organization cares for its people?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-deloitte-genz",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Propuesta de valor al colaborador (EVP)",
    esEjemplo: false,
    publicado: "2026-11-02",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-05-13",
    anio: "2026",
    fuente: "Deloitte",
    estudio_es: "Encuesta Global Gen Z y Millennials 2026",
    estudio_en: "2026 Gen Z and Millennial Survey",
    link: "https://www.deloitte.com/content/dam/assets-shared/docs/campaigns/2026/2026-genz-millennial-survey.pdf",
    region_es: "Global (44 países, incluidos Norteamérica y Latinoamérica)",
    region_en: "Global (44 countries, including North America and Latin America)",
    hallazgo_es: "Solo 6% de la Gen Z y los millennials tiene el liderazgo como su principal meta profesional",
    hallazgo_en: "Only 6% of Gen Zs and millennials see leadership as their main career goal",
    dato_clave_es: "Solo 6% de la Gen Z y los millennials tiene el liderazgo como principal meta profesional, aunque 76% de la Gen Z aspira a llegar a la alta dirección en algún momento. Para las organizaciones, significa que la sucesión del liderazgo está en riesgo mientras los cargos de jefatura sigan asociados al estrés y la sobrecarga.",
    dato_clave_en: "Only 6% of Gen Zs and millennials name leadership as their main career goal, even though 76% of Gen Zs aspire to reach senior leadership at some point. For organizations, it means that leadership succession is at risk as long as management roles remain associated with stress and overload.",
    contexto_es: "Encuesta Global Gen Z y Millennials de Deloitte Global, decimoquinta edición. Encuesta en línea a 22,595 personas (14,384 de la Gen Z y 8,211 millennials) en 44 países de Norteamérica, Latinoamérica, Europa Occidental y del Este, Medio Oriente, África y Asia-Pacífico, complementada con entrevistas cualitativas. Trabajo de campo: del 24 de noviembre de 2025 al 15 de enero de 2026. Publicación: 13 de mayo de 2026.",
    contexto_en: "Deloitte Global's Gen Z and Millennial Survey, fifteenth edition. Online survey of 22,595 people (14,384 Gen Zs and 8,211 millennials) in 44 countries across North America, Latin America, Western and Eastern Europe, the Middle East, Africa and Asia-Pacific, complemented by qualitative interviews. Fieldwork: November 24, 2025 to January 15, 2026. Published: May 13, 2026.",
    puntos_es: [
      "**El liderazgo ha perdido atractivo como meta profesional.** Solo 6% de la Gen Z y los millennials lo tiene como su principal objetivo.",
      "**La estabilidad pesa más que la velocidad de ascenso.** 44% de la Gen Z y 45% de los millennials prefiere un progreso estable, mientras que 25% y 21%, respectivamente, busca ascensos rápidos.",
      "**El freno es el costo percibido del rol.** Las principales barreras para liderar son el estrés y el agotamiento (50% de la Gen Z y 49% de los millennials) y el exceso de responsabilidad (50% y 48%).",
      "**La ambición existe, con otras condiciones.** 76% de la Gen Z y 67% de los millennials aspira a ocupar un puesto de alta dirección en algún momento.",
      "**La IA ya es parte de su trabajo diario.** 74% la usa, frente a 57% de la Gen Z y 56% de los millennials el año anterior.",
      "**La adopción digital tiene un costo de bienestar.** 58% de la Gen Z y 54% de los millennials experimenta fatiga digital."
    ],
    puntos_en: [
      "**Leadership has lost appeal as a career goal.** Only 6% of Gen Zs and millennials name it as their main objective.",
      "**Stability matters more than speed of promotion.** 44% of Gen Zs and 45% of millennials prefer steady progress, while 25% and 21%, respectively, seek rapid promotions.",
      "**The obstacle is the perceived cost of the role.** The main barriers to leading are stress and burnout (50% of Gen Zs and 49% of millennials) and excessive responsibility (50% and 48%).",
      "**Ambition exists, on different terms.** 76% of Gen Zs and 67% of millennials aspire to a senior leadership role at some point.",
      "**AI is already part of their daily work.** 74% use it, up from 57% of Gen Zs and 56% of millennials the year before.",
      "**Digital adoption carries a well-being cost.** 58% of Gen Zs and 54% of millennials experience digital fatigue."
    ],
    articulo_es: {
      "bajada": "Las generaciones más jóvenes no rechazan el liderazgo, pero no están dispuestas a asumir el nivel de estrés que hoy asocian con ese rol.",
      "parrafos": [
        "El liderazgo ha perdido atractivo como meta profesional para las generaciones que deberán asumirlo. La decimoquinta encuesta anual de Deloitte a la Gen Z y los millennials, basada en 22,595 personas de 44 países, muestra que solo 6% tiene el liderazgo como su principal objetivo. En cambio, 44% de la Gen Z y 45% de los millennials prefiere un progreso estable antes que ascensos rápidos. El resultado modifica los supuestos sobre lo que motiva a los futuros líderes.",
        "La limitación no es la falta de ambición, sino el costo percibido del rol. 50% de la Gen Z menciona el estrés y el agotamiento y el exceso de responsabilidad (50%) como barreras para liderar. Sin embargo, 76% de la Gen Z y 67% de los millennials aspira a llegar a la alta dirección en algún momento. La aspiración existe; lo que no convence es la forma en que hoy se ejerce el liderazgo.",
        "La tecnología agrega una presión adicional. 74% ya usa IA en su trabajo diario, frente a 57% de la Gen Z y 56% de los millennials el año anterior. Al mismo tiempo, 58% de la Gen Z y 54% de los millennials experimenta fatiga digital. Estas generaciones adoptan la tecnología con rapidez, pero también perciben su costo en bienestar.",
        "Para el negocio, lo que se juega es la sucesión del liderazgo. Si los puestos de jefatura siguen asociados a la sobrecarga, será más difícil atraer hacia ellos al talento joven más calificado. Además, la encuesta ubica el costo de vida como la principal preocupación por quinto año consecutivo, lo que explica el peso de la estabilidad en sus decisiones profesionales.",
        "El estudio retrata una generación que define sus propios términos de progreso. Para estos profesionales, crecer significa avanzar de forma sostenible, no a cualquier costo."
      ]
    },
    articulo_en: {
      "bajada": "Younger generations are not rejecting leadership, but they are not willing to take on the level of stress they now associate with the role.",
      "parrafos": [
        "Leadership has lost appeal as a career goal for the generations who will have to take it on. Deloitte's fifteenth annual survey of Gen Zs and millennials, based on 22,595 people in 44 countries, shows that only 6% name leadership as their main objective. By contrast, 44% of Gen Zs and 45% of millennials prefer steady progress over rapid promotions. The result changes assumptions about what motivates future leaders.",
        "The constraint is not a lack of ambition but the perceived cost of the role. 50% of Gen Zs cite stress and burnout and excessive responsibility (50%) as barriers to leading. However, 76% of Gen Zs and 67% of millennials aspire to reach senior leadership at some point. The aspiration exists; what fails to convince is the way leadership is exercised today.",
        "Technology adds further pressure. 74% already use AI in their day-to-day work, up from 57% of Gen Zs and 56% of millennials the year before. At the same time, 58% of Gen Zs and 54% of millennials experience digital fatigue. These generations adopt technology quickly, but they also feel its cost to their well-being.",
        "For the business, leadership succession is what is at stake. If management roles remain associated with overload, it will be harder to attract the most qualified young talent to them. In addition, the survey ranks cost of living as the top concern for the fifth consecutive year, which explains the weight of stability in their career decisions.",
        "The study portrays a generation that sets its own terms of progress. For these professionals, growing means advancing sustainably, not at any cost."
      ]
    },
    cita: {
      "original": "Progress on Their Own Terms",
      "traduccion_es": "Progresar en sus propios términos",
      "autor_es": "Informe Deloitte 2026 Gen Z and Millennial Survey (subtítulo)",
      "autor_en": "Deloitte 2026 Gen Z and Millennial Survey report (subtitle)"
    },
    preguntas_es: [
      "¿Qué imagen del liderazgo transmite hoy la organización a quienes podrían asumir las próximas jefaturas?",
      "¿Qué cambios en el diseño del rol de jefatura reducirían la sobrecarga que hoy lo hace poco atractivo?",
      "¿Qué trayectorias de crecimiento estable o lateral ofrece la organización además del ascenso tradicional?"
    ],
    preguntas_en: [
      "What image of leadership does the organization currently convey to those who could take on future management roles?",
      "Which changes to the design of the manager role would reduce the overload that makes it unattractive today?",
      "Which steady or lateral growth paths does the organization offer beyond traditional promotion?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-gallup-sogw",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Liderazgo",
    esEjemplo: false,
    publicado: "2026-11-02",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-04-07",
    anio: "2026",
    fuente: "Gallup",
    estudio_es: "State of the Global Workplace 2026",
    estudio_en: "State of the Global Workplace 2026",
    link: "https://www.gallup.com/workplace/349484/state-of-the-global-workplace.aspx",
    region_es: "Global (más de 140 países y territorios, incluida América)",
    region_en: "Global (more than 140 countries and territories, including the Americas)",
    hallazgo_es: "Solo 20% de los empleados en el mundo está comprometido con su trabajo",
    hallazgo_en: "Only 20% of employees worldwide are engaged in their work",
    dato_clave_es: "20% de los empleados en el mundo está comprometido, es decir, psicológicamente involucrado con su trabajo y con su organización, y el compromiso de los jefes cayó de 31% a 22% desde 2022; Gallup estima el costo en unos 10 billones de dólares en productividad perdida, cerca de 9% del PBI mundial. Para las organizaciones, significa que el desgaste de quienes conducen equipos se ha convertido en un riesgo directo para la productividad.",
    dato_clave_en: "20% of employees worldwide are engaged, meaning psychologically involved in their work and their organization, and manager engagement fell from 31% to 22% since 2022; Gallup estimates the cost at about $10 trillion in lost productivity, roughly 9% of global GDP. For organizations, it means that the strain on those who lead teams has become a direct risk to productivity.",
    contexto_es: "State of the Global Workplace 2026, informe anual de Gallup. Se basa en 263,810 encuestados, de los cuales 141,444 tenían empleo, en más de 140 países y territorios; la serie histórica abarca de 2009 a 2025. Trabajo de campo: de enero a diciembre de 2025. Publicación: 7 de abril de 2026.",
    contexto_en: "State of the Global Workplace 2026, Gallup's annual report. It is based on 263,810 respondents, 141,444 of them employed, in more than 140 countries and territories; the trend series covers 2009 to 2025. Fieldwork: January to December 2025. Published: April 7, 2026.",
    puntos_es: [
      "**Solo 1 de cada 5 empleados en el mundo está comprometido.** 20% de los empleados está involucrado con su trabajo y con su organización, frente a un máximo de 23% en 2022.",
      "**La mayor caída se concentra en quienes conducen equipos.** El compromiso de los jefes bajó de 31% en 2022 a 22%, y de ellos depende en gran medida el compromiso de sus equipos.",
      "**La falta de compromiso tiene un costo macroeconómico.** Gallup lo estima en unos 10 billones de dólares en productividad perdida, cerca de 9% del PBI mundial.",
      "**El bienestar de los empleados se mantiene bajo.** Solo 34% de los empleados afirma estar prosperando en su vida, un punto más que el año anterior.",
      "**Las expectativas sobre el mercado laboral se deterioran.** En EE.UU. y Canadá, el optimismo sobre el mercado laboral cayó 10 puntos en 2025 y 23 puntos desde 2019.",
      "**El resultado no es inevitable.** En algunas organizaciones, el compromiso de los jefes cuadruplica el promedio mundial."
    ],
    puntos_en: [
      "**Only 1 in 5 employees worldwide is engaged.** 20% of employees are involved in their work and their organization, down from a peak of 23% in 2022.",
      "**The steepest drop is among those who lead teams.** Manager engagement fell from 31% in 2022 to 22%, and their teams' engagement largely depends on them.",
      "**Low engagement has a macroeconomic cost.** Gallup estimates it at about $10 trillion in lost productivity, roughly 9% of global GDP.",
      "**Employee well-being remains low.** Only 34% of employees say they are thriving in their lives, up one point from the year before.",
      "**Job market expectations are deteriorating.** In the U.S. and Canada, job market optimism fell 10 points in 2025 and 23 points since 2019.",
      "**The outcome is not inevitable.** In some organizations, manager engagement is four times the global average."
    ],
    articulo_es: {
      "bajada": "El compromiso laboral en el mundo sigue en descenso, y la caída más pronunciada se registra entre los jefes, de quienes depende en gran medida el compromiso de sus equipos.",
      "parrafos": [
        "El compromiso laboral en el mundo cayó a su nivel más bajo desde 2020. El informe State of the Global Workplace de Gallup, basado en más de 140,000 personas con empleo en más de 140 países y territorios, muestra que en 2025 solo 20% de los empleados estaba involucrado con su trabajo y con su organización. Gallup estima que esa falta de compromiso cuesta unos 10 billones de dólares en productividad perdida, cerca de 9% del PBI mundial. Es un desafío de gestión de personas con impacto económico global.",
        "La caída se concentra en los mandos medios. El compromiso de los jefes bajó a 22%, nueve puntos menos que en 2022, una caída mayor que la de los colaboradores individuales, que incluso registraron un leve repunte. Según Gallup, el compromiso de un equipo depende en gran medida de su jefe. Cuando quienes conducen equipos pierden el vínculo con su trabajo, el efecto se transmite a sus colaboradores.",
        "El bienestar personal y el vínculo con el trabajo siguen caminos distintos. 34% de los empleados afirma estar prosperando en su vida, un punto más que el año anterior. En cambio, en Estados Unidos y Canadá el optimismo sobre el mercado laboral cayó 10 puntos en 2025 y 23 puntos desde 2019. Las personas pueden sentirse bien con su vida y, a la vez, menos vinculadas con su trabajo y menos seguras de sus opciones.",
        "Para el negocio, el desafío es atravesar procesos de cambio con equipos que mantengan su compromiso. Gallup señala que ninguna región del mundo aumentó su compromiso en el último año. No obstante, en algunas organizaciones el compromiso de los jefes cuadruplica el promedio mundial, lo que demuestra que el resultado depende de decisiones de gestión.",
        "El compromiso no se construye con programas aislados, sino a través de quienes lideran a diario. Por ello, el desgaste de las jefaturas repercute en toda la organización."
      ]
    },
    articulo_en: {
      "bajada": "Global employee engagement continues to decline, and the steepest drop is among managers, on whom their teams' engagement largely depends.",
      "parrafos": [
        "Global employee engagement fell to its lowest level since 2020. Gallup's State of the Global Workplace report, based on more than 140,000 employed people in more than 140 countries and territories, shows that in 2025 only 20% of employees were involved in their work and their organization. Gallup estimates that this lack of engagement costs about $10 trillion in lost productivity, roughly 9% of global GDP. It is a people management challenge with a global economic impact.",
        "The decline is concentrated in middle management. Manager engagement fell to 22%, nine points lower than in 2022, a steeper decline than among individual contributors, who even saw a slight rebound. According to Gallup, a team's engagement depends largely on its manager. When those who lead teams lose their connection to their work, the effect carries over to their teams.",
        "Personal well-being and connection to work are following different paths. 34% of employees say they are thriving in their lives, up one point from the year before. By contrast, in the United States and Canada, job market optimism fell 10 points in 2025 and 23 points since 2019. People can feel good about their lives and, at the same time, less connected to their work and less confident about their options.",
        "For the business, the challenge is to navigate change with teams that remain engaged. Gallup notes that no region of the world increased engagement in the past year. Nevertheless, in some organizations manager engagement is four times the global average, which shows that the outcome depends on management decisions.",
        "Engagement is built not through isolated programs but through those who lead every day. Manager burnout therefore affects the entire organization."
      ]
    },
    cita: {
      "original": "No region of the world increased engagement in the past year.",
      "traduccion_es": "Ninguna región del mundo aumentó su compromiso en el último año.",
      "autor_es": "Informe State of the Global Workplace 2026, Gallup",
      "autor_en": "State of the Global Workplace 2026 report, Gallup"
    },
    preguntas_es: [
      "¿Qué instancia de la organización mide y gestiona hoy el compromiso de las jefaturas?",
      "¿Qué señales indican que la pérdida de compromiso de los mandos medios ya está llegando a sus equipos?",
      "¿Qué carga y qué respaldo tienen los mandos medios a quienes se pide comunicar y sostener los cambios?"
    ],
    preguntas_en: [
      "Which body in the organization currently measures and manages managers' engagement?",
      "What signals show that middle managers' declining engagement is already reaching their teams?",
      "What workload and support do the middle managers asked to communicate and sustain change have?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-accenture-pulso-cambio",
    industria: null,
    tema: "ia_personas",
    subtema: "IA y trabajo",
    esEjemplo: false,
    publicado: "2026-11-09",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-10-19",
    anio: "2026",
    fuente: "Accenture",
    estudio_es: "Accenture Pulse of Change (octubre de 2026)",
    estudio_en: "Accenture Pulse of Change (October 2026)",
    link: "https://www.accenture.com/en/insights/pulse-of-change",
    region_es: "Global (21 países, incluidos EE.UU., Canadá y Brasil)",
    region_en: "Global (21 countries, including the U.S., Canada and Brazil)",
    hallazgo_es: "Solo 15% de la alta dirección rediseña sus procesos de punta a punta mientras se extiende la IA",
    hallazgo_en: "Only 15% of C-suite leaders are redesigning end-to-end processes as AI use spreads",
    dato_clave_es: "15% de los líderes de alta dirección rediseña sus procesos de punta a punta, es decir, cambia la forma completa en que se hace el trabajo y no solo incorpora herramientas, mientras 53% espera un retorno medible de la IA en 12 meses. Para las organizaciones, la brecha indica que las expectativas de retorno avanzan más rápido que el rediseño del trabajo que debería sostenerlas.",
    dato_clave_en: "15% of C-suite leaders are redesigning end-to-end processes, meaning they are changing the way work is done as a whole rather than only adding tools, while 53% expect measurable ROI from AI within 12 months. For organizations, the gap shows that return expectations are moving faster than the work redesign that should support them.",
    contexto_es: "Pulse of Change de Accenture, compuesto por dos encuestas globales complementarias: una a 3,000 líderes de alta dirección y otra a 3,000 empleados que no forman parte de la alta dirección, en organizaciones con ingresos anuales superiores a US$300 millones. Abarca 19 industrias y 21 países, entre ellos Estados Unidos, Canadá y Brasil. Trabajo de campo: julio y agosto de 2026. Publicación: 19 de octubre de 2026.",
    contexto_en: "Accenture's Pulse of Change, made up of two complementary global surveys: one of 3,000 C-suite leaders and another of 3,000 non-C-suite employees, at organizations with annual revenues above US$300 million. It covers 19 industries and 21 countries, including the United States, Canada and Brazil. Fieldwork: July and August 2026. Published: October 19, 2026.",
    puntos_es: [
      "**El rediseño del trabajo todavía es minoritario.** Solo 15% de los líderes de alta dirección rediseña sus procesos de punta a punta, y 20% despliega de forma activa agentes de IA en distintas funciones.",
      "**Las expectativas de retorno avanzan más rápido que los resultados.** 53% de los líderes de alta dirección espera un retorno medible de la IA en 12 meses y 87%, en 24 meses; sin embargo, solo 25% reporta un valor amplio y sostenido de la IA.",
      "**La IA ya forma parte del trabajo diario.** 43% de los empleados usa IA todos los días, frente a 30% en la medición de julio, y 50% trabaja de forma regular con agentes de IA.",
      "**La productividad sube, y también la exigencia.** 82% de los empleados afirma que la IA aumentó su productividad y 75%, su satisfacción laboral; al mismo tiempo, 50% señala que elevó la velocidad esperada del trabajo y la necesidad de revisar lo que la IA produce.",
      "**Mantenerse al día es un esfuerzo adicional.** 48% de los empleados indica que los cambios rápidos en las herramientas de IA dificultan mantenerse actualizado.",
      "**La seguridad laboral percibida mejora.** 66% de los empleados se siente seguro en su puesto, frente a 48% en la medición de enero."
    ],
    puntos_en: [
      "**Work redesign is still the exception.** Only 15% of C-suite leaders are redesigning end-to-end processes, and 20% are actively deploying AI agents across functions.",
      "**Return expectations are moving faster than results.** 53% of C-suite leaders expect measurable ROI from AI within 12 months, rising to 87% within 24 months; however, only 25% report widespread and sustained value from AI.",
      "**AI is already part of daily work.** 43% of employees use AI every day, up from 30% in the July survey, and 50% regularly work with AI agents.",
      "**Productivity rises, and so do demands.** 82% of employees say AI has increased their productivity and 75% their job satisfaction; at the same time, 50% say it has raised the expected speed of work and the need to review what AI produces.",
      "**Keeping up takes additional effort.** 48% of employees say rapidly changing AI tools make it difficult to stay current.",
      "**Perceived job security is improving.** 66% of employees feel secure in their role, up from 48% in the January survey."
    ],
    articulo_es: {
      "bajada": "Las organizaciones intensifican el uso de la inteligencia artificial, pero pocas rediseñan la forma en que se hace el trabajo, condición para que las ganancias de productividad se sostengan.",
      "parrafos": [
        "El Pulse of Change de Accenture, publicado en octubre de 2026, muestra que la IA avanza más rápido en el uso cotidiano que en la organización del trabajo. Solo 15% de los líderes de alta dirección rediseña sus procesos de punta a punta, y 20% despliega de forma activa agentes de IA en distintas funciones. Es decir, la mayoría de las empresas incorpora herramientas sin cambiar todavía cómo se organizan las tareas.",
        "En los equipos, en cambio, la adopción ya es amplia. 43% de los empleados usa IA todos los días, frente a 30% en la medición de julio, y 50% trabaja de forma regular con agentes de IA. Además, 82% de los empleados afirma que la IA aumentó su productividad y 75%, que mejoró su satisfacción laboral. La experiencia de quienes la usan es, en general, positiva.",
        "Sin embargo, el informe también registra un costo para las personas. 50% de los empleados señala que la IA elevó la velocidad esperada del trabajo y la necesidad de revisar lo que la herramienta produce, y 48% indica que los cambios constantes en las herramientas dificultan mantenerse actualizado. La productividad crece, pero también la exigencia sobre los equipos.",
        "Para la alta dirección, el punto central está en las expectativas. 53% de los líderes espera un retorno medible de la IA en 12 meses y 87%, en 24 meses, pero solo 25% reporta hoy un valor amplio y sostenido. Accenture advierte que el uso extendido no basta: el valor depende de convertir ese uso frecuente en flujos de trabajo conectados, procesos rediseñados y nuevos modelos operativos.",
        "La cifra de 15% sitúa el desafío de los próximos meses en la gestión del trabajo más que en la tecnología. Sin un rediseño de los procesos, las ganancias de productividad corren el riesgo de traducirse en más carga para los equipos y no en resultados sostenibles para el negocio."
      ]
    },
    articulo_en: {
      "bajada": "Organizations are intensifying their use of artificial intelligence, but few are redesigning the way work gets done, a condition for productivity gains to last.",
      "parrafos": [
        "Accenture's Pulse of Change, published in October 2026, shows that AI is advancing faster in everyday use than in the organization of work. Only 15% of C-suite leaders are redesigning end-to-end processes, and 20% are actively deploying AI agents across functions. In other words, most companies are adding tools without yet changing how tasks are organized.",
        "Within teams, by contrast, adoption is already broad. 43% of employees use AI every day, up from 30% in the July survey, and 50% regularly work with AI agents. In addition, 82% of employees say AI has increased their productivity and 75% say it has improved their job satisfaction. The experience of those who use it is largely positive.",
        "However, the report also records a cost for people. 50% of employees say AI has raised the expected speed of work and the need to review what the tool produces, and 48% say constant changes in the tools make it difficult to stay current. Productivity is growing, but so are the demands on teams.",
        "For the C-suite, the central issue lies in expectations. 53% of leaders expect measurable ROI from AI within 12 months and 87% within 24 months, yet only 25% report widespread and sustained value today. Accenture notes that widespread use is not enough: value depends on turning frequent use into connected workflows, redesigned processes and new operating models.",
        "The 15% figure places the challenge of the coming months in the management of work rather than in technology. Without process redesign, productivity gains risk turning into a heavier workload for teams rather than sustainable business results."
      ]
    },
    cita: {
      "original": "Organizations will need to redesign how work gets done so that productivity gains remain sustainable.",
      "traduccion_es": "Las organizaciones necesitarán rediseñar cómo se hace el trabajo para que las ganancias de productividad sean sostenibles.",
      "autor_es": "Informe Accenture Pulse of Change",
      "autor_en": "Accenture Pulse of Change report"
    },
    preguntas_es: [
      "¿Qué procesos de la organización se rediseñaron de punta a punta con la IA y cuáles solo incorporaron herramientas nuevas?",
      "¿Qué horizonte de retorno se fijó para la inversión en IA y qué cambios en el trabajo lo hacen alcanzable?",
      "¿Cómo se mide el efecto de la IA en el ritmo y la carga de trabajo de los equipos?"
    ],
    preguntas_en: [
      "Which of the organization's processes have been redesigned end to end with AI, and which have only added new tools?",
      "What return horizon has been set for AI investment, and which changes to work make it achievable?",
      "How is AI's effect on the pace and workload of teams being measured?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-mckinsey-estado-ia",
    industria: null,
    tema: "ia_personas",
    subtema: "IA y trabajo",
    esEjemplo: false,
    publicado: "2026-11-09",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-08-25",
    anio: "2026",
    fuente: "McKinsey & Company",
    estudio_es: "El estado de la IA en 2026: camino al retorno de la inversión",
    estudio_en: "The state of AI in 2026: On the road to ROI",
    link: "https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/the-state-of-ai-in-2026-on-the-road-to-roi.pdf",
    region_es: "Global (97 países)",
    region_en: "Global (97 countries)",
    hallazgo_es: "47% de los mandos medios y colaboradores reporta efectos negativos de la IA, frente a 31% de los directivos",
    hallazgo_en: "47% of middle managers and individual contributors report negative effects from AI, versus 31% of executives",
    dato_clave_es: "47% de los mandos medios y colaboradores individuales que usan IA reporta al menos un efecto negativo, como más estrés, fatiga mental, presión para asumir más trabajo o ansiedad por su futuro profesional, frente a 31% de los ejecutivos y gerentes sénior. Para las organizaciones, significa que la IA no se vive igual en todos los roles y que su costo recae sobre todo en quienes ejecutan el trabajo.",
    dato_clave_en: "47% of middle managers and individual contributors who use AI report at least one negative effect, such as more stress, mental fatigue, pressure to take on more work or anxiety about their career prospects, compared with 31% of executives and senior managers. For organizations, it means that AI is not experienced the same way across roles and that its cost falls mainly on those who carry out the work.",
    contexto_es: "Encuesta global anual de McKinsey sobre inteligencia artificial, elaborada por Dan Tinkoff, Lieven Van der Veken, Michael Chui y Tara Balakrishnan. Encuesta en línea a 1,719 participantes de todos los niveles, de 97 países y de todas las regiones, industrias y tamaños de empresa; 36% trabaja en organizaciones con ingresos anuales superiores a US$1,000 millones. Los resultados se ponderan según el peso de cada país en el PIB mundial. Trabajo de campo: del 4 de mayo al 8 de junio de 2026. Publicación: 25 de agosto de 2026.",
    contexto_en: "McKinsey's annual global survey on artificial intelligence, by Dan Tinkoff, Lieven Van der Veken, Michael Chui and Tara Balakrishnan. Online survey of 1,719 participants at all levels, from 97 countries and across all regions, industries and company sizes; 36% work at organizations with annual revenues above US$1 billion. Results are weighted by each country's share of global GDP. Fieldwork: May 4 to June 8, 2026. Published: August 25, 2026.",
    puntos_es: [
      "**La experiencia de la IA cambia según el rol.** 47% de los mandos medios y colaboradores individuales que usan IA reporta al menos un efecto negativo, frente a 31% de los ejecutivos y gerentes sénior: una diferencia de 16 puntos.",
      "**La productividad individual mejora.** 80% de los encuestados afirma que la IA mejoró su productividad, y 50% señala que le ayuda a tomar mejores decisiones.",
      "**Los recortes reales quedan por debajo de lo previsto.** Solo 14% de los encuestados de organizaciones que usan IA reporta que la tecnología contribuyó a reducir su plantilla en el último año, menos de la mitad del 32% que en la edición anterior anticipaba reducciones.",
      "**Crece la expectativa de reducción de personal.** 39% espera que la IA reduzca la plantilla total de su organización el próximo año, frente a 32% en la edición anterior; 43% no espera cambios o prevé cambios menores.",
      "**Las empresas que más valor obtienen rediseñan el trabajo.** Casi tres de cada cuatro organizaciones de alto desempeño en IA (6% de la muestra) rediseñaron a fondo sus flujos de trabajo, y tienen el doble de probabilidad de contar con altos directivos comprometidos con las iniciativas de IA."
    ],
    puntos_en: [
      "**The experience of AI varies by role.** 47% of middle managers and individual contributors who use AI report at least one negative effect, compared with 31% of executives and senior managers: a 16-point gap.",
      "**Individual productivity is improving.** 80% of respondents say AI has improved their productivity, and 50% say it helps them make better decisions.",
      "**Actual cuts fall short of forecasts.** Only 14% of respondents from organizations using AI report that the technology contributed to a decline in their workforce over the past year, less than half the 32% who expected reductions in the previous edition.",
      "**Expectations of headcount reduction are rising.** 39% expect AI to decrease their organization's overall headcount next year, up from 32% in the previous edition; 43% expect little or no change.",
      "**The companies capturing the most value redesign work.** Nearly three in four AI high performers (6% of the sample) have fundamentally redesigned their workflows, and they are twice as likely to have senior leaders committed to AI initiatives."
    ],
    articulo_es: {
      "bajada": "La inteligencia artificial mejora la productividad individual, pero su costo en estrés y carga de trabajo recae sobre todo en los mandos medios y los colaboradores.",
      "parrafos": [
        "El estudio anual de McKinsey sobre el estado de la IA en 2026 confirma que la tecnología ya forma parte del trabajo cotidiano y que sus beneficios se perciben con claridad. 80% de los encuestados afirma que la IA mejoró su productividad individual, y 50% señala que le ayuda a tomar mejores decisiones. La discusión, por lo tanto, ya no gira en torno a la utilidad de la herramienta.",
        "La experiencia, sin embargo, no es la misma en todos los roles. 47% de los mandos medios y colaboradores individuales que usan IA reporta al menos un efecto negativo, frente a 31% de los ejecutivos y gerentes sénior. Entre esos efectos, el estudio incluye más estrés, mayor fatiga mental, presión para asumir más trabajo y ansiedad por el futuro profesional. Esta diferencia de 16 puntos muestra que el costo de la adopción se concentra en quienes ejecutan el trabajo.",
        "Las cifras de empleo agregan un matiz. Solo 14% de los encuestados de organizaciones que usan IA reporta que la tecnología contribuyó a reducir su plantilla en el último año, menos de la mitad del 32% que lo anticipaba en la edición anterior. Aun así, la expectativa crece: 39% prevé que la IA reduzca la plantilla total de su organización el próximo año.",
        "Para las organizaciones, el desafío pasa de la tecnología a la gestión. Casi tres de cada cuatro organizaciones de alto desempeño en IA rediseñaron a fondo sus flujos de trabajo, y tienen el doble de probabilidad de contar con altos directivos comprometidos con estas iniciativas. McKinsey señala que el principal límite para la adopción es, cada vez más, la capacidad de la organización para incorporar el cambio.",
        "La brecha entre roles sitúa la conversación sobre la IA en el terreno de la gestión de personas. La productividad se gana en todos los niveles, pero la presión se concentra en los equipos que sostienen la operación diaria, y esa experiencia condiciona el ritmo al que la organización logra escalar la tecnología."
      ]
    },
    articulo_en: {
      "bajada": "Artificial intelligence improves individual productivity, but its cost in stress and workload falls mainly on middle managers and individual contributors.",
      "parrafos": [
        "McKinsey's annual study on the state of AI in 2026 confirms that the technology is already part of everyday work and that its benefits are clearly perceived. 80% of respondents say AI has improved their individual productivity, and 50% say it helps them make better decisions. The discussion is therefore no longer about the tool's usefulness.",
        "The experience, however, is not the same across roles. 47% of middle managers and individual contributors who use AI report at least one negative effect, compared with 31% of executives and senior managers. Among these effects, the study includes more stress, greater mental fatigue, pressure to take on more work and anxiety about career prospects. This 16-point gap shows that the cost of adoption is concentrated among those who carry out the work.",
        "Employment figures add nuance. Only 14% of respondents from organizations using AI report that the technology contributed to a decline in their workforce over the past year, less than half the 32% who expected it in the previous edition. Even so, expectations are rising: 39% expect AI to decrease their organization's overall headcount next year.",
        "For organizations, the challenge is shifting from technology to management. Nearly three in four AI high performers have fundamentally redesigned their workflows, and they are twice as likely to have senior leaders committed to these initiatives. McKinsey notes that the main constraint on adoption is increasingly the organization's ability to absorb change.",
        "The gap between roles places the conversation about AI in the realm of people management. Productivity gains reach every level, but the pressure is concentrated in the teams that sustain day-to-day operations, and that experience shapes the pace at which the organization can scale the technology."
      ]
    },
    cita: {
      "original": "The limiting factor is increasingly the organization's ability to absorb change.",
      "traduccion_es": "El factor limitante es, cada vez más, la capacidad de la organización para incorporar el cambio.",
      "autor_es": "Tara Balakrishnan, socia asociada de McKinsey",
      "autor_en": "Tara Balakrishnan, Associate Partner, McKinsey"
    },
    preguntas_es: [
      "¿Qué indicadores muestran hoy cómo viven la IA los mandos medios y los colaboradores, además de la dirección?",
      "¿Qué tareas se retiran de cada rol cuando se incorpora la IA, para que la mayor productividad no se convierta en más carga?",
      "¿Cómo se comunica a los equipos el efecto esperado de la IA sobre la plantilla y sobre cada rol?"
    ],
    preguntas_en: [
      "Which indicators show today how middle managers and individual contributors experience AI, beyond leadership?",
      "Which tasks are removed from each role when AI is introduced, so that higher productivity does not become a heavier workload?",
      "How is the expected effect of AI on headcount and on each role communicated to teams?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-kpmg-global-ai-pulse",
    industria: null,
    tema: "ia_personas",
    subtema: "IA y trabajo",
    esEjemplo: false,
    publicado: "2026-11-09",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-09-24",
    anio: "2026",
    fuente: "KPMG",
    estudio_es: "IA a escala: responsabilidad, resiliencia y economía (Global AI Pulse, tercer trimestre de 2026)",
    estudio_en: "AI at scale: Accountability, resilience and economics (Global AI Pulse Q3 2026)",
    link: "https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2026/09/global-ai-pulse.pdf",
    region_es: "Global (20 países, incluidos EE.UU., Canadá, Brasil y México)",
    region_en: "Global (20 countries, including the U.S., Canada, Brazil and Mexico)",
    hallazgo_es: "34% de las empresas reporta una adopción significativa de agentes de IA entre sus empleados",
    hallazgo_en: "34% of companies report significant employee adoption of AI agents",
    dato_clave_es: "34% de las organizaciones reporta una adopción significativa de agentes de IA, es decir, de sistemas que ejecutan tareas de forma autónoma, por parte de sus empleados, frente a 25% en el primer trimestre de 2026. Para las organizaciones, el avance depende de la madurez: la adopción llega a 48% en las empresas que ya obtienen retorno y a 15% en las que siguen en etapa de prueba.",
    dato_clave_en: "34% of organizations report significant employee adoption of AI agents, meaning systems that carry out tasks autonomously, up from 25% in the first quarter of 2026. For organizations, progress depends on maturity: adoption reaches 48% at companies already seeing returns and 15% at those still in the testing stage.",
    contexto_es: "Encuesta trimestral Global AI Pulse de KPMG International a 2,131 líderes sénior responsables de la estrategia y las operaciones de sus organizaciones (Américas 670, Asia-Pacífico 540 y Europa, Medio Oriente y África 921), en 20 países y jurisdicciones, entre ellos Estados Unidos, Canadá, Brasil y México. Encuesta en línea del 23 de julio al 26 de agosto de 2026. Publicación: 24 de septiembre de 2026.",
    contexto_en: "KPMG International's quarterly Global AI Pulse survey of 2,131 senior leaders responsible for their organizations' strategy and operations (Americas 670, Asia Pacific 540 and Europe, Middle East and Africa 921), in 20 countries and jurisdictions, including the United States, Canada, Brazil and Mexico. Online survey from July 23 to August 26, 2026. Published: September 24, 2026.",
    puntos_es: [
      "**La adopción de agentes de IA crece en los equipos.** 34% de las organizaciones reporta una adopción significativa por parte de los empleados, 9 puntos más que en el primer trimestre (25%), mientras la resistencia significativa disminuye.",
      "**La madurez define la adopción.** En las organizaciones que ya obtienen resultados concretos de la IA, 48% reporta una adopción significativa y solo 3% alguna resistencia; en las que siguen en pilotos, las cifras son 15% y 26%.",
      "**En EE.UU. el salto es mayor.** En la muestra de seguimiento de Estados Unidos, la adopción significativa por parte de los empleados pasó de 16% a 36%.",
      "**La responsabilidad sube a la alta dirección.** 53% de las organizaciones ubica la responsabilidad por las decisiones basadas en IA en la alta dirección o por encima: 35% en un ejecutivo designado y 18% en el CEO o el comité ejecutivo.",
      "**Las reglas de uso acompañan el retorno.** 86% de las organizaciones que ya obtienen retorno opera una estructura formal que define qué puede hacer la IA y dónde, frente a 31% de las que siguen en etapa de prueba."
    ],
    puntos_en: [
      "**AI agent adoption is growing within teams.** 34% of organizations report significant employee adoption, 9 points more than in the first quarter (25%), while significant resistance has fallen.",
      "**Maturity shapes adoption.** Among organizations already seeing concrete results from AI, 48% report significant adoption and only 3% any resistance; among those still running pilots, the figures are 15% and 26%.",
      "**The jump is larger in the U.S.** In the U.S. tracking sample, significant employee adoption rose from 16% to 36%.",
      "**Accountability is moving up to the C-suite.** 53% of organizations place accountability for AI-informed decisions at C-suite level or above: 35% with a named executive and 18% with the CEO or executive committee.",
      "**Rules of use go hand in hand with returns.** 86% of organizations already seeing returns operate a formal structure that defines what AI can do and where, compared with 31% of those still in the testing stage."
    ],
    articulo_es: {
      "bajada": "La adopción de agentes de IA entre los empleados avanza, pero se concentra en las organizaciones que ya definieron cómo se gobierna y quién responde por la tecnología.",
      "parrafos": [
        "El Global AI Pulse de KPMG del tercer trimestre de 2026 registra un avance en el uso de agentes de IA dentro de los equipos. 34% de las organizaciones reporta una adopción significativa de estos sistemas por parte de sus empleados, 9 puntos más que en el primer trimestre, mientras la resistencia significativa disminuye. En la muestra de seguimiento de Estados Unidos, la cifra pasó de 16% a 36%.",
        "Sin embargo, el avance no es parejo. En las organizaciones que ya obtienen resultados concretos de la IA, 48% reporta una adopción significativa y solo 3% alguna resistencia. En las que siguen en etapa de pilotos, la adopción baja a 15% y la resistencia sube a 26%. Esta diferencia indica que la disposición de los equipos acompaña a la madurez de la organización.",
        "El informe asocia esa madurez con decisiones de gestión. 86% de las organizaciones que ya obtienen retorno opera una estructura formal que define qué puede hacer la IA y dónde, frente a 31% de las que siguen probando. Además, 53% de las organizaciones ubica la responsabilidad por las decisiones basadas en IA en la alta dirección o por encima: 35% en un ejecutivo designado y 18% en el CEO o el comité ejecutivo.",
        "Para la alta dirección, el punto central está en la secuencia. La adopción por parte de los empleados no aparece como un punto de partida, sino como el resultado de reglas claras de uso y de responsables definidos. Donde esas condiciones existen, la resistencia es marginal; donde faltan, uno de cada cuatro líderes la sigue observando."
      ]
    },
    articulo_en: {
      "bajada": "Employee adoption of AI agents is advancing, but it is concentrated in organizations that have already defined how the technology is governed and who is accountable for it.",
      "parrafos": [
        "KPMG's Global AI Pulse for the third quarter of 2026 records progress in the use of AI agents within teams. 34% of organizations report significant employee adoption of these systems, 9 points more than in the first quarter, while significant resistance has fallen. In the U.S. tracking sample, the figure rose from 16% to 36%.",
        "However, progress is uneven. Among organizations already seeing concrete results from AI, 48% report significant adoption and only 3% any resistance. Among those still at the pilot stage, adoption falls to 15% and resistance rises to 26%. This difference indicates that teams' willingness follows the organization's maturity.",
        "The report links that maturity to management decisions. 86% of organizations already seeing returns operate a formal structure that defines what AI can do and where, compared with 31% of those still testing. In addition, 53% of organizations place accountability for AI-informed decisions at C-suite level or above: 35% with a named executive and 18% with the CEO or executive committee.",
        "For the C-suite, the central issue is sequence. Employee adoption does not appear as a starting point but as the result of clear rules of use and defined accountability. Where those conditions exist, resistance is marginal; where they are missing, one in four leaders still observes it."
      ]
    },
    cita: {
      "original": "Nobody in a boardroom is asking whether to do AI.",
      "traduccion_es": "En ningún directorio se discute ya si adoptar o no la IA.",
      "autor_es": "Simon Benson, líder regional de IA para Asia-Pacífico, KPMG Australia",
      "autor_en": "Simon Benson, Regional AI Lead for ASPAC, KPMG Australia"
    },
    preguntas_es: [
      "¿Quién responde hoy, en la alta dirección, por las decisiones que se toman con apoyo de la IA?",
      "¿Qué reglas definen qué tareas pueden delegarse en agentes de IA y cuáles requieren supervisión de una persona?",
      "¿Qué indicadores muestran el nivel de adopción y de resistencia de los equipos frente a los agentes de IA?"
    ],
    preguntas_en: [
      "Who in the C-suite is accountable today for decisions made with the support of AI?",
      "Which rules define the tasks that can be delegated to AI agents and those that require human oversight?",
      "Which indicators show teams' level of adoption of and resistance to AI agents?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-pwc-ia-rendimiento",
    industria: null,
    tema: "ia_personas",
    subtema: "IA y trabajo",
    esEjemplo: false,
    publicado: "2026-11-09",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-04-13",
    anio: "2026",
    fuente: "PwC",
    estudio_es: "¿Retorno de la IA? Apostar por el crecimiento (estudio de PwC sobre el rendimiento de la IA)",
    estudio_en: "Want ROI from AI? Go for growth (PwC's AI performance study)",
    link: "https://www.pwc.com/gx/en/so-you-can/2026/content/roi-from-ai.pdf",
    region_es: "Global (África, Asia, Europa, Medio Oriente, Norteamérica y Sudamérica)",
    region_en: "Global (Africa, Asia, Europe, the Middle East, North America and South America)",
    hallazgo_es: "60% de las empresas líderes en IA tiene empleados que confían en sus análisis, frente a 29% del resto",
    hallazgo_en: "60% of AI-leading companies have employees who trust its insights, versus 29% of other companies",
    dato_clave_es: "En 60% de las empresas líderes en IA, sus ejecutivos afirman que los empleados confían en los análisis generados por la IA y actúan en consecuencia, frente a 29% en el resto de las empresas. Para las organizaciones, la confianza de los equipos es una condición de uso y de retorno: en este grupo líder, el 20% de las empresas, se concentra 74% de los retornos de la IA.",
    dato_clave_en: "At 60% of AI-leading companies, executives say employees trust AI-generated insights and act on them, compared with 29% at other companies. For organizations, team trust is a condition for use and return: this leading group, 20% of companies, captures 74% of AI-driven returns.",
    contexto_es: "Estudio de PwC sobre el rendimiento de la IA, elaborado por Joe Atkinson, Agnes Koops y Matt Wood. Encuesta a 1,217 ejecutivos sénior, todos de nivel director o superior, de empresas principalmente cotizadas en bolsa (91% de la muestra) y con ingresos de US$1,000 millones o más (76%), en 25 sectores de África, Asia, Europa, Medio Oriente, Norteamérica y Sudamérica. Las empresas líderes en IA son el 20% con mejor desempeño financiero asociado a la IA. Trabajo de campo: octubre y noviembre de 2025. Publicación: 13 de abril de 2026.",
    contexto_en: "PwC's AI performance study, by Joe Atkinson, Agnes Koops and Matt Wood. Survey of 1,217 senior executives, all at director level or above, mainly from publicly listed companies (91% of the sample) with revenues of US$1 billion or more (76%), across 25 sectors in Africa, Asia, Europe, the Middle East, North America and South America. AI leaders are the top 20% by AI-driven financial performance. Fieldwork: October and November 2025. Published: April 13, 2026.",
    puntos_es: [
      "**Los retornos de la IA se concentran en pocas empresas.** 20% de las 1,217 empresas encuestadas captura 74% de los retornos generados por la IA.",
      "**La confianza de los empleados marca la diferencia.** En 60% de las empresas líderes en IA, los empleados confían en los análisis de la IA y actúan en consecuencia, frente a 29% en el resto: 2.1 veces más.",
      "**Los incentivos impulsan la experimentación.** 59% de las empresas líderes tiene incentivos de desempeño que alientan a los empleados a experimentar con la IA, frente a 32% del resto.",
      "**El aprendizaje es continuo y según el rol.** En 62% de las empresas líderes, los empleados participan en sesiones de aprendizaje de IA adaptadas a su rol, frente a 36% en el resto.",
      "**La dirección da el ejemplo.** En 60% de las empresas líderes, los directivos financian iniciativas, asisten a capacitaciones y usan herramientas de IA, frente a 38% en el resto."
    ],
    puntos_en: [
      "**AI returns are concentrated in a few companies.** 20% of the 1,217 companies surveyed capture 74% of AI-driven returns.",
      "**Employee trust makes the difference.** At 60% of AI-leading companies, employees trust AI insights and act on them, compared with 29% at other companies: 2.1 times as likely.",
      "**Incentives drive experimentation.** 59% of leading companies have performance incentives that encourage employees to experiment with AI, compared with 32% of other companies.",
      "**Learning is ongoing and role-based.** At 62% of leading companies, employees take part in ongoing, role-based AI learning sessions, compared with 36% at other companies.",
      "**Leadership sets the example.** At 60% of leading companies, leaders fund initiatives, attend training and use AI tools, compared with 38% at other companies."
    ],
    articulo_es: {
      "bajada": "El retorno de la inteligencia artificial se concentra en un grupo reducido de empresas, y una de sus diferencias principales está en la confianza de los empleados en la tecnología.",
      "parrafos": [
        "El estudio de PwC sobre el rendimiento de la IA, publicado en abril de 2026, muestra que el valor de la tecnología está muy concentrado. 20% de las 1,217 empresas encuestadas captura 74% de los retornos generados por la IA. La pregunta para la alta dirección, por lo tanto, no es solo cuánto se invierte, sino qué hacen distinto esas empresas.",
        "Una de las diferencias más marcadas está en los equipos. En 60% de las empresas líderes en IA, sus ejecutivos afirman que los empleados confían en los análisis de la IA y actúan en consecuencia, frente a 29% en el resto. PwC lo resume en una relación directa: con poca confianza hay poco uso, y con poco uso el impacto es bajo.",
        "Esa confianza se apoya en prácticas de gestión concretas. 59% de las empresas líderes tiene incentivos de desempeño que alientan a experimentar con la IA, frente a 32% del resto, y en 62% los empleados participan en un aprendizaje continuo adaptado a su rol, frente a 36%. Además, en 60% de las empresas líderes los directivos financian iniciativas, se capacitan y usan las herramientas, frente a 38% en el resto.",
        "Para las organizaciones, la confianza deja de ser un tema secundario de la gestión del cambio y pasa a ser una condición del retorno. El estudio sugiere que incentivos, formación según el rol y el ejemplo de la dirección son las palancas que separan a las empresas que capturan valor de las que solo invierten en la tecnología.",
        "Cabe precisar que la encuesta se realizó entre octubre y noviembre de 2025 y refleja la mirada de los ejecutivos, no la de los empleados. Aun así, la brecha de 60% frente a 29% indica que el retorno de la IA depende tanto de las personas que la usan como de la tecnología."
      ]
    },
    articulo_en: {
      "bajada": "The return on artificial intelligence is concentrated in a small group of companies, and one of their main differences lies in employees' trust in the technology.",
      "parrafos": [
        "PwC's AI performance study, published in April 2026, shows that the technology's value is highly concentrated. 20% of the 1,217 companies surveyed capture 74% of AI-driven returns. The question for the C-suite is therefore not only how much to invest, but what those companies do differently.",
        "One of the sharpest differences lies in teams. At 60% of AI-leading companies, executives say employees trust AI insights and act on them, compared with 29% at other companies. PwC sums it up as a direct relationship: low trust means low use, and low use means low impact.",
        "That trust rests on concrete management practices. 59% of leading companies have performance incentives that encourage experimentation with AI, compared with 32% of other companies, and at 62% employees take part in ongoing, role-based learning, compared with 36%. In addition, at 60% of leading companies leaders fund initiatives, attend training and use the tools, compared with 38% elsewhere.",
        "For organizations, trust is no longer a secondary change management issue but a condition for return. The study suggests that incentives, role-based training and leadership example are the levers that separate companies capturing value from those that only invest in the technology.",
        "It should be noted that the survey was conducted in October and November 2025 and reflects the view of executives, not employees. Even so, the 60% versus 29% gap indicates that the return on AI depends as much on the people who use it as on the technology."
      ]
    },
    cita: {
      "original": "Low trust means low use, which means low impact.",
      "traduccion_es": "Poca confianza significa poco uso, y poco uso significa poco impacto.",
      "autor_es": "Estudio de PwC sobre el rendimiento de la IA",
      "autor_en": "PwC's AI performance study"
    },
    preguntas_es: [
      "¿Qué evidencia existe hoy sobre el nivel de confianza de los equipos en los análisis que produce la IA?",
      "¿Qué incentivos de desempeño alientan, o desalientan, el uso de la IA en el trabajo diario?",
      "¿Qué tan visible es para los equipos el uso que la propia dirección hace de las herramientas de IA?"
    ],
    preguntas_en: [
      "What evidence exists today about teams' level of trust in AI-generated insights?",
      "Which performance incentives encourage, or discourage, the use of AI in daily work?",
      "How visible to teams is leadership's own use of AI tools?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-pwc-confianza-ceo",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Liderazgo",
    esEjemplo: false,
    publicado: "2026-11-09",
    fecha: "2026-10-29",
    anio: "2026",
    fuente: "PwC",
    estudio_es: "Estudio 2026 de PwC sobre la confianza en el liderazgo en EE.UU.: lo que esperan los empleados",
    estudio_en: "The 2026 PwC US Trust in Leadership Study: What employees expect",
    link: "https://www.pwc.com/us/en/leadership-center/assets/pwc-2027ceo-trust-survey-final.pdf",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "Solo 39% de los empleados confía plenamente en lo que su CEO informa sobre los resultados",
    hallazgo_en: "Only 39% of employees fully trust what their CEO reports on company results",
    dato_clave_es: "39% de los empleados de grandes empresas de EE.UU. confía por completo o casi por completo en lo que su CEO informa sobre las finanzas, las perspectivas y el desempeño de la empresa, mientras 90% considera importante la reputación del CEO para decidir si postula, se queda o se va. Para las organizaciones, la credibilidad de la comunicación del CEO pesa directamente en la atracción y la retención del talento.",
    dato_clave_en: "39% of employees at large U.S. companies completely or nearly completely trust what their CEO reports on the company's financials, prospects and performance, while 90% consider the CEO's reputation important when deciding whether to apply, stay or leave. For organizations, the credibility of CEO communication weighs directly on attracting and retaining talent.",
    contexto_es: "Estudio de PwC sobre la confianza de los empleados en el liderazgo, con Paul Leinwand, líder del PwC Leadership Center, y Kazi Islam, socio de Assurance de PwC US, como contactos. Encuesta realizada en junio de 2026 a 552 empleados de empresas de Estados Unidos, con y sin cargos de gestión; los resultados reflejan solo a los 128 que trabajan en empresas de 10,000 o más empleados. Publicación: 29 de octubre de 2026.",
    contexto_en: "PwC study on employees' trust in leadership, with Paul Leinwand, PwC Leadership Center Leader, and Kazi Islam, Assurance Partner at PwC US, as contacts. Survey conducted in June 2026 among 552 employees at U.S. companies, in management and non-management roles; results reflect only the 128 who work at companies with 10,000 or more employees. Published: October 29, 2026.",
    puntos_es: [
      "**La comunicación sobre resultados tiene un margen de credibilidad.** 39% de los empleados confía por completo o casi por completo en lo que su CEO informa sobre finanzas, perspectivas y desempeño, y 43% confía en que comunica con honestidad los desafíos y riesgos.",
      "**La verdad se percibe como parcial.** 66% de los empleados cree que su CEO dice la verdad sobre el desempeño de la empresa la mayor parte del tiempo, pero solo 29% cree que lo hace siempre.",
      "**La reputación del CEO influye en el talento.** 90% de los empleados considera importante o muy importante la reputación y la trayectoria de su CEO para decidir si postula a una empresa, se queda o se va.",
      "**Los empleados ven más claro el lado de la eficiencia.** 70% afirma que su CEO conoce a fondo cómo la IA mejorará la eficiencia, frente a 57% sobre su efecto en el empleo y 52% sobre cómo establecer límites para su uso.",
      "**Crecimiento, retención y confianza encabezan las expectativas.** 64% de los empleados ubica el crecimiento de largo plazo entre las responsabilidades del CEO y 60%, la retención de los empleados; 65% menciona construir confianza con los empleados como prioridad ética."
    ],
    puntos_en: [
      "**Communication about results has a credibility margin.** 39% of employees completely or nearly completely trust what their CEO reports on financials, prospects and performance, and 43% trust that the CEO communicates honestly about challenges and risks.",
      "**The truth is seen as partial.** 66% of employees believe their CEO tells the truth about company performance most of the time, but only 29% believe the CEO does so all the time.",
      "**The CEO's reputation shapes talent decisions.** 90% of employees consider their CEO's reputation and track record important or extremely important when deciding whether to apply to, stay at or leave a company.",
      "**Employees see the efficiency side more clearly.** 70% say their CEO is fully knowledgeable about how AI will improve efficiency, compared with 57% on its effect on employment and 52% on how to establish AI guardrails.",
      "**Growth, retention and trust top expectations.** 64% of employees list long-term growth among the CEO's responsibilities and 60% employee retention; 65% cite building trust with employees as an ethical priority."
    ],
    articulo_es: {
      "bajada": "Los empleados de las grandes empresas confían en general en su CEO, pero la credibilidad de lo que comunica sobre resultados, riesgos e inteligencia artificial tiene todavía un margen amplio.",
      "parrafos": [
        "El estudio 2026 de PwC sobre la confianza en el liderazgo muestra que la credibilidad del CEO se juega dentro de la propia empresa. 39% de los empleados de grandes compañías de Estados Unidos confía por completo o casi por completo en lo que su CEO informa sobre finanzas, perspectivas y desempeño. En el caso de los desafíos y riesgos, la cifra llega a 43%.",
        "La percepción sobre la verdad es parcial, más que negativa. 66% de los empleados cree que su CEO dice la verdad sobre el desempeño la mayor parte del tiempo, pero solo 29% cree que lo hace siempre. Esta diferencia indica que la confianza existe, aunque condicionada a la forma en que se comunican los resultados.",
        "La inteligencia artificial agrega un matiz. 70% de los empleados afirma que su CEO conoce a fondo cómo la IA mejorará la eficiencia, pero la proporción baja a 57% cuando se trata de su efecto en el empleo y a 52% cuando se trata de los límites para su uso. Es decir, los empleados perciben con más claridad la promesa de la tecnología que su impacto en las personas.",
        "Para el negocio, la credibilidad tiene un efecto directo en el talento. 90% de los empleados considera importante la reputación y la trayectoria del CEO para decidir si postula a una empresa, se queda o se va. Además, 64% ubica el crecimiento de largo plazo entre sus responsabilidades y 60%, la retención de los empleados.",
        "Los resultados se basan en una muestra acotada, de 128 empleados de empresas con 10,000 o más colaboradores. Aun así, señalan un desafío claro para la comunicación del CEO: la confianza interna depende de explicar con la misma precisión los resultados, los riesgos y los efectos de la IA en el trabajo."
      ]
    },
    articulo_en: {
      "bajada": "Employees at large companies generally trust their CEO, but the credibility of what the CEO communicates about results, risks and artificial intelligence still has considerable room to grow.",
      "parrafos": [
        "PwC's 2026 Trust in Leadership Study shows that CEO credibility is tested inside the company itself. 39% of employees at large U.S. companies completely or nearly completely trust what their CEO reports on financials, prospects and performance. When it comes to challenges and risks, the figure reaches 43%.",
        "Perceptions of truthfulness are partial rather than negative. 66% of employees believe their CEO tells the truth about performance most of the time, but only 29% believe the CEO does so all the time. This difference indicates that trust exists, although it depends on how results are communicated.",
        "Artificial intelligence adds nuance. 70% of employees say their CEO is fully knowledgeable about how AI will improve efficiency, but the share falls to 57% regarding its effect on employment and to 52% regarding guardrails for its use. In other words, employees perceive the technology's promise more clearly than its impact on people.",
        "For the business, credibility has a direct effect on talent. 90% of employees consider the CEO's reputation and track record important when deciding whether to apply to, stay at or leave a company. In addition, 64% list long-term growth among the CEO's responsibilities and 60% employee retention.",
        "The results are based on a limited sample of 128 employees at companies with 10,000 or more employees. Even so, they point to a clear challenge for CEO communication: internal trust depends on explaining results, risks and the effects of AI on work with the same precision."
      ]
    },
    cita: {
      "original": "Employees who don't trust you won't be willing to support your growth agenda.",
      "traduccion_es": "Los empleados que no confían en el CEO no estarán dispuestos a respaldar su agenda de crecimiento.",
      "autor_es": "Estudio 2026 de PwC sobre la confianza en el liderazgo",
      "autor_en": "The 2026 PwC US Trust in Leadership Study"
    },
    preguntas_es: [
      "¿Con qué frecuencia y nivel de detalle se comunican a los empleados los resultados, los desafíos y los riesgos de la empresa?",
      "¿Qué ha explicado la dirección sobre el efecto de la IA en el empleo y sobre los límites de su uso?",
      "¿Cómo se mide la confianza de los empleados en la comunicación de la alta dirección?"
    ],
    preguntas_en: [
      "How often and in how much detail are the company's results, challenges and risks communicated to employees?",
      "What has leadership explained about AI's effect on employment and the limits on its use?",
      "How is employee trust in senior leadership communication measured?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-gptw-latam",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Cultura",
    esEjemplo: false,
    publicado: "2026-11-09",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-08-12",
    anio: "2026",
    fuente: "Great Place to Work",
    estudio_es: "Los Mejores Lugares para Trabajar en América Latina 2026",
    estudio_en: "Best Workplaces in Latin America 2026",
    link: "https://www.greatplacetowork.com/images/word-docs/2026-Best-Workplaces-Latin-America-Report-English.pdf",
    region_es: "Latinoamérica y el Caribe (más de 30 países)",
    region_en: "Latin America and the Caribbean (more than 30 countries)",
    hallazgo_es: "En las mejores empresas de Latinoamérica, casi 90% ve coherencia entre lo que dice y hace la dirección",
    hallazgo_en: "At Latin America's best workplaces, nearly 90% see consistency between what management says and does",
    dato_clave_es: "Casi 90% de los empleados de las 200 mejores empresas para trabajar de Latinoamérica afirma que las acciones de la dirección coinciden con sus palabras, 37 puntos más que en las empresas típicas de la región (52%). Para las organizaciones, la coherencia del liderazgo es uno de los rasgos que más separa a las culturas de alta confianza del resto.",
    dato_clave_en: "Nearly 90% of employees at Latin America's 200 best workplaces say management's actions match its words, 37 points higher than at typical workplaces in the region (52%). For organizations, leadership consistency is one of the traits that most clearly separates high-trust cultures from the rest.",
    contexto_es: "Informe de Great Place to Work basado en su encuesta Trust Index, de 60 afirmaciones, respondida por más de 2.4 millones de empleados de Latinoamérica, que representan a unos 4.5 millones de trabajadores. Reconoce a 200 empresas (100 pequeñas y medianas y 100 grandes) con empleados en más de 30 países de Latinoamérica y el Caribe. La comparación con las empresas típicas de la región proviene de un estudio de mercado global de Great Place to Work de marzo de 2024, con más de 5,000 respuestas. Publicación: 12 de agosto de 2026.",
    contexto_en: "Great Place to Work report based on its 60-statement Trust Index survey, answered by more than 2.4 million employees in Latin America, representing about 4.5 million workers. It recognizes 200 companies (100 small and medium-sized and 100 large) with employees in more than 30 countries in Latin America and the Caribbean. The comparison with typical workplaces in the region comes from a Great Place to Work global market study from March 2024, with more than 5,000 responses. Published: August 12, 2026.",
    puntos_es: [
      "**La coherencia de la dirección es la mayor diferencia.** Casi 90% de los empleados de las mejores empresas afirma que las acciones de la dirección coinciden con sus palabras, frente a 52% en las empresas típicas de la región: 37 puntos más.",
      "**La claridad de expectativas parte del liderazgo.** 90% de los empleados de las mejores empresas afirma que la dirección establece expectativas claras, frente a 63% en las empresas típicas.",
      "**La ética sostiene la confianza.** 94% de los empleados de las mejores empresas considera que la dirección es honesta y ética en sus prácticas de negocio, frente a 63% en las empresas típicas.",
      "**La confianza acompaña la adaptación al cambio.** 92% de los empleados de las mejores empresas afirma que las personas se adaptan rápido a los cambios, 28 puntos más que en las empresas típicas (64%).",
      "**La confianza también retiene.** 92% de los empleados de las mejores empresas tiene la intención de quedarse por mucho tiempo, frente a 64% en las empresas típicas de Latinoamérica."
    ],
    puntos_en: [
      "**Leadership consistency is the largest difference.** Nearly 90% of employees at the best workplaces say management's actions match its words, compared with 52% at typical workplaces in the region: 37 points higher.",
      "**Clear expectations start with leadership.** 90% of employees at the best workplaces say leadership sets clear expectations, compared with 63% at typical workplaces.",
      "**Ethics underpins trust.** 94% of employees at the best workplaces consider leadership honest and ethical in its business practices, compared with 63% at typical workplaces.",
      "**Trust goes hand in hand with adapting to change.** 92% of employees at the best workplaces say people adapt quickly to change, 28 points higher than at typical workplaces (64%).",
      "**Trust also retains people.** 92% of employees at the best workplaces intend to stay with their company for a long time, compared with 64% at typical workplaces in Latin America."
    ],
    articulo_es: {
      "bajada": "En las empresas con mayor confianza de Latinoamérica, la diferencia principal no está en los beneficios, sino en la coherencia entre lo que la dirección dice y lo que hace.",
      "parrafos": [
        "El informe 2026 de Great Place to Work sobre los mejores lugares para trabajar en Latinoamérica, basado en la experiencia de más de 2.4 millones de empleados, identifica a la coherencia del liderazgo como el rasgo que más distingue a estas empresas. Casi 90% de sus empleados afirma que las acciones de la dirección coinciden con sus palabras, frente a 52% en las empresas típicas de la región: una diferencia de 37 puntos.",
        "Esa coherencia se refleja en otros indicadores de gestión. 90% de los empleados de las mejores empresas afirma que la dirección establece expectativas claras, frente a 63% en las empresas típicas, y 94% la considera honesta y ética en sus prácticas de negocio, frente a 63%. La confianza, en este caso, se construye con prácticas concretas y visibles.",
        "El dato tiene una lectura directa para la gestión del cambio. 92% de los empleados de las mejores empresas afirma que las personas se adaptan rápido a los cambios, 28 puntos más que en las empresas típicas (64%). Es decir, las culturas de alta confianza no solo retienen mejor, también procesan los cambios con mayor rapidez.",
        "Para el negocio, la diferencia también se ve en la permanencia del talento: 92% de los empleados de las mejores empresas tiene la intención de quedarse por mucho tiempo, frente a 64% en las empresas típicas. Cabe precisar que la comparación se hace con un estudio de mercado de 2024 y que el informe mide solo a empresas reconocidas. Aun así, los resultados indican que la coherencia entre el discurso y la acción de la dirección es una condición para la confianza, la adaptación y la retención."
      ]
    },
    articulo_en: {
      "bajada": "At Latin America's highest-trust companies, the main difference lies not in benefits but in the consistency between what management says and what it does.",
      "parrafos": [
        "Great Place to Work's 2026 report on the best workplaces in Latin America, based on the experience of more than 2.4 million employees, identifies leadership consistency as the trait that most clearly distinguishes these companies. Nearly 90% of their employees say management's actions match its words, compared with 52% at typical workplaces in the region: a 37-point difference.",
        "That consistency is reflected in other management indicators. 90% of employees at the best workplaces say leadership sets clear expectations, compared with 63% at typical workplaces, and 94% consider it honest and ethical in its business practices, compared with 63%. Trust, in this case, is built through concrete and visible practices.",
        "The data has a direct implication for change management. 92% of employees at the best workplaces say people adapt quickly to change, 28 points higher than at typical workplaces (64%). In other words, high-trust cultures not only retain people better but also absorb change more quickly.",
        "For the business, the difference also shows in talent retention: 92% of employees at the best workplaces intend to stay for a long time, compared with 64% at typical workplaces. It should be noted that the comparison draws on a 2024 market study and that the report measures only recognized companies. Even so, the results indicate that consistency between leadership's words and actions is a condition for trust, adaptation and retention."
      ]
    },
    cita: {
      "original": "These companies are supporting their workers through challenging times",
      "traduccion_es": "Estas empresas acompañan a sus trabajadores en tiempos difíciles.",
      "autor_es": "Michael C. Bush, CEO de Great Place to Work",
      "autor_en": "Michael C. Bush, CEO, Great Place to Work"
    },
    preguntas_es: [
      "¿Qué tan coherentes perciben los equipos las decisiones de la dirección con lo que esta comunica?",
      "¿Qué mecanismos permiten verificar que las expectativas de cada rol estén claras para los equipos?",
      "¿Qué relación existe hoy entre los indicadores de confianza y la velocidad con que la organización adopta los cambios?"
    ],
    preguntas_en: [
      "How consistent do teams perceive leadership's decisions to be with what it communicates?",
      "Which mechanisms verify that the expectations for each role are clear to teams?",
      "What is the relationship today between trust indicators and the speed at which the organization adopts change?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  // ---------- Búsqueda semanal del 16-nov-2026 ----------
  {
    id: "h-2026-11-deloitte-directorios-ia",
    industria: null,
    tema: "ia_personas",
    subtema: "IA y trabajo",
    esEjemplo: false,
    publicado: "2026-11-16",
    fecha: "2026-11-10",
    anio: "2026",
    fuente: "Deloitte",
    estudio_es: "El gobierno del capital humano por parte del directorio en la era de la IA (Deloitte Global Boardroom Program)",
    estudio_en: "Board governance of human capital in the age of AI (Deloitte Global Boardroom Program)",
    link: "https://www.deloitte.com/us/en/insights/topics/talent/board-governance-workforce-transformation-ai.html",
    region_es: "Global (53 países; 44% de los encuestados en América)",
    region_en: "Global (53 countries; 44% of respondents in the Americas)",
    hallazgo_es: "Solo 16% de las organizaciones tiene una estrategia sobre el impacto laboral de la tecnología",
    hallazgo_en: "Only 16% of organizations have a strategy for technology's impact on their workforce",
    dato_clave_es: "16% de los miembros de directorios y altos ejecutivos encuestados afirma que su organización ya tiene una estrategia establecida sobre el impacto de la transformación tecnológica en su fuerza laboral, mientras 51% todavía la está desarrollando. Para las organizaciones, esto significa que la IA avanza en la agenda del directorio antes que una definición clara sobre su efecto en las personas.",
    dato_clave_en: "16% of the board members and senior executives surveyed say their organization already has an established strategy for the impact of technology transformation on its workforce, while 51% are still developing one. For organizations, this means AI is advancing on the board agenda ahead of a clear definition of its effect on people.",
    contexto_es: "Encuesta del Deloitte Global Boardroom Program a 806 miembros de directorios y altos ejecutivos de 53 países (44% de América, 37% de Europa, Medio Oriente y África, y 19% de Asia-Pacífico), complementada con entrevistas a 15 presidentes y miembros de directorios. 83% de los encuestados son directores (19% de ellos, presidentes de directorio) y 17%, altos ejecutivos. Trabajo de campo: junio y julio de 2026. Publicación: 10 de noviembre de 2026.",
    contexto_en: "Deloitte Global Boardroom Program survey of 806 board members and senior executives in 53 countries (44% in the Americas, 37% in Europe, the Middle East and Africa, and 19% in Asia Pacific), complemented by interviews with 15 board chairs and directors. 83% of respondents are board directors (19% of them board chairs) and 17% are senior executives. Fieldwork: June and July 2026. Published: November 10, 2026.",
    puntos_es: [
      "**La estrategia sobre las personas va detrás de la tecnológica.** 16% de los encuestados dice que su organización ya tiene una estrategia establecida sobre el impacto de la transformación tecnológica en su fuerza laboral; 51% aún la está desarrollando.",
      "**Las personas no siempre entran en la conversación.** 51% de los encuestados incluye de forma habitual los temas de capital humano cuando su directorio discute IA y tecnología; el otro 49% no lo hace de manera constante.",
      "**La productividad domina la agenda.** Cuando el directorio aborda el efecto de la tecnología en la fuerza laboral, el tema más frecuente es la productividad (42%), frente a la atracción y retención del talento (15%), el bienestar de los empleados (9%) y su confianza (6%).",
      "**La supervisión de la inversión es limitada.** 49% de los encuestados tiene supervisión limitada o nula sobre cómo se reparte la inversión tecnológica entre infraestructura y habilitación de las personas, y solo 12% reporta una supervisión completa; además, 46% está algo o muy preocupado por la calidad de la información sobre capital humano.",
      "**Las brechas de habilidades encabezan los riesgos.** 54% de los encuestados ubica las brechas de habilidades entre los principales riesgos para la fuerza laboral, seguidas por la falta de integridad de los datos (47%) y la pérdida del juicio humano (40%).",
      "**El modelo de liderazgo está en revisión.** 38% de los encuestados no confía en que los modelos y estructuras de liderazgo actuales sirvan para una fuerza laboral que trabaja con IA; para 62%, el factor más importante para fortalecer la supervisión es el conocimiento y la experiencia del propio directorio.",
    ],
    puntos_en: [
      "**The people strategy lags behind the technology strategy.** 16% of respondents say their organization already has an established strategy for the impact of technology transformation on its workforce; 51% are still developing one.",
      "**People are not always part of the conversation.** 51% of respondents routinely include human capital topics when their board discusses AI and technology; the other 49% do not do so consistently.",
      "**Productivity dominates the agenda.** When the board addresses technology's effect on the workforce, the most frequent topic is productivity (42%), compared with attracting and retaining talent (15%), employee well-being (9%) and employee trust (6%).",
      "**Oversight of investment is limited.** 49% of respondents have limited or no oversight of how technology investment is split between infrastructure and workforce enablement, and only 12% report full oversight; in addition, 46% are somewhat or significantly concerned about the quality of human capital data.",
      "**Skills gaps top the risk list.** 54% of respondents rank skills gaps among the top workforce risks, followed by a lack of data integrity (47%) and the erosion of human judgment (40%).",
      "**The leadership model is under review.** 38% of respondents lack confidence that current leadership models and structures fit an AI-enabled workforce; for 62%, the most important factor in strengthening oversight is the board's own knowledge and experience.",
    ],
    articulo_es: {
      bajada: "Los directorios incorporan la inteligencia artificial a su agenda, pero la estrategia sobre su efecto en las personas avanza a un ritmo menor.",
      parrafos: [
        "El Deloitte Global Boardroom Program 2026 muestra que el gobierno de la fuerza laboral todavía no acompaña a la transformación tecnológica. Solo 16% de los miembros de directorios y altos ejecutivos encuestados afirma que su organización ya tiene una estrategia establecida sobre el impacto de la tecnología en su fuerza laboral. Otro 51% la está desarrollando, es decir, la definición sigue en curso en la mayoría de las empresas.",
        "Esta brecha también se observa en la agenda del directorio. 51% de los encuestados incluye de forma habitual los temas de capital humano cuando se discute IA y tecnología, mientras el 49% restante no lo hace de manera constante. Cuando el tema se aborda, la productividad concentra la conversación (42%), muy por encima de la retención del talento (15%), el bienestar (9%) o la confianza de los empleados (6%).",
        "El matiz está en la supervisión y en la información disponible. 49% de los encuestados tiene supervisión limitada o nula sobre cómo se reparte la inversión tecnológica entre infraestructura y habilitación de las personas, y solo 12% reporta una supervisión completa. Además, 46% está algo o muy preocupado por la calidad de la información sobre capital humano que recibe.",
        "Para el negocio, lo que está en juego es la capacidad de la organización para sostener el cambio. Los encuestados ubican las brechas de habilidades (54%), la falta de integridad de los datos (47%) y la pérdida del juicio humano (40%) como los principales riesgos para la fuerza laboral. A esto se suma que 38% no confía en que los modelos de liderazgo actuales sirvan para una fuerza laboral que trabaja con IA.",
        "En conjunto, el estudio describe una distancia entre la velocidad de la inversión tecnológica y la atención del directorio a las personas. Para 62% de los encuestados, el factor más importante para cerrar esa distancia es el conocimiento y la experiencia del propio directorio.",
      ],
    },
    articulo_en: {
      bajada: "Boards are adding artificial intelligence to their agenda, but the strategy for its effect on people is moving at a slower pace.",
      parrafos: [
        "The 2026 Deloitte Global Boardroom Program shows that workforce governance has not yet caught up with technology transformation. Only 16% of the board members and senior executives surveyed say their organization already has an established strategy for technology's impact on its workforce. Another 51% are developing one; in other words, the definition is still in progress at most companies.",
        "This gap is also visible on the board agenda. 51% of respondents routinely include human capital topics when AI and technology are discussed, while the remaining 49% do not do so consistently. When the topic is addressed, productivity dominates the conversation (42%), well ahead of talent retention (15%), well-being (9%) or employee trust (6%).",
        "The nuance lies in oversight and in the information available. 49% of respondents have limited or no oversight of how technology investment is split between infrastructure and workforce enablement, and only 12% report full oversight. In addition, 46% are somewhat or significantly concerned about the quality of the human capital data they receive.",
        "For the business, what is at stake is the organization's ability to sustain change. Respondents rank skills gaps (54%), a lack of data integrity (47%) and the erosion of human judgment (40%) as the top workforce risks. On top of this, 38% lack confidence that current leadership models fit an AI-enabled workforce.",
        "Taken together, the study describes a distance between the speed of technology investment and the board's attention to people. For 62% of respondents, the most important factor in closing that distance is the board's own knowledge and experience.",
      ],
    },
    cita: {
      original: "AI is a tool; it’s not the business strategy.",
      traduccion_es: "La IA es una herramienta; no es la estrategia del negocio.",
      autor_es: "Derica W. Rice, director independiente de Carlyle Group, Bristol-Myers Squibb, Walt Disney Co. y Target Corp.",
      autor_en: "Derica W. Rice, independent director of Carlyle Group, Bristol-Myers Squibb, Walt Disney Co. and Target Corp.",
    },
    preguntas_es: [
      "¿Qué estrategia tiene la organización sobre el efecto de la IA en sus roles, habilidades y estructura, y quién responde por ella?",
      "¿Con qué frecuencia se discuten la confianza, el bienestar y la retención de los empleados cuando el directorio analiza inversiones en tecnología?",
      "¿Qué información sobre capital humano recibe el directorio para supervisar el retorno de la transformación tecnológica?",
    ],
    preguntas_en: [
      "What strategy does the organization have for AI's effect on its roles, skills and structure, and who is accountable for it?",
      "How often are employee trust, well-being and retention discussed when the board reviews technology investments?",
      "What human capital information does the board receive to oversee the return on technology transformation?",
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-bcg-salud-consumidor",
    industria: "life_sciences",
    tema: null,
    subtema: null,
    esEjemplo: false,
    publicado: "2026-11-16",
    fecha: "2026-11-12",
    anio: "2026",
    fuente: "BCG",
    estudio_es: "La salud como bien de consumo: cómo los pacientes están transformando la industria",
    estudio_en: "The Consumerization of Health Care: How Patients Are Reshaping the Industry",
    link: "https://www.bcg.com/publications/2026/health-care-consumerization-patients",
    region_es: "Global (10 mercados, incluidos EE.UU. y Brasil)",
    region_en: "Global (10 markets, including the U.S. and Brazil)",
    hallazgo_es: "67% de los consumidores de 10 países quiere más control sobre sus decisiones de salud",
    hallazgo_en: "67% of consumers in 10 countries want more control over their health care choices",
    dato_clave_es: "67% de los consumidores encuestados en 10 mercados quiere más control sobre sus decisiones de salud, como tratamientos, medicamentos y opciones de atención, y más de 60% espera la misma comodidad que en el comercio minorista. Para las empresas farmacéuticas y de salud, un paciente que decide como consumidor cambia la forma de informar, ofrecer y acompañar sus tratamientos.",
    dato_clave_en: "67% of consumers surveyed in 10 markets want more control over their health care choices, such as treatments, medicines and care options, and more than 60% expect the same convenience they find in retail. For pharmaceutical and health care companies, a patient who decides like a consumer changes how treatments are explained, offered and supported.",
    contexto_es: "Encuesta de la práctica de Salud y del Center for Customer Insight de BCG a 9,914 consumidores de 10 mercados: Brasil, China, Francia, Alemania, India, Japón, Suiza, Emiratos Árabes Unidos, Reino Unido y Estados Unidos. Las muestras se equilibraron por edad, género y región; la de Emiratos Árabes Unidos es menor (354 casos). Trabajo de campo: julio y agosto de 2026. Publicación: 12 de noviembre de 2026.",
    contexto_en: "Survey by BCG's Health Care practice and Center for Customer Insight of 9,914 consumers in 10 markets: Brazil, China, France, Germany, India, Japan, Switzerland, the United Arab Emirates, the United Kingdom and the United States. Samples were balanced by age, gender and region; the UAE sample is smaller (354 respondents). Fieldwork: July and August 2026. Published: November 12, 2026.",
    puntos_es: [
      "**La salud se percibe como un bien de consumo.** Cerca de la mitad de los casi 10,000 encuestados considera los productos de salud como bienes de consumo comunes; la proporción llega a 52% en la generación Z y a 53% en los millennials, frente a 31% en los baby boomers.",
      "**Los pacientes quieren decidir.** 67% de los consumidores quiere más control sobre sus decisiones de salud; en Brasil la cifra llega a 82%, la más alta de los 10 mercados.",
      "**La comodidad se vuelve una expectativa.** Más de 60% de los encuestados espera de la salud el mismo nivel de comodidad que encuentra en el comercio minorista.",
      "**La respuesta inmediata compite con el profesional.** 52% de los millennials y 47% de la generación Z prefiere una respuesta inmediata de la IA o de internet antes que esperar a un profesional, frente a 25% de los baby boomers; entre los encuestados de EE.UU. la cifra es 45% y entre los de Brasil, 40%.",
      "**El ingreso marca la disposición a pagar.** 48% de los encuestados de ingresos altos pagaría de su bolsillo productos como los medicamentos GLP-1, frente a 31% de los de ingresos bajos.",
    ],
    puntos_en: [
      "**Health care is seen as a consumer good.** About half of the nearly 10,000 respondents regard health care products as ordinary consumer goods; the share reaches 52% among Gen Z and 53% among millennials, compared with 31% among baby boomers.",
      "**Patients want to decide.** 67% of consumers want more control over their health care choices; in Brazil the figure reaches 82%, the highest of the 10 markets.",
      "**Convenience becomes an expectation.** More than 60% of respondents expect the same level of convenience from health care that they find in retail.",
      "**Instant answers compete with professionals.** 52% of millennials and 47% of Gen Z prefer an instant AI or online answer to waiting for a professional, compared with 25% of baby boomers; among U.S. respondents the figure is 45%, and among Brazilian respondents, 40%.",
      "**Income shapes willingness to pay.** 48% of higher-income respondents would pay out of pocket for products such as GLP-1 drugs, compared with 31% of lower-income respondents.",
    ],
    articulo_es: {
      bajada: "Los pacientes esperan de la salud la misma capacidad de elegir, comodidad y transparencia que encuentran en otros mercados de consumo.",
      parrafos: [
        "El estudio de BCG sobre la consumerización de la salud, es decir, la creciente influencia de las preferencias de consumo en lo que las personas esperan del sistema de salud, muestra un cambio de expectativas a escala global. Cerca de la mitad de los casi 10,000 encuestados en 10 mercados considera los productos de salud como bienes de consumo comunes. Además, 67% quiere más control sobre sus decisiones de salud.",
        "Esta expectativa se extiende a la experiencia de atención. Más de 60% de los encuestados espera la misma comodidad que en el comercio minorista. La demanda de control es más intensa en Brasil, donde 82% de los consumidores quiere decidir más sobre su salud, la proporción más alta del estudio.",
        "El matiz está en las generaciones y en el ingreso. 52% de los millennials y 47% de la generación Z prefiere una respuesta inmediata de la IA o de internet antes que esperar a un profesional, frente a 25% de los baby boomers. A su vez, 48% de los encuestados de ingresos altos pagaría de su bolsillo productos como los medicamentos GLP-1, frente a 31% de los de ingresos bajos.",
        "Para las empresas farmacéuticas y de salud, lo que está en juego es la relación directa con el paciente. Según el informe, las compañías biofarmacéuticas y de tecnología médica, los prestadores y los financiadores ya ajustan su enfoque a esta tendencia. Sin embargo, BCG advierte que los pacientes no siempre cuentan con información suficiente para tomar estas decisiones por su cuenta.",
        "En conjunto, el estudio indica que la información confiable y la experiencia del paciente pasan a formar parte de la propuesta de valor del sector. El desafío para las organizaciones es responder a pacientes más exigentes sin perder el rigor que requieren las decisiones de salud.",
      ],
    },
    articulo_en: {
      bajada: "Patients expect the same choice, convenience and transparency from health care that they find in other consumer markets.",
      parrafos: [
        "BCG's study on the consumerization of health care, that is, the growing influence of consumer preferences on what people expect from health care, shows a global shift in expectations. About half of the nearly 10,000 respondents in 10 markets regard health care products as ordinary consumer goods. In addition, 67% want more control over their health care choices.",
        "This expectation extends to the care experience. More than 60% of respondents expect the same convenience they find in retail. The demand for control is strongest in Brazil, where 82% of consumers want more say over their health care, the highest share in the study.",
        "The nuance lies in generations and income. 52% of millennials and 47% of Gen Z prefer an instant AI or online answer to waiting for a professional, compared with 25% of baby boomers. Meanwhile, 48% of higher-income respondents would pay out of pocket for products such as GLP-1 drugs, compared with 31% of lower-income respondents.",
        "For pharmaceutical and health care companies, what is at stake is the direct relationship with patients. According to the report, biopharma and medtech companies, providers and payers are already adapting their approach to this trend. However, BCG notes that patients are not always informed enough to make these decisions on their own.",
        "Taken together, the study indicates that reliable information and the patient experience are becoming part of the sector's value proposition. The challenge for organizations is to respond to more demanding patients without losing the rigor that health decisions require.",
      ],
    },
    cita: {
      original: "Consumerization is a strong force that challenges several core tenets of traditional health care.",
      traduccion_es: "La consumerización es una fuerza poderosa que pone en cuestión varios principios centrales de la salud tradicional.",
      autor_es: "Informe de BCG sobre la consumerización de la salud",
      autor_en: "BCG report, The Consumerization of Health Care",
    },
    preguntas_es: [
      "¿Qué información ofrece la organización a los pacientes que hoy buscan decidir sobre sus tratamientos y sus costos?",
      "¿Cómo se adapta la experiencia del paciente a expectativas de comodidad similares a las del comercio minorista?",
      "¿Qué diferencias por generación, país e ingreso considera la estrategia de comunicación con pacientes?",
    ],
    preguntas_en: [
      "What information does the organization offer patients who now want to decide on their treatments and costs?",
      "How is the patient experience adapting to convenience expectations similar to those of retail?",
      "What differences by generation, country and income does the patient communication strategy take into account?",
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-bcg-confianza-ofertas",
    industria: "consumo_masivo",
    tema: null,
    subtema: null,
    esEjemplo: false,
    publicado: "2026-11-16",
    fecha: "2026-11-04",
    anio: "2026",
    fuente: "BCG",
    estudio_es: "Estudio de BCG sobre los eventos de ofertas de fin de año 2026: la confianza es la nueva moneda",
    estudio_en: "BCG Year-End Sales Events Consumer Study 2026: For Year-End Sales Events, Trust Is the New Currency",
    link: "https://www.bcg.com/publications/2026/trust-matters-year-end-sales-events",
    region_es: "10 mercados de Norteamérica, Europa y Australia (incluidos EE.UU. y Canadá)",
    region_en: "10 markets in North America, Europe and Australia (including the U.S. and Canada)",
    hallazgo_es: "Solo 54% de los consumidores confía en los precios anunciados en las ofertas de fin de año",
    hallazgo_en: "Only 54% of consumers trust the prices advertised at year-end sales events",
    dato_clave_es: "54% de los consumidores de 10 mercados confía en los precios anunciados en los eventos de ofertas de fin de año, como el Black Friday, y alrededor de uno de cada cinco desconfía activamente de ellos. Para las empresas de consumo masivo y el comercio minorista, la credibilidad de la oferta pesa tanto como el tamaño del descuento.",
    dato_clave_en: "54% of consumers in 10 markets trust the prices advertised at year-end sales events such as Black Friday, and roughly one in five actively distrusts them. For consumer goods companies and retailers, the credibility of an offer matters as much as the size of the discount.",
    contexto_es: "Estudio anual de BCG sobre los eventos de ofertas de fin de año (Singles' Day, Black Friday y Cyber Monday), basado en una encuesta a 10,220 consumidores de 18 a 75 años en 10 mercados: Estados Unidos, Canadá, Australia, Alemania, Francia, República Checa, Rumania, Polonia, Italia y Dinamarca. Trabajo de campo: septiembre de 2026. Publicación: 4 de noviembre de 2026.",
    contexto_en: "BCG's annual study on year-end sales events (Singles' Day, Black Friday and Cyber Monday), based on a survey of 10,220 consumers aged 18 to 75 in 10 markets: the United States, Canada, Australia, Germany, France, the Czech Republic, Romania, Poland, Italy and Denmark. Fieldwork: September 2026. Published: November 4, 2026.",
    puntos_es: [
      "**La credibilidad del precio está en duda.** 54% de los consumidores confía en los precios anunciados en las ofertas de fin de año y alrededor de uno de cada cinco desconfía activamente de ellos.",
      "**La confianza cambia según el mercado.** Cerca de dos tercios de los consumidores de EE.UU. confía en los precios anunciados, frente a alrededor de un tercio en Dinamarca, República Checa y Alemania.",
      "**La reputación genera más confianza que la urgencia.** La reputación del comercio y las políticas de devolución del dinero obtienen un saldo neto de confianza de 65% cada una y las reseñas de compras verificadas, 59%, frente a 8% de los mensajes de escasez en tiempo real y 3% de las recomendaciones de influenciadores.",
      "**El comprador se contiene.** 81% de quienes conocen estos eventos piensa comprar, pero 76% de quienes planean hacerlo dice que se contiene al menos algunas veces.",
      "**La IA generativa gana espacio en la compra.** 56% de los compradores espera usar IA generativa para comprar, ocho puntos porcentuales más que el año anterior.",
    ],
    puntos_en: [
      "**Price credibility is in question.** 54% of consumers trust the prices advertised at year-end sales events, and roughly one in five actively distrusts them.",
      "**Trust varies by market.** About two-thirds of U.S. consumers trust advertised prices, compared with about one-third in Denmark, the Czech Republic and Germany.",
      "**Reputation builds more trust than urgency.** Retailer reputation and money-back policies each achieve a net trust score of 65% and verified purchase reviews 59%, compared with 8% for real-time scarcity messages and 3% for influencer recommendations.",
      "**Shoppers hold back.** 81% of those aware of these events plan to shop, but 76% of those planning to shop say they hold back at least sometimes.",
      "**Generative AI gains ground in shopping.** 56% of shoppers expect to use generative AI to shop, up eight percentage points from the previous year.",
    ],
    articulo_es: {
      bajada: "En las ofertas de fin de año, la confianza en el precio pesa tanto como el tamaño del descuento.",
      parrafos: [
        "El estudio 2026 de BCG sobre los eventos de ofertas de fin de año muestra que el descuento ya no basta para movilizar al consumidor. Solo 54% de los 10,220 encuestados en 10 mercados confía en los precios anunciados en fechas como el Black Friday, y alrededor de uno de cada cinco desconfía activamente de ellos. Esta brecha de credibilidad aparece aun cuando 81% de quienes conocen estos eventos piensa comprar.",
        "La evidencia se observa en los factores que generan confianza. BCG mide un saldo neto de confianza, es decir, la proporción de consumidores que dice que un factor aumenta su confianza menos la que dice que la reduce. La reputación del comercio y las políticas de devolución del dinero alcanzan 65% cada una y las reseñas de compras verificadas, 59%; en cambio, los mensajes de escasez en tiempo real llegan apenas a 8%.",
        "El matiz está en las diferencias entre mercados. Cerca de dos tercios de los consumidores de EE.UU. confía en los precios anunciados, frente a alrededor de un tercio en Dinamarca, República Checa y Alemania. Además, 76% de quienes planean comprar dice que se contiene al menos algunas veces.",
        "Para las empresas de consumo masivo y el comercio minorista, lo que está en juego es la eficacia de su principal temporada de ventas. Cuando el consumidor no cree en la oferta, el descuento pierde capacidad para generar demanda. A esto se suma un cambio en la forma de comprar: 56% de los compradores espera usar IA generativa, ocho puntos más que el año anterior.",
        "En conjunto, el estudio indica que la credibilidad se convierte en un activo comercial. La reputación, las políticas claras y las reseñas verificadas generan más confianza que la urgencia o las recomendaciones de influenciadores.",
      ],
    },
    articulo_en: {
      bajada: "At year-end sales events, trust in the price matters as much as the size of the discount.",
      parrafos: [
        "BCG's 2026 study on year-end sales events shows that discounts alone are no longer enough to mobilize consumers. Only 54% of the 10,220 respondents in 10 markets trust the prices advertised on dates such as Black Friday, and roughly one in five actively distrusts them. This credibility gap appears even though 81% of those aware of these events plan to shop.",
        "The evidence is visible in the factors that build trust. BCG measures a net trust score, that is, the share of consumers who say a factor increases their trust minus the share who say it decreases it. Retailer reputation and money-back policies each reach 65%, and verified purchase reviews 59%; by contrast, real-time scarcity messages reach only 8%.",
        "The nuance lies in the differences between markets. About two-thirds of U.S. consumers trust advertised prices, compared with about one-third in Denmark, the Czech Republic and Germany. In addition, 76% of those planning to shop say they hold back at least sometimes.",
        "For consumer goods companies and retailers, what is at stake is the effectiveness of their main sales season. When consumers do not believe the offer, the discount loses its ability to generate demand. This comes alongside a shift in how people shop: 56% of shoppers expect to use generative AI, eight points more than the previous year.",
        "Taken together, the study indicates that credibility is becoming a commercial asset. Reputation, clear policies and verified reviews build more trust than urgency or influencer recommendations.",
      ],
    },
    cita: {
      original: "Deep discounts are becoming a commodity; credibility is not.",
      traduccion_es: "Los grandes descuentos se están volviendo algo común; la credibilidad, no.",
      autor_es: "Estudio de BCG sobre los eventos de ofertas de fin de año 2026",
      autor_en: "BCG Year-End Sales Events Consumer Study 2026",
    },
    preguntas_es: [
      "¿Qué evidencia ofrece la empresa a sus clientes para que confíen en los precios de sus promociones?",
      "¿Qué peso tienen la reputación y las políticas de devolución en la estrategia comercial de la temporada de fin de año?",
      "¿Cómo se ajusta la comunicación de las ofertas a mercados con distintos niveles de confianza en los precios?",
    ],
    preguntas_en: [
      "What evidence does the company offer customers so they trust the prices of its promotions?",
      "How much weight do reputation and return policies carry in the commercial strategy for the year-end season?",
      "How is the communication of offers adapted to markets with different levels of trust in prices?",
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-deloitte-agentes-ia",
    industria: null,
    tema: "ia_personas",
    subtema: "Rediseño de roles y habilidades",
    esEjemplo: false,
    publicado: "2026-11-16",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-08-12",
    anio: "2026",
    fuente: "Deloitte",
    estudio_es: "Los agentes de IA son solo el comienzo: el camino hacia la transformación con agentes",
    estudio_en: "AI agents are only the beginning: The path to agentic transformation",
    link: "https://www.deloitte.com/us/en/insights/industry/technology/path-to-agentic-transformation.html",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "72% de los líderes en EE.UU. espera cambios profundos en el empleo por los agentes de IA",
    hallazgo_en: "72% of U.S. leaders expect AI agents to bring deep changes to jobs",
    dato_clave_es: "72% de los líderes encuestados espera que los agentes de IA, es decir, sistemas capaces de ejecutar tareas con autonomía, generen cambios profundos o extremos en el empleo en los próximos dos a tres años, frente a 43% en un plazo de 12 a 18 meses. Para las organizaciones, el rediseño de roles deja de ser un tema futuro, aunque solo 16% considera que sus procesos están preparados.",
    dato_clave_en: "72% of the leaders surveyed expect AI agents, that is, systems able to carry out tasks autonomously, to bring a lot of or extreme job disruption over the next two to three years, compared with 43% within 12 to 18 months. For organizations, redesigning roles is no longer a future issue, although only 16% consider their processes prepared.",
    contexto_es: "Estudio del Deloitte Center for Technology, Media & Telecommunications basado en una encuesta a 501 líderes, de gerentes sénior a alta dirección, de organizaciones de Estados Unidos que al menos tienen pilotos con agentes de IA, en cinco industrias: consumo masivo; energía, recursos e industria; servicios financieros; salud y farmacéutica; y tecnología, medios y telecomunicaciones. Se complementó con 20 entrevistas a ejecutivos. Trabajo de campo: abril a junio de 2026. Publicación: 12 de agosto de 2026.",
    contexto_en: "Study by the Deloitte Center for Technology, Media & Telecommunications based on a survey of 501 leaders, from senior managers to the C-suite, at U.S. organizations that are at least piloting AI agents, across five industries: consumer; energy, resources and industrials; financial services; life sciences and health care; and technology, media and telecommunications. It was complemented by 20 executive interviews. Fieldwork: April to June 2026. Published: August 12, 2026.",
    puntos_es: [
      "**El cambio en el empleo se ve cercano.** 43% de los líderes anticipa cambios profundos o extremos en el empleo por los agentes de IA en 12 a 18 meses, y 72% en dos a tres años.",
      "**Los procesos no están listos.** Solo 16% de los encuestados dice que sus procesos de negocio están preparados para los agentes de IA y 5% se considera muy preparado.",
      "**El rol humano pasa a la supervisión.** 61% de los líderes espera que en cuatro años la mayoría de sus procesos funcione con agentes de IA y que las personas cumplan sobre todo un rol de supervisión.",
      "**La preparación de las personas ya empezó, pero no alcanza.** 71% de las organizaciones trabaja en formación básica sobre agentes de IA y 65% en programas de capacitación y recapacitación para los roles que podrían verse afectados; aun así, 50% de los líderes considera que no invierte lo suficiente en la transformación de su fuerza laboral.",
      "**El rediseño de procesos se acelera.** 31% de los líderes espera rediseñar al menos 50% de sus procesos alrededor de agentes de IA en dos años, cifra que sube a 74% en cuatro años.",
      "**La escala todavía es la excepción.** 15% de las organizaciones alcanzó una adopción a escala, con varios agentes coordinados, frente a 42% que sigue probando pocos agentes.",
    ],
    puntos_en: [
      "**Job change is seen as near.** 43% of leaders anticipate a lot of or extreme job disruption from AI agents within 12 to 18 months, and 72% within two to three years.",
      "**Processes are not ready.** Only 16% of respondents say their business processes are prepared for AI agents, and 5% consider themselves highly prepared.",
      "**The human role shifts to oversight.** 61% of leaders expect that within four years most of their processes will be powered by AI agents, with people serving primarily in an oversight role.",
      "**Workforce preparation has started, but falls short.** 71% of organizations are working on baseline AI agent literacy and 65% on upskilling and reskilling for roles that could be affected; even so, 50% of leaders say their organization is not investing enough in workforce transformation.",
      "**Process redesign is accelerating.** 31% of leaders expect to redesign at least 50% of their processes around AI agents within two years, rising to 74% within four years.",
      "**Scale is still the exception.** 15% of organizations have reached scaled, orchestrated multi-agent adoption, compared with 42% still testing a small number of agents.",
    ],
    articulo_es: {
      bajada: "Las empresas anticipan un cambio profundo en el empleo por los agentes de IA, pero sus procesos y su fuerza laboral todavía no están preparados.",
      parrafos: [
        "El estudio de Deloitte sobre el camino hacia la transformación con agentes de IA muestra que los líderes de EE.UU. ven el cambio en el empleo como algo cercano. 43% anticipa cambios profundos o extremos en 12 a 18 meses, y la proporción sube a 72% en un horizonte de dos a tres años. Los agentes de IA son sistemas capaces de ejecutar tareas con autonomía y de coordinarse entre sí.",
        "La evidencia apunta a una brecha de preparación. Solo 16% de los encuestados afirma que sus procesos de negocio están preparados para operar con agentes, y apenas 5% se considera muy preparado. Además, 15% de las organizaciones alcanzó una adopción a escala, mientras 42% sigue probando un número reducido de agentes.",
        "El matiz está en la inversión en las personas. 71% de las organizaciones trabaja en formación básica sobre agentes de IA y 65% desarrolla programas de capacitación para los roles que podrían verse afectados. Sin embargo, 50% de los líderes considera que su organización no invierte lo suficiente en la transformación de su fuerza laboral.",
        "Para el negocio, lo que está en juego es el diseño del trabajo. 61% de los líderes espera que en cuatro años la mayoría de sus procesos funcione con agentes y que las personas cumplan sobre todo un rol de supervisión. En el mismo plazo, 74% espera rediseñar al menos 50% de sus procesos alrededor de estos sistemas, frente a 31% en dos años.",
        "En conjunto, el estudio indica que la adopción de agentes exige definir con anticipación qué decisiones conservarán las personas. El informe describe un rol en el que los empleados dirigen, revisan y validan el trabajo de los agentes, y deciden cuándo hace falta el juicio humano.",
      ],
    },
    articulo_en: {
      bajada: "Companies anticipate deep job changes from AI agents, but their processes and their workforce are not yet prepared.",
      parrafos: [
        "Deloitte's study on the path to agentic transformation shows that U.S. leaders see job change as near. 43% anticipate a lot of or extreme job disruption within 12 to 18 months, and the share rises to 72% over two to three years. AI agents are systems able to carry out tasks autonomously and coordinate with one another.",
        "The evidence points to a readiness gap. Only 16% of respondents say their business processes are prepared to run with agents, and just 5% consider themselves highly prepared. In addition, 15% of organizations have reached scaled adoption, while 42% are still testing a small number of agents.",
        "The nuance lies in investment in people. 71% of organizations are working on baseline AI agent literacy and 65% are developing training for roles that could be affected. However, 50% of leaders say their organization is not investing enough in workforce transformation.",
        "For the business, what is at stake is the design of work. 61% of leaders expect that within four years most of their processes will be powered by agents, with people serving primarily in an oversight role. Over the same period, 74% expect to redesign at least 50% of their processes around these systems, compared with 31% within two years.",
        "Taken together, the study indicates that adopting agents requires defining in advance which decisions people will keep. The report describes a role in which employees direct, review and validate the work of agents, and decide when human judgment is needed.",
      ],
    },
    cita: {
      original: "Employees will be expected to direct agents, review outputs, validate quality, and decide when human judgment is needed.",
      traduccion_es: "Se espera que los empleados dirijan a los agentes, revisen sus resultados, validen la calidad y decidan cuándo se necesita el juicio humano.",
      autor_es: "Informe de Deloitte sobre el camino hacia la transformación con agentes de IA",
      autor_en: "Deloitte report, The path to agentic transformation",
    },
    preguntas_es: [
      "¿Qué tareas asumirán los agentes de IA en los próximos dos años y cuáles seguirán a cargo de las personas?",
      "¿Cómo se explicará a los equipos el cambio de sus roles hacia la supervisión y la validación del trabajo de los agentes?",
      "¿La inversión en capacitación avanza al mismo ritmo que la inversión en tecnología?",
    ],
    preguntas_en: [
      "Which tasks will AI agents take on over the next two years, and which will remain with people?",
      "How will teams be told about the shift in their roles toward overseeing and validating the work of agents?",
      "Is investment in training keeping pace with investment in technology?",
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-gallup-ia-tiempo",
    industria: null,
    tema: "ia_personas",
    subtema: "IA y trabajo",
    esEjemplo: false,
    publicado: "2026-11-23",
    fecha: "2026-11-16",
    anio: "2026",
    fuente: "Gallup",
    estudio_es: "Cómo la IA cambia la forma en que los empleados usan su tiempo de trabajo",
    estudio_en: "How AI Is Changing the Way Employees Spend Time at Work",
    link: "https://www.gallup.com/workplace/716585/ai-changing-employees-spend-time-work.aspx",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "88% de los empleados que usan IA con frecuencia cambió cómo distribuye su tiempo de trabajo",
    hallazgo_en: "88% of employees who use AI frequently have changed how they spend their work time",
    dato_clave_es: "88% de los empleados de EE.UU. que usan IA al menos algunas veces por semana afirma que la tecnología cambió cómo distribuye su tiempo: 52% dedica menos tiempo a buscar información y 47%, a redactar. Para las organizaciones, significa que la IA ya libera horas de trabajo, mientras que el destino de ese tiempo y las expectativas de rendimiento todavía no están definidos.",
    dato_clave_en: "88% of U.S. employees who use AI at least a few times a week say the technology has changed how they spend their time: 52% spend less time searching for information and 47% less time writing. For organizations, it means AI is already freeing up working hours, while where that time goes and what output is expected remain undefined.",
    contexto_es: "Análisis de Gallup firmado por Andy Kemp, basado en su estudio trimestral de la fuerza laboral. Encuesta web a 21,648 empleados de Estados Unidos, de 18 años o más, que trabajan a tiempo completo o parcial, seleccionados de forma aleatoria del Gallup Panel; margen de error de ±0.9 puntos. Trabajo de campo: del 5 al 19 de agosto de 2026. Publicación: 16 de noviembre de 2026.",
    contexto_en: "Gallup analysis by Andy Kemp, based on its quarterly workforce study. Web survey of 21,648 U.S. employees aged 18 or older working full or part time, randomly selected from the Gallup Panel; margin of error of ±0.9 points. Fieldwork: August 5 to 19, 2026. Published: November 16, 2026.",
    puntos_es: [
      "**El uso frecuente de la IA sigue creciendo, pero todavía es minoritario.** 32% de los empleados de EE.UU. usa IA al menos algunas veces por semana, 2 puntos más que el trimestre anterior, y 16% la usa a diario.",
      "**La IA reduce sobre todo las tareas de información y redacción.** Entre los usuarios frecuentes, 52% dedica menos tiempo a buscar información, 47% a redactar y 38% a analizar datos.",
      "**El trabajo con otras personas se mantiene estable.** 82% de los usuarios frecuentes dedica el mismo tiempo a clientes, 78% a colaborar con sus compañeros y 83% a reuniones.",
      "**Las expectativas de rendimiento todavía no cambian para la mayoría.** Solo 29% de los empleados de organizaciones que adoptan IA afirma que la tecnología elevó lo que se espera que complete en un día.",
      "**La presión crece con el uso.** 33% de los usuarios frecuentes siente presión por usar IA para cumplir con lo que se espera de su trabajo, frente a 17% de los usuarios ocasionales.",
      "**El acceso depende del tipo de puesto.** 49% de quienes tienen puestos que pueden hacerse a distancia usa IA con frecuencia, frente a 22% de quienes trabajan de forma presencial."
    ],
    puntos_en: [
      "**Frequent AI use keeps growing, but it is still a minority.** 32% of U.S. employees use AI at least a few times a week, 2 points more than the previous quarter, and 16% use it daily.",
      "**AI mainly reduces information and writing tasks.** Among frequent users, 52% spend less time searching for information, 47% writing and 38% analyzing data.",
      "**Work with other people remains stable.** 82% of frequent users spend the same time with customers, 78% collaborating with coworkers and 83% in meetings.",
      "**Output expectations have not yet changed for most.** Only 29% of employees in organizations adopting AI say the technology has raised how much they are expected to complete in a day.",
      "**Pressure grows with use.** 33% of frequent users feel pressure to use AI to keep up with what is expected of their work, compared with 17% of infrequent users.",
      "**Access depends on the type of job.** 49% of those in remote-capable jobs use AI frequently, compared with 22% of those who work on-site."
    ],
    articulo_es: {
      bajada: "La IA ya cambia en qué se usa el tiempo de trabajo, pero las organizaciones todavía no definen a qué se destina ese tiempo ni qué se espera de los equipos a cambio.",
      parrafos: [
        "La IA ya modifica cómo distribuyen su jornada quienes la usan con frecuencia. Gallup encuestó en agosto de 2026 a 21,648 empleados de Estados Unidos y encontró que 32% usa IA al menos algunas veces por semana. Entre ellos, 88% afirma que la tecnología cambió cómo distribuye su tiempo. Es decir, para este grupo la IA dejó de ser una prueba y pasó a formar parte del trabajo diario.",
        "El cambio se concentra en las tareas individuales de información. Entre los usuarios frecuentes, 52% dedica menos tiempo a buscar información, 47% a redactar y 38% a analizar datos. En cambio, el tiempo con otras personas casi no se mueve: 82% dedica lo mismo a clientes, 78% a colaborar con sus compañeros y 83% a reuniones. Por ahora, la IA reduce las tareas de escritorio y casi no altera la relación con clientes y compañeros.",
        "Sin embargo, las reglas del trabajo no se ajustan al mismo ritmo. Solo 29% de los empleados de organizaciones que adoptan IA afirma que la tecnología elevó lo que se espera que complete en un día. A su vez, 33% de los usuarios frecuentes siente presión por usarla para cumplir con su trabajo, frente a 17% de los usuarios ocasionales. Para Gallup, esto indica que los líderes aún no definen el papel de la IA en el trabajo de sus equipos.",
        "Para el negocio, lo que está en juego es el destino del tiempo liberado. Si nadie decide a qué se dedican esas horas, el ahorro se diluye o se convierte en presión individual. A esto se suma una brecha de acceso: 49% de quienes tienen puestos que pueden hacerse a distancia usa IA con frecuencia, frente a 22% de quienes trabajan de forma presencial. Es decir, el tiempo que libera la IA se concentra hoy en los puestos que pueden hacerse a distancia.",
        "La productividad que promete la IA depende de una decisión de gestión: definir qué trabajo se espera de los equipos cuando la tecnología libera parte de su tiempo. Sin esa definición, el beneficio queda en manos de cada empleado."
      ]
    },
    articulo_en: {
      bajada: "AI is already changing what working time is spent on, but organizations have not yet defined where that time goes or what is expected of teams in return.",
      parrafos: [
        "AI is already changing how frequent users organize their workday. Gallup surveyed 21,648 U.S. employees in August 2026 and found that 32% use AI at least a few times a week. Among them, 88% say the technology has changed how they spend their time. In other words, for this group AI is no longer a trial and has become part of daily work.",
        "The change is concentrated in individual information tasks. Among frequent users, 52% spend less time searching for information, 47% writing and 38% analyzing data. By contrast, time with other people barely moves: 82% spend the same time with customers, 78% collaborating with coworkers and 83% in meetings. For now, AI reduces desk tasks and barely changes relationships with customers and coworkers.",
        "However, the rules of work are not adjusting at the same pace. Only 29% of employees in organizations adopting AI say the technology has raised how much they are expected to complete in a day. At the same time, 33% of frequent users feel pressure to use it to keep up with their work, compared with 17% of infrequent users. For Gallup, this indicates that leaders have not yet defined the role of AI in their teams' work.",
        "For the business, what is at stake is where the freed-up time goes. If no one decides what those hours are for, the savings fade or turn into individual pressure. There is also an access gap: 49% of those in remote-capable jobs use AI frequently, compared with 22% of those who work on-site. In other words, the time AI frees up is concentrated today in remote-capable jobs.",
        "The productivity AI promises depends on a management decision: defining what work is expected of teams when the technology frees up part of their time. Without that definition, the benefit is left to each employee."
      ]
    },
    cita: {
      original: "Leaders are still working out what AI means for their teams.",
      traduccion_es: "Los líderes todavía están definiendo qué significa la IA para sus equipos.",
      autor_es: "Andy Kemp, Gallup",
      autor_en: "Andy Kemp, Gallup"
    },
    preguntas_es: [
      "¿A qué se destina hoy el tiempo que la IA libera en los equipos que la usan con frecuencia?",
      "¿Qué expectativas de rendimiento se comunican a los equipos cuando adoptan IA, y quién las define?",
      "¿Cómo se asegura el acceso a la IA de los equipos que trabajan de forma presencial?"
    ],
    preguntas_en: [
      "Where does the time AI frees up go today in the teams that use it frequently?",
      "What output expectations are communicated to teams when they adopt AI, and who defines them?",
      "How is access to AI ensured for teams that work on-site?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-microsoft-ia-sistema",
    industria: null,
    tema: "ia_personas",
    subtema: "IA y trabajo",
    esEjemplo: false,
    publicado: "2026-11-23",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-05-05",
    anio: "2026",
    fuente: "Microsoft",
    estudio_es: "Work Trend Index 2026: agentes, capacidad de decisión de las personas y oportunidad para cada organización",
    estudio_en: "2026 Work Trend Index: Agents, human agency, and the opportunity for every organization",
    link: "https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization",
    region_es: "Global (10 países, incluidos EE.UU. y Brasil)",
    region_en: "Global (10 countries, including the U.S. and Brazil)",
    hallazgo_es: "Solo 26% de quienes usan IA en el trabajo ve a sus líderes alineados sobre ella",
    hallazgo_en: "Only 26% of those who use AI at work see their leaders aligned on it",
    dato_clave_es: "Si bien 66% de los profesionales que usan IA en el trabajo dice que le permite dedicar más tiempo a trabajo de mayor valor, solo 26% afirma que sus líderes están alineados de forma clara y constante sobre la IA. Para las organizaciones, significa que el impacto de la IA se asocia más con la cultura, el apoyo de los jefes y las prácticas de talento que con las habilidades de cada persona.",
    dato_clave_en: "While 66% of professionals who use AI at work say it lets them spend more time on higher-value work, only 26% say their leaders are clearly and consistently aligned on AI. For organizations, it means AI's impact is associated more with culture, manager support and talent practices than with individual skills.",
    contexto_es: "Informe anual Work Trend Index 2026 de Microsoft. Encuesta en línea realizada por la firma independiente Edelman Data x Intelligence a 20,000 profesionales con empleo a tiempo completo o independientes que usan IA en su trabajo, 2,000 por país, en 10 países: Alemania, Australia, Brasil, Estados Unidos, Francia, India, Italia, Japón, Países Bajos y Reino Unido. Trabajo de campo: entre febrero y abril de 2026. Publicación: 5 de mayo de 2026.",
    contexto_en: "Microsoft's 2026 Work Trend Index annual report. Online survey conducted by the independent firm Edelman Data x Intelligence of 20,000 full-time employed or self-employed knowledge workers who use AI at work, 2,000 per country, in 10 countries: Australia, Brazil, France, Germany, India, Italy, Japan, the Netherlands, the United Kingdom and the United States. Fieldwork: February to April 2026. Published: May 5, 2026.",
    puntos_es: [
      "**La IA ya amplía lo que las personas pueden hacer.** 66% de los profesionales que usan IA afirma que le permite dedicar más tiempo a trabajo de mayor valor y 58% produce trabajo que no podía hacer hace un año.",
      "**La alineación de los líderes es la excepción.** Solo 26% de quienes usan IA ve a sus líderes alineados de forma clara y constante sobre la IA.",
      "**Los incentivos todavía premian lo conocido.** 65% teme quedarse atrás si no usa la IA para adaptarse, pero 45% considera más seguro concentrarse en sus objetivos actuales. Solo 13% recibe reconocimiento por reinventar su trabajo aunque no logre resultados.",
      "**La organización pesa más que el individuo.** Los factores de la organización (cultura, apoyo de los jefes y prácticas de talento) se asocian con un impacto de la IA más de dos veces mayor que los factores individuales; Microsoft aclara que es una asociación, no una relación de causa y efecto.",
      "**El criterio humano gana peso.** 86% de los encuestados trata lo que produce la IA como un punto de partida y no como una respuesta final. Entre las habilidades que ganan importancia, 50% menciona el control de calidad y 46%, el pensamiento crítico.",
      "**Pocos ya trabajan de otra forma.** Solo 16% de los encuestados reúne las prácticas que Microsoft define como profesionales de frontera: usa agentes de IA (sistemas que ejecutan tareas por sí solos) para trabajo complejo y rediseña sus procesos de manera habitual."
    ],
    puntos_en: [
      "**AI is already expanding what people can do.** 66% of professionals who use AI say it lets them spend more time on higher-value work, and 58% produce work they could not do a year ago.",
      "**Leadership alignment is the exception.** Only 26% of AI users see their leaders clearly and consistently aligned on AI.",
      "**Incentives still reward the familiar.** 65% fear falling behind if they do not use AI to adapt, but 45% feel it is safer to focus on their current goals. Only 13% are rewarded for reinventing their work even when results are not met.",
      "**The organization weighs more than the individual.** Organizational factors (culture, manager support and talent practices) are associated with more than twice the AI impact of individual factors; Microsoft notes this is an association, not cause and effect.",
      "**Human judgment gains weight.** 86% of respondents treat AI output as a starting point rather than a final answer. Among the skills becoming more important, 50% cite quality control and 46% critical thinking.",
      "**Few already work differently.** Only 16% of respondents meet the practices Microsoft defines as Frontier Professionals: they use AI agents (systems that carry out tasks on their own) for complex work and routinely redesign their workflows."
    ],
    articulo_es: {
      bajada: "Las personas ya usan la IA para hacer un trabajo de mayor valor, pero la cultura, los incentivos y la alineación de los líderes no acompañan ese cambio.",
      parrafos: [
        "Los profesionales que usan IA ya ven un cambio en su trabajo, pero pocos ven a sus líderes alineados sobre ese cambio. El Work Trend Index 2026 de Microsoft encuestó a 20,000 profesionales que usan IA en 10 países, entre ellos Estados Unidos y Brasil. 66% afirma que la IA le permite dedicar más tiempo a trabajo de mayor valor y 58% produce trabajo que no podía hacer hace un año. Sin embargo, solo 26% ve a sus líderes alineados de forma clara y constante sobre la IA.",
        "El informe describe una brecha entre la disposición de las personas y las reglas del trabajo. 65% de los encuestados teme quedarse atrás si no usa la IA para adaptarse, pero 45% considera más seguro concentrarse en sus objetivos actuales. Solo 13% recibe reconocimiento por reinventar su trabajo con IA aunque no logre resultados. Microsoft llama a esta brecha la paradoja de la transformación: los equipos están listos para cambiar, mientras que las métricas y los incentivos refuerzan la forma anterior de trabajar.",
        "El matiz está en dónde se ubica el problema. Según el análisis de Microsoft, los factores de la organización (cultura, apoyo de los jefes y prácticas de talento) se asocian con un impacto de la IA más de dos veces mayor que los factores individuales. La firma aclara que es una asociación estadística y no una relación de causa y efecto. Aun así, el dato desplaza la atención de la capacitación individual hacia el diseño de la organización.",
        "Para el negocio, lo que está en juego es convertir el uso individual en una capacidad de la empresa. Solo 16% de los encuestados ya usa agentes de IA (sistemas que ejecutan tareas por sí solos) para trabajo complejo y rediseña sus procesos de manera habitual. Además, 86% de los encuestados trata lo que produce la IA como un punto de partida, y 50% menciona el control de calidad y 46% el pensamiento crítico entre las habilidades que ganan importancia. El valor se desplaza hacia el criterio de las personas para revisar lo que produce la IA.",
        "La adopción de la IA se juega en el sistema que rodea a las personas: lo que los líderes comunican, lo que los jefes muestran con su ejemplo y lo que la organización reconoce. Cuando esas señales no están alineadas, el avance queda limitado a iniciativas individuales."
      ]
    },
    articulo_en: {
      bajada: "People already use AI to do higher-value work, but culture, incentives and leadership alignment are not keeping pace with that change.",
      parrafos: [
        "Professionals who use AI already see a change in their work, but few see their leaders aligned on that change. Microsoft's 2026 Work Trend Index surveyed 20,000 professionals who use AI in 10 countries, including the United States and Brazil. 66% say AI lets them spend more time on higher-value work and 58% produce work they could not do a year ago. However, only 26% see their leaders clearly and consistently aligned on AI.",
        "The report describes a gap between people's readiness and the rules of work. 65% of respondents fear falling behind if they do not use AI to adapt, but 45% feel it is safer to focus on their current goals. Only 13% are rewarded for reinventing their work with AI even when results are not met. Microsoft calls this gap the Transformation Paradox: teams are ready to change, while metrics and incentives reinforce the old way of working.",
        "The nuance lies in where the problem sits. According to Microsoft's analysis, organizational factors (culture, manager support and talent practices) are associated with more than twice the AI impact of individual factors. The firm notes this is a statistical association, not cause and effect. Even so, the finding shifts attention from individual training to how the organization is designed.",
        "For the business, what is at stake is turning individual use into a company capability. Only 16% of respondents already use AI agents (systems that carry out tasks on their own) for complex work and routinely redesign their workflows. In addition, 86% of respondents treat AI output as a starting point, and 50% cite quality control and 46% critical thinking among the skills becoming more important. Value is shifting toward people's judgment in reviewing what AI produces.",
        "AI adoption is decided in the system around people: what leaders communicate, what managers model and what the organization rewards. When those signals are not aligned, progress is limited to individual initiatives."
      ]
    },
    cita: {
      original: "The Transformation Paradox is, at its core, a systems problem.",
      traduccion_es: "La paradoja de la transformación es, en el fondo, un problema del sistema.",
      autor_es: "Informe Work Trend Index 2026, Microsoft",
      autor_en: "2026 Work Trend Index report, Microsoft"
    },
    preguntas_es: [
      "¿Qué tan alineados perciben los equipos a sus líderes sobre el uso de la IA, y cómo se mide esa percepción?",
      "¿Qué reconocen hoy las métricas e incentivos: cumplir los objetivos actuales o rediseñar el trabajo con IA?",
      "¿Qué papel tienen los jefes de equipo en mostrar cómo se usa la IA y en abrir espacio para probarla?"
    ],
    preguntas_en: [
      "How aligned do teams perceive their leaders to be on the use of AI, and how is that perception measured?",
      "What do current metrics and incentives reward: meeting current goals or redesigning work with AI?",
      "What role do team managers play in showing how AI is used and in making room to try it?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    // Excepción aprobada por Desiree el 21-nov-2026 (proveedor de software, muestra menor a 1,000,
    // sin fecha de publicación ni países). Fecha = la de generación del PDF (13-nov-2026).
    id: "h-2026-11-workshop-comunicacion-interna",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Comunicación interna",
    esEjemplo: false,
    publicado: "2026-11-23",
    fecha: "2026-11-13",
    anio: "2026",
    fuente: "Workshop",
    estudio_es: "Tendencias de comunicación interna 2027",
    estudio_en: "Internal Comms Trends Report 2027",
    link: "https://useworkshop.com/wp-content/uploads/2026/11/Workshop-Internal-Comms-Trends-Report-2027-1.pdf",
    region_es: "Global (países no especificados)",
    region_en: "Global (countries not specified)",
    hallazgo_es: "Solo 17% de los comunicadores internos considera efectivas a las jefaturas para transmitir los mensajes",
    hallazgo_en: "Only 17% of internal communicators consider managers effective at cascading messages",
    dato_clave_es: "Si bien 77% de los comunicadores internos quiere priorizar la comunicación de líderes y jefaturas en 2027, solo 17% considera efectivas a las jefaturas para transmitir los mensajes a sus equipos. Para las organizaciones, significa que el canal con más alcance diario es también el menos preparado, en equipos de comunicación con poca capacidad.",
    dato_clave_en: "While 77% of internal communicators want to prioritize leadership and manager communication in 2027, only 17% consider managers effective at cascading messages to their teams. For organizations, it means the channel with the most daily reach is also the least prepared, in communication teams with little capacity.",
    contexto_es: "Informe anual de Workshop, empresa que vende una plataforma de comunicación interna. Encuesta a más de 300 comunicadores internos de empresas de todos los tamaños; 65% trabaja en equipos de un solo país y 35% en equipos de varios países. El informe no detalla los países ni las fechas de campo. La fecha que se muestra es la del PDF (13 de noviembre de 2026). Se publica como excepción aprobada por Desiree: es un proveedor de software y la muestra es menor a 1,000 personas.",
    contexto_en: "Annual report by Workshop, a company that sells an internal communications platform. Survey of more than 300 internal communicators at companies of all sizes; 65% work in teams based in one country and 35% in teams spread across several. The report does not specify the countries or fieldwork dates. The date shown is that of the PDF (November 13, 2026). Published as an exception approved by Desiree: the publisher is a software vendor and the sample is under 1,000 people.",
    puntos_es: [
      "**Las jefaturas son el eslabón débil de la cascada.** Solo 17% de los comunicadores internos considera efectivas a las jefaturas para transmitir los mensajes, 4% las considera muy efectivas y 45% las califica como poco efectivas.",
      "**La capacidad de los equipos no alcanza para la estrategia.** Solo 39% de los comunicadores internos tiene los recursos para cumplir su estrategia, 71% trabaja en equipos de tres personas o menos y 35% es un equipo de una sola persona.",
      "**El presupuesto marca la diferencia en la solidez del área.** 76% de los equipos con presupuesto propio siente que su comunicación interna tiene una base sólida, frente a 33% de los equipos sin presupuesto.",
      "**Se mide la difusión, no el impacto en el negocio.** 9 de cada 10 equipos mide algo, sobre todo aperturas y clics (68%), pero solo 17% vincula la comunicación con métricas clave del negocio, y 36% señala medir resultados como su principal desafío.",
      "**La IA ya es parte del trabajo diario, pero no lo automatiza.** 48% de los comunicadores internos usa IA a diario (42% en 2026), mientras que solo 8% de quienes la usan afirma que ya ejecuta partes reales de su trabajo.",
      "**El tono humano es la principal duda frente a la IA.** 39% de los comunicadores internos señala el tono o la voz poco humana como su mayor reparo, por delante de la precisión (24%)."
    ],
    puntos_en: [
      "**Managers are the weak link in the cascade.** Only 17% of internal communicators consider managers effective at cascading messages, 4% consider them very effective and 45% rate them as ineffective.",
      "**Team capacity falls short of the strategy.** Only 39% of internal communicators have the resources to deliver on their strategy, 71% work in teams of three people or fewer and 35% are a team of one.",
      "**Budget makes the difference in how solid the function is.** 76% of teams with a dedicated budget feel their internal communication has a solid foundation, compared with 33% of teams with no budget.",
      "**Reach is measured, not business impact.** 9 in 10 teams measure something, mainly opens and clicks (68%), but only 17% connect communication to key business metrics, and 36% name measuring results as their top challenge.",
      "**AI is already part of daily work, but it does not automate it.** 48% of internal communicators use AI every day (42% in 2026), while only 8% of those who use it say it already runs real parts of their work.",
      "**A human tone is the main doubt about AI.** 39% of internal communicators name a tone or voice that does not sound human as their biggest hesitation, ahead of accuracy (24%)."
    ],
    articulo_es: {
      bajada: "La comunicación interna sostiene su base, pero depende de equipos pequeños y de jefaturas que todavía no están preparadas para transmitir los mensajes.",
      parrafos: [
        "La comunicación interna llega a 2027 con una base estable y una capacidad limitada. Workshop encuestó a más de 300 comunicadores internos: 54% afirma que su organización tiene una base sólida de comunicación interna, mientras que 46% no lo afirma. A su vez, solo 39% tiene los recursos para cumplir su estrategia. Es decir, buena parte del trabajo se sostiene en pocas personas.",
        "La evidencia apunta a equipos pequeños y con poco presupuesto. 71% de los comunicadores internos trabaja en equipos de tres personas o menos, y 35% es un equipo de una sola persona. Solo 11% tiene un presupuesto propio y listo para invertir en nuevas herramientas, mientras que 40% no tiene presupuesto. La diferencia se nota en la solidez del área: 76% de los equipos con presupuesto propio siente que tiene una base sólida, frente a 33% de los equipos sin presupuesto.",
        "El punto más débil está en las jefaturas. Solo 17% de los comunicadores internos considera efectivas a las jefaturas para transmitir los mensajes a sus equipos, y 45% las califica como poco efectivas. Sin embargo, 77% quiere priorizar la comunicación de líderes y jefaturas en 2027, y la comunicación de las jefaturas es la tendencia más elegida por tercer año consecutivo (54%). Workshop atribuye la brecha a jefaturas que reciben un correo reenviado y deben resolver el resto por su cuenta.",
        "Para el negocio, lo que está en juego es demostrar el valor del área. 9 de cada 10 equipos mide algo, pero solo 17% vincula la comunicación con métricas clave del negocio, y medir resultados es el principal desafío para 36%. La IA todavía no cierra esa brecha: 48% de los comunicadores internos la usa a diario, mientras que solo 8% de quienes la usan afirma que ya ejecuta partes reales de su trabajo.",
        "El estudio describe un área que tiene claras sus prioridades, pero no la capacidad para cumplirlas. La comunicación de los cambios depende de preparar a las jefaturas y de medir su efecto en el negocio, dos tareas que hoy compiten con el tiempo de equipos muy pequeños."
      ]
    },
    articulo_en: {
      bajada: "Internal communication holds its foundation, but it depends on small teams and on managers who are not yet prepared to cascade messages.",
      parrafos: [
        "Internal communication heads into 2027 with a stable foundation and limited capacity. Workshop surveyed more than 300 internal communicators: 54% say their organization has a solid internal communication foundation, while 46% do not. At the same time, only 39% have the resources to deliver on their strategy. In other words, much of the work rests on a few people.",
        "The evidence points to small teams with little budget. 71% of internal communicators work in teams of three people or fewer, and 35% are a team of one. Only 11% have a dedicated budget ready to invest in new tools, while 40% have no budget at all. The difference shows in how solid the function is: 76% of teams with a dedicated budget feel they have a solid foundation, compared with 33% of teams with no budget.",
        "The weakest point is managers. Only 17% of internal communicators consider managers effective at cascading messages to their teams, and 45% rate them as ineffective. However, 77% want to prioritize leadership and manager communication in 2027, and manager communication is the top trend for the third year in a row (54%). Workshop attributes the gap to managers who receive a forwarded email and are left to figure out the rest on their own.",
        "For the business, what is at stake is proving the function's value. 9 in 10 teams measure something, but only 17% connect communication to key business metrics, and measuring results is the top challenge for 36%. AI is not yet closing that gap: 48% of internal communicators use it every day, while only 8% of those who use it say it already runs real parts of their work.",
        "The study describes a function that is clear on its priorities but lacks the capacity to deliver them. Communicating change depends on preparing managers and on measuring the effect on the business, two tasks that today compete for the time of very small teams."
      ]
    },
    cita: {
      original: "When a message depends on hundreds of managers each choosing to pass it on, it will break somewhere.",
      traduccion_es: "Cuando un mensaje depende de que cientos de jefes decidan transmitirlo, en algún punto se va a cortar.",
      autor_es: "Workshop, Internal Comms Trends Report 2027",
      autor_en: "Workshop, Internal Comms Trends Report 2027"
    },
    preguntas_es: [
      "¿Con qué herramientas y con cuánta anticipación reciben las jefaturas los mensajes que deben transmitir a sus equipos?",
      "¿Qué métrica del negocio podría mostrar el efecto de la comunicación interna en el próximo cambio de la organización?",
      "¿Qué tareas repetitivas del equipo de comunicación interna podrían automatizarse para liberar tiempo para la estrategia?"
    ],
    preguntas_en: [
      "With what tools and how far in advance do managers receive the messages they must pass on to their teams?",
      "Which business metric could show the effect of internal communication in the organization's next change?",
      "Which repetitive tasks of the internal communication team could be automated to free up time for strategy?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    // El PDF no trae día de publicación: se usa la fecha del anuncio de Accenture (18-nov-2026).
    id: "h-2026-11-accenture-consumo-local",
    industria: "consumo_masivo",
    tema: null,
    subtema: null,
    esEjemplo: false,
    publicado: "2026-11-30",
    fecha: "2026-11-18",
    anio: "2026",
    fuente: "Accenture",
    estudio_es: "Accenture Life Trends 2027: las contradicciones de las personas",
    estudio_en: "Accenture Life Trends 2027: Walking Contradictions",
    link: "https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy27/q1/LifeTrends-FY27-Report.pdf",
    region_es: "Global (26 países, incluidos Argentina, Brasil, Canadá, Colombia, EE.UU. y México)",
    region_en: "Global (26 countries, including Argentina, Brazil, Canada, Colombia, Mexico and the U.S.)",
    hallazgo_es: "En el último año, 60% de los consumidores de 26 países llevó sus compras de supermercado a lo local",
    hallazgo_en: "In the past year, 60% of consumers in 26 countries shifted their grocery shopping toward local products",
    dato_clave_es: "En el último año, 60% de los consumidores de 26 países desplazó sus compras de supermercado hacia productos y empresas locales, una proporción que llega a 64% en Europa. Para las compañías de consumo masivo, significa que el arraigo local de la marca pasa a formar parte de lo que el consumidor evalúa al comprar.",
    dato_clave_en: "In the past year, 60% of consumers in 26 countries shifted their grocery purchases toward local products and companies, a share that reaches 64% in Europe. For consumer goods companies, it means a brand's local roots are becoming part of what consumers weigh when they buy.",
    contexto_es: "Vigésima edición del informe anual de tendencias de consumo de Accenture. Encuesta en línea a 28,209 consumidores de 26 países realizada en agosto de 2026, complementada con alrededor de 100 entrevistas en profundidad en 11 países y con análisis de conversaciones en redes sociales. Países encuestados: Alemania, Argentina, Australia, Brasil, Canadá, China, Colombia, Emiratos Árabes Unidos, España, Estados Unidos, Filipinas, Francia, India, Indonesia, Irlanda, Italia, Japón, Malasia, México, Nigeria, Polonia, Reino Unido, Singapur, Sudáfrica, Suecia y Vietnam (4,035 encuestados de América Latina). El informe no indica el día de publicación; se usa la fecha del anuncio de Accenture, 18 de noviembre de 2026.",
    contexto_en: "Twentieth edition of Accenture's annual consumer trends report. Online survey of 28,209 consumers in 26 countries conducted in August 2026, complemented by about 100 in-depth interviews in 11 countries and by analysis of social media conversations. Countries surveyed: Argentina, Australia, Brazil, Canada, China, Colombia, France, Germany, India, Indonesia, Ireland, Italy, Japan, Malaysia, Mexico, Nigeria, the Philippines, Poland, Singapore, South Africa, Spain, Sweden, the United Arab Emirates, the United Kingdom, the United States and Vietnam (4,035 respondents in Latin America). The report does not state a publication day; the date used is that of Accenture's announcement, November 18, 2026.",
    puntos_es: [
      "**Lo local gana espacio en la compra diaria.** En el último año, 60% de los consumidores desplazó sus compras de supermercado hacia productos y empresas locales; en Europa la proporción llega a 64%.",
      "**El empleo local se vuelve una condición para operar.** 63% de los consumidores considera que las empresas deben ganarse el derecho a operar creando empleo local.",
      "**El consumidor reconoce cuándo una marca entiende su cultura.** 62% de los consumidores afirma que distingue cuándo una marca entiende de verdad su cultura y cuándo solo aparenta hacerlo; en América Latina la proporción sube a 66%.",
      "**Los contenidos digitales pierden relevancia.** 50% de los consumidores siente que el contenido de sus redes sociales es cada vez menos relevante.",
      "**El ingreso ya no depende de un solo empleo.** 67% de los consumidores generó ingresos fuera de su empleo principal en el último año, y 63% considera financieramente riesgoso depender de un solo trabajo.",
      "**La IA ya se usa para emprender.** 15% de los consumidores usó herramientas de IA para crear un producto o servicio para vender en el último año; entre quienes tienen un segundo empleo o un negocio propio, la proporción sube a 27%."
    ],
    puntos_en: [
      "**Local gains ground in everyday shopping.** In the past year, 60% of consumers shifted their grocery purchases toward local products and companies; in Europe the share reaches 64%.",
      "**Local jobs are becoming a condition to operate.** 63% of consumers believe companies should earn the right to operate by creating local jobs.",
      "**Consumers recognize when a brand understands their culture.** 62% of consumers say they can tell when a brand genuinely understands their culture and when it is only performing that understanding; in Latin America the share rises to 66%.",
      "**Digital content is losing relevance.** 50% of consumers feel that their social media feeds are becoming less relevant.",
      "**Income no longer depends on a single job.** 67% of consumers made money beyond their main job in the past year, and 63% consider it financially risky to rely on a single job.",
      "**AI is already used to start businesses.** 15% of consumers used AI tools to create a product or service to sell in the past year; among those with a second job or their own business, the share rises to 27%."
    ],
    articulo_es: {
      bajada: "El consumidor premia a las marcas con arraigo local y una comprensión real de su cultura, mientras que pierde interés en los contenidos genéricos.",
      parrafos: [
        "El consumidor vuelve la mirada hacia lo local. El informe Life Trends 2027 de Accenture, basado en una encuesta a 28,209 consumidores de 26 países realizada en agosto de 2026, muestra que 60% desplazó sus compras de supermercado hacia productos y empresas locales en el último año. En Europa la proporción llega a 64%. Este cambio ocurre en la compra más frecuente de los hogares, el terreno central del consumo masivo.",
        "La evidencia va más allá del producto. 63% de los consumidores considera que las empresas deben ganarse el derecho a operar creando empleo local, y 62% afirma que distingue cuándo una marca entiende de verdad su cultura y cuándo solo aparenta hacerlo. En América Latina, esa capacidad de distinguir sube a 66%. Es decir, el consumidor evalúa a la empresa por lo que aporta al lugar donde vende, no solo por lo que ofrece.",
        "El matiz está en los canales digitales: 50% de los consumidores siente que el contenido de sus redes sociales es cada vez menos relevante. Es decir, la cercanía que el consumidor valora en la compra no se construye con contenido genérico. A esto se suma un consumidor que diversifica sus ingresos: 67% generó dinero fuera de su empleo principal en el último año.",
        "Para las empresas de consumo masivo, lo que está en juego es la preferencia en la compra diaria. Una marca percibida como ajena a la comunidad, o que solo aparenta entender su cultura, puede competir en desventaja frente a alternativas locales. Además, la pérdida de relevancia de los contenidos digitales reduce el efecto de la comunicación genérica.",
        "En conjunto, el estudio describe un consumidor que pide pruebas concretas de compromiso local: empleo y una comprensión real de su cultura. Para las marcas globales, el desafío es demostrar ese compromiso en cada mercado donde operan."
      ]
    },
    articulo_en: {
      bajada: "Consumers reward brands with local roots and a genuine understanding of their culture, while losing interest in generic content.",
      parrafos: [
        "Consumers are turning toward the local. Accenture's Life Trends 2027 report, based on a survey of 28,209 consumers in 26 countries conducted in August 2026, shows that 60% shifted their grocery purchases toward local products and companies in the past year. In Europe the share reaches 64%. This shift is happening in households' most frequent purchase, the core of the consumer goods business.",
        "The evidence goes beyond the product. 63% of consumers believe companies should earn the right to operate by creating local jobs, and 62% say they can tell when a brand genuinely understands their culture and when it is only performing that understanding. In Latin America, that ability rises to 66%. In other words, consumers judge a company by what it contributes to the place where it sells, not only by what it offers.",
        "The nuance lies in digital channels: 50% of consumers feel their social media feeds are becoming less relevant. In other words, the closeness consumers value when they shop is not built with generic content. On top of this, consumers are diversifying their income: 67% made money beyond their main job in the past year.",
        "For consumer goods companies, what is at stake is preference in everyday shopping. A brand seen as detached from the community, or as only performing an understanding of its culture, can compete at a disadvantage against local alternatives. In addition, the declining relevance of digital content reduces the effect of generic communication.",
        "Taken together, the study describes consumers who ask for concrete proof of local commitment: jobs and a genuine understanding of their culture. For global brands, the challenge is to demonstrate that commitment in every market where they operate."
      ]
    },
    cita: {
      original: "With our key customers and our employees, nothing replaces real one-to-one relationships.",
      traduccion_es: "Con nuestros clientes clave y con nuestros empleados, nada reemplaza las relaciones reales, de persona a persona.",
      autor_es: "Isabelle Minneci, directora adjunta de Recursos Humanos de L'Oréal, en Accenture Life Trends 2027",
      autor_en: "Isabelle Minneci, Deputy Chief Human Resources Officer, L'Oréal, in Accenture Life Trends 2027"
    },
    preguntas_es: [
      "¿Qué evidencia concreta de compromiso local (empleo, proveedores, presencia en la comunidad) puede mostrar la empresa en cada mercado?",
      "¿Cómo se verifica que la comunicación de la marca refleja la cultura de cada país y no solo la aparenta?",
      "¿Qué parte del presupuesto de comunicación sigue destinada a contenidos genéricos que el consumidor percibe como poco relevantes?"
    ],
    preguntas_en: [
      "What concrete evidence of local commitment (jobs, suppliers, presence in the community) can the company show in each market?",
      "How does the company verify that its brand communication reflects each country's culture rather than only performing it?",
      "What share of the communication budget is still allocated to generic content that consumers see as less relevant?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-11-mckinsey-hr-monitor",
    industria: null,
    tema: "ia_personas",
    subtema: "Rediseño de roles y habilidades",
    esEjemplo: false,
    publicado: "2026-11-30",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-06-08",
    anio: "2026",
    fuente: "McKinsey & Company",
    estudio_es: "HR Monitor 2026: un punto de inflexión para la función de personas",
    estudio_en: "HR Monitor 2026: A turning point for the people function",
    link: "https://www.mckinsey.com/~/media/mckinsey/business%20functions/people%20and%20organization/our%20insights/hr%20monitor%202026%20a%20turning%20point%20for%20the%20people%20function/hr-monitor-2026-a-turning-point-for-the-people-function_vf.pdf",
    region_es: "Europa (8 países), EE.UU. y China",
    region_en: "Europe (8 countries), the U.S. and China",
    hallazgo_es: "Solo 11% de las empresas proyecta su personal a tres años o más, según recursos humanos",
    hallazgo_en: "Only 11% of companies forecast workforce needs three or more years ahead, HR professionals report",
    dato_clave_es: "Si bien 62% de los profesionales de recursos humanos indica que su empresa planifica su personal en toda la organización, solo 11% dice que lo proyecta a tres años o más. Para las organizaciones, significa decidir sobre el talento sin un horizonte de mediano plazo, cuando hasta 30% de las horas de trabajo actuales podría automatizarse, según McKinsey.",
    dato_clave_en: "While 62% of HR professionals say their company conducts organization-wide workforce planning, only 11% say it forecasts needs three or more years ahead. For organizations, it means making talent decisions without a medium-term horizon, at a time when up to 30% of current work hours could be automated, according to McKinsey.",
    contexto_es: "Encuesta comparativa anual de McKinsey sobre tendencias del personal y de la función de recursos humanos. Encuestó a 1,303 profesionales de recursos humanos y 5,501 empleados de 10 países: Alemania, Bélgica, España, Francia, Italia, Países Bajos, Polonia y Reino Unido, con datos comparativos de Estados Unidos (141 profesionales de recursos humanos) y China. Trabajo de campo: enero de 2026. Publicación: 8 de junio de 2026. McKinsey advierte que las comparaciones con 2025 son orientativas, porque cambiaron los países incluidos.",
    contexto_en: "McKinsey's annual benchmark survey of workforce and HR trends. It surveyed 1,303 HR professionals and 5,501 employees in 10 countries: Belgium, France, Germany, Italy, the Netherlands, Poland, Spain and the United Kingdom, with comparative data from the United States (141 HR professionals) and China. Fieldwork: January 2026. Published: June 8, 2026. McKinsey notes that comparisons with 2025 are directional only, since country coverage changed.",
    puntos_es: [
      "**La planificación del personal mira al corto plazo.** 62% de los profesionales de recursos humanos indica que su empresa planifica su personal en toda la organización, pero solo 11% lo hace con un horizonte de tres años o más.",
      "**La brecha de habilidades se reduce, aunque persiste.** Según los profesionales de recursos humanos, 23% de los empleados carece de al menos parte de las habilidades que exige su puesto actual, nueve puntos porcentuales menos que el año anterior.",
      "**Las empresas ordenan sus habilidades.** 85% de las organizaciones tiene un catálogo de habilidades (un mapa de las capacidades que necesita), frente a 78% en 2025.",
      "**La formación y la retroalimentación no llegan a todos.** 24% de los empleados no participó en ninguna capacitación, y más de la mitad recibe retroalimentación sobre su desempeño una vez al año o nunca.",
      "**La remuneración es el principal motivo para cambiar de empleo.** 47% de los empleados menciona la remuneración y los beneficios como motivo para cambiar de trabajo, el primero de la lista; la estabilidad laboral es el tercero, con 36%.",
      "**Cubrir vacantes sigue siendo difícil.** Las empresas no logran cubrir 11.6% de sus vacantes, según sus responsables de recursos humanos (11% en 2025), y el tiempo mediano de contratación es de 70 días."
    ],
    puntos_en: [
      "**Workforce planning looks at the short term.** 62% of HR professionals say their company conducts organization-wide workforce planning, but only 11% do so with a horizon of three years or more.",
      "**The skills gap narrows but persists.** According to HR professionals, 23% of employees lack at least some of the skills their current role requires, nine percentage points less than the previous year.",
      "**Companies are organizing their skills.** 85% of organizations have a skills taxonomy (a map of the capabilities they need), up from 78% in 2025.",
      "**Training and feedback do not reach everyone.** 24% of employees took part in no training at all, and more than half receive feedback on their performance once a year or not at all.",
      "**Pay is the main reason to change jobs.** 47% of employees cite pay and benefits as a reason to change jobs, the top item on the list; job security ranks third, at 36%.",
      "**Filling vacancies remains difficult.** Companies are unable to fill 11.6% of their vacancies, according to their HR leaders (11% in 2025), and the median time to hire is 70 days."
    ],
    articulo_es: {
      bajada: "La función de personas se prepara para la IA con mejores herramientas, pero sin un horizonte de planificación que anticipe cómo cambiarán los puestos.",
      parrafos: [
        "La mayoría de las empresas planifica su personal, pero pocas lo hacen a mediano plazo. El HR Monitor 2026 de McKinsey encuestó en enero de 2026 a 1,303 profesionales de recursos humanos y 5,501 empleados de ocho países europeos, Estados Unidos y China. 62% de los profesionales de recursos humanos indica que su empresa planifica su personal en toda la organización, pero solo 11% proyecta sus necesidades a tres años o más.",
        "La evidencia muestra avances en las herramientas de la función. 85% de las organizaciones ya tiene un catálogo de habilidades, frente a 78% en 2025. Además, según los responsables de recursos humanos, la proporción de empleados a los que les falta parte de las habilidades de su puesto bajó nueve puntos, a 23%. Sin embargo, cubrir vacantes sigue siendo difícil: 11.6% de las vacantes queda sin cubrir y el tiempo mediano de contratación es de 70 días.",
        "El matiz aparece en la experiencia de los empleados. 24% no participó en ninguna capacitación y más de la mitad recibe retroalimentación sobre su desempeño una vez al año o nunca. Además, McKinsey observa que la función de personas sobrestima la participación en la formación y el valor que los empleados le dan al desarrollo. En cambio, subestima el peso de la relación con su jefe directo y sus compañeros.",
        "Para el negocio, lo que está en juego es anticipar el efecto de la IA en los puestos. McKinsey estima que hasta 30% de las horas de trabajo actuales en Europa y Estados Unidos podría automatizarse. Sin una planificación a varios años, las decisiones sobre qué puestos cambian, qué habilidades se desarrollan y a quién se contrata se toman sobre la marcha.",
        "El estudio describe una función de personas con mejores herramientas, pero con un horizonte corto. Para McKinsey, el desafío es que recursos humanos asuma un papel central en el diseño de la transformación, con la gestión del desempeño como motor del desarrollo de las personas."
      ]
    },
    articulo_en: {
      bajada: "The people function is preparing for AI with better tools, but without a planning horizon that anticipates how roles will change.",
      parrafos: [
        "Most companies plan their workforce, but few do so over the medium term. McKinsey's HR Monitor 2026 surveyed 1,303 HR professionals and 5,501 employees in eight European countries, the United States and China in January 2026. 62% of HR professionals say their company conducts organization-wide workforce planning, but only 11% forecast their needs three or more years ahead.",
        "The evidence shows progress in the function's tools. 85% of organizations already have a skills taxonomy, up from 78% in 2025. In addition, according to HR leaders, the share of employees lacking some of the skills their role requires fell nine points, to 23%. However, filling vacancies remains difficult: 11.6% of vacancies go unfilled and the median time to hire is 70 days.",
        "The nuance appears in employees' experience. 24% took part in no training at all and more than half receive feedback on their performance once a year or not at all. In addition, McKinsey observes that HR overestimates training participation and the importance employees assign to development. By contrast, it underestimates the weight of relationships with direct managers and colleagues.",
        "For the business, what is at stake is anticipating AI's effect on roles. McKinsey estimates that up to 30% of current work hours in Europe and the United States could be automated. Without multi-year planning, decisions about which roles change, which skills are developed and whom to hire are made on the fly.",
        "The study describes a people function with better tools but a short horizon. For McKinsey, the challenge is for HR to take a central role in designing the transformation, with performance management as a driver of people's development."
      ]
    },
    cita: {
      original: "Companies need to treat performance management as a core driver of employee development.",
      traduccion_es: "Las empresas deben tratar la gestión del desempeño como un motor central del desarrollo de sus empleados.",
      autor_es: "Informe HR Monitor 2026, McKinsey",
      autor_en: "HR Monitor 2026 report, McKinsey"
    },
    preguntas_es: [
      "¿Con qué horizonte planifica hoy la empresa sus necesidades de personal, y qué supuestos sobre la IA incluye esa planificación?",
      "¿Qué proporción de los empleados recibe retroalimentación sobre su desempeño más de una vez al año?",
      "¿Coincide lo que recursos humanos cree que valoran los empleados con lo que ellos mismos declaran?"
    ],
    preguntas_en: [
      "Over what horizon does the company plan its workforce needs today, and what assumptions about AI does that planning include?",
      "What share of employees receives feedback on their performance more than once a year?",
      "Does what HR believes employees value match what employees themselves report?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-12-gallup-agotamiento",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Liderazgo",
    esEjemplo: false,
    publicado: "2026-12-07",
    fecha: "2026-11-30",
    anio: "2026",
    fuente: "Gallup",
    estudio_es: "Más de 1 de cada 4 trabajadores en EE.UU. reporta agotamiento frecuente",
    estudio_en: "More Than 1 in 4 U.S. Workers Report Frequent Burnout",
    link: "https://www.gallup.com/workplace/716780/workers-report-frequent-burnout.aspx",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "29% de los trabajadores en EE.UU. se siente agotado por su trabajo muy a menudo o siempre",
    hallazgo_en: "29% of U.S. workers feel burned out at work very often or always",
    dato_clave_es: "29% de los trabajadores en EE.UU. reporta agotamiento laboral frecuente (burnout), es decir, se siente agotado por su trabajo muy a menudo o siempre, y 72% lo experimenta al menos a veces. Para las organizaciones, el dato pesa porque el agotamiento se asocia con más intención de dejar la empresa y menos responsabilidad frente al cliente, y depende más de cómo se gestiona a las personas que de las horas trabajadas.",
    dato_clave_en: "29% of U.S. workers report frequent burnout, meaning they feel burned out at work very often or always, and 72% experience it at least sometimes. For organizations, the figure matters because burnout is linked to a higher intention to leave and less responsibility toward customers, and it depends more on how people are managed than on hours worked.",
    contexto_es: "Análisis de Gallup basado en su medición trimestral de la fuerza laboral de Estados Unidos, a cargo de Ryan Pendell. Encuesta web a 21,648 adultos que trabajan en organizaciones de Estados Unidos, del Gallup Panel, una muestra probabilística ponderada según la población nacional; margen de error de ±0.9 puntos. Trabajo de campo: del 5 al 19 de agosto de 2026 (algunas comparaciones usan datos del primer y segundo trimestre de 2026). Publicación: 30 de noviembre de 2026.",
    contexto_en: "Gallup analysis based on its quarterly U.S. workforce measurement, by Ryan Pendell. Web survey of 21,648 adults working for U.S. organizations, drawn from the Gallup Panel, a probability-based sample weighted to the national population; margin of error of ±0.9 points. Fieldwork: August 5-19, 2026 (some comparisons use data from the first and second quarters of 2026). Published: November 30, 2026.",
    puntos_es: [
      "**El agotamiento frecuente alcanza a más de 1 de cada 4 trabajadores.** 29% se siente agotado por su trabajo muy a menudo o siempre, y 72% lo experimenta al menos a veces.",
      "**Los mandos medios son el rol más expuesto.** 32% de quienes se identifican como jefes de equipo reporta agotamiento frecuente, frente a 29% de quienes lideran a otros jefes y 27% de los colaboradores sin personal a cargo.",
      "**El agotamiento anticipa la rotación.** 74% de los empleados agotados busca activamente otro empleo o está atento a oportunidades, frente a 45% de quienes no reportan agotamiento frecuente.",
      "**Se resiente el desempeño del equipo.** Solo 34% de los empleados agotados califica el desempeño de su equipo como excepcional o sobresaliente, frente a 53% del resto; además, son 25% menos propensos a sentir una gran responsabilidad por la calidad que recibe el cliente.",
      "**El compromiso pesa más que las horas.** Según Gallup, el compromiso tiene una relación con el agotamiento 8.6 veces más fuerte que las horas trabajadas, y los empleados comprometidos son 67% menos propensos a reportarlo.",
      "**La retroalimentación frecuente marca la diferencia.** 15% de quienes recibieron una retroalimentación significativa en la última semana reporta agotamiento frecuente, frente a 32% de quienes no la recibieron."
    ],
    puntos_en: [
      "**Frequent burnout affects more than 1 in 4 workers.** 29% feel burned out at work very often or always, and 72% experience it at least sometimes.",
      "**Managers are the most exposed role.** 32% of those who identify as managers report frequent burnout, compared with 29% of those who lead other managers and 27% of individual contributors.",
      "**Burnout anticipates turnover.** 74% of burned-out employees are actively looking for another job or watching for opportunities, compared with 45% of those who do not report frequent burnout.",
      "**Team performance suffers.** Only 34% of burned-out employees rate their team's performance as exceptional or outstanding, compared with 53% of other employees; they are also 25% less likely to feel great responsibility for the quality customers receive.",
      "**Engagement matters more than hours.** According to Gallup, engagement has an 8.6 times stronger relationship to burnout than hours worked, and engaged employees are 67% less likely to report it.",
      "**Frequent feedback makes a difference.** 15% of those who received meaningful feedback in the past week report frequent burnout, compared with 32% of those who did not."
    ],
    articulo_es: {
      bajada: "El agotamiento laboral se mantiene alto y se concentra en los mandos medios, y su origen está más en la forma de gestionar a las personas que en la carga de horas.",
      parrafos: [
        "El agotamiento laboral es una experiencia extendida en Estados Unidos. Según el análisis de Gallup sobre su medición trimestral de la fuerza laboral, 29% de los trabajadores se siente agotado por su trabajo muy a menudo o siempre, y 72% lo experimenta al menos a veces. Gallup señala que la cifra se mantiene estable en los últimos años, mientras que el bienestar general de los empleados viene en descenso.",
        "El dato no se reparte de forma pareja entre los roles. 32% de los jefes de equipo reporta agotamiento frecuente, frente a 29% de quienes lideran a otros jefes y 27% de los colaboradores sin personal a cargo. Si bien la diferencia es de pocos puntos, ubica a los mandos medios, quienes traducen las decisiones en tareas para sus equipos, como el rol más expuesto.",
        "El agotamiento tiene un costo visible para el negocio. 74% de los empleados agotados busca otro empleo o está atento a oportunidades, frente a 45% del resto. Además, solo 34% de ellos califica el desempeño de su equipo como excepcional o sobresaliente, frente a 53% de los demás, y son 25% menos propensos a sentir una gran responsabilidad por la calidad que recibe el cliente.",
        "El matiz más relevante está en las causas. El modelo de Gallup explica 28% de las diferencias en el agotamiento, y dentro de esa parte el compromiso es el factor de mayor peso. Su relación con el agotamiento es 8.6 veces más fuerte que la de las horas trabajadas. A esto se suma la retroalimentación: 15% de quienes la recibieron en la última semana reporta agotamiento frecuente, frente a 32% de quienes no la recibieron.",
        "Para las organizaciones, el agotamiento deja de ser solo un tema de bienestar individual y pasa a ser un indicador de la calidad de la gestión. Gallup concluye que la forma en que se gestiona a las personas es un factor importante, y que mejorar las prácticas de los jefes es una de las vías más efectivas para reducirlo. Por ello, reducir la carga de horas no basta si no cambia la experiencia diaria del trabajo."
      ]
    },
    articulo_en: {
      bajada: "Burnout remains high and is concentrated among managers, and its origin lies more in how people are managed than in the number of hours worked.",
      parrafos: [
        "Burnout is a widespread experience in the United States. According to Gallup's analysis of its quarterly workforce measurement, 29% of workers feel burned out at work very often or always, and 72% experience it at least sometimes. Gallup notes that the figure has remained flat in recent years, while employees' overall wellbeing has been declining.",
        "The figure is not evenly distributed across roles. 32% of managers report frequent burnout, compared with 29% of those who lead other managers and 27% of individual contributors. While the gap is only a few points, it places managers, who translate decisions into tasks for their teams, as the most exposed role.",
        "Burnout has a visible business cost. 74% of burned-out employees are looking for another job or watching for opportunities, compared with 45% of other employees. In addition, only 34% of them rate their team's performance as exceptional or outstanding, compared with 53% of others, and they are 25% less likely to feel great responsibility for the quality customers receive.",
        "The most relevant nuance lies in the causes. Gallup's model explains 28% of the variation in burnout, and within that share engagement is the most influential factor. Its relationship to burnout is 8.6 times stronger than that of hours worked. Feedback adds to this: 15% of those who received it in the past week report frequent burnout, compared with 32% of those who did not.",
        "For organizations, burnout is no longer only an individual wellbeing issue; it becomes an indicator of management quality. Gallup concludes that how people are managed is an important factor, and that improving managers' practices is among the most effective ways to reduce it. For that reason, cutting hours is not enough if the day-to-day experience of work does not change."
      ]
    },
    cita: {
      original: "Workplace experiences are even more important to burnout than time spent working.",
      traduccion_es: "Las experiencias en el trabajo pesan todavía más en el agotamiento que el tiempo que se dedica a trabajar.",
      autor_es: "Ryan Pendell, Gallup (análisis sobre agotamiento laboral)",
      autor_en: "Ryan Pendell, Gallup (burnout analysis)"
    },
    preguntas_es: [
      "¿Qué carga de cambios y de decisiones recae hoy sobre los mandos medios, y qué apoyo reciben para sostenerla?",
      "¿Con qué frecuencia reciben los equipos una retroalimentación significativa sobre su trabajo, y cómo se mide?",
      "¿Qué indicadores permitirían detectar el agotamiento antes de que se traduzca en salidas o en una peor atención al cliente?"
    ],
    preguntas_en: [
      "What load of changes and decisions falls on managers today, and what support do they receive to sustain it?",
      "How often do teams receive meaningful feedback on their work, and how is it measured?",
      "Which indicators would make it possible to detect burnout before it turns into departures or poorer customer service?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-12-bcg-consumo-valor",
    industria: "consumo_masivo",
    tema: null,
    subtema: null,
    esEjemplo: false,
    publicado: "2026-12-07",
    archivo: true,
    fecha: "2026-08-26",
    anio: "2026",
    fuente: "BCG",
    estudio_es: "Cinco cambios en el comportamiento del consumidor que redefinen el crecimiento en 2026",
    estudio_en: "Five Consumer Behavior Shifts Reshaping Growth in 2026",
    link: "https://www.bcg.com/publications/2026/five-consumer-shifts-reshaping-growth",
    region_es: "Global (12 mercados, incluidos EE.UU. y Brasil)",
    region_en: "Global (12 markets, including the U.S. and Brazil)",
    hallazgo_es: "67% de los consumidores de 12 mercados no compraría un producto que no ofrezca un valor sólido",
    hallazgo_en: "67% of consumers in 12 markets would not buy a product that does not offer strong value",
    dato_clave_es: "67% de los consumidores no compraría un producto, aunque pueda pagarlo, si no percibe en él un valor sólido; sin embargo, solo 14% de las más de 1,000 marcas analizadas por BCG gana de forma consistente en valor. Para las empresas de consumo masivo, significa que el precio abre la puerta a la consideración, pero la decisión de compra depende de lo que la marca demuestra.",
    dato_clave_en: "67% of consumers would not buy a product, even if they could afford it, unless they see strong value in it; however, only 14% of the more than 1,000 brands BCG analyzed consistently win on value. For consumer goods companies, it means price opens the door to consideration, but the purchase decision depends on what the brand proves.",
    contexto_es: "Estudio del Center for Customer Insight de BCG. Encuesta a más de 13,000 consumidores de 12 mercados (Alemania, Brasil, China, Corea del Sur, Estados Unidos, Francia, India, Italia, Japón, Reino Unido, Suecia y Turquía), con muestras balanceadas por edad, ingresos, género y región; se complementa con más de 100 entrevistas en profundidad y con el análisis de más de 1,000 marcas de 13 categorías. El informe no indica las fechas del trabajo de campo. Publicación: 26 de agosto de 2026.",
    contexto_en: "Study by BCG's Center for Customer Insight. Survey of more than 13,000 consumers in 12 markets (Brazil, China, France, Germany, India, Italy, Japan, South Korea, Sweden, Turkey, the United Kingdom and the United States), with samples balanced by age, income, gender and region; complemented by more than 100 in-depth interviews and an analysis of more than 1,000 brands in 13 categories. The report does not state fieldwork dates. Published: August 26, 2026.",
    puntos_es: [
      "**El valor, no el precio, decide la compra.** 67% de los consumidores no compraría un producto, aunque pueda pagarlo, si no percibe en él un valor sólido.",
      "**Pocas marcas cumplen esa expectativa.** Solo 14% de las más de 1,000 marcas analizadas por BCG gana de forma consistente en valor.",
      "**La sobrecarga de información debilita la confianza.** 43% de los consumidores se siente mentalmente abrumado por la cantidad de información que recibe, y más de la mitad no confía plenamente en ninguna fuente de información.",
      "**La confianza en la IA avanza, pero con reservas.** 20% de los consumidores confía plenamente hoy en las herramientas de IA y otro 15% espera hacerlo hacia 2030; sin embargo, 60% limita la información personal o sensible que comparte con ellas.",
      "**La IA ya interviene más en la compra en los mercados en desarrollo.** 50% de los consumidores de esos mercados usa la IA en su proceso de compra, frente a 26% en los mercados desarrollados.",
      "**Se valora lo que simplifica el día a día.** 77% de los consumidores valora los productos y servicios que reducen las complicaciones de su vida diaria."
    ],
    puntos_en: [
      "**Value, not price, decides the purchase.** 67% of consumers would not buy a product, even if they could afford it, unless they see strong value in it.",
      "**Few brands meet that expectation.** Only 14% of the more than 1,000 brands BCG analyzed consistently win on value.",
      "**Information overload weakens trust.** 43% of consumers feel mentally overwhelmed by the volume of information they encounter, and more than half do not fully trust any source of information.",
      "**Trust in AI is growing, but with reservations.** 20% of consumers fully trust AI tools today and another 15% expect to do so by 2030; however, 60% limit the personal or sensitive information they share with them.",
      "**AI already plays a larger role in purchases in developing markets.** 50% of consumers in those markets use AI in their purchase journeys, compared with 26% in developed markets.",
      "**What simplifies daily life is valued.** 77% of consumers value products and services that reduce friction in their daily lives."
    ],
    articulo_es: {
      bajada: "El consumidor exige pruebas concretas de valor antes de comprar, mientras que pocas marcas logran demostrarlo de manera consistente.",
      parrafos: [
        "El estudio de BCG sobre cinco cambios en el comportamiento del consumidor identifica un criterio de compra más exigente. 67% de los consumidores de 12 mercados no compraría un producto, aunque pueda pagarlo, si no percibe en él un valor sólido. Según BCG, el precio determina si un producto entra en la consideración, pero el valor determina si finalmente se compra.",
        "La evidencia muestra una brecha entre esa exigencia y la oferta. Solo 14% de las más de 1,000 marcas analizadas gana de forma consistente en valor. A esto se suma que 77% de los consumidores valora los productos y servicios que reducen las complicaciones de su vida diaria, lo que amplía la definición de valor más allá del producto.",
        "El matiz está en la confianza. 43% de los consumidores se siente mentalmente abrumado por la cantidad de información que recibe, y más de la mitad no confía plenamente en ninguna fuente. En ese contexto, la IA gana terreno como fuente de recomendación: 20% de los consumidores confía plenamente hoy en estas herramientas y otro 15% espera hacerlo hacia 2030, si bien 60% limita la información personal que comparte con ellas.",
        "Para las empresas de consumo masivo, lo que está en juego es la credibilidad de la marca en un recorrido de compra que ya no controlan del todo. En los mercados en desarrollo, 50% de los consumidores usa la IA en su proceso de compra, frente a 26% en los desarrollados. Según BCG, las marcas que no revisan cómo las presentan estas herramientas pueden quedar fuera de la consideración antes de que el recorrido empiece.",
        "Leído en conjunto, el estudio describe a un consumidor que compra con más criterio y confía con más reservas. Para las marcas, la consecuencia es concreta: el valor ya no se comunica con el precio, sino que se demuestra con calidad, transparencia y una experiencia más simple."
      ]
    },
    articulo_en: {
      bajada: "Consumers demand concrete proof of value before buying, while few brands manage to demonstrate it consistently.",
      parrafos: [
        "BCG's study of five consumer behavior shifts identifies a more demanding purchase criterion. 67% of consumers in 12 markets would not buy a product, even if they could afford it, unless they see strong value in it. According to BCG, price determines whether a product enters consideration, but value determines whether it is ultimately bought.",
        "The evidence shows a gap between that expectation and what is on offer. Only 14% of the more than 1,000 brands analyzed consistently win on value. In addition, 77% of consumers value products and services that reduce friction in their daily lives, which broadens the definition of value beyond the product itself.",
        "The nuance lies in trust. 43% of consumers feel mentally overwhelmed by the volume of information they encounter, and more than half do not fully trust any source. In that context, AI is gaining ground as a source of recommendations: 20% of consumers fully trust these tools today and another 15% expect to do so by 2030, while 60% limit the personal information they share with them.",
        "For consumer goods companies, what is at stake is brand credibility in a purchase journey they no longer fully control. In developing markets, 50% of consumers use AI in their purchase journeys, compared with 26% in developed markets. According to BCG, brands that have not reviewed how these tools present them may be excluded from consideration before the journey even begins.",
        "Read as a whole, the study describes consumers who buy with more discernment and trust with more reservations. For brands, the consequence is concrete: value is no longer communicated through price but demonstrated through quality, transparency and a simpler experience."
      ]
    },
    cita: {
      original: "Price determines whether a product enters consumers’ consideration, but value determines whether consumers buy.",
      traduccion_es: "El precio determina si un producto entra en la consideración de los consumidores, pero el valor determina si lo compran.",
      autor_es: "Informe Five Consumer Behavior Shifts Reshaping Growth in 2026 (BCG)",
      autor_en: "Five Consumer Behavior Shifts Reshaping Growth in 2026 report (BCG)"
    },
    preguntas_es: [
      "¿Qué pruebas concretas de valor ofrece hoy cada marca del portafolio, más allá del precio?",
      "¿Cómo presentan las herramientas de IA a las marcas de la compañía, y quién es responsable de revisarlo?",
      "¿Qué parte de la experiencia de compra genera complicaciones que el consumidor ya no está dispuesto a aceptar?"
    ],
    preguntas_en: [
      "What concrete proof of value does each brand in the portfolio offer today, beyond price?",
      "How do AI tools present the company's brands, and who is responsible for reviewing it?",
      "Which parts of the purchase experience create friction that consumers are no longer willing to accept?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-12-kpmg-trabajadores-ia",
    industria: null,
    tema: "ia_personas",
    subtema: "IA y trabajo",
    esEjemplo: false,
    publicado: "2026-12-14",
    fecha: "2026-12-01",
    anio: "2026",
    fuente: "KPMG",
    estudio_es: "Encuesta al trabajador estadounidense 2026",
    estudio_en: "2026 American Worker Survey",
    link: "https://kpmg.com/kpmg-us/content/dam/kpmg/corporate-communications/pdf/2026/AmericanWorkerSurvey.pdf",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "72% de los empleados de grandes empresas de EE.UU. quiere más formación en IA en los próximos dos años",
    hallazgo_en: "72% of employees at large U.S. companies want more AI training within the next two years",
    dato_clave_es: "72% de los más de 2,100 empleados de grandes empresas de EE.UU. encuestados por KPMG quiere formación adicional en IA en los próximos dos años. Sin embargo, la proporción que dice que su jefe le comunica cómo usar la IA cayó 13.3 puntos frente a 2025. Para las organizaciones, el dato muestra que la demanda de aprendizaje de los trabajadores avanza más rápido que el acompañamiento de los mandos medios.",
    dato_clave_en: "72% of the more than 2,100 employees of large U.S. companies surveyed by KPMG want additional AI training within the next two years. However, the share who say their manager communicates how to use AI fell 13.3 points from 2025. For organizations, the figure shows that workers' demand for learning is moving faster than the support they receive from managers.",
    contexto_es: "Encuesta de KPMG en Estados Unidos a más de 2,100 empleados de empresas de 5,000 empleados o más (47% trabaja en organizaciones de más de 100,000 empleados), de sectores como tecnología, medios y telecomunicaciones (24%), consumo masivo y retail (19%), manufactura industrial (14%), servicios financieros (11%) y salud (10%); 95% trabaja a tiempo completo. Los resultados se comparan con la edición de 2025. El informe no indica las fechas del trabajo de campo ni el día de publicación: la fecha corresponde al anuncio de KPMG del 1 de diciembre de 2026.",
    contexto_en: "KPMG survey in the United States of more than 2,100 employees of companies with 5,000 or more employees (47% work at organizations with more than 100,000 employees), in sectors such as technology, media and telecom (24%), consumer and retail (19%), industrial manufacturing (14%), financial services (11%) and health care (10%); 95% work full time. Results are compared with the 2025 edition. The report does not state the fieldwork dates or the publication day: the date is that of KPMG's announcement on December 1, 2026.",
    puntos_es: [
      "**Los trabajadores piden más formación.** 72% quiere formación adicional en IA en los próximos dos años, y 68% se siente preparado para adaptarse a esta tecnología.",
      "**El acompañamiento de los jefes retrocede.** La proporción de trabajadores que dice que su jefe le comunica cómo usar la IA cayó 13.3 puntos frente a 2025, y la que dice que su jefe lo ayuda a adaptarse a la IA cayó en la misma medida.",
      "**La IA se asocia menos con nuevas oportunidades.** La proporción de trabajadores que cree que la automatización crea nuevas oportunidades de carrera cayó 15.1 puntos frente a 2025.",
      "**La retención queda expuesta.** 42% de los trabajadores consideró dejar su puesto este año y, de ellos, 62.3% busca empleo activamente.",
      "**Los mandos medios se sienten responsables de su equipo.** 79.9% de los encuestados con personal a cargo se siente responsable del bienestar de su equipo.",
      "**En servicios financieros cae la confianza en la IA.** 64% de los trabajadores del sector dice que la IA mejora su eficiencia, frente a 80.9% en 2025, y 61% cree que abrirá nuevas oportunidades de carrera, frente a 75.2%."
    ],
    puntos_en: [
      "**Workers are asking for more training.** 72% want additional AI training within the next two years, and 68% feel prepared to adapt to the technology.",
      "**Managers' support is declining.** The share of workers who say their manager communicates how to use AI fell 13.3 points from 2025, and the share who say their manager helps them adapt to AI fell by the same amount.",
      "**AI is less associated with new opportunities.** The share of workers who believe automation creates new career opportunities fell 15.1 points from 2025.",
      "**Retention is exposed.** 42% of workers considered leaving their role this year and, of those, 62.3% are actively looking for a job.",
      "**Managers feel responsible for their teams.** 79.9% of respondents who manage people feel responsible for their team's wellbeing.",
      "**Confidence in AI is falling in financial services.** 64% of the sector's workers say AI improves their efficiency, compared with 80.9% in 2025, and 61% believe it will create new career opportunities, compared with 75.2%."
    ],
    articulo_es: {
      bajada: "Los trabajadores piden más formación en IA, mientras que el acompañamiento de sus jefes y la confianza en las oportunidades de carrera retroceden.",
      parrafos: [
        "La Encuesta al trabajador estadounidense 2026 de KPMG, realizada a más de 2,100 empleados de grandes empresas de Estados Unidos, muestra una fuerza laboral dispuesta a trabajar con IA. 68% se siente preparado para adaptarse a esta tecnología y 72% quiere formación adicional en los próximos dos años. Es decir, la demanda de aprendizaje parte de los propios trabajadores.",
        "Sin embargo, el apoyo para convertir esa disposición en un uso efectivo se debilitó. La proporción de trabajadores que dice que su jefe le comunica cómo usar la IA cayó 13.3 puntos frente a 2025, y la que dice que su jefe lo ayuda a adaptarse cayó en la misma medida. KPMG lo resume en uno de sus hallazgos: entregar herramientas de IA no basta para cambiar la forma de trabajar.",
        "El matiz está en las expectativas de carrera. La proporción de trabajadores que cree que la automatización crea nuevas oportunidades de carrera cayó 15.1 puntos en un año. En servicios financieros el retroceso es más visible: 64% de los trabajadores del sector dice que la IA mejora su eficiencia, frente a 80.9% en 2025, y 61% cree que abrirá nuevas oportunidades, frente a 75.2%.",
        "Para el negocio, lo que está en juego es la retención y la capacidad de los mandos medios. 42% de los trabajadores consideró dejar su puesto este año y, de ellos, 62.3% busca empleo activamente. A su vez, 79.9% de los encuestados con personal a cargo se siente responsable del bienestar de su equipo, una exigencia que se suma a la de guiar la adopción de la IA.",
        "En conjunto, el estudio indica que la adopción de la IA ya no depende solo del acceso a la tecnología, sino del acompañamiento que reciben las personas. Por ello, el desafío para las organizaciones es que los jefes cuenten con el tiempo, la información y el respaldo necesarios para explicar a sus equipos cómo cambia su trabajo."
      ]
    },
    articulo_en: {
      bajada: "Workers are asking for more AI training, while their managers' support and their confidence in career opportunities are declining.",
      parrafos: [
        "KPMG's 2026 American Worker Survey, conducted among more than 2,100 employees of large U.S. companies, shows a workforce willing to work with AI. 68% feel prepared to adapt to the technology and 72% want additional training within the next two years. In other words, the demand for learning comes from workers themselves.",
        "However, the support needed to turn that willingness into effective use has weakened. The share of workers who say their manager communicates how to use AI fell 13.3 points from 2025, and the share who say their manager helps them adapt fell by the same amount. KPMG sums it up in one of its findings: providing AI tools is not enough to change how people work.",
        "The nuance lies in career expectations. The share of workers who believe automation creates new career opportunities fell 15.1 points in one year. The decline is more visible in financial services: 64% of the sector's workers say AI improves their efficiency, compared with 80.9% in 2025, and 61% believe it will create new opportunities, compared with 75.2%.",
        "For the business, what is at stake is retention and managers' capacity. 42% of workers considered leaving their role this year and, of those, 62.3% are actively looking for a job. At the same time, 79.9% of respondents who manage people feel responsible for their team's wellbeing, a demand that adds to the task of guiding AI adoption.",
        "Taken together, the study indicates that AI adoption no longer depends only on access to the technology, but on the support people receive. The challenge for organizations is therefore to give managers the time, information and backing they need to explain to their teams how their work is changing."
      ]
    },
    cita: {
      original: "Providing AI tools alone is not driving behavioral change",
      traduccion_es: "Entregar herramientas de IA, por sí solo, no está generando un cambio en la forma de trabajar.",
      autor_es: "Informe 2026 American Worker Survey (KPMG)",
      autor_en: "2026 American Worker Survey report (KPMG)"
    },
    preguntas_es: [
      "¿Qué información y qué apoyo reciben los mandos medios para explicar a sus equipos cómo usar la IA en su trabajo?",
      "¿Cómo responde la organización a la demanda de formación en IA que plantean los trabajadores para los próximos dos años?",
      "¿Qué caminos de carrera se pueden mostrar a los equipos cuyo trabajo cambia con la IA?"
    ],
    preguntas_en: [
      "What information and support do managers receive to explain to their teams how to use AI in their work?",
      "How is the organization responding to workers' demand for AI training over the next two years?",
      "What career paths can be shown to teams whose work is changing with AI?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-12-bcg-banca-clientes-ia",
    industria: "servicios_financieros",
    tema: null,
    subtema: null,
    esEjemplo: false,
    publicado: "2026-12-14",
    fecha: "2026-12-03",
    anio: "2026",
    fuente: "BCG",
    estudio_es: "Cómo ganar al cliente bancario que decide con IA (Informe de banca minorista 2026)",
    estudio_en: "Winning the AI-First Banking Customer (Retail Banking Report 2026)",
    link: "https://web-assets.bcg.com/83/2b/840191e44841b326208e4b1b8391/2026-retail-banking-report-nov-2026-web.pdf",
    region_es: "Global (9 mercados, incluidos EE.UU., Canadá y Brasil)",
    region_en: "Global (9 markets, including the U.S., Canada and Brazil)",
    hallazgo_es: "24% de los clientes de EE.UU. que usó IA para decidir sobre sus finanzas cambió de banco principal",
    hallazgo_en: "24% of U.S. customers who used AI for a financial decision switched their primary bank",
    dato_clave_es: "En EE.UU., 24% de los clientes que usó IA generativa para tomar una decisión financiera cambió de banco principal en el último año, frente a 6% del resto de los clientes. Para las entidades de servicios financieros, el dato indica que los clientes que deciden con IA, a los que BCG ubica entre los más valiosos, son también de los más dispuestos a cambiar de entidad.",
    dato_clave_en: "In the U.S., 24% of customers who used generative AI to make a financial decision switched their primary bank in the past year, compared with 6% of other customers. For financial services firms, the figure indicates that customers who decide with AI, whom BCG places among the most valuable, are also among the most willing to switch providers.",
    contexto_es: "Informe global de banca minorista 2026 de BCG. Se basa en la encuesta BCG REBEX a consumidores, con muestras representativas a nivel nacional en nueve mercados: Estados Unidos (2,424 personas), Francia (1,723), Brasil (1,565), Reino Unido (1,532), Singapur (1,230), Portugal (1,029), Canadá (774), Tailandia (482) y Bélgica (460). El informe suma otras encuestas de BCG a consumidores y a entidades financieras. Trabajo de campo: agosto a noviembre de 2026. Publicación: 3 de diciembre de 2026.",
    contexto_en: "BCG's Global Retail Banking Report 2026. It is based on the BCG REBEX consumer survey, with nationally representative samples in nine markets: the United States (2,424 people), France (1,723), Brazil (1,565), the United Kingdom (1,532), Singapore (1,230), Portugal (1,029), Canada (774), Thailand (482) and Belgium (460). The report adds other BCG surveys of consumers and financial institutions. Fieldwork: August to November 2026. Published: December 3, 2026.",
    puntos_es: [
      "**La IA ya interviene en las decisiones financieras.** 30% de los clientes bancarios de EE.UU. usó IA generativa para tomar una decisión financiera; en los nueve mercados la proporción va de 19% en Bélgica a 59% en Brasil.",
      "**Quienes deciden con IA cambian más de banco.** En EE.UU., 24% de los clientes que usó IA para una decisión financiera cambió de banco principal en el último año, frente a 6% del resto de los clientes.",
      "**La IA pesa en la elección final.** En otra encuesta de BCG en seis países europeos, 23% de los usuarios de IA dice que la IA cambió su elección final de banco o aseguradora.",
      "**El propio banco conserva una ventaja de confianza.** En EE.UU., 63% de los clientes se siente cómodo con que su banco le recomiende productos de forma proactiva, frente a 41% que consideraría un producto recomendado por una herramienta de IA de uso general.",
      "**Una parte de los clientes pone límites.** Entre 38% y 48% de los clientes de Bélgica, Canadá, Francia, Portugal, Reino Unido y EE.UU. no quiere ninguna intervención de la IA en su dinero, frente a entre 16% y 17% en Brasil, Singapur y Tailandia.",
      "**Otra parte está abierta a probar.** Además de quienes ya la usan, entre 22% y 31% de los encuestados de cada mercado dice estar dispuesto a probar la IA como apoyo para manejar su dinero."
    ],
    puntos_en: [
      "**AI is already part of financial decisions.** 30% of U.S. banking customers have used generative AI to make a financial decision; across the nine markets the share ranges from 19% in Belgium to 59% in Brazil.",
      "**Those who decide with AI switch banks more often.** In the U.S., 24% of customers who used AI for a financial decision switched their primary bank in the past year, compared with 6% of other customers.",
      "**AI influences the final choice.** In another BCG survey in six European countries, 23% of AI users say AI changed their final choice of bank or insurer.",
      "**Customers' own bank keeps a trust advantage.** In the U.S., 63% of customers are comfortable with their bank proactively recommending products, compared with 41% who would consider a product recommended by a general-purpose AI tool.",
      "**Some customers set limits.** Between 38% and 48% of customers in Belgium, Canada, France, Portugal, the UK and the U.S. want no AI involvement at all with their money, compared with 16% to 17% in Brazil, Singapore and Thailand.",
      "**Others are open to trying it.** Beyond current users, between 22% and 31% of respondents in each market say they are open to trying AI as a partner for managing their money."
    ],
    articulo_es: {
      bajada: "Los clientes que usan IA para decidir sobre sus finanzas están entre los más valiosos y los más dispuestos a cambiar de entidad, lo que obliga a revisar cómo se construye la relación con ellos.",
      parrafos: [
        "El Informe de banca minorista 2026 de BCG muestra que la IA generativa ya forma parte de las decisiones financieras de los consumidores. En Estados Unidos, 30% de los clientes bancarios la usó para tomar una decisión financiera, y en los nueve mercados de la encuesta la proporción va de 19% en Bélgica a 59% en Brasil. A esto se suma que entre 22% y 31% de los encuestados de cada mercado está dispuesto a probarla.",
        "Este uso se asocia con una menor permanencia de los clientes. En Estados Unidos, 24% de quienes usaron IA para una decisión financiera cambió de banco principal en el último año, frente a 6% del resto. En otra encuesta de BCG en seis países europeos, 23% de los usuarios de IA dice que la IA cambió su elección final de banco o aseguradora. BCG describe a estos clientes como de los más valiosos y, a la vez, de los más dispuestos a irse.",
        "El matiz está en la confianza. En Estados Unidos, 63% de los clientes se siente cómodo con que su propio banco le recomiende productos, frente a 41% que consideraría un producto sugerido por una herramienta de IA de uso general. Al mismo tiempo, entre 38% y 48% de los clientes de seis mercados, incluidos Estados Unidos y Canadá, no quiere ninguna intervención de la IA en su dinero, mientras que en Brasil, Singapur y Tailandia esa proporción baja a entre 16% y 17%.",
        "Para las entidades de servicios financieros, lo que está en juego es la relación con sus clientes más rentables. Según el informe, la ventaja del banco está en la relación y en el conocimiento que ya tiene de cada cliente. Sin embargo, BCG advierte que una herramienta nueva no basta: los asesores y el personal de operaciones necesitan tiempo, formación y autoridad para trabajar de otra manera.",
        "En conjunto, el estudio indica que la IA cambia la forma en que los clientes eligen a su entidad y eleva la exigencia sobre quienes los atienden. El desafío para las organizaciones es preparar a sus equipos para acompañar a clientes que llegan informados por la IA, sin perder la confianza que hoy los distingue."
      ]
    },
    articulo_en: {
      bajada: "Customers who use AI to make financial decisions are among the most valuable and the most willing to switch providers, which calls for rethinking how the relationship with them is built.",
      parrafos: [
        "BCG's Retail Banking Report 2026 shows that generative AI is already part of consumers' financial decisions. In the United States, 30% of banking customers have used it to make a financial decision, and across the nine markets in the survey the share ranges from 19% in Belgium to 59% in Brazil. In addition, between 22% and 31% of respondents in each market are open to trying it.",
        "This use is linked to lower customer retention. In the United States, 24% of those who used AI for a financial decision switched their primary bank in the past year, compared with 6% of other customers. In another BCG survey in six European countries, 23% of AI users say AI changed their final choice of bank or insurer. BCG describes these customers as among the most valuable and, at the same time, the most willing to leave.",
        "The nuance lies in trust. In the United States, 63% of customers are comfortable with their own bank recommending products, compared with 41% who would consider a product suggested by a general-purpose AI tool. At the same time, between 38% and 48% of customers in six markets, including the U.S. and Canada, want no AI involvement at all with their money, while in Brazil, Singapore and Thailand that share falls to between 16% and 17%.",
        "For financial services firms, what is at stake is the relationship with their most profitable customers. According to the report, the bank's advantage lies in the relationship and in what it already knows about each customer. However, BCG notes that a new tool is not enough: advisors and operations staff need time, training and authority to work differently.",
        "Taken together, the study indicates that AI is changing how customers choose their provider and raising the bar for the people who serve them. The challenge for organizations is to prepare their teams to support customers who arrive informed by AI, without losing the trust that sets them apart today."
      ]
    },
    cita: {
      original: "Customers who use AI for money matters are among a bank's most valuable and most mobile customers.",
      traduccion_es: "Los clientes que usan IA para sus asuntos de dinero están entre los más valiosos de un banco y entre los más dispuestos a cambiarse.",
      autor_es: "Informe de banca minorista 2026 de BCG",
      autor_en: "BCG Retail Banking Report 2026"
    },
    preguntas_es: [
      "¿Qué sabe la organización sobre los clientes que ya usan IA para tomar decisiones financieras, y cuánto valen para el negocio?",
      "¿Cómo aprovecha la entidad la confianza que sus clientes tienen hoy en sus recomendaciones frente a las de herramientas de IA de uso general?",
      "¿Qué tiempo, formación y autoridad tienen los asesores para atender a clientes que llegan informados por la IA?"
    ],
    preguntas_en: [
      "What does the organization know about customers who already use AI to make financial decisions, and how much are they worth to the business?",
      "How does the firm build on the trust customers place today in its recommendations compared with those of general-purpose AI tools?",
      "What time, training and authority do advisors have to serve customers who arrive informed by AI?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-12-ey-trabajo-ia",
    industria: null,
    tema: "ia_personas",
    subtema: "Rediseño de roles y habilidades",
    esEjemplo: false,
    publicado: "2026-12-14",
    fecha: "2026-12-09",
    anio: "2026",
    fuente: "EY",
    estudio_es: "Work Reimagined 2026: rediseñar el trabajo para obtener el valor de la IA",
    estudio_en: "Work Reimagined 2026: Reshaping work to achieve AI value",
    link: "https://www.ey.com/en_gl/insights/workforce/work-reimagined-survey",
    region_es: "Global (más de 70 países)",
    region_en: "Global (more than 70 countries)",
    hallazgo_es: "Solo 35% de los empleados ha visto rediseñar su trabajo junto con la IA",
    hallazgo_en: "Only 35% of employees have seen their work redesigned alongside AI",
    dato_clave_es: "Si bien 95% de los 21,500 empleados encuestados por EY ya usa IA en su trabajo, solo 35% ha visto rediseñar junto con la tecnología sus flujos de trabajo, es decir, la secuencia de tareas y responsabilidades. Para las organizaciones, esta brecha indica que el valor de la IA depende menos del acceso a las herramientas que de la forma en que se reorganiza el trabajo.",
    dato_clave_en: "While 95% of the 21,500 employees surveyed by EY already use AI at work, only 35% have seen their workflows, that is, the sequence of tasks and responsibilities, redesigned alongside the technology. For organizations, this gap indicates that the value of AI depends less on access to tools than on how work is reorganized.",
    contexto_es: "Estudio Work Reimagined 2026 de EY, elaborado por su práctica de consultoría de personas. Encuesta a 21,500 empleados de tiempo completo de 19 sectores y más de 70 países (50% colaboradores sin personal a cargo, 30% mandos medios y 20% líderes de negocio), complementada con entrevistas a líderes en octubre y noviembre de 2026. El informe no detalla los países. Trabajo de campo: agosto y septiembre de 2026. Publicación: 9 de diciembre de 2026.",
    contexto_en: "EY's Work Reimagined 2026 study, prepared by its people consulting practice. Survey of 21,500 full-time employees in 19 sectors and more than 70 countries (50% individual contributors, 30% middle managers and 20% business leaders), complemented by interviews with leaders in October and November 2026. The report does not list the countries. Fieldwork: August and September 2026. Published: December 9, 2026.",
    puntos_es: [
      "**El uso de la IA ya es generalizado.** 95% de los empleados usa IA en su trabajo, frente a 88% en 2025, y el uso diario pasó de 23% en 2024 a 68% en 2026.",
      "**El rediseño del trabajo va detrás del uso.** Solo 35% de los empleados ha visto rediseñar sus flujos de trabajo junto con la IA, mientras que 63% considera que ese rediseño es necesario para obtener todo su valor.",
      "**El apoyo de la organización marca el resultado.** Los empleados con más confianza en la IA (el 18% que recibe más apoyo de su organización) son 8 veces más propensos a reportar un alto desempeño de su organización que los más cautelosos (el 19% con menos apoyo).",
      "**El apoyo de los jefes y la seguridad para probar acompañan a los mejores resultados.** Los empleados con más confianza en la IA dedicaron una mediana de 83 horas a formarse en IA en el último año, frente a 5 horas de los más cautelosos. Además, son más de 10 veces más propensos a recibir un alto apoyo de sus jefes para desarrollar esas habilidades y 2.6 veces más propensos a sentir que es seguro asumir riesgos en su trabajo.",
      "**El tiempo para aprender es escaso.** 68% de los empleados reconoce la importancia de seguir formándose en IA, pero solo la mitad dice tener tiempo suficiente para desarrollar sus habilidades.",
      "**Los agentes de IA cambian la forma de aprender.** 54% de los empleados teme que delegar tareas en agentes de IA (sistemas que ejecutan tareas por sí solos) limite su oportunidad de aprender en el trabajo."
    ],
    puntos_en: [
      "**AI use is now widespread.** 95% of employees use AI at work, up from 88% in 2025, and daily use rose from 23% in 2024 to 68% in 2026.",
      "**Work redesign lags behind use.** Only 35% of employees have seen their workflows redesigned alongside AI, while 63% believe that redesign is needed to get its full value.",
      "**Organizational support shapes results.** The most AI-confident employees (the 18% who receive the most support from their organization) are 8 times more likely to report high organizational performance than the most AI-cautious (the 19% with the least support).",
      "**Managers' support and safety to experiment go hand in hand with better results.** AI-confident employees spent a median of 83 hours on AI training in the past year, compared with 5 hours for AI-cautious employees. They are also more than 10 times more likely to receive high support from their managers to build those skills and 2.6 times more likely to feel it is safe to take risks at work.",
      "**Time to learn is scarce.** 68% of employees recognize the importance of continued AI training, but only half say they have enough time to develop their skills.",
      "**AI agents change how people learn.** 54% of employees worry that handing tasks to AI agents (systems that carry out tasks on their own) will limit their chance to learn on the job."
    ],
    articulo_es: {
      bajada: "Casi todos los empleados ya usan IA, pero pocas organizaciones rediseñan el trabajo para obtener su valor.",
      parrafos: [
        "El estudio Work Reimagined 2026 de EY muestra que la IA ya forma parte del trabajo diario. 95% de los 21,500 empleados encuestados en más de 70 países la usa, frente a 88% en 2025, y el uso diario pasó de 23% en 2024 a 68% en 2026. Sin embargo, esta adopción no viene acompañada de un cambio en la forma de trabajar.",
        "Solo 35% de los empleados ha visto rediseñar sus flujos de trabajo junto con la IA, mientras que 63% considera que ese rediseño es necesario para obtener todo su valor. Es decir, la brecha no está en el acceso a la tecnología, sino en cómo se reorganizan las tareas y las responsabilidades alrededor de ella.",
        "El estudio identifica qué distingue a quienes obtienen más de la IA. EY compara a los empleados con más confianza en la IA, el 18% que recibe más apoyo de su organización, con los más cautelosos, el 19% con menos apoyo. Los primeros son 8 veces más propensos a reportar un alto desempeño de su organización y dedicaron una mediana de 83 horas a formarse en IA, frente a 5 horas de los segundos. Además, tienen más de 10 veces más probabilidad de recibir un alto apoyo de sus jefes y 2.6 veces más de sentir que es seguro asumir riesgos.",
        "El matiz está en el tiempo y en el aprendizaje. 68% de los empleados reconoce la importancia de seguir formándose en IA, pero solo la mitad dice tener tiempo suficiente para hacerlo. A esto se suma que 54% teme que delegar tareas en agentes de IA, sistemas que ejecutan tareas por sí solos, limite su oportunidad de aprender en el trabajo.",
        "Para las organizaciones, lo que está en juego es el retorno de su inversión en IA. El informe plantea que la IA transformará el trabajo por diseño o por omisión, y los datos indican que el apoyo de los jefes, el tiempo para aprender y la seguridad para probar se asocian con los mejores resultados. Por ello, el desafío es pasar de entregar herramientas a rediseñar cómo se trabaja con ellas."
      ]
    },
    articulo_en: {
      bajada: "Almost all employees already use AI, but few organizations are redesigning work to capture its value.",
      parrafos: [
        "EY's Work Reimagined 2026 study shows that AI is already part of daily work. 95% of the 21,500 employees surveyed in more than 70 countries use it, up from 88% in 2025, and daily use rose from 23% in 2024 to 68% in 2026. However, this adoption has not been matched by a change in how people work.",
        "Only 35% of employees have seen their workflows redesigned alongside AI, while 63% believe that redesign is needed to get its full value. In other words, the gap is not in access to the technology, but in how tasks and responsibilities are reorganized around it.",
        "The study identifies what sets apart those who get the most out of AI. EY compares the most AI-confident employees, the 18% who receive the most support from their organization, with the most AI-cautious, the 19% with the least support. The former are 8 times more likely to report high organizational performance and spent a median of 83 hours on AI training, compared with 5 hours for the latter. They are also more than 10 times more likely to receive high support from their managers and 2.6 times more likely to feel it is safe to take risks.",
        "The nuance lies in time and learning. 68% of employees recognize the importance of continued AI training, but only half say they have enough time to do it. In addition, 54% worry that handing tasks to AI agents, systems that carry out tasks on their own, will limit their chance to learn on the job.",
        "For organizations, what is at stake is the return on their AI investment. The report argues that AI will reshape work either by design or by default, and the data indicate that managers' support, time to learn and safety to experiment are linked to the best results. The challenge, therefore, is to move from handing out tools to redesigning how work gets done with them."
      ]
    },
    cita: {
      original: "People don't learn in isolation. They learn within systems.",
      traduccion_es: "Las personas no aprenden de forma aislada. Aprenden dentro de sistemas.",
      autor_es: "Tiffany McDowell, socia de Consultoría de Personas, Ernst & Young LLP",
      autor_en: "Tiffany McDowell, Principal, People Consulting, Ernst & Young LLP"
    },
    preguntas_es: [
      "¿Qué procesos de la organización se rediseñaron junto con la IA y cuáles solo incorporaron herramientas nuevas?",
      "¿Qué tiempo y qué apoyo de sus jefes tienen los equipos para desarrollar habilidades en IA?",
      "¿Cómo se prepara a los equipos para supervisar el trabajo de los agentes de IA sin perder oportunidades de aprendizaje?"
    ],
    preguntas_en: [
      "Which of the organization's processes were redesigned alongside AI, and which only added new tools?",
      "What time and what support from their managers do teams have to build AI skills?",
      "How are teams being prepared to oversee the work of AI agents without losing learning opportunities?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-12-mckinsey-atencion-cliente-ia",
    industria: null,
    tema: "ia_personas",
    subtema: "Rediseño de roles y habilidades",
    esEjemplo: false,
    publicado: "2026-12-21",
    fecha: "2026-12-14",
    anio: "2026",
    fuente: "McKinsey & Company",
    estudio_es: "Atención al cliente 2027: las organizaciones líderes se adelantan en el valor de los agentes de IA",
    estudio_en: "State of Customer Care 2027: Leaders pull ahead in race to agentic value",
    link: "https://www.mckinsey.com/capabilities/operations/our-insights/state-of-customer-care-2027-leaders-pull-ahead-in-race-to-agentic-value",
    region_es: "15 países (52% de Norteamérica, 26% de Europa y 16% de Asia-Pacífico)",
    region_en: "15 countries (52% North America, 26% Europe and 16% Asia-Pacific)",
    hallazgo_es: "64% de los ejecutivos de atención al cliente prevé que su personal de primera línea se reduzca",
    hallazgo_en: "64% of customer care executives expect their frontline workforce to shrink",
    dato_clave_es: "64% de los ejecutivos de atención al cliente encuestados por McKinsey prevé que su personal de primera línea se reduzca en los próximos tres a cinco años, pero solo 1 de cada 5 describe a su equipo como muy o totalmente preparado para una atención apoyada en la IA. Para las organizaciones, la brecha indica que se planifica un equipo más pequeño antes de preparar a las personas que seguirán atendiendo a los clientes.",
    dato_clave_en: "64% of the 485 customer care executives surveyed by McKinsey expect their frontline workforce to shrink over the next three to five years, but only 1 in 5 describe their workforce as very or fully prepared for AI-enabled care. For organizations, the gap shows that a smaller team is being planned before the people who will keep serving customers are prepared.",
    contexto_es: "Encuesta de McKinsey & Company a 485 ejecutivos de atención al cliente de siete industrias, entre ellas servicios financieros (bancos y aseguradoras), consumo masivo, salud, tecnología, telecomunicaciones y viajes, en 15 países: 52% de Norteamérica, 26% de Europa y 16% de Asia-Pacífico. El estudio compara a las organizaciones líderes (el 10% con la atención al cliente más madura) con las rezagadas (el 30% menos avanzado). Autores: Attila Bognár, Becca Kleinstein, Eric Buesing y Maximilian Haug. Trabajo de campo: julio y agosto de 2026. Publicación: 14 de diciembre de 2026.",
    contexto_en: "McKinsey & Company survey of 485 customer care executives in seven industries, including financial services (banking and insurance), consumer goods, healthcare, technology, telecommunications and travel, across 15 countries: 52% North America, 26% Europe and 16% Asia-Pacific. The study compares leading organizations (the 10% with the most mature customer care) with laggards (the least advanced 30%). Authors: Attila Bognár, Becca Kleinstein, Eric Buesing and Maximilian Haug. Fieldwork: July and August 2026. Published: December 14, 2026.",
    puntos_es: [
      "**Se proyecta una primera línea más pequeña.** 64% de los ejecutivos de atención al cliente prevé que su personal de primera línea se reduzca en los próximos tres a cinco años.",
      "**La preparación de los equipos no acompaña ese cambio.** Solo 1 de cada 5 ejecutivos describe a su equipo como muy o totalmente preparado para una atención apoyada en la IA, y solo 15% cuenta con una estrategia de talento alineada con las nuevas capacidades.",
      "**El valor de la IA se frena por costos y por adopción.** Cuando la IA no genera el valor esperado, 45% de los ejecutivos lo atribuye a costos operativos mayores a lo previsto y 34%, a una adopción del personal más lenta o a dificultades del cambio organizacional.",
      "**Los clientes todavía prefieren a una persona.** 57% de los ejecutivos señala que sus clientes prefieren ser atendidos por una persona, y 51% que no confían en que la IA resuelva su problema.",
      "**Las organizaciones líderes escalan la IA.** 86% de los encuestados de organizaciones líderes reporta usar la IA a escala, es decir, en toda la operación y más allá de los pilotos, frente a 3% en las rezagadas.",
      "**Y también invierten en sus jefes.** 76% de las organizaciones líderes reentrena a sus jefaturas de primera línea y, en promedio, reorientó un tercio de su presupuesto de formación a herramientas de apoyo, desarrollo de habilidades y acompañamiento."
    ],
    puntos_en: [
      "**A smaller frontline is expected.** 64% of customer care executives expect their frontline workforce to shrink over the next three to five years.",
      "**Workforce readiness is not keeping pace.** Only 1 in 5 executives describe their workforce as very or fully prepared for AI-enabled care, and only 15% have a talent strategy aligned with the new capabilities.",
      "**Costs and adoption hold back AI value.** When AI does not deliver the expected value, 45% of executives attribute it to higher-than-expected operating costs and 34% to slower workforce adoption or organizational change.",
      "**Customers still prefer a person.** 57% of executives say their customers prefer to interact with a person, and 51% say customers do not trust AI to resolve their issue.",
      "**Leading organizations scale AI.** 86% of respondents at leading organizations report using AI at scale, meaning across the operation and beyond pilots, compared with 3% at laggards.",
      "**They also invest in their managers.** 76% of leading organizations are reskilling their frontline managers, and on average they have shifted one-third of their training budgets toward agent-assist tools, upskilling and enablement."
    ],
    articulo_es: {
      bajada: "Las áreas de atención al cliente planifican equipos de primera línea más pequeños con la IA, mientras que la preparación de las personas y la estrategia de talento avanzan más lento.",
      parrafos: [
        "El estudio State of Customer Care 2027 de McKinsey muestra que la IA ya redefine el tamaño de los equipos de atención al cliente. 64% de los 485 ejecutivos encuestados prevé que su personal de primera línea se reduzca en los próximos tres a cinco años. Sin embargo, solo 1 de cada 5 describe a su equipo como muy o totalmente preparado para una atención apoyada en la IA.",
        "La brecha también aparece en la estrategia de talento. Solo 15% de los encuestados cuenta con una estrategia alineada con las capacidades que exigirá el nuevo modelo. Entre ellas, interpretar y cuestionar las recomendaciones de la IA, aplicar criterio y empatía, y liderar equipos que combinan personas y agentes de IA (sistemas que ejecutan tareas por sí solos). Además, 34% atribuye que el valor de la IA no se concrete a una adopción del personal más lenta de lo previsto o a dificultades del cambio organizacional.",
        "El matiz está en los clientes. 57% de los ejecutivos señala que sus clientes prefieren ser atendidos por una persona y 51% que no confían en que la IA resuelva su problema. Es decir, la reducción de personal que se proyecta convive con una preferencia de los clientes por la atención humana.",
        "Las organizaciones más avanzadas muestran otro camino. 86% de los encuestados de organizaciones líderes reporta usar la IA a escala, más allá de los pilotos, frente a 3% en las rezagadas. Además, invierten en las personas: 76% reentrena a sus jefaturas de primera línea y, en promedio, reorientó un tercio de su presupuesto de formación a herramientas de apoyo, desarrollo de habilidades y acompañamiento.",
        "Para las organizaciones, el estudio plantea que reducir la primera línea no basta para capturar el valor de la IA. Según McKinsey, prepararse para este cambio exige repensar los roles de primera línea y de supervisión. Las empresas líderes invierten en las trayectorias de su personal antes de que la automatización llegue a escala. Por ello, la estrategia de talento pasa a ser parte del caso de negocio y no un paso posterior."
      ]
    },
    articulo_en: {
      bajada: "Customer care functions are planning smaller frontline teams with AI, while people's readiness and talent strategy are moving more slowly.",
      parrafos: [
        "McKinsey's State of Customer Care 2027 shows that AI is already redefining the size of customer care teams. 64% of the 485 executives surveyed expect their frontline workforce to shrink over the next three to five years. However, only 1 in 5 describe their workforce as very or fully prepared for AI-enabled care.",
        "The gap also shows up in talent strategy. Only 15% of respondents have a strategy aligned with the capabilities the new model will require. These include interpreting and challenging AI recommendations, applying judgment and empathy, and leading teams that combine people and AI agents (systems that carry out tasks on their own). In addition, 34% attribute unrealized AI value to slower-than-expected workforce adoption or organizational change.",
        "The nuance lies with customers. 57% of executives say their customers prefer to interact with a person, and 51% say customers do not trust AI to resolve their issue. In other words, the expected reduction in staff coexists with customers' preference for human service.",
        "The most advanced organizations show a different path. 86% of respondents at leading organizations report using AI at scale, beyond pilots, compared with 3% at laggards. These organizations also invest in people: 76% are reskilling their frontline managers and, on average, they have shifted one-third of their training budgets toward agent-assist tools, upskilling and enablement.",
        "For organizations, the study suggests that shrinking the frontline is not enough to capture the value of AI. According to McKinsey, preparing for this shift requires rethinking frontline and supervisory roles, and leading organizations invest in their people's career paths before automation reaches scale. As a result, talent strategy becomes part of the business case rather than a later step."
      ]
    },
    cita: {
      original: "Preparing for this shift requires organizations to fundamentally rethink both frontline and managerial roles.",
      traduccion_es: "Prepararse para este cambio exige que las organizaciones repiensen a fondo tanto los roles de primera línea como los de supervisión.",
      autor_es: "Informe State of Customer Care 2027, McKinsey & Company",
      autor_en: "State of Customer Care 2027 report, McKinsey & Company"
    },
    preguntas_es: [
      "¿Qué tareas de la atención al cliente asumirá la IA y cuáles seguirán a cargo de las personas en los próximos tres años?",
      "¿Qué capacidades necesitarán los equipos de primera línea y sus jefes, y cómo se medirá su preparación?",
      "¿Cómo se explicará a los equipos de atención al cliente qué cambia en su rol antes de modificar su tamaño?"
    ],
    preguntas_en: [
      "Which customer care tasks will AI take on, and which will remain with people over the next three years?",
      "What capabilities will frontline teams and their managers need, and how will their readiness be measured?",
      "How will customer care teams be told what changes in their role before their size is adjusted?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-12-gallup-jefes-comunicacion",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Comunicación interna",
    esEjemplo: false,
    publicado: "2026-12-21",
    fecha: "2026-12-20",
    anio: "2026",
    fuente: "Gallup",
    estudio_es: "Los jefes comunican menos de lo que creen",
    estudio_en: "Managers Communicate Less Than They Think",
    link: "https://www.gallup.com/workplace/717773/communicate-less-think.aspx",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "44% de los jefes de equipo afirma comunicar con claridad las prioridades; solo 26% de los empleados lo percibe en su jefe",
    hallazgo_en: "44% of managers say they clearly communicate priorities; only 26% of employees say the same of their manager",
    dato_clave_es: "44% de los jefes de equipo en EE.UU. está totalmente de acuerdo en que comunica con claridad las prioridades de la empresa, frente a 26% de los empleados que lo dice de su propio jefe. Para las organizaciones, la brecha muestra que comunicar una prioridad no garantiza que el equipo la entienda, y que los jefes tienden a evaluar su gestión mejor de lo que la perciben sus equipos.",
    dato_clave_en: "44% of U.S. managers strongly agree that they clearly communicate company priorities, compared with 26% of employees who say so about their own manager. For organizations, the gap shows that communicating a priority does not ensure the team understands it, and that managers tend to rate their management more favorably than their teams perceive it.",
    contexto_es: "Análisis de Gallup basado en su medición trimestral de la fuerza laboral de Estados Unidos, a cargo de Megan Evans y Ryan Pendell, con análisis de Sangeeta Agrawal. Encuesta web a 21,648 adultos que trabajan en Estados Unidos, del Gallup Panel, una muestra probabilística ponderada según la población nacional; margen de error de ±0.9 puntos. Las respuestas de los jefes no se emparejan con las de sus propios equipos. Trabajo de campo: del 5 al 19 de agosto de 2026. Publicación: 20 de diciembre de 2026.",
    contexto_en: "Gallup analysis based on its quarterly U.S. workforce measurement, by Megan Evans and Ryan Pendell, with analysis by Sangeeta Agrawal. Web survey of 21,648 adults working in the United States, drawn from the Gallup Panel, a probability-based sample weighted to the national population; margin of error of ±0.9 points. Managers' answers are not matched with those of their own teams. Fieldwork: August 5-19, 2026. Published: December 20, 2026.",
    puntos_es: [
      "**Los jefes se ven más efectivos de lo que los ven sus equipos.** En las cinco prácticas que mide Gallup, los jefes de equipo se dan una calificación más alta que la que reciben de los empleados; por ejemplo, 41% afirma ayudar a su equipo a fijar prioridades, frente a 19% de los empleados que lo reconoce en su jefe.",
      "**Las prioridades de la empresa no llegan con la misma claridad.** 44% de los jefes de equipo está totalmente de acuerdo en que comunica con claridad las prioridades de la empresa, frente a 26% de los empleados.",
      "**La cercanía también se percibe distinto.** 54% de los jefes afirma que su equipo puede acercarse a ellos con cualquier pregunta, frente a 41% de los empleados; además, 47% dice conocer los proyectos de su equipo, frente a 37% de los empleados que lo percibe en su jefe.",
      "**La comunicación del liderazgo se valora menos en los roles con menos personal a cargo.** 27% de quienes lideran a otros jefes considera que el liderazgo de su organización comunica de manera efectiva, frente a 14% de los jefes de equipo y 15% de los colaboradores sin personal a cargo.",
      "**La confianza sigue el mismo patrón.** 36% de quienes lideran a otros jefes confía en el liderazgo de su organización, frente a 18% de los jefes de equipo y 19% de los colaboradores sin personal a cargo.",
      "**Menos empleados saben qué se espera de ellos.** 46% de los empleados en EE.UU. sabe qué se espera de él en el trabajo, frente a 61% en enero de 2015."
    ],
    puntos_en: [
      "**Managers see themselves as more effective than their teams do.** Across the five practices Gallup measures, managers rate themselves more favorably than employees rate their managers; for example, 41% say they help their team set priorities, compared with 19% of employees who say so about their manager.",
      "**Company priorities do not arrive with the same clarity.** 44% of managers strongly agree that they clearly communicate company priorities, compared with 26% of employees.",
      "**Approachability is also perceived differently.** 54% of managers say their team can approach them with any question, compared with 41% of employees; in addition, 47% say they know their team's projects, compared with 37% of employees who say so about their manager.",
      "**Leadership communication is rated lower in roles with fewer people reporting to them.** 27% of those who lead other managers consider their organization's leadership to communicate effectively, compared with 14% of managers and 15% of individual contributors.",
      "**Trust follows the same pattern.** 36% of those who lead other managers trust their organization's leadership, compared with 18% of managers and 19% of individual contributors.",
      "**Fewer employees know what is expected of them.** 46% of U.S. employees know what is expected of them at work, compared with 61% in January 2015."
    ],
    articulo_es: {
      bajada: "Los jefes de equipo y quienes los lideran califican su comunicación mejor de lo que la perciben sus equipos, también cuando se trata de las prioridades de la empresa.",
      parrafos: [
        "Comunicar una prioridad no garantiza que el equipo la entienda. El análisis de Gallup sobre 21,648 trabajadores de Estados Unidos muestra que 44% de los jefes de equipo está totalmente de acuerdo en que comunica con claridad las prioridades de la empresa, mientras que solo 26% de los empleados lo dice de su propio jefe.",
        "La brecha se repite en las cinco prácticas que mide el estudio. 41% de los jefes afirma ayudar a su equipo a fijar prioridades, frente a 19% de los empleados. Además, 54% de los jefes dice que su equipo puede acercarse con cualquier pregunta, frente a 41% de los empleados. Incluso en la rendición de cuentas, la práctica con la menor diferencia, la proporción es de 37% de los jefes frente a 31% de los empleados.",
        "El matiz es que la brecha no se limita a los jefes de equipo. 27% de quienes lideran a otros jefes considera que el liderazgo de su organización comunica de manera efectiva, frente a 14% de los jefes de equipo y 15% de los colaboradores sin personal a cargo. Lo mismo ocurre con las prioridades: 31% de este grupo afirma que la alta dirección las define con claridad, frente a 18% de los jefes de equipo y 19% de los colaboradores.",
        "Para el negocio, otro indicador apunta en la misma dirección: menos personas saben qué se espera de ellas. Hoy 46% de los empleados en Estados Unidos lo sabe, frente a 61% en enero de 2015. A esto se suma la confianza, que sigue el mismo patrón: 36% de quienes lideran a otros jefes confía en el liderazgo de su organización, frente a 18% de los jefes de equipo y 19% de los colaboradores.",
        "Gallup advierte que los líderes y los jefes pueden asumir que sus equipos entienden las prioridades solo porque ya las comunicaron. Por ello, medir cómo se reciben los mensajes, y no solo si se enviaron, pasa a ser parte de la gestión del liderazgo."
      ]
    },
    articulo_en: {
      bajada: "Managers and those who lead them rate their communication more highly than their teams do, including when it comes to company priorities.",
      parrafos: [
        "Communicating a priority does not ensure the team understands it. Gallup's analysis of 21,648 U.S. workers shows that 44% of managers strongly agree that they clearly communicate company priorities, while only 26% of employees say so about their own manager.",
        "The gap repeats across the five practices the study measures. 41% of managers say they help their team set priorities, compared with 19% of employees. Additionally, 54% of managers say their team can approach them with any question, compared with 41% of employees. Even in accountability, the practice with the smallest difference, the figures are 37% of managers versus 31% of employees.",
        "The nuance is that the gap is not limited to managers. 27% of those who lead other managers consider their organization's leadership to communicate effectively, compared with 14% of managers and 15% of individual contributors. The same happens with priorities: 31% of those who lead other managers say senior leaders set them clearly, compared with 18% of managers and 19% of individual contributors.",
        "For the business, another indicator points the same way: fewer people know what is expected of them. Today 46% of U.S. employees do, compared with 61% in January 2015. Trust follows the same pattern: 36% of those who lead other managers trust their organization's leadership, compared with 18% of managers and 19% of individual contributors.",
        "Gallup warns that leaders and managers may assume their teams understand priorities simply because they have communicated them. As a result, measuring how messages are received, and not only whether they were sent, becomes part of the work of leadership."
      ]
    },
    cita: {
      original: "Leaders and managers may assume employees understand priorities simply because they have communicated them.",
      traduccion_es: "Los líderes y los jefes pueden asumir que los empleados entienden las prioridades solo porque ya las comunicaron.",
      autor_es: "Megan Evans y Ryan Pendell, Gallup (análisis sobre la comunicación de los jefes)",
      autor_en: "Megan Evans and Ryan Pendell, Gallup (analysis of managers' communication)"
    },
    preguntas_es: [
      "¿Cómo se verifica que las prioridades de la empresa llegan con claridad a cada equipo, y no solo que fueron comunicadas?",
      "¿Qué información y qué espacios necesitan los jefes de equipo para traducir las prioridades en tareas concretas?",
      "¿Qué indicadores permitirían comparar cómo evalúan los jefes su comunicación con cómo la perciben sus equipos?"
    ],
    preguntas_en: [
      "How is it verified that company priorities reach each team clearly, and not only that they were communicated?",
      "What information and forums do managers need to translate priorities into concrete tasks?",
      "Which indicators would make it possible to compare how managers rate their communication with how their teams perceive it?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-12-gallup-despidos-decisiones",
    industria: null,
    tema: "gestion_cambio",
    subtema: "Gestión del cambio",
    esEjemplo: false,
    publicado: "2026-12-21",
    fecha: "2026-12-15",
    anio: "2026",
    fuente: "Gallup",
    estudio_es: "Los recortes del empleador, más que el mercado laboral, explican la preocupación por los despidos",
    estudio_en: "Employer Cuts, More Than Job Market, Shape Layoff Concerns",
    link: "https://www.gallup.com/workplace/717686/employer-cuts-job-market-shape-layoff-concerns.aspx",
    region_es: "Estados Unidos",
    region_en: "United States",
    hallazgo_es: "Entre quienes perciben un mal mercado laboral, 62% de los que ven recortes en su empresa teme un despido",
    hallazgo_en: "Among workers who see a tough job market, 62% of those seeing cuts at their employer fear a layoff",
    dato_clave_es: "Entre los trabajadores de EE.UU. que ven un mal momento para conseguir un buen empleo, 62% de quienes dicen que su empresa está reduciendo personal teme ser despedido en los próximos 12 meses, frente a 25% de quienes trabajan en una empresa que mantiene su número de empleados y 20% en una que lo amplía. Para las organizaciones, el dato indica que la preocupación de los equipos responde sobre todo a lo que ven dentro de su propia empresa, y no solo al mercado laboral.",
    dato_clave_en: "Among U.S. workers who see a bad time to find a quality job, 62% of those who say their employer is reducing its workforce are concerned about being laid off in the next 12 months, compared with 25% of those at an employer that is maintaining its headcount and 20% at one that is expanding. For organizations, the figure shows that teams' concern responds mainly to what they see inside their own company, not only to the job market.",
    contexto_es: "Análisis de Gallup basado en su medición trimestral de la fuerza laboral de Estados Unidos, a cargo de Sabrina Yu y Sarah Elizabeth Hogenboom-Jones. Encuesta web a 21,648 adultos que trabajan en Estados Unidos, del Gallup Panel, una muestra probabilística ponderada según la población nacional; margen de error de ±0.9 puntos. Trabajo de campo: del 5 al 19 de agosto de 2026; las tendencias comparan mediciones trimestrales desde el primer trimestre de 2025. Publicación: 15 de diciembre de 2026.",
    contexto_en: "Gallup analysis based on its quarterly U.S. workforce measurement, by Sabrina Yu and Sarah Elizabeth Hogenboom-Jones. Web survey of 21,648 adults working in the United States, drawn from the Gallup Panel, a probability-based sample weighted to the national population; margin of error of ±0.9 points. Fieldwork: August 5-19, 2026; trends compare quarterly measurements since the first quarter of 2025. Published: December 15, 2026.",
    puntos_es: [
      "**El mercado laboral se percibe más difícil.** 70% de los trabajadores considera que es un mal momento para conseguir un buen empleo, frente a 61% en el primer trimestre de 2025.",
      "**El temor a un despido no crece al mismo ritmo.** 27% de los trabajadores teme ser despedido en los próximos 12 meses, una proporción que se mantuvo entre 27% y 30% durante todo el período.",
      "**Lo que pesa es lo que ocurre dentro de la empresa.** Entre quienes ven un mal mercado laboral, 62% de los que dicen que su empresa reduce personal teme un despido, frente a 25% donde la empresa mantiene su número de empleados y 20% donde lo amplía.",
      "**Los recortes se perciben menos que hace un año.** 17% de los trabajadores dice que su empresa está reduciendo personal, frente a un máximo de 23% en el tercer trimestre de 2025.",
      "**Sentirse seguro no equivale a querer quedarse.** 51% de quienes ven un mal mercado y no temen un despido busca otro empleo o está atento a oportunidades, frente a 36% de quienes ven un buen mercado y tampoco temen un despido."
    ],
    puntos_en: [
      "**The job market is perceived as tougher.** 70% of workers say it is a bad time to find a quality job, compared with 61% in the first quarter of 2025.",
      "**Fear of layoffs is not rising at the same pace.** 27% of workers are concerned about being laid off in the next 12 months, a share that stayed between 27% and 30% throughout the period.",
      "**What weighs most is what happens inside the company.** Among those who see a bad job market, 62% of those who say their employer is reducing its workforce fear a layoff, compared with 25% where the employer is maintaining its headcount and 20% where it is expanding.",
      "**Cuts are perceived less than a year ago.** 17% of workers say their employer is reducing its workforce, down from a peak of 23% in the third quarter of 2025.",
      "**Feeling secure is not the same as wanting to stay.** 51% of those who see a bad market and are not worried about layoffs are looking for another job or watching for opportunities, compared with 36% of those who see a good market and are not worried either."
    ],
    articulo_es: {
      bajada: "La preocupación de los trabajadores por un despido depende más de las decisiones de su propia empresa que del mercado laboral, lo que pone en primer plano cómo se comunican esas decisiones.",
      parrafos: [
        "La percepción del mercado laboral en Estados Unidos empeoró, pero el temor a un despido no creció al mismo ritmo. Según el análisis de Gallup, 70% de los trabajadores considera que es un mal momento para conseguir un buen empleo, frente a 61% en el primer trimestre de 2025. Sin embargo, la proporción que teme ser despedido en los próximos 12 meses se mantuvo entre 27% y 30%.",
        "La diferencia aparece dentro de cada organización. Entre quienes ven un mal mercado laboral, 62% de los que dicen que su empresa reduce personal teme un despido. La proporción baja a 25% cuando la empresa mantiene su número de empleados y a 20% cuando lo amplía. Gallup concluye que la preocupación de las personas está muy ligada a lo que ven en su propia organización.",
        "El matiz es que sentirse seguro en el empleo no equivale a querer quedarse. 51% de quienes ven un mal mercado y no temen un despido busca otro empleo o está atento a oportunidades, frente a 36% de quienes ven un buen mercado y tampoco lo temen. Por ello, Gallup señala que el compromiso, el agotamiento y el bienestar son medidas importantes, más allá de la rotación.",
        "Para las organizaciones que atraviesan reestructuraciones, el dato tiene una lectura directa: cada decisión sobre el número de empleados se convierte en un mensaje para todo el personal. Gallup subraya que una comunicación clara y precisa sobre esas decisiones es importante, dado que el temor de los equipos responde a lo que ocurre en su propia empresa.",
        "En conjunto, el estudio muestra que la estabilidad percibida se juega dentro de la empresa: si bien el mercado laboral marca el contexto, el temor de los equipos se asocia sobre todo con lo que ven en su propia organización."
      ]
    },
    articulo_en: {
      bajada: "Employees' concern about their jobs depends more on their own employer's decisions than on the job market, which puts how those decisions are communicated front and center.",
      parrafos: [
        "Perceptions of the U.S. job market have worsened, but fear of layoffs has not grown at the same pace. According to Gallup's analysis, 70% of workers say it is a bad time to find a quality job, compared with 61% in the first quarter of 2025. However, the share concerned about being laid off in the next 12 months stayed between 27% and 30%.",
        "The difference shows up inside each organization. Among those who see a bad job market, 62% of those who say their employer is reducing its workforce fear a layoff. The share falls to 25% when the employer is maintaining its headcount and to 20% when it is expanding. Gallup concludes that people's concern is closely tied to what they see in their own organization.",
        "The nuance is that feeling secure in one's job is not the same as wanting to stay. 51% of those who see a bad market and are not worried about layoffs are looking for another job or watching for opportunities, compared with 36% of those who see a good market and are not worried either. For that reason, Gallup notes that engagement, burnout and thriving are important measures beyond turnover.",
        "For organizations going through restructuring, the finding has a direct reading: every decision about headcount becomes a message to all staff. Gallup stresses that clear, accurate communication about those decisions is important, since teams' concern responds to what happens in their own company.",
        "Taken together, the study shows that perceived stability is shaped inside the company: while the job market sets the context, teams' concern is tied mainly to what they see in their own organization."
      ]
    },
    cita: {
      original: "Clear, accurate communication about workforce decisions is important.",
      traduccion_es: "Una comunicación clara y precisa sobre las decisiones que afectan al personal es importante.",
      autor_es: "Sabrina Yu y Sarah Elizabeth Hogenboom-Jones, Gallup (análisis sobre la preocupación por los despidos)",
      autor_en: "Sabrina Yu and Sarah Elizabeth Hogenboom-Jones, Gallup (analysis of layoff concerns)"
    },
    preguntas_es: [
      "¿Cómo se comunican hoy las decisiones sobre el número de empleados, y qué información reciben los equipos que no se ven afectados?",
      "¿Qué indicadores, además de la rotación, permiten saber si las personas se quedan por compromiso o por falta de alternativas?",
      "¿Qué rol tienen los jefes de equipo en explicar las reestructuraciones a sus equipos, y con qué información cuentan para hacerlo?"
    ],
    preguntas_en: [
      "How are headcount decisions communicated today, and what information do unaffected teams receive?",
      "Which indicators, beyond turnover, show whether people stay out of commitment or for lack of alternatives?",
      "What role do managers play in explaining restructuring to their teams, and what information do they have to do it?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-12-kornferry-sucesion-ceo",
    industria: null,
    tema: "liderazgo_cultura",
    subtema: "Liderazgo",
    esEjemplo: false,
    publicado: "2026-12-21",
    archivo: true, // estudio de archivo: no lleva "Nuevo" ni encabeza la portada
    fecha: "2026-07-20",
    anio: "2026",
    fuente: "Korn Ferry",
    estudio_es: "Encuesta de CEO y directorios 2026: ¿listos o no?",
    estudio_en: "Korn Ferry CEO & Board Survey 2026: Ready or Not",
    link: "https://www.kornferry.com/insights/featured-topics/leadership-articles/ceo-and-board-survey",
    region_es: "Estados Unidos (60%), Reino Unido (20%) y otros países de EMEA (20%)",
    region_en: "United States (60%), United Kingdom (20%) and other EMEA countries (20%)",
    hallazgo_es: "Solo 10% de los directorios afirma que el CEO que asume por primera vez ya cuenta con su plena confianza",
    hallazgo_en: "Only 10% of boards say their first-time CEO already has their full trust",
    dato_clave_es: "Si bien 83% de los directorios confía en la capacidad de liderazgo del CEO que asume el cargo por primera vez, solo 10% afirma que ya está plenamente conectado con el directorio y cuenta con su confianza. Para las organizaciones, la brecha muestra que una sucesión no termina con el nombramiento: la relación entre el directorio y el nuevo CEO todavía está por construirse.",
    dato_clave_en: "While 83% of boards are confident in their first-time CEO's ability to lead, only 10% say this leader is already fully connected to and trusted by the board. For organizations, the gap shows that a succession does not end with the appointment: the relationship between the board and the new CEO is still to be built.",
    contexto_es: "Segundo estudio anual de Korn Ferry sobre riesgos de directorios y CEO. Encuesta a 250 miembros de directorios y CEO, incluidos CEO que asumieron el cargo por primera vez, de siete industrias: 60% de Estados Unidos, 20% del Reino Unido y 20% de EMEA, en organizaciones de 1,000 a más de 20,000 empleados. Trabajo de campo: abril de 2026. Publicación: 20 de julio de 2026.",
    contexto_en: "Korn Ferry's second annual study on board and CEO risk. Survey of 250 board directors and chief executives, including first-time CEOs, in seven industries: 60% in the United States, 20% in the United Kingdom and 20% in EMEA, at organizations with 1,000 to more than 20,000 employees. Fieldwork: April 2026. Published: July 20, 2026.",
    puntos_es: [
      "**La confianza en la capacidad no equivale a una relación consolidada.** 83% de los directorios confía en la capacidad de liderazgo de su nuevo CEO, pero solo 10% dice que ya está plenamente conectado con el directorio y cuenta con su confianza.",
      "**Pocos directorios consideran sólida la preparación del nuevo CEO.** En promedio, solo 15% de los directorios considera que hizo un trabajo muy sólido al preparar al CEO que asumió el cargo por primera vez.",
      "**Los directorios revisan sus decisiones con autocrítica.** 50% de los directorios afirma que fue demasiado conservador en su último nombramiento de CEO, y 69% reconoce que no reunió suficiente retroalimentación de 360 grados, es decir, la opinión de superiores, pares y equipos.",
      "**La sucesión se concibe como un proceso, pero se revisa poco.** 60% de los directorios dice que la planificación de la sucesión funciona mejor como un proceso continuo, pero solo 17% revisa sus planes cada trimestre.",
      "**Los nuevos CEO confían más en su preparación que sus directorios.** 49% de los CEO que asumen por primera vez confía en manejar los riesgos de la IA y la tecnología, frente a 30% de los miembros de directorio. En los desafíos futuros de talento y habilidades, la confianza es de 50% entre los CEO y de 38% entre los directorios."
    ],
    puntos_en: [
      "**Confidence in ability is not the same as an established relationship.** 83% of boards are confident in their first-time CEO's ability to lead, but only 10% say the CEO is already fully connected to and trusted by the board.",
      "**Few boards rate their preparation of new CEOs as strong.** On average, only 15% of boards believe they did a very strong job preparing their first-time CEO.",
      "**Boards look back on their decisions self-critically.** 50% of boards say they played it too safe in their most recent CEO appointment, and 69% say they failed to gather enough 360-degree feedback, that is, input from superiors, peers and teams.",
      "**Succession is seen as a process, but reviewed infrequently.** 60% of boards say succession planning works best as an ongoing process, but only 17% review succession plans quarterly.",
      "**CEOs feel more prepared than their boards.** 49% of first-time CEOs are confident managing AI and technology risks, compared with 30% of board members. On future talent and skills challenges, confidence stands at 50% among CEOs and 38% among boards."
    ],
    articulo_es: {
      bajada: "Los directorios confían en la capacidad de los nuevos CEO, pero la preparación y la relación de confianza que exige una sucesión todavía no están a la altura.",
      parrafos: [
        "La sucesión del CEO es una de las decisiones de mayor riesgo para un directorio, y la encuesta 2026 de Korn Ferry muestra que muchas transiciones comienzan sin una base sólida. Si bien 83% de los directorios confía en la capacidad de liderazgo del CEO que asume el cargo por primera vez, solo 10% afirma que ese CEO ya está plenamente conectado con el directorio y cuenta con su confianza.",
        "A esa brecha se suma la preparación. En promedio, solo 15% de los directorios considera que hizo un trabajo muy sólido al preparar a su nuevo CEO. Además, 50% afirma que fue demasiado conservador en su último nombramiento y 69% reconoce que no reunió suficiente retroalimentación de 360 grados, es decir, la opinión de superiores, pares y equipos sobre el candidato.",
        "El matiz está en cómo cada parte percibe la preparación. 49% de los CEO que asumen por primera vez confía en manejar los riesgos de la IA y la tecnología, frente a 30% de los miembros de directorio. En los desafíos futuros de talento y habilidades, la confianza es de 50% entre los CEO encuestados y de 38% entre los directorios.",
        "Para las organizaciones, el riesgo es que el nuevo CEO tome el mando sin una relación de confianza consolidada con su directorio. Korn Ferry señala que es cada vez más frecuente que los nuevos CEO asuman en medio de un cambio organizacional importante. Si bien 60% de los directorios ve la sucesión como un proceso continuo, solo 17% revisa sus planes cada trimestre.",
        "Leído en conjunto, el estudio plantea que una sucesión exitosa depende tanto de la elección como del acompañamiento de la transición. Para Korn Ferry, el directorio necesita conocer a la persona, y no solo su experiencia."
      ]
    },
    articulo_en: {
      bajada: "Boards are confident in new CEOs' ability, but the preparation and the relationship of trust that a succession requires are not yet where they need to be.",
      parrafos: [
        "CEO succession is one of a board's highest-risk decisions, and Korn Ferry's 2026 survey shows that many transitions start without a solid foundation. While 83% of boards are confident in their first-time CEO's ability to lead, only 10% say that CEO is already fully connected to and trusted by the board.",
        "Preparation adds to that gap. On average, only 15% of boards believe they did a very strong job preparing their new CEO. In addition, 50% say they played it too safe in their most recent appointment, and 69% say they failed to gather enough 360-degree feedback, that is, input on the candidate from superiors, peers and teams.",
        "The nuance lies in how each side perceives preparedness. 49% of first-time CEOs are confident managing AI and technology risks, compared with 30% of board members. On future talent and skills challenges, confidence stands at 50% among the CEOs surveyed and 38% among boards.",
        "For organizations, the risk is that a new CEO takes charge without an established relationship of trust with the board. Korn Ferry notes that it is increasingly common for new CEOs to take the helm in the middle of major organizational change. While 60% of boards see succession as an ongoing process, only 17% review their plans quarterly.",
        "Taken together, the study suggests that a successful succession depends as much on supporting the transition as on the choice itself. For Korn Ferry, the board needs to know the person, not just the experience."
      ]
    },
    cita: {
      original: "Boards need to know the person, not just the experience.",
      traduccion_es: "Los directorios necesitan conocer a la persona, no solo su experiencia.",
      autor_es: "Tierney Remick, vicepresidenta y colíder de Board & CEO Services, Korn Ferry",
      autor_en: "Tierney Remick, Vice Chairman and Co-Leader, Board & CEO Services, Korn Ferry"
    },
    preguntas_es: [
      "¿Cómo se prepara hoy al próximo CEO, y quién acompaña su transición durante el primer año?",
      "¿Con qué frecuencia revisa el directorio los planes de sucesión, y qué información usa para hacerlo?",
      "¿Cómo se construye la relación de confianza entre el directorio y un nuevo CEO que asume en medio de una transformación?"
    ],
    preguntas_en: [
      "How is the next CEO being prepared today, and who supports their transition during the first year?",
      "How often does the board review succession plans, and what information does it use to do so?",
      "How is the relationship of trust between the board and a new CEO built when the CEO takes over in the middle of a transformation?"
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-12-deloitte-life-sciences-ia",
    industria: "life_sciences",
    tema: null,
    subtema: null,
    esEjemplo: false,
    publicado: "2026-12-28",
    fecha: "2026-12-17",
    anio: "2026",
    fuente: "Deloitte",
    estudio_es: "Perspectivas 2027 para salud y farmacéutica",
    estudio_en: "2027 Life Sciences Outlook",
    link: "https://www.deloitte.com/us/en/insights/industry/health-care/life-sciences-and-health-care-industry-outlooks/2027-life-sciences-executive-outlook.html",
    region_es: "Estados Unidos, Europa (Francia, Alemania, Suiza y Reino Unido) y Asia (China y Japón)",
    region_en: "United States, Europe (France, Germany, Switzerland and the United Kingdom) and Asia (China and Japan)",
    hallazgo_es: "Solo 28% de los ejecutivos de salud y farmacéutica ve la IA integrada con métricas claras",
    hallazgo_en: "Only 28% of life sciences executives see AI integrated with clear success measures",
    dato_clave_es: "Solo 28% de los ejecutivos de salud y farmacéutica afirma que su organización integra la IA en sus flujos de trabajo con un gobierno claro y métricas de éxito. Entre las organizaciones que ya usan la IA a escala, 53% reporta retornos significativos, frente a 4% de las que todavía experimentan, por lo que Deloitte asocia el valor de la IA con llevarla de los pilotos al trabajo diario.",
    dato_clave_en: "Only 28% of life sciences executives say their organization integrates AI across its workflows with clear governance and success measures. Among organizations already using AI at scale, 53% report significant returns, compared with 4% of those still experimenting, so Deloitte links the value of AI to moving it from pilots into everyday work.",
    contexto_es: "Encuesta anual del Deloitte Center for Health Solutions, junto con Deloitte Global, a 300 ejecutivos C-level y líderes senior de la industria: 180 de biofarmacéutica y 120 de tecnología médica, de Estados Unidos, Francia, Alemania, Suiza, Reino Unido, China y Japón. Se complementó con tres entrevistas a líderes de las 20 mayores empresas del sector y con el análisis de 794 preguntas de analistas en las conferencias de resultados del segundo trimestre de 2026. Trabajo de campo: octubre de 2026. Publicación: 17 de diciembre de 2026.",
    contexto_en: "Annual survey by the Deloitte Center for Health Solutions, together with Deloitte Global, of 300 C-suite executives and senior leaders in the industry: 180 from biopharma and 120 from medtech, in the United States, France, Germany, Switzerland, the United Kingdom, China and Japan. It was complemented by three interviews with leaders of the 20 largest companies in the sector and by an analysis of 794 analyst questions on second-quarter 2026 earnings calls. Fieldwork: October 2026. Published: December 17, 2026.",
    puntos_es: [
      "**La integración de la IA todavía es la excepción.** Solo 28% de los ejecutivos afirma que su organización integra la IA en sus flujos de trabajo con un gobierno claro y métricas de éxito. Según Deloitte, muchas empresas todavía prueban la IA en áreas acotadas de investigación y desarrollo.",
      "**Escalar la IA se asocia con retornos.** 53% de las organizaciones que operan la IA a escala, es decir, en toda la operación y más allá de los pilotos, dice haber obtenido retornos significativos de su inversión, frente a 4% de las que todavía la construyen o experimentan con ella.",
      "**Quienes escalan la IA también rediseñan su forma de operar.** 75% de las organizaciones que operan la IA a escala implementó o está implementando un rediseño de su modelo operativo, es decir, de la forma en que la organización se estructura y trabaja.",
      "**En tecnología médica, el desafío es la adopción.** 51% de los ejecutivos de tecnología médica señala como desafío no lograr integrar la innovación en los flujos de trabajo e impulsar su adopción. 56% de los ejecutivos de biofarmacéutica menciona la dificultad de traducir la innovación en evidencia clínica, regulatoria o económica.",
      "**El optimismo sobre la industria supera al de la economía.** 75% de los ejecutivos tiene una perspectiva optimista sobre su industria, frente a 48% que piensa lo mismo de la economía nacional o global. Para 2027, 76% de los ejecutivos espera mayores ingresos y 64%, mayores márgenes.",
    ],
    puntos_en: [
      "**AI integration is still the exception.** Only 28% of executives say their organization integrates AI across its workflows with clear governance and success measures. According to Deloitte, many companies are still testing AI in narrow areas of research and development.",
      "**Scaling AI is associated with returns.** 53% of organizations operating AI at scale, that is, across the operation and beyond pilots, say they have achieved significant returns on their investment, compared with 4% of those still building or experimenting with it.",
      "**Those scaling AI are also redesigning how they operate.** 75% of organizations operating AI at scale have implemented or are implementing an operating-model redesign, that is, a change in how the organization is structured and works.",
      "**In medtech, the challenge is adoption.** 51% of medtech executives cite failing to integrate innovation into workflows and drive adoption as a challenge. 56% of biopharma executives cite failing to translate innovation into clinical, regulatory or economic evidence.",
      "**Optimism about the industry exceeds optimism about the economy.** 75% of executives have an optimistic outlook for their industry, compared with 48% who feel the same about the national or global economy. For 2027, 76% of executives expect higher revenue and 64% higher margins.",
    ],
    articulo_es: {
      bajada: "Las empresas de salud y farmacéutica entran a 2027 con optimismo, pero la mayoría todavía no lleva la IA de los pilotos a la forma en que trabaja.",
      parrafos: [
        "El 2027 Life Sciences Outlook de Deloitte muestra a una industria que confía en su desempeño. 75% de los ejecutivos tiene una perspectiva optimista sobre su industria, frente a 48% que piensa lo mismo de la economía nacional o global, y 76% espera mayores ingresos en 2027. Sin embargo, ese optimismo convive con una adopción de la IA que todavía no llega al trabajo diario.",
        "Solo 28% de los ejecutivos afirma que su organización integra la IA en sus flujos de trabajo con un gobierno claro y métricas de éxito. Según Deloitte, muchas empresas todavía prueban la IA en áreas acotadas de investigación y desarrollo. Esa baja integración importa porque los resultados se concentran en quienes escalan la IA: 53% de las organizaciones que operan la IA a escala reporta retornos significativos, frente a 4% de las que todavía experimentan.",
        "El estudio muestra que escalar la IA no es solo una decisión tecnológica: 75% de las organizaciones que ya la operan a escala implementó o está implementando un rediseño de su modelo operativo. El desafío también cambia según el negocio. En tecnología médica, 51% de los ejecutivos señala como desafío integrar la innovación en los flujos de trabajo e impulsar su adopción, mientras que en biofarmacéutica 56% menciona la dificultad de traducirla en evidencia clínica, regulatoria o económica.",
        "Para las organizaciones del sector, lo que está en juego es la distancia entre invertir en IA y obtener retornos. Si bien la tecnología ya está disponible, los datos de Deloitte asocian los resultados con su uso a escala y con cambios en la forma de operar. Por ello, la adopción de la IA pasa a ser también un desafío de gestión del trabajo y de las personas que lo realizan.",
        "En síntesis, el estudio muestra a una industria optimista cuyo desafío para 2027 es convertir la inversión en IA en una nueva forma de operar.",
      ],
    },
    articulo_en: {
      bajada: "Life sciences companies enter 2027 with optimism, but most have yet to move AI from pilots into the way they work.",
      parrafos: [
        "Deloitte's 2027 Life Sciences Outlook shows an industry confident in its performance. 75% of executives have an optimistic outlook for their industry, compared with 48% who feel the same about the national or global economy, and 76% expect higher revenue in 2027. However, this optimism coexists with AI adoption that has yet to reach everyday work.",
        "Only 28% of executives say their organization integrates AI across its workflows with clear governance and success measures. According to Deloitte, many companies are still testing AI in narrow areas of research and development. That low level of integration matters because results are concentrated among those who scale AI: 53% of organizations operating AI at scale report significant returns, compared with 4% of those still experimenting.",
        "The study shows that scaling AI is not only a technology decision: 75% of organizations already operating it at scale have implemented or are implementing an operating-model redesign. The challenge also varies by business. In medtech, 51% of executives cite integrating innovation into workflows and driving adoption as a challenge, while in biopharma 56% cite the difficulty of translating it into clinical, regulatory or economic evidence.",
        "For organizations in the sector, what is at stake is the gap between investing in AI and earning a return. While the technology is already available, Deloitte's data link results to using it at scale and with changes in how the organization operates. As a result, AI adoption also becomes a challenge of managing the work and the people who do it.",
        "In short, the study shows an optimistic industry whose challenge for 2027 is to turn investment in AI into a new way of operating.",
      ],
    },
    cita: null,
    preguntas_es: [
      "¿Qué usos de la IA de la organización siguen en piloto y cuáles ya forman parte del trabajo diario de los equipos?",
      "¿Qué cambios en los roles, los procesos y las decisiones acompañan hoy la inversión en IA?",
      "¿Con qué métricas mide la organización el retorno de la IA, y quién responde por ellas?",
    ],
    preguntas_en: [
      "Which of the organization's uses of AI are still in pilot, and which are already part of teams' everyday work?",
      "What changes in roles, processes and decisions accompany the investment in AI today?",
      "Which metrics does the organization use to measure the return on AI, and who is accountable for them?",
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
  {
    id: "h-2026-12-wef-futuro-empleo",
    industria: null,
    tema: "ia_personas",
    subtema: "Rediseño de roles y habilidades",
    esEjemplo: false,
    publicado: "2026-12-28",
    archivo: true,
    fecha: "2026-12-03",
    anio: "2026",
    fuente: "World Economic Forum",
    estudio_es: "Informe sobre el futuro del empleo 2027",
    estudio_en: "The Future of Jobs Report 2027",
    link: "https://www.weforum.org/publications/the-future-of-jobs-report-2027",
    region_es: "Global (55 economías, entre ellas Argentina, Brasil, Canadá, Colombia, Estados Unidos, México y Perú)",
    region_en: "Global (55 economies, including Argentina, Brazil, Canada, Colombia, Mexico, Peru and the United States)",
    hallazgo_es: "59% de los grandes empleadores planea reestructurar los puestos para que las personas realicen tareas distintas",
    hallazgo_en: "59% of large employers plan to restructure jobs so that workers perform different tasks",
    dato_clave_es: "59% de los grandes empleadores planea reestructurar los puestos para que las personas realicen tareas distintas hacia 2032, y 50% prevé trasladar personal de roles que se reducen a roles que crecen. Para las organizaciones, el cambio se mide tanto en cuántas personas se necesitan como en qué hace cada una.",
    dato_clave_en: "59% of large employers plan to restructure jobs so that workers perform different tasks by 2032, and 50% expect to transition staff from declining to growing roles. For organizations, change is measured as much in what each person does as in how many people are needed.",
    contexto_es: "Sexta edición del Future of Jobs Report del World Economic Forum (Foro Económico Mundial), basada en su encuesta Future of Jobs Survey. Reúne 1,568 respuestas de grandes empleadores (500 o más empleados) de 28 industrias y 55 economías, entre ellas Argentina, Brasil, Canadá, Colombia, Estados Unidos, México y Perú. En conjunto, estos empleadores suman más de 24 millones de trabajadores. Respondieron CEOs, directores de estrategia, de personas y de aprendizaje, y otros miembros del C-level. Trabajo de campo: mayo a septiembre de 2026. Publicación: 3 de diciembre de 2026.",
    contexto_en: "Sixth edition of the World Economic Forum's Future of Jobs Report, based on its Future of Jobs Survey. It gathers 1,568 responses from large employers (500 or more employees) across 28 industries and 55 economies, including Argentina, Brazil, Canada, Colombia, Mexico, Peru and the United States. Together, these employers represent more than 24 million workers. Respondents were CEOs, chief strategy, people and learning officers, and other C-suite executives. Fieldwork: May to September 2026. Published: December 3, 2026.",
    puntos_es: [
      "**Los puestos cambian por dentro.** 59% de los empleadores planea reestructurar los puestos para que las personas realicen tareas distintas, y 50% prevé trasladar personal de roles que se reducen a roles que crecen hacia 2032.",
      "**La IA es la tendencia individual más citada.** 60% de los empleadores identifica la IA generativa y los agentes de IA (sistemas que ejecutan tareas por sí solos) como una tendencia que afectará a su organización hacia 2032.",
      "**La mayoría del personal necesitará formación.** De cada 100 trabajadores, 64 necesitarán formación hacia 2032: 31 podrán actualizarse en su rol actual, 19 podrán reentrenarse y reubicarse dentro de la organización, y para 14 se considera improbable o inviable que la reciban.",
      "**Las habilidades se renuevan con rapidez.** Los empleadores esperan que 40% de las habilidades centrales de los trabajadores cambie entre 2027 y 2032, frente a 39% en la edición 2025. La alfabetización en IA es la habilidad central más citada, por 53% de los empleadores.",
      "**La formación pesa más que el rediseño del trabajo.** 44% de los empleadores señala desarrollar las habilidades de las personas para usar la IA en su trabajo diario entre las estrategias con mayor potencial de productividad, la opción más elegida. En cambio, 26% señala el rediseño de estructuras, flujos de trabajo y responsabilidades.",
      "**El empleo crece en términos netos, con un fuerte recambio de puestos.** Los empleadores prevén la creación de 217 millones de empleos y el desplazamiento de 128 millones hacia 2032, un crecimiento neto de 89 millones, equivalente a 6% del empleo total actual.",
    ],
    puntos_en: [
      "**Jobs are changing from within.** 59% of employers plan to restructure jobs so that workers perform different tasks, and 50% expect to transition staff from declining to growing roles by 2032.",
      "**AI is the most cited individual trend.** 60% of employers identify generative AI and AI agents (systems that carry out tasks on their own) as a trend that will affect their organization by 2032.",
      "**Most of the workforce will need training.** Out of every 100 workers, 64 will need training by 2032: 31 will be able to upskill in their current role, 19 will be able to be reskilled and redeployed within the organization, and for 14, receiving it is considered unlikely or not feasible.",
      "**Skills are changing quickly.** Employers expect 40% of workers' core skills to change between 2027 and 2032, compared with 39% in the 2025 edition. AI literacy is the most cited core skill, by 53% of employers.",
      "**Training outweighs work redesign.** 44% of employers point to building people's skills to use AI in their daily work among the strategies with the greatest productivity potential, the most chosen option. By contrast, 26% point to redesigning organizational structures, workflows and job responsibilities.",
      "**Employment grows in net terms, with high job churn.** Employers expect 217 million jobs to be created and 128 million to be displaced by 2032, a net growth of 89 million, equivalent to 6% of total current employment.",
    ],
    articulo_es: {
      bajada: "Los grandes empleadores prevén que la IA y otras tendencias cambien el contenido de los puestos, y la formación del personal pasa a ser una decisión de negocio.",
      parrafos: [
        "El Future of Jobs Report 2027 del World Economic Forum muestra que la transformación del empleo hacia 2032 pasa por el contenido de cada puesto. 59% de los grandes empleadores planea reestructurar los puestos para que las personas realicen tareas distintas, y 50% prevé trasladar personal de roles que se reducen a roles que crecen. A su vez, la IA generativa y los agentes de IA forman la tendencia individual más citada: 60% de los empleadores espera que afecten a su organización, lo que convierte a la IA en un factor central de esos cambios.",
        "La escala del cambio se ve en las habilidades. Los empleadores esperan que 40% de las habilidades centrales de los trabajadores cambie entre 2027 y 2032, y la alfabetización en IA es la más citada, por 53% de ellos. En consecuencia, de cada 100 trabajadores, 64 necesitarán formación: 31 podrán actualizarse en su rol actual y 19 podrán reentrenarse y reubicarse dentro de la organización.",
        "El matiz está en cómo los empleadores esperan obtener productividad de la IA. 44% señala la formación de las personas entre las estrategias con mayor potencial, frente a 26% que señala el rediseño de estructuras, flujos de trabajo y responsabilidades. Además, para 14 de cada 100 trabajadores se considera improbable o inviable que reciban la formación que necesitan, lo que deja a una parte del personal fuera de esa estrategia.",
        "Para las organizaciones, lo que está en juego es su capacidad operativa. Los empleadores prevén la creación de 217 millones de empleos y el desplazamiento de 128 millones hacia 2032, con un crecimiento neto de 89 millones. Ese movimiento exige definir qué tareas cambian en cada rol y cómo se prepara a las personas que lo ocupan.",
        "En conjunto, el informe muestra que los empleadores prevén cambiar el contenido de los puestos, pero apuestan más por formar a las personas que por rediseñar cómo se organiza el trabajo.",
      ],
    },
    articulo_en: {
      bajada: "Large employers expect AI and other trends to change what jobs involve, and workforce training is becoming a business decision.",
      parrafos: [
        "The World Economic Forum's Future of Jobs Report 2027 shows that the transformation of employment through 2032 runs through the content of each job. 59% of large employers plan to restructure jobs so that workers perform different tasks, and 50% expect to transition staff from declining to growing roles. Generative AI and AI agents are the most cited individual trend: 60% of employers expect them to affect their organization, which makes AI a central factor in these changes.",
        "The scale of the change shows in skills. Employers expect 40% of workers' core skills to change between 2027 and 2032, and AI literacy is the most cited, by 53% of them. As a result, out of every 100 workers, 64 will need training: 31 will be able to upskill in their current role and 19 will be able to be reskilled and redeployed within the organization.",
        "The nuance lies in how employers expect to gain productivity from AI. 44% point to training people among the strategies with the greatest potential, compared with 26% who point to redesigning organizational structures, workflows and job responsibilities. In addition, for 14 out of every 100 workers, receiving the training they need is considered unlikely or not feasible, which leaves part of the workforce outside that strategy.",
        "For organizations, what is at stake is their operating capacity. Employers expect 217 million jobs to be created and 128 million to be displaced by 2032, for net growth of 89 million. That shift requires defining which tasks change in each role and how the people in those roles are prepared.",
        "Overall, the report shows that employers expect to change what jobs involve, but they rely more on training people than on redesigning how work is organized.",
      ],
    },
    cita: {
      original: "Employers also expect these forces to converge, making the way these trends combine as important as any single trend.",
      traduccion_es: "Los empleadores también esperan que estas fuerzas converjan, lo que hace que la forma en que se combinan estas tendencias sea tan importante como cualquiera de ellas por separado.",
      autor_es: "Sriram Gutta, jefe del Centre for the New Economy and Society, y Till Leopold, director de Work, Wages and Job Creation, World Economic Forum",
      autor_en: "Sriram Gutta, Head, Centre for the New Economy and Society, and Till Leopold, Director, Work, Wages and Job Creation, World Economic Forum",
    },
    preguntas_es: [
      "¿Qué puestos de la organización cambiarán de tareas en los próximos cinco años, y cómo se explica ese cambio a quienes los ocupan?",
      "¿Qué proporción del personal necesitará formación, y qué alternativa existe para quienes hoy no tendrían acceso a ella?",
      "¿Qué peso tiene el rediseño de procesos y estructuras frente a la formación en la estrategia de IA de la organización?",
    ],
    preguntas_en: [
      "Which of the organization's jobs will change tasks over the next five years, and how is that change explained to the people in them?",
      "What share of the workforce will need training, and what alternative exists for those who would not have access to it today?",
      "How much weight does redesigning processes and structures carry, compared with training, in the organization's AI strategy?",
    ],
    implicancia_es: null,
    implicancia_en: null,
    lecturaEstado: "pendiente",
    estado: "PUBLICADO",
  },
];


// Recomendaciones reales de LinkedIn (fragmentos). Cada una en su idioma
// original y con su traducción. Fuente: perfil de LinkedIn de Desirée.
const RECOMENDACIONES = [
  {
    nombre: "Tanesia Leflore",
    rol_es: "Fundadora, consultora de RR.HH. y coach ejecutiva",
    rol_en: "Founder, HR Consultant & Executive Coach",
    original: "en",
    texto_es: "Fui su líder directa en Accenture, y rápidamente se convirtió en una de las personas en las que más confiaba para el trabajo con clientes.\n\nAprende rápido: es de las personas que hacen preguntas precisas y oportunas, y que vuelven con soluciones reales en lugar de limitarse a seguir instrucciones. Confiaba en ella lo suficiente como para que me reemplazara en llamadas con clientes; dominaba el material y se adaptaba a lo que cada momento requería.\n\nDesiree también fue un gran aporte para el equipo de consultoría. Cuando encontrábamos obstáculos, trabajaba con sus colegas para resolver problemas y hacer avanzar el trabajo, no solo en su propio frente, sino en el de todo el equipo.\n\nDesiree aporta adaptabilidad, criterio agudo y un compromiso genuino con hacer lo correcto por el cliente y por el equipo. Cualquier organización tendría suerte de contar con ella.",
    texto_en: "I managed Desiree directly at Accenture, and she quickly became one of the people I trusted most on client work.\n\nShe is a fast learner, the kind who asks sharp, well-timed questions and comes back with real solutions instead of just following along. I trusted her enough to have her step in for me on client calls; she knew the material cold and adapted to whatever the moment needed.\n\nDesiree was also great to have on the broader consulting team. When we hit roadblocks, she worked well with colleagues to problem-solve and push things forward, not just for her own workstream but for the team's.\n\nDesiree brings adaptability, sharp judgment, and genuine investment in doing right by the client and the team. Any organization would be lucky to have her.",
  },
  {
    nombre: "Vishnu Rao",
    rol_es: "Head of Enterprise Platforms, Novartis Patient Support",
    rol_en: "Head of Enterprise Platforms, Novartis Patient Support",
    original: "en",
    texto_es: "Tuve la oportunidad de trabajar de cerca con Desi en iniciativas de contenido y comunicación para nuestra plataforma de nueva generación. Hizo un excelente trabajo al traducir conceptos complejos de producto y de experiencia en piezas visuales y videos atractivos, que ayudaron a comunicar nuestra visión y a impulsar esfuerzos más amplios de transformación y gestión del cambio.\n\nDesi es reflexiva, colaborativa, muy receptiva y una gran comunicadora. Entiende a su audiencia, gestiona extremadamente bien la relación con los distintos grupos de interés y convierte las ideas en historias convincentes. Disfruté mucho trabajar con ella y la recomendaría con gusto.",
    texto_en: "I had the opportunity to work closely with Desi on content and communication initiatives supporting our next-generation platform. She did an excellent job translating complex product and experience concepts into engaging visuals and videos that helped communicate our vision and support broader transformation and change-management efforts.\n\nDesi is thoughtful, collaborative, highly responsive, and a strong communicator. She understands her audience, manages stakeholder relationships extremely well, and consistently turns ideas into compelling stories. I really enjoyed working with her and would gladly recommend her.",
  },
  {
    nombre: "Diego Florez Hernandez",
    rol_es: "Insights, Knowledge Management, Project Management e Innovación",
    rol_en: "Insights, Knowledge Management, Project Management & Innovation",
    original: "en",
    texto_es: "Tuve el gusto de trabajar junto a Desiree en APOYO Comunicación, donde ella formaba parte del equipo de Cultura y Comunicación Interna y yo trabajaba en Insights. Colaboramos en varios proyectos de diagnóstico y estrategia para clientes de distintos sectores.\n\nLo que más destacaba de Desi era su excepcional atención al detalle y su capacidad para liderar proyectos con eficacia, aun teniendo relativamente poca experiencia en ese momento: siempre tuvo la sabiduría de buscar la orientación de quienes confiaban en su trabajo. A eso se sumaba un don natural para crear ambientes de trabajo cordiales y de confianza, que hacían notablemente más llevadero el trabajo bajo presión para todo el equipo.\n\nEstoy seguro de que llevará esa misma combinación de rigor y calidez a cualquier equipo al que se sume, y la recomiendo sin dudarlo.",
    texto_en: "I had the pleasure of working alongside Desiree at APOYO Comunicación, where she was part of the Culture and Internal Communication team while I worked within Insights, collaborating on several projects supporting diagnostics and strategy needs for clients across a range of sectors.\n\nWhat stood out most about Desi was her exceptional attention to detail and her ability to lead projects effectively despite having relatively limited experience at the time — she consistently showed the wisdom to seek guidance from those who trusted her work — combined with a natural gift for creating friendly, trust-filled work environments that made working under pressure noticeably easier for everyone on the team.\n\nI'm confident she'd bring that same combination of rigor and warmth to any team she joins, and I recommend her without hesitation.",
  },
  {
    nombre: "Katherine Furze",
    rol_es: "Analista senior de Aprendizaje y Desarrollo",
    rol_en: "Senior Learning & Development Analyst",
    original: "es",
    texto_es: "Tuve la oportunidad de trabajar con Desiree en un proyecto importante y de alta complejidad, en el que brindó soporte desde Change Management y Comunicaciones a un proceso de adquisición.\n\nDesiree se destacó especialmente por sus habilidades en comunicación estratégica y corporativa. Lideró planes de comunicación para distintos públicos, adaptando mensajes y canales según las necesidades de cada audiencia. Además, participó en el desarrollo de estrategias de comunicación, la coordinación de reuniones de entendimiento y la creación de materiales de capacitación claros, relevantes y orientados a facilitar la adopción del cambio.\n\nCuenta con una gran capacidad para transformar información compleja en mensajes accesibles, organizar contenidos y comunicar de manera efectiva con diferentes grupos de interés. Su criterio, atención al detalle y capacidad para trabajar colaborativamente le permiten desarrollar comunicaciones consistentes y alineadas con los objetivos del proyecto.\n\nDesiree es una profesional comprometida, proactiva y creativa, siempre dispuesta a aportar ideas y colaborar con el equipo.",
    texto_en: "I had the opportunity to work with Desiree on an important, highly complex project, in which she provided Change Management and Communications support for an acquisition process.\n\nDesiree stood out especially for her strategic and corporate communication skills. She led communication plans for different audiences, adapting messages and channels to the needs of each one. She also took part in developing communication strategies, coordinating alignment meetings and creating clear, relevant training materials designed to support the adoption of change.\n\nShe has a great ability to turn complex information into accessible messages, organize content and communicate effectively with different stakeholder groups. Her judgment, attention to detail and ability to work collaboratively allow her to develop communications that are consistent and aligned with the project's goals.\n\nDesiree is a committed, proactive and creative professional, always ready to contribute ideas and collaborate with the team.",
  },
  {
    nombre: "Valeria Martínez Pereyra",
    rol_es: "Comunicaciones Corporativas y Sustentabilidad",
    rol_en: "Corporate Communications & Sustainability",
    original: "es",
    texto_es: "¡Qué placer trabajar con Desiree! Compartimos la gestión de un proyecto complejo de transformación organizacional y rápidamente encontré en ella equipo, colaboración, profesionalismo y una gran capacidad de análisis del cliente. Su expertise de change management y comunicaciones hicieron mucho más sencillo el desarrollo y cumplimiento del proyecto. Una de las mejores personas que tuve la suerte de conocer en mi camino profesional.",
    texto_en: "What a pleasure to work with Desiree! We co-managed a complex organizational transformation project, and I quickly found in her teamwork, collaboration, professionalism and a great ability to analyze the client. Her change management and communications expertise made developing and delivering the project much easier. One of the best people I have been lucky enough to meet on my professional path.",
  },
  {
    nombre: "Ines Weiss",
    rol_es: "Senior Analyst, Accenture",
    rol_en: "Senior Analyst, Accenture",
    original: "es",
    texto_es: "Tuve el placer de trabajar con Desiree como mi People Lead en Accenture, y fue una experiencia sumamente enriquecedora tanto a nivel profesional como humano. Siempre se destacó por su profesionalismo, empatía y compromiso, acompañándome de manera cercana y brindándome herramientas, confianza y oportunidades para seguir creciendo en mi carrera. Su capacidad para liderar, escuchar y potenciar a las personas hace que trabajar con ella sea realmente un placer. Sin dudas, es de esas profesionales que dejan una huella muy positiva en los equipos y en las personas con las que trabajan.",
    texto_en: "I had the pleasure of working with Desiree as my People Lead at Accenture, and it was an extremely enriching experience, both professionally and personally. She always stood out for her professionalism, empathy and commitment, supporting me closely and giving me the tools, confidence and opportunities to keep growing in my career. Her ability to lead, listen to and empower people makes working with her a real pleasure. Without a doubt, she is one of those professionals who leave a very positive mark on the teams and the people they work with.",
  },
];
