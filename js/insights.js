// =====================================================================
// INSIGHTS de Outside-In: "cruces" entre estudios.
// Formato aprobado por Desiree el 6-nov-2026 (v5, manuales/guia-diseno.md §5):
// portada, patrón en cinco pasos (interactivo), cruces de un vistazo,
// pestañas por cruce (texto + gráfico de barras), postura de cada estudio,
// alcance breve, preguntas en franja azul y tabla de fuentes.
// Regla: cada cruce enfrenta datos de estudios DISTINTOS, cada cifra
// lleva su sujeto completo y cada comparación lleva una nota sobre qué
// mide cada estudio. Los insights NO llevan "Mi mirada".
// Cada estudio citado se toma de HALLAZGOS (js/datos.js) por su id.
// =====================================================================

const INSIGHTS = [
  {
    "id": "i-2026-10-ia-roles",
    "numero": "01",
    "publicado": "2026-10-23",
    "tema": "ia_personas",
    "industrias": [
      "consumo_masivo",
      "life_sciences",
      "servicios_financieros"
    ],
    "estudios": [
      "h-2026-10-deloitte-consumo-ia",
      "h-2026-10-bain-life-sciences",
      "h-2026-10-pwc-fs-cambio"
    ],
    "titulo_es": "Más empresas usan la IA,",
    "titulo2_es": "pero pocas explican qué cambia en cada rol.",
    "titulo_en": "More companies are using AI,",
    "titulo2_en": "but few explain what changes in each role.",
    "corto_es": "Cómo cambia cada rol",
    "corto_en": "How each role changes",
    "resumen_es": "Si bien Deloitte, Bain y PwC estudian tres industrias distintas, leídos en conjunto muestran que los equipos usan poco la IA cuando la empresa no define cómo encaja en su trabajo.",
    "resumen_en": "While Deloitte, Bain and PwC study three different industries, read together they show that teams make little use of AI when the company does not define how it fits into their work.",
    "bajada_es": "Deloitte, Bain y PwC analizan la adopción de la IA en tres industrias. Si bien las empresas amplían el acceso a la IA, no definen para qué tareas usarla, qué se espera de cada persona ni qué pasa con su puesto. Como resultado, el uso se limita a lo que se exige y, donde se anticipan recortes, predomina el temor.",
    "bajada_en": "Deloitte, Bain and PwC analyze AI adoption in three industries. While companies are expanding access to AI, they do not define which tasks to use it for, what is expected of each person or what happens to their job. As a result, use is limited to what is required and, where cuts are expected, fear prevails.",
    "tesis_es": "Bain (salud y farmacéutica), PwC (servicios financieros) y Deloitte (consumo masivo) analizan cómo adoptan la IA las empresas de cada industria. **Los tres coinciden en que solo alrededor de 2 de cada 10 empresas convirtieron la IA en decisiones sobre cómo cambia el trabajo**; sin embargo, difieren en la disposición de los equipos a usarla.",
    "tesis_en": "Bain (health and pharmaceuticals), PwC (financial services) and Deloitte (consumer goods) analyze how companies in each industry are adopting AI. **All three agree that only about 2 in 10 companies have turned AI into decisions about how work changes**; however, they differ on teams' willingness to use it.",
    "universo_es": "Tres estudios independientes, cada uno con su propia muestra: Bain, PwC y Deloitte encuestaron en conjunto a 2,100 líderes y ejecutivos de salud y farmacéutica, servicios financieros y consumo masivo.",
    "universo_en": "Three independent studies, each with its own sample: Bain, PwC and Deloitte surveyed a combined 2,100 leaders and executives in health and pharmaceuticals, financial services and consumer goods.",
    "portada": [
      {
        "id": "h-2026-10-bain-life-sciences",
        "industria": "life_sciences",
        "postura_es": "Pocas empresas explican cómo cambia cada rol",
        "postura_en": "Few companies explain how each role changes",
        "dato_es": "7%",
        "dato_en": "7%",
        "texto_es": "de las empresas de salud y farmacéutica que recién empiezan con la IA explica a sus equipos cómo cambia cada rol",
        "texto_en": "of health and pharmaceutical companies just starting with AI explain to their teams how each role changes"
      },
      {
        "id": "h-2026-10-deloitte-consumo-ia",
        "industria": "consumo_masivo",
        "postura_es": "la mayoría no rediseñó los puestos",
        "postura_en": "most have not redesigned jobs",
        "dato_es": "82%",
        "dato_en": "82%",
        "texto_es": "de las empresas de consumo masivo no rediseñó sus puestos en torno a la IA",
        "texto_en": "of consumer goods companies have not redesigned their jobs around AI"
      }
    ],
    "portada_conector_es": "y",
    "portada_conector_en": "and",
    "coinciden_titulo_es": "Lo que se repite en tres industrias",
    "coinciden_titulo_en": "What repeats across three industries",
    "coinciden_intro_es": "En industrias distintas, los tres estudios describen las mismas cinco etapas: las empresas dan acceso a la IA; sin embargo, no cambian los puestos ni explican qué cambia en cada rol, mientras que los equipos responden con temor y la usan solo cuando se les exige.",
    "coinciden_intro_en": "In different industries, the three studies describe the same five stages: companies give access to AI, but do not change jobs or explain what changes in each role; teams respond with fear and use it only when required.",
    "cadena": [
      {
        "id": "h-2026-10-deloitte-consumo-ia",
        "dato": "30% → 60%",
        "titulo_es": "El acceso se duplica",
        "titulo_en": "Access doubles",
        "texto_es": "En un año, la proporción de colaboradores de consumo masivo con acceso a herramientas de IA aprobadas pasó de menos de 30% a cerca de 60%.",
        "texto_en": "In one year, the share of consumer goods employees with access to approved AI tools rose from under 30% to about 60%."
      },
      {
        "id": "h-2026-10-deloitte-consumo-ia",
        "dato": "82%",
        "titulo_es": "El trabajo sigue igual",
        "titulo_en": "Work stays the same",
        "texto_es": "de las empresas de consumo masivo no ha rediseñado sus puestos en torno a la IA. Su respuesta más frecuente es capacitar (54%).",
        "texto_en": "of consumer goods companies have not redesigned their jobs around AI. Their most common response is training (54%)."
      },
      {
        "id": "h-2026-10-bain-life-sciences",
        "dato": "7%",
        "titulo_es": "La explicación es la excepción",
        "titulo_en": "Explanation is the exception",
        "texto_es": "de las empresas farmacéuticas y de salud que recién exploran la IA explica a sus equipos cómo cambiarán sus roles.",
        "texto_en": "of pharmaceutical and health companies just exploring AI explain to their teams how their roles will change."
      },
      {
        "id": "h-2026-10-pwc-fs-cambio",
        "dato": "44%",
        "titulo_es": "Aparece el temor",
        "titulo_en": "Fear appears",
        "texto_es": "de los ejecutivos de servicios financieros observa que sus colaboradores temen perder el empleo o que la IA cambie su rol.",
        "texto_en": "of financial services executives see their employees fear losing their jobs or having AI change their roles."
      },
      {
        "id": "h-2026-10-pwc-fs-cambio",
        "dato": "43%",
        "titulo_es": "El uso se vuelve obligación",
        "titulo_en": "Use becomes obligation",
        "texto_es": "de esos mismos ejecutivos observa que sus equipos usan la IA solo cuando se les exige.",
        "texto_en": "of those same executives see their teams use AI only when required."
      }
    ],
    "coinciden": [
      {
        "titulo_es": "Solo alrededor de 2 de cada 10 empresas convirtieron la IA en decisiones sobre el trabajo",
        "titulo_en": "Only about 2 in 10 companies have turned AI into decisions about work",
        "lados": [
          {
            "id": "h-2026-10-bain-life-sciences",
            "industria": "life_sciences",
            "dato_es": "20%",
            "dato_en": "20%",
            "texto_es": "de las empresas de salud y farmacéutica que ya usan la IA en toda su operación convirtió su visión sobre el trabajo en decisiones concretas para la organización",
            "texto_en": "of health and pharmaceutical companies already using AI across their operations have turned their vision of work into concrete decisions for the organization",
            "v": 20,
            "etiqueta_es": "Salud y farmacéutica",
            "etiqueta_en": "Health and pharmaceuticals"
          },
          {
            "id": "h-2026-10-pwc-fs-ia",
            "industria": "servicios_financieros",
            "dato_es": "2 de cada 10",
            "dato_en": "2 in 10",
            "texto_es": "firmas de servicios financieros calcularon cuánto personal podrían reducir con la IA y, además, analizaron cómo reorganizar sus procesos (50% del 42% que hizo ese cálculo)",
            "texto_en": "financial services firms have estimated how much staff they could cut with AI and have also analyzed how to reorganize their processes (50% of the 42% that made that estimate)",
            "v": 21,
            "etiqueta_es": "Servicios financieros",
            "etiqueta_en": "Financial services"
          }
        ],
        "lectura_es": "En el estudio de Bain, solo 20% de las empresas de salud y farmacéutica que ya usan la IA en toda su operación convirtió su visión sobre el trabajo en decisiones concretas. En el de PwC, 42% de las firmas de servicios financieros calculó cuánto personal podría reducir con la IA, pero solo 50% de ellas analizó cómo reorganizar sus procesos. En el de Deloitte, 82% de las empresas de consumo masivo no rediseñó sus puestos; es decir, solo 18% lo hizo.\n\nSi bien las tres industrias avanzan a ritmos distintos, en todas la proporción de empresas que tradujo la IA en decisiones sobre el trabajo está entre 18% y 21%. PwC muestra dónde se detiene el proceso: las firmas calculan cuánto personal podrían reducir antes de definir cómo se trabajará. Mientras esa decisión no se tome, ningún líder puede explicar a su equipo qué cambia en su puesto.",
        "lectura_en": "In Bain's study, only 20% of health and pharmaceutical companies already using AI across their operations have turned their vision of work into concrete decisions. In PwC's, 42% of financial services firms have estimated how much staff they could cut with AI, but only 50% of them have analyzed how to reorganize their processes. In Deloitte's, 82% of consumer goods companies have not redesigned their jobs; that is, only 18% have.\n\nWhile the three industries are moving at different speeds, in all of them the share of companies that have turned AI into decisions about work is between 18% and 21%. PwC shows where the process stalls: firms estimate how much staff they could cut before defining how work will be done. Until that decision is made, no leader can explain to their team what changes in their job.",
        "nota_es": "La cifra de Bain corresponde solo a las empresas que ya usan la IA en toda su operación; las de PwC y Deloitte, al total de empresas encuestadas. Que incluso las más avanzadas se ubiquen en ese nivel refuerza la coincidencia.",
        "nota_en": "Bain's figure refers only to companies already using AI across their operations; PwC's and Deloitte's, to all companies surveyed. That even the most advanced sit at that level strengthens the agreement.",
        "tarjeta_es": "Solo alrededor de 2 de cada 10 empresas convirtieron la IA en decisiones sobre el trabajo",
        "tarjeta_en": "Only about 2 in 10 companies have turned AI into decisions about work",
        "resumen_es": "La proporción es similar en las tres industrias, entre 18% y 21%, incluso entre las empresas más avanzadas.",
        "resumen_en": "The share is similar in all three industries, between 18% and 21%, even among the most advanced companies.",
        "eje_es": "Empresas que ya convirtieron la IA en decisiones sobre el trabajo",
        "eje_en": "Companies that have already turned AI into decisions about work",
        "sub_es": "En servicios financieros, las firmas calculan cuánto personal podrían reducir antes de definir cómo cambia cada puesto.",
        "sub_en": "In financial services, firms estimate how much staff they could cut before defining how each job changes."
      }
    ],
    "difieren_intro_es": "Donde los estudios llegan a conclusiones distintas sobre una misma pregunta.",
    "difieren_intro_en": "Where the studies reach different conclusions on the same question.",
    "difieren": [
      {
        "titulo_es": "El uso de la IA por obligación es minoritario en consumo masivo y frecuente en servicios financieros",
        "titulo_en": "Using AI only out of obligation is rare in consumer goods and common in financial services",
        "lados": [
          {
            "id": "h-2026-10-deloitte-consumo-ia",
            "industria": "consumo_masivo",
            "dato_es": "19%",
            "dato_en": "19%",
            "texto_es": "de los colaboradores no técnicos de consumo masivo usa la IA solo cuando se le exige, según sus líderes; otro 69% está entusiasmado o abierto a explorarla",
            "texto_en": "of non-technical consumer goods employees use AI only when required, according to their leaders; another 69% are enthusiastic or open to exploring it",
            "v": 19,
            "etiqueta_es": "Consumo masivo",
            "etiqueta_en": "Consumer goods"
          },
          {
            "id": "h-2026-10-pwc-fs-cambio",
            "industria": "servicios_financieros",
            "dato_es": "43%",
            "dato_en": "43%",
            "texto_es": "de los ejecutivos de servicios financieros observa que sus equipos usan la IA solo cuando se les exige",
            "texto_en": "of financial services executives see their teams use AI only when required",
            "v": 43,
            "etiqueta_es": "Servicios financieros",
            "etiqueta_en": "Financial services"
          }
        ],
        "lectura_es": "En el estudio de Deloitte, los líderes de consumo masivo describen equipos mayoritariamente dispuestos: solo 19% de los colaboradores no técnicos usa la IA únicamente cuando se le exige, y 69% está entusiasmado o abierto a explorarla. En el de PwC, 43% de los ejecutivos de servicios financieros observa ese uso por obligación en sus equipos, y 44% percibe que sus colaboradores temen perder su empleo o que la IA cambie su rol.\n\nLa diferencia coincide con el contexto de cada sector: en servicios financieros, casi 8 de cada 10 ejecutivos esperan reducir su personal al menos 20% en cinco años. Los datos no prueban que una cosa cause la otra, pero sugieren que, donde se anticipan recortes sin explicar qué trabajo permanece, los equipos usan la IA solo cuando se les exige.",
        "lectura_en": "In Deloitte's study, consumer goods leaders describe mostly willing teams: only 19% of non-technical employees use AI only when required, and 69% are enthusiastic or open to exploring it. In PwC's, 43% of financial services executives see that use out of obligation in their teams, and 44% perceive that their employees fear losing their jobs or having their role changed by AI.\n\nThe difference matches each sector's context: in financial services, nearly 8 in 10 executives expect to reduce their staff by at least 20% within five years. The data do not prove that one causes the other, but they suggest that where cuts are expected without explaining which work remains, teams use AI only when required.",
        "nota_es": "Las cifras no se miden de la misma forma: Deloitte estima la proporción de colaboradores; PwC, la proporción de ejecutivos que observa esa conducta en sus equipos. La comparación indica una diferencia de clima entre sectores, no una proporción exacta.",
        "nota_en": "The figures are not measured the same way: Deloitte estimates the share of employees; PwC, the share of executives who see that behavior in their teams. The comparison points to a difference in climate between sectors, not an exact proportion.",
        "tarjeta_es": "El uso de la IA por obligación es minoritario en consumo masivo y frecuente en servicios financieros",
        "tarjeta_en": "Using AI only out of obligation is rare in consumer goods and common in financial services",
        "resumen_es": "Según sus líderes, 19% de los colaboradores de consumo masivo usa la IA solo cuando se le exige, mientras que en servicios financieros 43% de los ejecutivos observa esa conducta en sus equipos.",
        "resumen_en": "According to their leaders, 19% of consumer goods employees use AI only when required, while in financial services 43% of executives see that behavior in their teams.",
        "sub_es": "El uso por obligación es mayor en el sector que ya proyecta recortes de personal.",
        "sub_en": "Use out of obligation is higher in the sector that already expects staff cuts.",
        "eje_es": "Uso de la IA solo cuando se exige",
        "eje_en": "Using AI only when required"
      }
    ],
    "dicen": [
      {
        "id": "h-2026-10-deloitte-consumo-ia",
        "postura_es": "Se entrega la herramienta, pero no se rediseña el trabajo.",
        "postura_en": "The tool is delivered, but work is not redesigned.",
        "dato_es": "82%",
        "dato_en": "82%",
        "frase_es": "de las empresas de consumo masivo no ha rediseñado sus puestos en torno a la IA, aunque en un año duplicó el acceso de sus colaboradores.",
        "frase_en": "of consumer goods companies have not redesigned their jobs around AI, even though they doubled employee access in one year."
      },
      {
        "id": "h-2026-10-bain-life-sciences",
        "postura_es": "Explicar cómo cambian los roles permite pasar de las pruebas a toda la operación.",
        "postura_en": "Explaining how roles change allows companies to move from pilots to their entire operation.",
        "dato_es": "80% vs. 7%",
        "dato_en": "80% vs. 7%",
        "frase_es": "80% de las empresas que usan la IA en toda su operación explica cómo cambiarán los roles; entre las que siguen en fase de prueba, 7%.",
        "frase_en": "80% of companies using AI across their operations explain how roles will change; among those still in the testing phase, 7%."
      },
      {
        "id": "h-2026-10-pwc-fs-cambio",
        "postura_es": "Sin claridad sobre cada rol, la IA genera temor y se usa por obligación.",
        "postura_en": "Without clarity on each role, AI creates fear and is used out of obligation.",
        "dato_es": "44%",
        "dato_en": "44%",
        "frase_es": "de los ejecutivos de servicios financieros en EE.UU. observa que sus colaboradores temen perder el empleo o que la IA cambie su rol.",
        "frase_en": "of US financial services executives see their employees fear losing their jobs or having AI change their roles."
      }
    ],
    "alcance_titulo_es": "Los tres estudios encuestan a ejecutivos, no a colaboradores.",
    "alcance_titulo_en": "All three studies survey executives, not employees.",
    "alcance_es": "Deloitte encuestó a 963 líderes de empresas de consumo masivo; Bain, a 133 ejecutivos del sector farmacéutico y de salud; PwC, a 1,004 ejecutivos de servicios financieros de EE.UU. Por eso, lo que estos estudios dicen sobre la disposición, el temor o el uso de los equipos es la percepción de sus líderes, no la voz de los propios colaboradores. Esa voz es la pieza pendiente para completar este cruce.",
    "alcance_en": "Deloitte surveyed 963 leaders at consumer goods companies; Bain, 133 executives in pharmaceuticals and health; PwC, 1,004 US financial services executives. As a result, what these studies say about teams' willingness, fear or use is their leaders' perception, not the voice of employees themselves. That voice is the missing piece to complete this analysis.",
    "mirada_es": null,
    "mirada_en": null,
    "preguntas_es": [
      "¿Qué sabe hoy cada equipo sobre cómo cambiará su trabajo con la IA, más allá del acceso a la herramienta?",
      "¿Qué puestos se han redefinido antes de comunicar la estrategia de IA?",
      "¿Qué se comunica a los equipos cuando la organización ya proyecta una reducción de personal?",
      "¿Cómo se mide la experiencia de los colaboradores con la IA, más allá de la percepción de sus líderes?"
    ],
    "preguntas_en": [
      "What does each team know today about how its work will change with AI, beyond access to the tool?",
      "Which jobs have been redefined before the AI strategy is communicated?",
      "What is communicated to teams when the organization already projects a workforce reduction?",
      "How is employees' experience with AI measured, beyond their leaders' perception?"
    ],
    "lectura_min": 4,
    "patron_titulo_es": "Cinco pasos, tres industrias",
    "patron_titulo_en": "Five steps, three industries",
    "patron_intro_es": "Las empresas dan acceso a la IA, pero no cambian los puestos ni explican qué cambia en cada rol. Selecciona cada paso para ver el dato.",
    "patron_intro_en": "Companies give access to AI, but do not change jobs or explain what changes in each role. Select each step to see the data.",
    "alcance_corto_es": "Los tres encuestan a ejecutivos, no a colaboradores: Deloitte, a 963 líderes; Bain, a 133 ejecutivos; PwC, a 1,004 ejecutivos. Lo que dicen sobre los equipos es la percepción de sus líderes.",
    "alcance_corto_en": "All three survey executives, not employees: Deloitte, 963 leaders; Bain, 133 executives; PwC, 1,004 executives. What they say about teams is their leaders' perception.",
    "muestras": {
      "Deloitte AI Institute": {
        "es": "963 líderes",
        "en": "963 leaders"
      },
      "Bain & Company": {
        "es": "133 ejecutivos",
        "en": "133 executives"
      },
      "PwC": {
        "es": "1,004 ejecutivos",
        "en": "1,004 executives"
      }
    }
  },
  {
    "id": "i-2026-11-ia-direccion-equipos",
    "numero": "02",
    "publicado": "2026-11-16",
    "tema": "ia_personas",
    "industrias": [],
    "estudios": [
      "h-2026-11-deloitte-directorios-ia",
      "h-2026-11-accenture-pulso-cambio",
      "h-2026-11-bcg-ia-trabajo",
      "h-2026-11-mckinsey-estado-ia"
    ],
    "titulo_es": "La IA aumenta la carga de los equipos,",
    "titulo2_es": "pero el tema casi no llega al directorio.",
    "titulo_en": "AI is increasing teams’ workload,",
    "titulo2_en": "but the issue barely reaches the board.",
    "corto_es": "La carga de trabajo",
    "corto_en": "Workload",
    "resumen_es": "Deloitte, Accenture, BCG y McKinsey analizan la IA desde el directorio, la alta dirección y los equipos. En conjunto, muestran que la IA eleva el ritmo y la carga de trabajo de los equipos, mientras que los directorios se concentran en la productividad.",
    "resumen_en": "Deloitte, Accenture, BCG and McKinsey analyze AI from the perspective of boards, senior leaders and teams. Together, they show that AI raises teams' pace and workload, while boards focus on productivity.",
    "bajada_es": "Cuatro estudios recientes analizan la IA desde distintos roles de la organización y coinciden en que pocas empresas definieron cómo cambia el trabajo de las personas. Si bien los equipos reportan más ritmo, más revisión y más carga mental, el bienestar ocupa un lugar menor en la agenda de los directorios.",
    "bajada_en": "Four recent studies analyze AI from different roles in the organization and agree that few companies have defined how people's work changes. While teams report a faster pace, more review and a heavier mental load, well-being holds a minor place on board agendas.",
    "tesis_es": "Deloitte, Accenture, BCG y McKinsey analizan la IA desde el directorio, la alta dirección y los equipos. **Deloitte y Accenture coinciden en que menos de 2 de cada 10 organizaciones definieron cómo cambia el trabajo con la tecnología**, mientras que Accenture y McKinsey discrepan sobre el futuro del empleo.",
    "tesis_en": "Deloitte, Accenture, BCG and McKinsey analyze AI from the perspective of boards, senior leadership and teams. **Deloitte and Accenture agree that fewer than 2 in 10 organizations have defined how work changes with technology**, while Accenture and McKinsey disagree about the future of jobs.",
    "universo_es": "Cuatro estudios independientes, cada uno con su propia muestra: Deloitte encuestó a 806 directores y altos ejecutivos; Accenture, BCG y McKinsey, en conjunto, a más de 19,000 líderes y empleados de todos los niveles.",
    "universo_en": "Four independent studies, each with its own sample: Deloitte surveyed 806 directors and senior executives; Accenture, BCG and McKinsey, combined, more than 19,000 leaders and employees at all levels.",
    "portada": [
      {
        "id": "h-2026-11-accenture-pulso-cambio",
        "industria": null,
        "postura_es": "La IA eleva el ritmo de trabajo de los equipos",
        "postura_en": "AI is raising teams’ pace of work",
        "dato_es": "50%",
        "dato_en": "50%",
        "texto_es": "de los empleados dice que la IA elevó el ritmo esperado de su trabajo y la necesidad de revisar lo que produce",
        "texto_en": "of employees say AI has raised the expected pace of their work and the need to review what it produces"
      },
      {
        "id": "h-2026-11-deloitte-directorios-ia",
        "industria": null,
        "postura_es": "el bienestar casi no llega a los directorios",
        "postura_en": "well-being barely reaches boards",
        "dato_es": "9%",
        "dato_en": "9%",
        "texto_es": "de los directores y altos ejecutivos señala el bienestar de los empleados como el tema más frecuente cuando su directorio trata el efecto de la tecnología en las personas",
        "texto_en": "of directors and senior executives name employee well-being as the most frequent topic when their board discusses technology's effect on people"
      }
    ],
    "portada_conector_es": "pero",
    "portada_conector_en": "but",
    "coinciden_titulo_es": "Lo que se repite en cuatro estudios",
    "coinciden_titulo_en": "What repeats across four studies",
    "coinciden_intro_es": "Desde el directorio, la alta dirección y los equipos, los cuatro estudios describen las mismas cinco etapas: pocas empresas tienen una estrategia sobre el efecto de la IA en las personas, los procesos no se rediseñan, la comunicación sobre la IA no llega con claridad, el ritmo de trabajo sube y la carga se siente más en los equipos.",
    "coinciden_intro_en": "From the board, senior leaders and teams, the four studies describe the same five stages: few companies have a strategy for AI's effect on people, processes are not redesigned, communication about AI does not land clearly, the pace of work rises and the load is felt more by teams.",
    "cadena": [
      {
        "id": "h-2026-11-deloitte-directorios-ia",
        "dato": "16%",
        "titulo_es": "Falta la estrategia sobre las personas",
        "titulo_en": "The people strategy is missing",
        "texto_es": "de los miembros de directorios y altos ejecutivos dice que su organización ya tiene una estrategia establecida sobre el impacto de la tecnología en su fuerza laboral.",
        "texto_en": "of board members and senior executives say their organization already has an established strategy for technology's impact on its workforce."
      },
      {
        "id": "h-2026-11-accenture-pulso-cambio",
        "dato": "15%",
        "titulo_es": "El trabajo no se rediseña",
        "titulo_en": "Work is not redesigned",
        "texto_es": "de los líderes de alta dirección rediseña sus procesos de punta a punta mientras la IA se extiende en la organización.",
        "texto_en": "of C-suite leaders are redesigning their processes end to end as AI spreads across the organization."
      },
      {
        "id": "h-2026-11-bcg-ia-trabajo",
        "dato": "33%",
        "titulo_es": "La comunicación no llega con claridad",
        "titulo_en": "Communication does not land clearly",
        "texto_es": "de los encuestados indica que sus líderes comunican con claridad sobre la IA. Entre los empleados de primera línea, solo 36% se siente preparado para usarla.",
        "texto_en": "of respondents say their leaders communicate clearly about AI. Among frontline employees, only 36% feel prepared to use it."
      },
      {
        "id": "h-2026-11-accenture-pulso-cambio",
        "dato": "50%",
        "titulo_es": "Sube el ritmo de trabajo",
        "titulo_en": "The pace of work rises",
        "texto_es": "de los empleados señala que la IA elevó la velocidad esperada del trabajo y la necesidad de revisar lo que produce.",
        "texto_en": "of employees say AI has raised the expected pace of work and the need to review what it produces."
      },
      {
        "id": "h-2026-11-mckinsey-estado-ia",
        "dato": "47% vs. 31%",
        "titulo_es": "La carga se siente más en los equipos",
        "titulo_en": "The load is felt more by teams",
        "texto_es": "47% de los mandos medios y colaboradores que usan IA reporta al menos un efecto negativo, frente a 31% de los ejecutivos y gerentes sénior.",
        "texto_en": "47% of middle managers and individual contributors who use AI report at least one negative effect, compared with 31% of executives and senior managers."
      }
    ],
    "coinciden": [
      {
        "titulo_es": "Menos de 2 de cada 10 organizaciones definieron cómo cambia el trabajo con la tecnología",
        "titulo_en": "Fewer than 2 in 10 organizations have defined how work changes with technology",
        "lados": [
          {
            "id": "h-2026-11-deloitte-directorios-ia",
            "industria": null,
            "etiqueta_es": "Directorios",
            "etiqueta_en": "Boards",
            "dato_es": "16%",
            "dato_en": "16%",
            "texto_es": "de los directores y altos ejecutivos dice que su organización tiene una estrategia definida sobre el efecto de la tecnología en sus empleados",
            "texto_en": "of directors and senior executives say their organization has a defined strategy on technology's effect on its employees",
            "v": 16
          },
          {
            "id": "h-2026-11-accenture-pulso-cambio",
            "industria": null,
            "etiqueta_es": "Alta dirección",
            "etiqueta_en": "Senior leadership",
            "dato_es": "15%",
            "dato_en": "15%",
            "texto_es": "de los líderes de alta dirección rediseña sus procesos de punta a punta",
            "texto_en": "of senior leaders are redesigning their processes end to end",
            "v": 15
          }
        ],
        "lectura_es": "En el estudio de Deloitte, solo 16% de los directores y altos ejecutivos dice que su organización tiene una estrategia definida sobre el efecto de la tecnología en sus empleados; otro 51% todavía la está desarrollando. En el de Accenture, 15% de los líderes de alta dirección rediseña sus procesos de punta a punta.\n\nDesde dos niveles distintos, los estudios llegan a una proporción casi idéntica: en más de 8 de cada 10 casos, todavía no se decidió cómo cambia el trabajo. Mientras tanto, el cambio ya ocurre en los equipos: según Accenture, 50% de los empleados trabaja a un ritmo mayor y revisa más lo que produce la IA, y según BCG, 41% de quienes la usan con frecuencia reporta una mayor carga mental.",
        "lectura_en": "In Deloitte's study, only 16% of directors and senior executives say their organization has a defined strategy on technology's effect on its employees; another 51% are still developing one. In Accenture's, 15% of senior leaders are redesigning their processes end to end.\n\nFrom two different levels, the studies arrive at an almost identical share: in more than 8 in 10 cases, it has not yet been decided how work changes. Meanwhile, the change is already happening in teams: according to Accenture, 50% of employees work at a faster pace and review more of what AI produces, and according to BCG, 41% of frequent users report a heavier mental load.",
        "nota_es": "Deloitte mide la proporción de organizaciones con una estrategia definida, según sus directores y altos ejecutivos; Accenture, la proporción de líderes de alta dirección que rediseña procesos. Son medidas distintas de un mismo avance pendiente, no la misma cifra.",
        "nota_en": "Deloitte measures the share of organizations with a defined strategy, according to their directors and senior executives; Accenture, the share of senior leaders redesigning processes. They are different measures of the same pending progress, not the same figure.",
        "tarjeta_es": "Menos de 2 de cada 10 organizaciones definieron cómo cambia el trabajo con la tecnología",
        "tarjeta_en": "Fewer than 2 in 10 organizations have defined how work changes with technology",
        "resumen_es": "Los directores y los líderes de alta dirección dan cifras casi idénticas: 16% y 15%.",
        "resumen_en": "Directors and senior leaders give almost identical figures: 16% and 15%.",
        "eje_es": "Avance en la definición de cómo cambia el trabajo",
        "eje_en": "Progress in defining how work changes",
        "sub_es": "Desde el directorio y desde la alta dirección, el rediseño del trabajo sigue pendiente.",
        "sub_en": "From the board and from senior leadership, the redesign of work is still pending."
      }
    ],
    "difieren_intro_es": "Donde los estudios llegan a conclusiones distintas sobre una misma pregunta.",
    "difieren_intro_en": "Where the studies reach different conclusions on the same question.",
    "difieren": [
      {
        "titulo_es": "Los empleados se sienten más seguros en su puesto, pero más personas esperan recortes en su organización",
        "titulo_en": "Employees feel more secure in their jobs, but more people expect cuts in their organization",
        "lados": [
          {
            "id": "h-2026-11-accenture-pulso-cambio",
            "industria": null,
            "etiqueta_es": "Empleados",
            "etiqueta_en": "Employees",
            "dato_es": "66%",
            "dato_en": "66%",
            "texto_es": "de los empleados se siente seguro en su puesto, frente a 48% en la medición de enero",
            "texto_en": "of employees feel secure in their jobs, up from 48% in the January survey",
            "v": 66
          },
          {
            "id": "h-2026-11-mckinsey-estado-ia",
            "industria": null,
            "etiqueta_es": "Personas de todos los niveles",
            "etiqueta_en": "People at all levels",
            "dato_es": "39%",
            "dato_en": "39%",
            "texto_es": "de las personas encuestadas espera que la IA reduzca el número de empleados de su organización el próximo año, frente a 32% en la edición anterior",
            "texto_en": "of respondents expect AI to reduce their organization's number of employees next year, up from 32% in the previous edition",
            "v": 39
          }
        ],
        "lectura_es": "En el estudio de Accenture, 66% de los empleados se siente seguro en su puesto, 18 puntos más que en la medición de enero. En el de McKinsey, la proporción de personas que espera que la IA reduzca el número de empleados de su organización el próximo año sube de 32% a 39%.\n\nSi bien los empleados se sienten hoy más seguros, la expectativa de recortes crece en el mismo período. Una cifra mide el presente y la otra, el próximo año, por lo que ambas pueden ser ciertas a la vez. Sin embargo, si los recortes previstos se concretan, esa seguridad puede no sostenerse.",
        "lectura_en": "In Accenture's study, 66% of employees feel secure in their jobs, 18 points more than in the January survey. In McKinsey's, the share of people who expect AI to reduce their organization's number of employees next year rises from 32% to 39%.\n\nWhile employees feel more secure today, expectations of cuts are growing over the same period. One figure measures the present and the other next year, so both can be true at once. However, if the expected cuts materialize, that security may not last.",
        "nota_es": "Accenture pregunta a empleados por su seguridad en el puesto hoy; McKinsey pregunta a personas de todos los niveles qué esperan para su organización el próximo año. Ambas miden la percepción sobre el empleo frente a la IA, una en el presente y otra como expectativa.",
        "nota_en": "Accenture asks employees about their job security today; McKinsey asks people at all levels what they expect for their organization next year. Both measure perceptions of jobs in the face of AI, one in the present and the other as an expectation.",
        "tarjeta_es": "Los empleados se sienten más seguros en su puesto, pero más personas esperan recortes en su organización",
        "tarjeta_en": "Employees feel more secure in their jobs, but more people expect cuts in their organization",
        "resumen_es": "Accenture registra 18 puntos más de seguridad laboral que en enero, mientras que McKinsey registra 7 puntos más de expectativa de recortes.",
        "resumen_en": "Accenture records 18 more points of job security than in January, while McKinsey records 7 more points of expected cuts.",
        "sub_es": "La tranquilidad que hoy sienten los empleados puede no resistir los recortes que ya se anticipan.",
        "sub_en": "The reassurance employees feel today may not withstand the cuts already expected.",
        "eje_es": "Percepción sobre el empleo frente a la IA",
        "eje_en": "Perceptions of jobs in the face of AI"
      }
    ],
    "dicen": [
      {
        "id": "h-2026-11-deloitte-directorios-ia",
        "postura_es": "La IA entra al directorio antes que su efecto en las personas.",
        "postura_en": "AI reaches the board before its effect on people does.",
        "dato_es": "16%",
        "dato_en": "16%",
        "frase_es": "de las organizaciones tiene una estrategia establecida sobre el impacto de la tecnología en su fuerza laboral, según sus directores y altos ejecutivos.",
        "frase_en": "of organizations have an established strategy for technology's impact on their workforce, according to their directors and senior executives."
      },
      {
        "id": "h-2026-11-accenture-pulso-cambio",
        "postura_es": "La IA se extiende sin rediseñar los procesos.",
        "postura_en": "AI spreads without processes being redesigned.",
        "dato_es": "15%",
        "dato_en": "15%",
        "frase_es": "de los líderes de alta dirección rediseña sus procesos de punta a punta, mientras 50% de los empleados percibe más velocidad y más revisión del trabajo.",
        "frase_en": "of C-suite leaders are redesigning their processes end to end, while 50% of employees perceive a faster pace and more review of work."
      },
      {
        "id": "h-2026-11-bcg-ia-trabajo",
        "postura_es": "Los equipos usan la IA sin formación suficiente ni comunicación clara.",
        "postura_en": "Teams use AI without enough training or clear communication.",
        "dato_es": "33%",
        "dato_en": "33%",
        "frase_es": "de los encuestados indica que sus líderes comunican con claridad sobre la IA; 74% de los empleados de primera línea ya la usa con regularidad.",
        "frase_en": "of respondents say their leaders communicate clearly about AI; 74% of frontline employees already use it regularly."
      },
      {
        "id": "h-2026-11-mckinsey-estado-ia",
        "postura_es": "Los efectos negativos de la IA se sienten más en los equipos que en la alta dirección.",
        "postura_en": "AI's negative effects are felt more by teams than by senior leaders.",
        "dato_es": "47% vs. 31%",
        "dato_en": "47% vs. 31%",
        "frase_es": "47% de los mandos medios y colaboradores que usan IA reporta un efecto negativo, frente a 31% de los ejecutivos y gerentes sénior.",
        "frase_en": "47% of middle managers and individual contributors who use AI report a negative effect, compared with 31% of executives and senior managers."
      }
    ],
    "alcance_titulo_es": "Un estudio mira desde el directorio; tres suman la voz de los equipos.",
    "alcance_titulo_en": "One study looks from the board; three add the voice of teams.",
    "alcance_es": "Deloitte encuestó a 806 miembros de directorios y altos ejecutivos de 53 países; Accenture, a 3,000 líderes de alta dirección y 3,000 empleados de 21 países; BCG, a 11,749 líderes, mandos medios y empleados de primera línea de 14 mercados; McKinsey, a 1,719 personas de todos los niveles de 97 países. A diferencia del cruce anterior, aquí la experiencia de los equipos se mide con su propia voz y no solo con la percepción de sus líderes.",
    "alcance_en": "Deloitte surveyed 806 board members and senior executives in 53 countries; Accenture, 3,000 C-suite leaders and 3,000 employees in 21 countries; BCG, 11,749 leaders, middle managers and frontline employees in 14 markets; McKinsey, 1,719 people at all levels in 97 countries. Unlike the previous cross-read, the experience of teams here is measured in their own voice, not only through their leaders' perception.",
    "mirada_es": null,
    "mirada_en": null,
    "preguntas_es": [
      "¿Qué información recibe el directorio sobre la experiencia de los equipos que ya usan IA, más allá de la productividad?",
      "¿Qué decisiones se tomaron sobre cómo usar el tiempo que la IA libera en cada equipo?",
      "¿Qué saben los mandos medios sobre cómo cambia su rol y el de sus equipos?",
      "¿Cómo se miden la carga de trabajo y el bienestar de quienes usan la IA todos los días?"
    ],
    "preguntas_en": [
      "What information does the board receive about the experience of teams already using AI, beyond productivity?",
      "What decisions have been made about how to use the time AI frees up in each team?",
      "What do middle managers know about how their role and their teams' roles are changing?",
      "How are the workload and well-being of those who use AI every day measured?"
    ],
    "lectura_min": 4,
    "patron_titulo_es": "Cinco pasos, cuatro estudios",
    "patron_titulo_en": "Five steps, four studies",
    "patron_intro_es": "Pocas empresas definieron cómo cambia el trabajo con la IA; el ritmo sube y la carga se siente más en los equipos que en la alta dirección. Cada paso muestra su dato.",
    "patron_intro_en": "Few companies have defined how work changes with AI; the pace rises and the load is felt more by teams than by senior leaders. Each step shows its data point.",
    "alcance_corto_es": "Un estudio encuesta a directores y altos ejecutivos (Deloitte, 806) y tres incluyen a empleados: Accenture, 3,000 líderes y 3,000 empleados; BCG, 11,749 personas de todos los niveles; McKinsey, 1,719 personas de todos los niveles.",
    "alcance_corto_en": "One study surveys directors and senior executives (Deloitte, 806) and three include employees: Accenture, 3,000 leaders and 3,000 employees; BCG, 11,749 people at all levels; McKinsey, 1,719 people at all levels.",
    "muestras": {
      "Deloitte": {
        "es": "806 directores y altos ejecutivos",
        "en": "806 directors and senior executives"
      },
      "Accenture": {
        "es": "3,000 líderes y 3,000 empleados",
        "en": "3,000 leaders and 3,000 employees"
      },
      "BCG": {
        "es": "11,749 personas",
        "en": "11,749 people"
      },
      "McKinsey & Company": {
        "es": "1,719 personas",
        "en": "1,719 people"
      }
    }
  },
  {
    "id": "i-2026-11-liderazgo-confianza-coherencia",
    "numero": "03",
    "publicado": "2026-11-16",
    "tema": "liderazgo_cultura",
    "industrias": [],
    "estudios": [
      "h-2026-10-edelman-confianza",
      "h-2026-11-gallup-compromiso-eeuu",
      "h-2026-11-pwc-confianza-ceo",
      "h-2026-11-gptw-latam",
      "h-2026-11-kornferry-workforce"
    ],
    "titulo_es": "Los CEO creen que cuidan a su gente,",
    "titulo2_es": "pero los empleados no lo sienten así.",
    "titulo_en": "CEOs believe they care for their people,",
    "titulo2_en": "but employees do not feel it.",
    "corto_es": "El cuidado de los colaboradores",
    "corto_en": "Caring for employees",
    "resumen_es": "Edelman, Gallup, PwC, Great Place to Work y Korn Ferry miden la confianza de los empleados en sus líderes. En conjunto, muestran una distancia entre lo que los CEO creen transmitir y lo que los empleados perciben. Sin embargo, la confianza se sostiene donde los líderes actúan de acuerdo con lo que dicen.",
    "resumen_en": "Edelman, Gallup, PwC, Great Place to Work and Korn Ferry measure employees' trust in their leaders. Together, they show a gap between what CEOs believe they convey and what employees perceive. However, trust holds where leaders act in line with what they say.",
    "bajada_es": "Cinco estudios recientes miden la relación entre los empleados y sus líderes. Coinciden en que cerca de 50% confía en lo que comunican sus líderes, mientras que las expectativas sobre el trabajo son cada vez menos claras. Sin embargo, las empresas donde los líderes actúan de acuerdo con lo que dicen conservan la confianza y el compromiso de sus equipos.",
    "bajada_en": "Five recent studies measure the relationship between employees and their leaders. They agree that about 50% trust what their leaders communicate, while expectations about work are becoming less clear. However, companies where leaders act in line with what they say keep the trust and commitment of their teams.",
    "tesis_es": "Cinco estudios (Edelman, Gallup, PwC, Great Place to Work y Korn Ferry) miden la relación entre los empleados y sus líderes, y dos de ellos coinciden en que **la credibilidad de los líderes no está ganada**. En las empresas típicas de Latinoamérica, solo 52% de los empleados ve coherencia entre lo que dicen y hacen sus líderes, mientras que, entre quienes vivieron mal un cambio, la confianza en el CEO es de 49%.",
    "tesis_en": "Five studies (Edelman, Gallup, PwC, Great Place to Work and Korn Ferry) measure the relationship between employees and their leaders, and two of them agree that **leaders' credibility is not a given**. In typical companies in Latin America, only 52% of employees see consistency between what their leaders say and do, while among those who experienced a change badly, trust in the CEO is 49%.",
    "universo_es": "Cinco estudios independientes, cada uno con su propia muestra, que van desde 128 empleados (PwC) hasta más de 2.4 millones (Great Place to Work).",
    "universo_en": "Five independent studies, each with its own sample, ranging from 128 employees (PwC) to more than 2.4 million (Great Place to Work).",
    "portada": [
      {
        "id": "h-2026-11-kornferry-workforce",
        "industria": null,
        "postura_es": "Los CEO creen que su empresa cuida a su gente",
        "postura_en": "CEOs believe their company cares for its people",
        "dato_es": "85%",
        "dato_en": "85%",
        "texto_es": "de los CEO de EE.UU. afirma que su empresa se preocupa por sus colaboradores",
        "texto_en": "of U.S. CEOs say their company cares about its employees"
      },
      {
        "id": "h-2026-11-gallup-compromiso-eeuu",
        "industria": null,
        "postura_es": "la mayoría de los empleados no lo siente así",
        "postura_en": "most employees do not feel that way",
        "dato_es": "37%",
        "dato_en": "37%",
        "texto_es": "de los empleados de EE.UU. siente que su jefe o alguien en el trabajo se preocupa por él como persona",
        "texto_en": "of U.S. employees feel that their manager or someone at work cares about them as a person"
      }
    ],
    "portada_conector_es": "si bien",
    "portada_conector_en": "while",
    "coinciden_titulo_es": "Lo que se repite en cinco estudios",
    "coinciden_titulo_en": "What repeats across five studies",
    "coinciden_intro_es": "Desde distintas muestras de empleados, los cinco estudios describen las mismas cinco etapas: el cambio se vuelve permanente, una mala experiencia reduce la confianza en el CEO, las expectativas se vuelven difusas, la comunicación de resultados no convence del todo, y los CEO y los empleados ven realidades distintas.",
    "coinciden_intro_en": "Across different samples of employees, the five studies describe the same five stages: change becomes constant, a bad experience reduces trust in the CEO, expectations become blurred, communication about results is not fully convincing, and CEOs and employees see different realities.",
    "cadena": [
      {
        "id": "h-2026-10-edelman-confianza",
        "dato": "76%",
        "titulo_es": "El cambio es permanente",
        "titulo_en": "Change is constant",
        "texto_es": "de los colaboradores vivió al menos una transformación importante en los últimos 12 meses, y 42% vivió tres o más.",
        "texto_en": "of employees went through at least one major transformation in the past 12 months, and 42% went through three or more."
      },
      {
        "id": "h-2026-10-edelman-confianza",
        "dato": "82% → 49%",
        "titulo_es": "Un cambio mal vivido cuesta confianza",
        "titulo_en": "A poorly experienced change costs trust",
        "texto_es": "Es la caída de la confianza de los colaboradores en su CEO cuando una transformación se vive de forma negativa.",
        "texto_en": "This is the drop in employees' trust in their CEO when a transformation is experienced negatively."
      },
      {
        "id": "h-2026-11-gallup-compromiso-eeuu",
        "dato": "46%",
        "titulo_es": "Las expectativas se vuelven difusas",
        "titulo_en": "Expectations become blurred",
        "texto_es": "de los empleados en EE.UU. sabe qué se espera de su trabajo, frente a 61% en 2015.",
        "texto_en": "of U.S. employees know what is expected of them at work, compared with 61% in 2015."
      },
      {
        "id": "h-2026-11-pwc-confianza-ceo",
        "dato": "39%",
        "titulo_es": "La comunicación de resultados no convence del todo",
        "titulo_en": "Communication about results is not fully convincing",
        "texto_es": "de los empleados de grandes empresas de EE.UU. confía por completo o casi por completo en lo que su CEO informa sobre los resultados.",
        "texto_en": "of employees at large U.S. companies completely or nearly completely trust what their CEO reports on results."
      },
      {
        "id": "h-2026-11-kornferry-workforce",
        "dato": "85% vs. 46%",
        "titulo_es": "Los CEO y los empleados ven distinto",
        "titulo_en": "CEOs and employees see things differently",
        "texto_es": "En EE.UU., 85% de los CEO afirma que su organización se preocupa por sus colaboradores, frente a 46% de los colaboradores individuales.",
        "texto_en": "In the U.S., 85% of CEOs say their organization cares about its employees, compared with 46% of individual contributors."
      }
    ],
    "coinciden": [
      {
        "titulo_es": "Solo 52% de los empleados cree en la palabra de sus líderes",
        "titulo_en": "Only 52% of employees believe their leaders' word",
        "lados": [
          {
            "id": "h-2026-10-edelman-confianza",
            "industria": null,
            "etiqueta_es": "Tras un cambio mal vivido",
            "etiqueta_en": "After a poorly experienced change",
            "dato_es": "49%",
            "dato_en": "49%",
            "texto_es": "de los colaboradores que vivieron una transformación de forma negativa confía en su CEO, frente a 82% entre quienes la vivieron de forma positiva",
            "texto_en": "of employees who experienced a transformation negatively trust their CEO, compared with 82% among those who experienced it positively",
            "v": 49
          },
          {
            "id": "h-2026-11-gptw-latam",
            "industria": null,
            "etiqueta_es": "Empresas típicas de Latinoamérica",
            "etiqueta_en": "Typical companies in Latin America",
            "dato_es": "52%",
            "dato_en": "52%",
            "texto_es": "de los empleados de empresas típicas de Latinoamérica afirma que las acciones de sus líderes coinciden con sus palabras",
            "texto_en": "of employees at typical companies in Latin America say their leaders' actions match their words",
            "v": 52
          }
        ],
        "lectura_es": "En el estudio de Great Place to Work, 52% de los empleados de empresas típicas de Latinoamérica afirma que las acciones de sus líderes coinciden con lo que dicen. En el de Edelman, la confianza en el CEO es de 49% entre los colaboradores que vivieron una transformación de forma negativa, frente a 82% entre quienes la vivieron de forma positiva.\n\nPor caminos distintos, los dos estudios muestran que la credibilidad de los líderes no está ganada: Great Place to Work la sitúa en 52% de los empleados, mientras que Edelman muestra que baja cuando un cambio se vive mal. Para una empresa en transformación, cada cambio pone en juego esa credibilidad.",
        "lectura_en": "In Great Place to Work's study, 52% of employees at typical companies in Latin America say their leaders' actions match what they say. In Edelman's, trust in the CEO is 49% among employees who experienced a transformation negatively, compared with 82% among those who experienced it positively.\n\nBy different paths, the two studies show that leaders' credibility is not a given: Great Place to Work puts it at 52% of employees, while Edelman shows that it falls when a change goes badly. For a company in transformation, every change puts that credibility at stake.",
        "nota_es": "Edelman mide cuánto confían en su CEO los colaboradores de 10 países que vivieron una transformación de forma negativa; Great Place to Work, la coherencia que perciben los empleados de empresas típicas de Latinoamérica, con datos de marzo de 2024. Son medidas distintas de la credibilidad de los líderes, no la misma cifra.",
        "nota_en": "Edelman measures how much employees in 10 countries who experienced a transformation negatively trust their CEO; Great Place to Work, the consistency perceived by employees at typical companies in Latin America, with data from March 2024. They are different measures of leaders' credibility, not the same figure.",
        "tarjeta_es": "Solo 52% de los empleados cree en la palabra de sus líderes",
        "tarjeta_en": "Only 52% of employees believe their leaders' word",
        "resumen_es": "Entre quienes vivieron mal una transformación, la confianza en el CEO es de 49%, frente a 82% entre quienes la vivieron bien.",
        "resumen_en": "Among those who experienced a transformation badly, trust in the CEO is 49%, compared with 82% among those who experienced it well.",
        "eje_es": "Empleados que confían en la palabra de sus líderes",
        "eje_en": "Employees who trust their leaders' word",
        "sub_es": "La forma en que se vive cada cambio define cuánto se cree en los líderes.",
        "sub_en": "How each change is experienced shapes how much leaders are believed."
      }
    ],
    "difieren_intro_es": "Donde los estudios llegan a conclusiones distintas sobre una misma pregunta.",
    "difieren_intro_en": "Where the studies reach different conclusions on the same question.",
    "difieren": [],
    "dicen": [
      {
        "id": "h-2026-10-edelman-confianza",
        "postura_es": "La forma de ejecutar el cambio define la confianza en el CEO.",
        "postura_en": "The way change is executed defines trust in the CEO.",
        "dato_es": "82% → 49%",
        "dato_en": "82% → 49%",
        "frase_es": "Es la caída de la confianza en el CEO tras una transformación negativa; en el jefe directo, baja de 85% a 60%.",
        "frase_en": "This is the drop in trust in the CEO after a negative transformation; in the direct manager, it falls from 85% to 60%."
      },
      {
        "id": "h-2026-11-gallup-compromiso-eeuu",
        "postura_es": "Sin claridad ni cuidado, el compromiso cae.",
        "postura_en": "Without clarity or care, engagement falls.",
        "dato_es": "29%",
        "dato_en": "29%",
        "frase_es": "de los empleados en EE.UU. está comprometido con su trabajo, el nivel más bajo desde 2011; solo 46% sabe qué se espera de él.",
        "frase_en": "of U.S. employees are engaged, the lowest level since 2011; only 46% know what is expected of them."
      },
      {
        "id": "h-2026-11-pwc-confianza-ceo",
        "postura_es": "La credibilidad del CEO se juega en cómo comunica los resultados.",
        "postura_en": "CEO credibility depends on how results are communicated.",
        "dato_es": "39%",
        "dato_en": "39%",
        "frase_es": "de los empleados de grandes empresas de EE.UU. confía plenamente en lo que su CEO informa sobre los resultados.",
        "frase_en": "of employees at large U.S. companies fully trust what their CEO reports on results."
      },
      {
        "id": "h-2026-11-gptw-latam",
        "postura_es": "La coherencia de los líderes distingue a las culturas de alta confianza.",
        "postura_en": "Leaders' consistency sets high-trust cultures apart.",
        "dato_es": "Casi 90% vs. 52%",
        "dato_en": "Nearly 90% vs. 52%",
        "frase_es": "Es la proporción de empleados que ve coherencia entre lo que dicen y hacen sus líderes, en las mejores empresas de Latinoamérica y en las empresas típicas de la región.",
        "frase_en": "This is the share of employees who see consistency between what their leaders say and do, at the best workplaces in Latin America and at typical companies in the region."
      },
      {
        "id": "h-2026-11-kornferry-workforce",
        "postura_es": "Los CEO y los empleados ven realidades distintas.",
        "postura_en": "CEOs and employees see different realities.",
        "dato_es": "85% vs. 46%",
        "dato_en": "85% vs. 46%",
        "frase_es": "En EE.UU., 85% de los CEO afirma que su organización se preocupa por sus colaboradores, frente a 46% de los colaboradores individuales.",
        "frase_en": "In the U.S., 85% of CEOs say their organization cares about its employees, compared with 46% of individual contributors."
      }
    ],
    "alcance_titulo_es": "Los cinco estudios escuchan a los empleados; Korn Ferry suma la mirada de los CEO.",
    "alcance_titulo_en": "All five studies listen to employees; Korn Ferry adds the view of CEOs.",
    "alcance_es": "Edelman encuestó a 10,018 colaboradores de 10 países; Gallup, a 21,648 adultos de EE.UU.; PwC, a 552 empleados de EE.UU., con resultados de los 128 que trabajan en empresas de 10,000 o más; Great Place to Work, a más de 2.4 millones de empleados de Latinoamérica; Korn Ferry, a más de 16,000 profesionales de todos los roles en 11 mercados. La muestra de PwC es acotada y la comparación de Great Place to Work con las empresas típicas proviene de un estudio de marzo de 2024.",
    "alcance_en": "Edelman surveyed 10,018 employees in 10 countries; Gallup, 21,648 U.S. adults; PwC, 552 U.S. employees, with results from the 128 who work at companies with 10,000 or more; Great Place to Work, more than 2.4 million employees in Latin America; Korn Ferry, more than 16,000 professionals in all roles across 11 markets. PwC's sample is limited, and Great Place to Work's comparison with typical companies comes from a March 2024 study.",
    "mirada_es": null,
    "mirada_en": null,
    "preguntas_es": [
      "¿Cómo se mide la confianza de los equipos después de cada transformación importante?",
      "¿Qué tan claro tiene cada persona lo que se espera de su trabajo en medio de los cambios en curso?",
      "¿Qué distancia existe entre lo que los CEO creen transmitir y lo que los empleados perciben?",
      "¿Qué decisiones recientes de los líderes pueden leerse como coherentes, o no, con lo que comunicaron?"
    ],
    "preguntas_en": [
      "How is teams' trust measured after each major transformation?",
      "How clear is each person about what is expected of their work amid ongoing changes?",
      "What distance exists between what CEOs believe they convey and what employees perceive?",
      "Which recent decisions by leaders could be read as consistent, or not, with what they communicated?"
    ],
    "lectura_min": 4,
    "patron_titulo_es": "Cinco pasos, cinco estudios",
    "patron_titulo_en": "Five steps, five studies",
    "patron_intro_es": "El cambio es permanente y, cuando se vive mal, la confianza en el CEO cae; las expectativas se vuelven difusas, y los CEO y los empleados ven realidades distintas. Cada paso muestra su dato.",
    "patron_intro_en": "Change is constant and, when it is poorly experienced, trust in the CEO falls; expectations become blurred, and CEOs and employees see different realities. Each step shows its data point.",
    "alcance_corto_es": "Los cinco escuchan a los empleados: Edelman, 10,018 en 10 países; Gallup, 21,648 en EE.UU.; PwC, 128 de grandes empresas de EE.UU.; Great Place to Work, más de 2.4 millones en Latinoamérica; Korn Ferry, más de 16,000 profesionales, incluidos CEO.",
    "alcance_corto_en": "All five listen to employees: Edelman, 10,018 in 10 countries; Gallup, 21,648 in the U.S.; PwC, 128 at large U.S. companies; Great Place to Work, more than 2.4 million in Latin America; Korn Ferry, more than 16,000 professionals, including CEOs.",
    "muestras": {
      "Edelman": {
        "es": "10,018 colaboradores",
        "en": "10,018 employees"
      },
      "Gallup": {
        "es": "21,648 adultos",
        "en": "21,648 adults"
      },
      "PwC": {
        "es": "128 empleados (de 552)",
        "en": "128 employees (of 552)"
      },
      "Great Place to Work": {
        "es": "Más de 2.4 millones de empleados",
        "en": "More than 2.4 million employees"
      },
      "Korn Ferry": {
        "es": "Más de 16,000 profesionales",
        "en": "More than 16,000 professionals"
      }
    }
  },
  {
    "id": "i-2026-11-ia-roles-inversion-personas",
    "numero": "04",
    "publicado": "2026-11-16",
    "tema": "ia_personas",
    "industrias": [],
    "estudios": [
      "h-2026-10-ey-ceo",
      "h-2026-10-kpmg-ceo-eeuu",
      "h-2026-10-pwc-hopes-fears",
      "h-2026-11-gallup-ia-beneficios",
      "h-2026-11-deloitte-agentes-ia"
    ],
    "titulo_es": "Las empresas rediseñan los puestos,",
    "titulo2_es": "pero no preparan a las personas al mismo ritmo.",
    "titulo_en": "Companies are redesigning jobs,",
    "titulo2_en": "but are not preparing people at the same pace.",
    "corto_es": "Puestos y habilidades",
    "corto_en": "Jobs and skills",
    "resumen_es": "EY, KPMG, PwC, Gallup y Deloitte analizan el efecto de la IA en el trabajo desde los CEO, los líderes y los trabajadores. En conjunto, muestran que las empresas rediseñan los puestos, pero invierten poco en preparar a las personas que los ocupan.",
    "resumen_en": "EY, KPMG, PwC, Gallup and Deloitte analyze AI's effect on work from the perspective of CEOs, leaders and workers. Together, they show that companies are redesigning jobs but investing little in preparing the people who fill them.",
    "bajada_es": "Cinco estudios recientes coinciden en que la IA cambia sobre todo el contenido de los puestos, más que el número de empleados. Cerca de 50% de los CEO y líderes reconoce que la preparación de las personas va detrás de la tecnología, mientras que los trabajadores perciben menos apoyo para aprender y, en parte, más responsabilidades.",
    "bajada_en": "Five recent studies agree that AI mainly changes the content of jobs rather than the number of employees. About 50% of CEOs and leaders acknowledge that people's preparation lags behind the technology, while workers perceive less support for learning and, in part, more responsibilities.",
    "tesis_es": "EY, KPMG y Deloitte encuestan a CEO y líderes, y PwC y Gallup, a trabajadores, sobre cómo la IA cambia el trabajo. **EY y Deloitte coinciden en que cerca de 50% de los líderes reconoce que su empresa no prepara a las personas al ritmo de la IA**, mientras que KPMG y EY discrepan sobre cuánto invierten los CEO en formar a sus equipos.",
    "tesis_en": "EY, KPMG and Deloitte survey CEOs and leaders, and PwC and Gallup survey workers, about how AI is changing work. **EY and Deloitte agree that about 50% of leaders acknowledge their company is not preparing people at the pace of AI**, while KPMG and EY disagree on how much CEOs invest in developing their teams.",
    "universo_es": "Cinco estudios independientes, cada uno con su propia muestra: EY, KPMG y Deloitte encuestaron en conjunto a 2,101 CEO y líderes; PwC y Gallup, a 64,846 trabajadores.",
    "universo_en": "Five independent studies, each with its own sample: EY, KPMG and Deloitte surveyed a combined 2,101 CEOs and leaders; PwC and Gallup, 64,846 workers.",
    "portada": [
      {
        "id": "h-2026-10-kpmg-ceo-eeuu",
        "industria": null,
        "postura_es": "Los puestos ya se están rediseñando",
        "postura_en": "Jobs are already being redesigned",
        "dato_es": "86%",
        "dato_en": "86%",
        "texto_es": "de los CEO de grandes empresas de EE.UU. rediseña roles por la IA",
        "texto_en": "of CEOs of large U.S. companies are redesigning roles because of AI"
      },
      {
        "id": "h-2026-10-ey-ceo",
        "industria": null,
        "postura_es": "las habilidades no avanzan al mismo ritmo",
        "postura_en": "skills are not advancing at the same pace",
        "dato_es": "47%",
        "dato_en": "47%",
        "texto_es": "de los CEO de 21 países admite que su empresa no desarrolla habilidades al ritmo de la IA",
        "texto_en": "of CEOs in 21 countries admit their company is not developing skills at the pace of AI"
      }
    ],
    "portada_conector_es": "pero",
    "portada_conector_en": "but",
    "coinciden_titulo_es": "Lo que se repite en cinco estudios",
    "coinciden_titulo_en": "What repeats across five studies",
    "coinciden_intro_es": "Desde los CEO y desde los trabajadores, los cinco estudios describen las mismas cinco etapas: la IA cambia el contenido de los puestos, las empresas los rediseñan, las habilidades no avanzan al mismo ritmo, el apoyo para aprender disminuye y el tiempo ahorrado se convierte en más carga.",
    "coinciden_intro_en": "From CEOs and from workers, the five studies describe the same five stages: AI changes the content of jobs, companies redesign them, skills do not advance at the same pace, support for learning declines and time saved turns into more workload.",
    "cadena": [
      {
        "id": "h-2026-10-ey-ceo",
        "dato": "80%",
        "titulo_es": "La IA cambia el contenido del trabajo",
        "titulo_en": "AI changes the content of work",
        "texto_es": "de los CEO considera que en tres años la IA impactará más en los roles, las habilidades y la forma de trabajar que en el número de empleados.",
        "texto_en": "of CEOs believe that within three years AI will affect roles, skills and ways of working more than headcount."
      },
      {
        "id": "h-2026-10-kpmg-ceo-eeuu",
        "dato": "86%",
        "titulo_es": "El rediseño de roles ya empezó",
        "titulo_en": "Role redesign has already begun",
        "texto_es": "de los CEO de grandes empresas de EE.UU. está rediseñando roles, trayectorias profesionales y estructuras de equipo para la colaboración entre personas e IA.",
        "texto_en": "of CEOs of large U.S. companies are redesigning roles, career paths and team structures for collaboration between people and AI."
      },
      {
        "id": "h-2026-10-ey-ceo",
        "dato": "47%",
        "titulo_es": "Las habilidades van detrás",
        "titulo_en": "Skills lag behind",
        "texto_es": "de los CEO reconoce que su organización no desarrolla habilidades al ritmo de la innovación en IA.",
        "texto_en": "of CEOs acknowledge that their organization is not developing skills at the pace of AI innovation."
      },
      {
        "id": "h-2026-10-pwc-hopes-fears",
        "dato": "59% → 51%",
        "titulo_es": "El apoyo para aprender se percibe menor",
        "titulo_en": "Support for learning is perceived as lower",
        "texto_es": "Es la caída en la valoración que hacen los trabajadores de su acceso a recursos de aprendizaje y desarrollo, en un año en que 64% ya usó IA en su trabajo.",
        "texto_en": "This is the decline in workers' rating of their access to learning and development resources, in a year when 64% already used AI at work."
      },
      {
        "id": "h-2026-11-gallup-ia-beneficios",
        "dato": "31%",
        "titulo_es": "El tiempo ahorrado se convierte en más carga",
        "titulo_en": "Time saved turns into more workload",
        "texto_es": "de los trabajadores de EE.UU. que usan IA afirma que su empleador le pidió más responsabilidades a raíz de ella.",
        "texto_en": "of U.S. workers who use AI say their employer asked them to take on more responsibilities because of it."
      }
    ],
    "coinciden": [
      {
        "titulo_es": "Cerca de 50% de los líderes reconoce que su empresa no prepara a las personas al ritmo de la IA",
        "titulo_en": "About 50% of leaders acknowledge their company is not preparing people at the pace of AI",
        "lados": [
          {
            "id": "h-2026-10-ey-ceo",
            "industria": null,
            "etiqueta_es": "CEO de 21 países",
            "etiqueta_en": "CEOs in 21 countries",
            "dato_es": "47%",
            "dato_en": "47%",
            "texto_es": "de los CEO reconoce que su organización no desarrolla habilidades al ritmo de la innovación en IA",
            "texto_en": "of CEOs acknowledge that their organization is not developing skills at the pace of AI innovation",
            "v": 47
          },
          {
            "id": "h-2026-11-deloitte-agentes-ia",
            "industria": null,
            "etiqueta_es": "Líderes de EE.UU.",
            "etiqueta_en": "U.S. leaders",
            "dato_es": "50%",
            "dato_en": "50%",
            "texto_es": "de los líderes de empresas de EE.UU. que ya prueban agentes de IA considera que su organización no invierte lo suficiente en preparar a su fuerza laboral",
            "texto_en": "of leaders at U.S. companies already testing AI agents say their organization is not investing enough in preparing its workforce",
            "v": 50
          }
        ],
        "lectura_es": "En el estudio de EY, 47% de los CEO de grandes empresas de 21 países reconoce que su organización no desarrolla habilidades al ritmo de la IA. En el de Deloitte, 50% de los líderes de empresas de EE.UU. que ya prueban agentes de IA (sistemas que ejecutan tareas por sí solos) considera que su organización no invierte lo suficiente en preparar a su fuerza laboral. Del lado de los trabajadores, PwC registra que la valoración del acceso a recursos de aprendizaje bajó de 59% a 51% en un año.\n\nQue el rezago lo reconozcan quienes deciden dónde se invierte es significativo: no es un reclamo de los equipos, sino un pendiente que asumen los propios CEO y líderes. La pregunta deja de ser si existe el rezago y pasa a ser qué impide corregirlo.",
        "lectura_en": "In EY's study, 47% of CEOs of large companies in 21 countries acknowledge that their organization is not developing skills at the pace of AI. In Deloitte's, 50% of the leaders at U.S. companies already testing AI agents (systems that carry out tasks on their own) say their organization is not investing enough in preparing its workforce. On the workers' side, PwC records that the rating of access to learning resources fell from 59% to 51% in one year.\n\nThat the lag is acknowledged by those who decide where to invest is significant: it is not a complaint from teams, but a pending task that CEOs and leaders themselves accept. The question is no longer whether the lag exists, but what prevents it from being corrected.",
        "nota_es": "EY encuesta a 1,200 CEO de 21 países; Deloitte, a 501 líderes de empresas de EE.UU. que al menos prueban agentes de IA. Las preguntas no son idénticas (una habla de habilidades y la otra de inversión en la fuerza laboral), pero ambas miden si los líderes consideran suficiente lo que hacen para preparar a las personas.",
        "nota_en": "EY surveys 1,200 CEOs in 21 countries; Deloitte, 501 leaders at U.S. companies that are at least testing AI agents. The questions are not identical (one is about skills and the other about investment in the workforce), but both measure whether leaders consider what they do to prepare people sufficient.",
        "tarjeta_es": "Cerca de 50% de los líderes reconoce que su empresa no prepara a las personas al ritmo de la IA",
        "tarjeta_en": "About 50% of leaders acknowledge their company is not preparing people at the pace of AI",
        "resumen_es": "Así lo afirma 47% de los CEO encuestados por EY y 50% de los líderes encuestados por Deloitte.",
        "resumen_en": "So say 47% of the CEOs surveyed by EY and 50% of the leaders surveyed by Deloitte.",
        "eje_es": "Líderes que reconocen que su empresa no prepara a las personas al ritmo de la IA",
        "eje_en": "Leaders who acknowledge their company is not preparing people at the pace of AI",
        "sub_es": "Los trabajadores lo confirman: perciben menos apoyo para aprender que hace un año.",
        "sub_en": "Workers confirm it: they perceive less support for learning than a year ago."
      }
    ],
    "difieren_intro_es": "Donde los estudios llegan a conclusiones distintas sobre una misma pregunta.",
    "difieren_intro_en": "Where the studies reach different conclusions on the same question.",
    "difieren": [
      {
        "titulo_es": "Los CEO priorizan reentrenar a su talento, pero pocos reinvierten en sus equipos lo que ganan con la IA",
        "titulo_en": "CEOs prioritize reskilling their talent, but few reinvest in their teams what they gain from AI",
        "lados": [
          {
            "id": "h-2026-10-kpmg-ceo-eeuu",
            "industria": null,
            "etiqueta_es": "CEO de EE.UU.",
            "etiqueta_en": "U.S. CEOs",
            "dato_es": "83%",
            "dato_en": "83%",
            "texto_es": "de los CEO de grandes empresas de EE.UU. se enfoca en retener y reentrenar a su talento de alto potencial",
            "texto_en": "of CEOs of large U.S. companies focus on retaining and reskilling their high-potential talent",
            "v": 83
          },
          {
            "id": "h-2026-10-ey-ceo",
            "industria": null,
            "etiqueta_es": "CEO de 21 países",
            "etiqueta_en": "CEOs in 21 countries",
            "dato_es": "15%",
            "dato_en": "15%",
            "texto_es": "de los CEO afirma que las ganancias de productividad de la IA se reinvierten en el desarrollo de sus equipos",
            "texto_en": "of CEOs say AI productivity gains are reinvested in developing their teams",
            "v": 15
          }
        ],
        "lectura_es": "En el estudio de KPMG, 83% de los CEO de grandes empresas de EE.UU. afirma que se enfoca en retener y reentrenar a su talento de alto potencial. En el de EY, que encuesta a CEO de 21 países, solo 15% dice que las ganancias de productividad que deja la IA se reinvierten en desarrollar a sus equipos.\n\nLos dos estudios preguntan a CEO y obtienen respuestas que no encajan: la formación es prioridad como enfoque, pero rara vez como destino de los recursos. Para los equipos, la señal que cuenta es la segunda, ya que muestra adónde va el dinero.",
        "lectura_en": "In KPMG's study, 83% of CEOs of large U.S. companies say they focus on retaining and reskilling their high-potential talent. In EY's, which surveys CEOs in 21 countries, only 15% say the productivity gains AI delivers are reinvested in developing their teams.\n\nThe two studies ask CEOs and get answers that do not fit together: training is a priority as a focus, but rarely as a destination for resources. For teams, the signal that counts is the second, since it shows where the money goes.",
        "nota_es": "Ambos encuestan a CEO: KPMG, a 400 de grandes empresas de EE.UU.; EY, a 1,200 de 21 países. KPMG mide en qué se enfocan y se refiere solo al talento de alto potencial; EY mide adónde van las ganancias de productividad de la IA y se refiere a los equipos en general.",
        "nota_en": "Both survey CEOs: KPMG, 400 at large U.S. companies; EY, 1,200 in 21 countries. KPMG measures what they focus on and refers only to high-potential talent; EY measures where AI productivity gains go and refers to teams in general.",
        "tarjeta_es": "Los CEO priorizan reentrenar a su talento, pero pocos reinvierten en sus equipos lo que ganan con la IA",
        "tarjeta_en": "CEOs prioritize reskilling their talent, but few reinvest in their teams what they gain from AI",
        "resumen_es": "83% de los CEO de EE.UU. se enfoca en reentrenar a su talento clave (KPMG), pero solo 15% de los CEO de 21 países reinvierte en sus equipos las ganancias de la IA (EY).",
        "resumen_en": "83% of U.S. CEOs focus on reskilling their key talent (KPMG), but only 15% of CEOs in 21 countries reinvest AI gains in their teams (EY).",
        "sub_es": "La formación aparece como prioridad, pero no como destino de lo que la IA deja.",
        "sub_en": "Training appears as a priority, but not as the destination of what AI delivers.",
        "eje_es": "El desarrollo de las personas según los CEO",
        "eje_en": "People development according to CEOs"
      }
    ],
    "dicen": [
      {
        "id": "h-2026-10-ey-ceo",
        "postura_es": "Las ganancias de la IA casi no vuelven a las personas.",
        "postura_en": "AI gains barely return to people.",
        "dato_es": "15%",
        "dato_en": "15%",
        "frase_es": "de los CEO reinvierte en el desarrollo de sus equipos las ganancias de productividad de la IA, aunque 80% cree que la IA cambiará sobre todo los roles y las habilidades.",
        "frase_en": "of CEOs reinvest AI productivity gains in developing their teams, although 80% believe AI will mainly change roles and skills."
      },
      {
        "id": "h-2026-10-kpmg-ceo-eeuu",
        "postura_es": "La IA ya obliga a rediseñar la organización del trabajo.",
        "postura_en": "AI is already forcing a redesign of how work is organized.",
        "dato_es": "86%",
        "dato_en": "86%",
        "frase_es": "de los CEO de grandes empresas de EE.UU. está rediseñando roles; la brecha de habilidades (60%) encabeza sus desafíos de talento.",
        "frase_en": "of CEOs of large U.S. companies are redesigning roles; the skills gap (60%) tops their talent challenges."
      },
      {
        "id": "h-2026-10-pwc-hopes-fears",
        "postura_es": "Los trabajadores usan más la IA y perciben menos apoyo para aprender.",
        "postura_en": "Workers use AI more and perceive less support for learning.",
        "dato_es": "59% → 51%",
        "dato_en": "59% → 51%",
        "frase_es": "Es la caída en la valoración del acceso a recursos de aprendizaje, mientras 64% de los trabajadores ya usó IA en su trabajo.",
        "frase_en": "This is the decline in the rating of access to learning resources, while 64% of workers have already used AI at work."
      },
      {
        "id": "h-2026-11-gallup-ia-beneficios",
        "postura_es": "El tiempo que ahorra la IA puede convertirse en más carga.",
        "postura_en": "The time AI saves can turn into more workload.",
        "dato_es": "31%",
        "dato_en": "31%",
        "frase_es": "de los trabajadores de EE.UU. que usan IA recibió más responsabilidades a raíz de ella; entre los de 18 a 24 años, 38%.",
        "frase_en": "of U.S. workers who use AI were given more responsibilities because of it; among those aged 18 to 24, 38%."
      },
      {
        "id": "h-2026-11-deloitte-agentes-ia",
        "postura_es": "Se anticipa un cambio profundo en el empleo sin la inversión suficiente en las personas.",
        "postura_en": "Deep job change is anticipated without sufficient investment in people.",
        "dato_es": "72%",
        "dato_en": "72%",
        "frase_es": "de los líderes de EE.UU. espera cambios profundos en el empleo por los agentes de IA en dos a tres años, y 50% considera que no invierte lo suficiente en su fuerza laboral.",
        "frase_en": "of U.S. leaders expect deep job changes from AI agents within two to three years, and 50% say they are not investing enough in their workforce."
      }
    ],
    "alcance_titulo_es": "Tres estudios encuestan a CEO y líderes; dos, a los trabajadores.",
    "alcance_titulo_en": "Three studies survey CEOs and leaders; two survey workers.",
    "alcance_es": "EY encuestó a 1,200 CEO de 21 países; KPMG, a 400 CEO de grandes empresas de EE.UU.; Deloitte, a 501 líderes de organizaciones de EE.UU.; PwC, a 49,364 trabajadores de 48 países; Gallup, a 15,482 trabajadores de EE.UU. Por eso, el cruce permite comparar lo que deciden los CEO y líderes con lo que perciben los trabajadores, aunque en muestras distintas.",
    "alcance_en": "EY surveyed 1,200 CEOs in 21 countries; KPMG, 400 CEOs of large U.S. companies; Deloitte, 501 leaders at U.S. organizations; PwC, 49,364 workers in 48 countries; Gallup, 15,482 U.S. workers. As a result, the cross-read makes it possible to compare what CEOs and leaders decide with what workers perceive, although in different samples.",
    "mirada_es": null,
    "mirada_en": null,
    "preguntas_es": [
      "¿Qué parte de las ganancias de productividad de la IA se destina a desarrollar a los equipos?",
      "¿Qué roles se están rediseñando y qué formación acompaña a cada uno?",
      "¿Cómo se decide qué hacer con el tiempo que la IA ahorra, para que no se convierta solo en más carga?"
    ],
    "preguntas_en": [
      "What share of AI productivity gains goes to developing teams?",
      "Which roles are being redesigned, and what training accompanies each one?",
      "How is it decided what to do with the time AI saves, so that it does not simply become more workload?"
    ],
    "lectura_min": 4,
    "patron_titulo_es": "Cinco pasos, cinco estudios",
    "patron_titulo_en": "Five steps, five studies",
    "patron_intro_es": "La IA cambia el contenido del trabajo y los roles se rediseñan, pero las habilidades y el apoyo para aprender van detrás, y el tiempo ahorrado se convierte en más carga. Cada paso muestra su dato.",
    "patron_intro_en": "AI changes the content of work and roles are being redesigned, but skills and support for learning lag behind, and time saved turns into more workload. Each step shows its data point.",
    "alcance_corto_es": "Tres encuestan a CEO y líderes (EY, 1,200 CEO; KPMG, 400 CEO; Deloitte, 501 líderes) y dos a trabajadores (PwC, 49,364; Gallup, 15,482).",
    "alcance_corto_en": "Three survey CEOs and leaders (EY, 1,200 CEOs; KPMG, 400 CEOs; Deloitte, 501 leaders) and two survey workers (PwC, 49,364; Gallup, 15,482).",
    "muestras": {
      "EY-Parthenon": {
        "es": "1,200 CEO",
        "en": "1,200 CEOs"
      },
      "KPMG": {
        "es": "400 CEO",
        "en": "400 CEOs"
      },
      "PwC": {
        "es": "49,364 trabajadores",
        "en": "49,364 workers"
      },
      "Gallup": {
        "es": "15,482 trabajadores",
        "en": "15,482 workers"
      },
      "Deloitte": {
        "es": "501 líderes",
        "en": "501 leaders"
      }
    }
  },
  {
    "id": "i-2026-11-ia-uso-rediseno-trabajo",
    "numero": "05",
    "publicado": "2026-11-23",
    "tema": "ia_personas",
    "industrias": [
      "servicios_financieros"
    ],
    "estudios": [
      "h-2026-11-gallup-ia-tiempo",
      "h-2026-11-kpmg-global-ai-pulse",
      "h-2026-10-pwc-fs-ia",
      "h-2026-10-jll-latam-ia"
    ],
    "titulo_es": "Los equipos ya trabajan distinto con la IA,",
    "titulo2_es": "pero las empresas todavía no definen cómo cambia ese trabajo.",
    "titulo_en": "Teams already work differently with AI,",
    "titulo2_en": "but companies have not yet defined how that work changes.",
    "corto_es": "Uso y rediseño del trabajo",
    "corto_en": "AI use and work redesign",
    "resumen_es": "Gallup, KPMG, PwC y JLL analizan el uso de la IA en el trabajo desde los empleados y desde los líderes. En conjunto, muestran que los equipos ya trabajan distinto con la IA, mientras que las empresas todavía no definen cómo cambia ese trabajo.",
    "resumen_en": "Gallup, KPMG, PwC and JLL analyze the use of AI at work from the perspective of employees and leaders. Together, they show that teams already work differently with AI, while companies have not yet defined how that work changes.",
    "bajada_es": "Cuatro estudios recientes muestran que la IA ya cambia el trabajo diario, mientras que el rediseño de los procesos y las reglas de uso avanzan más lento. Si bien 32% de los empleados de EE.UU. encuestados por Gallup usa IA al menos algunas veces por semana, solo 50% de los ejecutivos de servicios financieros encuestados por PwC que proyectaron su impacto analizó cómo rediseñar los procesos.",
    "bajada_en": "Four recent studies show that AI is already changing daily work, while process redesign and usage rules are moving more slowly. While 32% of the U.S. employees surveyed by Gallup use AI at least a few times a week, only 50% of the financial services executives surveyed by PwC who modeled its impact have analyzed how to redesign processes.",
    "tesis_es": "Gallup encuesta a empleados, y PwC, KPMG y JLL, a ejecutivos y líderes, sobre cómo la IA cambia el trabajo. **Gallup y KPMG coinciden en que el uso frecuente de la IA supera 30% y crece**, mientras que PwC y KPMG muestran que rediseñar los procesos y fijar reglas de uso avanza más lento.",
    "tesis_en": "Gallup surveys employees, and PwC, KPMG and JLL survey executives and leaders, about how AI is changing work. **Gallup and KPMG agree that frequent AI use exceeds 30% and is growing**, while PwC and KPMG show that redesigning processes and setting usage rules is moving more slowly.",
    "universo_es": "Cuatro estudios independientes, cada uno con su propia muestra: PwC, KPMG y JLL encuestaron en conjunto a 3,285 ejecutivos y líderes; Gallup, a 21,648 empleados.",
    "universo_en": "Four independent studies, each with its own sample: PwC, KPMG and JLL surveyed a combined 3,285 executives and leaders; Gallup, 21,648 employees.",
    "portada": [
      {
        "id": "h-2026-11-gallup-ia-tiempo",
        "industria": null,
        "etiqueta_es": "Empleados",
        "etiqueta_en": "Employees",
        "postura_es": "Los equipos ya trabajan distinto con la IA",
        "postura_en": "Teams already work differently with AI",
        "dato_es": "88%",
        "dato_en": "88%",
        "texto_es": "de los empleados de EE.UU. que usan IA con frecuencia cambió cómo distribuye su tiempo de trabajo",
        "texto_en": "of U.S. employees who use AI frequently have changed how they spend their work time"
      },
      {
        "id": "h-2026-10-pwc-fs-ia",
        "industria": "servicios_financieros",
        "postura_es": "el rediseño de los procesos va detrás del uso",
        "postura_en": "process redesign lags behind use",
        "dato_es": "50%",
        "dato_en": "50%",
        "texto_es": "de los ejecutivos de servicios financieros de EE.UU. que proyectaron el impacto de la IA analizó cómo rediseñar los procesos",
        "texto_en": "of U.S. financial services executives who modeled AI's impact have analyzed how to redesign processes"
      }
    ],
    "portada_conector_es": "pero",
    "portada_conector_en": "but",
    "coinciden_titulo_es": "Lo que se repite en cuatro estudios",
    "coinciden_titulo_en": "What repeats across four studies",
    "coinciden_intro_es": "Desde los empleados y desde los líderes, los cuatro estudios describen la misma secuencia: la IA es prioridad, su uso frecuente crece y cambia el trabajo diario, pero el rediseño de los procesos y las reglas de uso avanzan más lento.",
    "coinciden_intro_en": "From employees and from leaders, the four studies describe the same sequence: AI is a priority, its frequent use grows and changes daily work, but process redesign and usage rules are moving more slowly.",
    "cadena": [
      {
        "id": "h-2026-10-jll-latam-ia",
        "dato": "47%",
        "titulo_es": "La IA es la prioridad",
        "titulo_en": "AI is the priority",
        "texto_es": "de los líderes de Latinoamérica ubica la transformación del trabajo con IA como su principal prioridad, aunque es el escenario para el que se declaran menos preparados de los ocho evaluados.",
        "texto_en": "of leaders in Latin America rank AI-driven work transformation as their top priority, although it is the scenario they feel least prepared for among the eight assessed."
      },
      {
        "id": "h-2026-11-kpmg-global-ai-pulse",
        "dato": "34%",
        "titulo_es": "Los equipos adoptan agentes de IA",
        "titulo_en": "Teams are adopting AI agents",
        "texto_es": "de las organizaciones de 20 países reporta una adopción significativa de agentes de IA por parte de sus empleados, frente a 25% en el primer trimestre de 2026.",
        "texto_en": "of organizations in 20 countries report significant adoption of AI agents by their employees, compared with 25% in the first quarter of 2026."
      },
      {
        "id": "h-2026-11-gallup-ia-tiempo",
        "dato": "88%",
        "titulo_es": "El trabajo diario ya cambió",
        "titulo_en": "Daily work has already changed",
        "texto_es": "de los empleados de EE.UU. que usan IA con frecuencia cambió cómo distribuye su tiempo, sobre todo en buscar información y redactar.",
        "texto_en": "of U.S. employees who use AI frequently have changed how they spend their time, especially on searching for information and writing."
      },
      {
        "id": "h-2026-10-pwc-fs-ia",
        "dato": "50%",
        "titulo_es": "El rediseño de los procesos va detrás",
        "titulo_en": "Process redesign lags behind",
        "texto_es": "de los ejecutivos de servicios financieros de EE.UU. que ya proyectaron el impacto de la IA analizó cómo rediseñar los procesos y flujos de trabajo.",
        "texto_en": "of U.S. financial services executives who have already modeled AI's impact have analyzed how to redesign processes and workflows."
      }
    ],
    "coinciden": [
      {
        "titulo_es": "El uso frecuente de la IA en el trabajo crece, aunque todavía no es mayoritario",
        "titulo_en": "Frequent AI use at work is growing, although it is not yet the majority",
        "tarjeta_es": "El uso frecuente de la IA en el trabajo crece, aunque todavía no es mayoritario",
        "tarjeta_en": "Frequent AI use at work is growing, although it is not yet the majority",
        "resumen_es": "Así lo afirma 32% de los empleados de EE.UU. encuestados por Gallup, que usa IA al menos algunas veces por semana. En KPMG, 34% de las organizaciones de 20 países reporta una adopción significativa de agentes de IA.",
        "resumen_en": "So say 32% of the U.S. employees surveyed by Gallup, who use AI at least a few times a week. In KPMG's survey, 34% of organizations in 20 countries report significant adoption of AI agents.",
        "sub_es": "Gallup registra un alza de 2 puntos en un trimestre, y KPMG, de 9 puntos desde el primer trimestre de 2026.",
        "sub_en": "Gallup records a 2-point rise in one quarter, and KPMG a 9-point rise since the first quarter of 2026.",
        "eje_es": "Uso frecuente de la IA en el trabajo",
        "eje_en": "Frequent use of AI at work",
        "lados": [
          {
            "id": "h-2026-11-gallup-ia-tiempo",
            "industria": null,
            "etiqueta_es": "Empleados de EE.UU.",
            "etiqueta_en": "U.S. employees",
            "dato_es": "32%",
            "dato_en": "32%",
            "texto_es": "de los empleados de EE.UU. usa IA en su trabajo al menos algunas veces por semana",
            "texto_en": "of U.S. employees use AI at work at least a few times a week",
            "v": 32
          },
          {
            "id": "h-2026-11-kpmg-global-ai-pulse",
            "industria": null,
            "etiqueta_es": "Organizaciones de 20 países",
            "etiqueta_en": "Organizations in 20 countries",
            "dato_es": "34%",
            "dato_en": "34%",
            "texto_es": "de las organizaciones reporta una adopción significativa de agentes de IA por parte de sus empleados",
            "texto_en": "of organizations report significant adoption of AI agents by their employees",
            "v": 34
          }
        ],
        "lectura_es": "En el estudio de Gallup, 32% de los empleados de EE.UU. usa IA al menos algunas veces por semana, y 88% de ese grupo afirma que la tecnología cambió cómo distribuye su tiempo. En el de KPMG, 34% de las organizaciones de 20 países reporta una adopción significativa de agentes de IA (sistemas que ejecutan tareas por sí solos) por parte de sus empleados, 9 puntos más que en el primer trimestre de 2026.\n\nSi bien el uso frecuente todavía es minoritario, los dos estudios muestran que crece. Para las empresas, significa que el trabajo de una parte de sus equipos ya cambió y requiere decisiones sobre cómo organizarlo.",
        "lectura_en": "In Gallup's study, 32% of U.S. employees use AI at least a few times a week, and 88% of that group say the technology has changed how they spend their time. In KPMG's, 34% of organizations in 20 countries report significant adoption of AI agents (systems that carry out tasks on their own) by their employees, 9 points more than in the first quarter of 2026.\n\nWhile frequent use is still a minority, both studies show that it is growing. For companies, it means that the work of part of their teams has already changed and requires decisions on how to organize it.",
        "nota_es": "Gallup encuesta a 21,648 empleados de EE.UU. y mide la proporción de personas que usan IA con frecuencia; KPMG encuesta a 2,131 líderes senior de 20 países y mide la proporción de organizaciones con una adopción significativa de agentes de IA entre sus empleados. Una cifra habla de personas y la otra de organizaciones, pero ambas miden qué tan extendido está el uso frecuente de la IA y cómo evoluciona.",
        "nota_en": "Gallup surveys 21,648 U.S. employees and measures the share of people who use AI frequently; KPMG surveys 2,131 senior leaders in 20 countries and measures the share of organizations with significant adoption of AI agents among their employees. One figure refers to people and the other to organizations, but both measure how widespread frequent AI use is and how it is evolving."
      },
      {
        "titulo_es": "Solo una parte de las empresas rediseña sus procesos o fija reglas para el uso de la IA",
        "titulo_en": "Only some companies are redesigning processes or setting rules for AI use",
        "tarjeta_es": "Solo una parte de las empresas rediseña sus procesos o fija reglas para el uso de la IA",
        "tarjeta_en": "Only some companies are redesigning processes or setting rules for AI use",
        "resumen_es": "En PwC, solo 50% de los ejecutivos de servicios financieros de EE.UU. que proyectaron el impacto de la IA analizó cómo rediseñar los procesos. En KPMG, solo 31% de las organizaciones que siguen probando la IA tiene reglas formales sobre su uso.",
        "resumen_en": "In PwC's survey, only 50% of U.S. financial services executives who modeled AI's impact have analyzed how to redesign processes. In KPMG's, only 31% of organizations still testing AI have formal rules for its use.",
        "sub_es": "Las expectativas tampoco se ajustan: solo 29% de los empleados de EE.UU. en empresas que adoptan IA dice que esta elevó lo que se espera que complete en un día.",
        "sub_en": "Expectations are not adjusting either: only 29% of U.S. employees at companies adopting AI say it has raised how much they are expected to complete in a day.",
        "eje_es": "Empresas que definen cómo se trabaja con la IA",
        "eje_en": "Companies that define how work is done with AI",
        "lados": [
          {
            "id": "h-2026-10-pwc-fs-ia",
            "industria": "servicios_financieros",
            "etiqueta_es": "Ejecutivos de servicios financieros",
            "etiqueta_en": "Financial services executives",
            "dato_es": "50%",
            "dato_en": "50%",
            "texto_es": "de los ejecutivos de servicios financieros de EE.UU. que proyectaron el impacto de la IA analizó cómo rediseñar los procesos y flujos de trabajo",
            "texto_en": "of U.S. financial services executives who modeled AI's impact have analyzed how to redesign processes and workflows",
            "v": 50
          },
          {
            "id": "h-2026-11-kpmg-global-ai-pulse",
            "industria": null,
            "etiqueta_es": "Organizaciones en etapa de prueba",
            "etiqueta_en": "Organizations in the testing stage",
            "dato_es": "31%",
            "dato_en": "31%",
            "texto_es": "de las organizaciones que siguen probando la IA opera una estructura formal que define qué puede hacer la IA y dónde",
            "texto_en": "of organizations still testing AI operate a formal structure that defines what AI can do and where",
            "v": 31
          }
        ],
        "lectura_es": "En el estudio de PwC, 42% de los ejecutivos de servicios financieros de EE.UU. ya proyectó el impacto de la IA en toda la empresa, pero solo 50% de ese grupo analizó cómo rediseñar los procesos. En el de KPMG, 31% de las organizaciones que siguen probando la IA tiene una estructura formal que define qué puede hacer la IA y dónde, frente a 86% de las que ya obtienen retorno. JLL apunta en la misma dirección en Latinoamérica: 47% de los líderes de la región ubica la transformación del trabajo con IA como su principal prioridad, aunque es el escenario para el que se declaran menos preparados de los ocho evaluados.\n\nLos tres estudios describen empresas que avanzan con la IA sin haber definido todavía cómo será el trabajo que la rodea. Los datos no prueban que la falta de reglas frene los resultados, pero sugieren que el rediseño de procesos y las reglas de uso son hoy el punto más rezagado de la adopción. De ellos depende que el cambio en el trabajo diario se convierta en resultados.",
        "lectura_en": "In PwC's study, 42% of U.S. financial services executives have already modeled AI's impact across the company, but only 50% of that group have analyzed how to redesign processes. In KPMG's, 31% of organizations still testing AI have a formal structure that defines what AI can do and where, compared with 86% of those already seeing a return. JLL points in the same direction in Latin America: 47% of the region's leaders rank AI-driven work transformation as their top priority, although it is the scenario they feel least prepared for among the eight assessed.\n\nThe three studies describe companies moving ahead with AI without yet having defined what the work around it will look like. The data do not prove that a lack of rules holds back results, but they suggest that process redesign and usage rules are currently the part of adoption that lags furthest behind. Turning the change in daily work into results depends on them.",
        "nota_es": "PwC encuesta a 1,004 ejecutivos de firmas de servicios financieros de EE.UU. y mide, entre quienes ya proyectaron el impacto de la IA, cuántos analizaron el rediseño de procesos; KPMG encuesta a 2,131 líderes senior de 20 países y mide, entre las organizaciones que siguen probando la IA, cuántas tienen reglas formales de uso. Las preguntas no son idénticas, pero ambas miden si las empresas definen cómo cambia el trabajo cuando adoptan IA.",
        "nota_en": "PwC surveys 1,004 executives at U.S. financial services firms and measures, among those who have already modeled AI's impact, how many have analyzed process redesign; KPMG surveys 2,131 senior leaders in 20 countries and measures, among organizations still testing AI, how many have formal usage rules. The questions are not identical, but both measure whether companies define how work changes when they adopt AI."
      }
    ],
    "difieren_intro_es": "Donde los estudios llegan a conclusiones distintas sobre una misma pregunta.",
    "difieren_intro_en": "Where the studies reach different conclusions on the same question.",
    "difieren": [],
    "dicen": [
      {
        "id": "h-2026-11-gallup-ia-tiempo",
        "postura_es": "La IA ya cambia en qué se usa el tiempo de trabajo.",
        "postura_en": "AI is already changing what working time is spent on.",
        "dato_es": "88%",
        "dato_en": "88%",
        "frase_es": "de los empleados de EE.UU. que usan IA con frecuencia cambió cómo distribuye su tiempo; solo 29% de quienes trabajan en empresas que adoptan IA afirma que esta elevó lo que se espera que complete en un día.",
        "frase_en": "of U.S. employees who use AI frequently have changed how they spend their time; only 29% of those working at companies adopting AI say it has raised how much they are expected to complete in a day."
      },
      {
        "id": "h-2026-11-kpmg-global-ai-pulse",
        "postura_es": "Las reglas de uso acompañan el retorno de la IA.",
        "postura_en": "Usage rules go hand in hand with AI returns.",
        "dato_es": "34%",
        "dato_en": "34%",
        "frase_es": "de las organizaciones reporta una adopción significativa de agentes de IA por sus empleados; 86% de las que ya obtienen retorno tiene reglas formales de uso, frente a 31% de las que siguen probando.",
        "frase_en": "of organizations report significant adoption of AI agents by their employees; 86% of those already seeing a return have formal usage rules, compared with 31% of those still testing."
      },
      {
        "id": "h-2026-10-pwc-fs-ia",
        "postura_es": "Se calcula el tamaño de la organización antes que el rediseño del trabajo.",
        "postura_en": "The size of the organization is calculated before work is redesigned.",
        "dato_es": "50%",
        "dato_en": "50%",
        "frase_es": "de los ejecutivos de servicios financieros de EE.UU. que proyectaron el impacto de la IA analizó cómo rediseñar los procesos; casi 8 de cada 10 esperan reducir su personal al menos 20% en cinco años.",
        "frase_en": "of U.S. financial services executives who modeled AI's impact have analyzed how to redesign processes; nearly 8 in 10 expect a workforce at least 20% smaller within five years."
      },
      {
        "id": "h-2026-10-jll-latam-ia",
        "postura_es": "La prioridad está definida, pero la preparación todavía no.",
        "postura_en": "The priority is set, but preparation is not.",
        "dato_es": "47%",
        "dato_en": "47%",
        "frase_es": "de los líderes de Latinoamérica ubica la transformación del trabajo con IA como su principal prioridad, aunque es el escenario para el que se declaran menos preparados de los ocho evaluados.",
        "frase_en": "of leaders in Latin America rank AI-driven work transformation as their top priority, although it is the scenario they feel least prepared for among the eight assessed."
      }
    ],
    "alcance_titulo_es": "Tres estudios encuestan a ejecutivos y líderes; uno, a empleados.",
    "alcance_titulo_en": "Three studies survey executives and leaders; one surveys employees.",
    "alcance_es": "PwC encuestó a 1,004 ejecutivos de firmas de servicios financieros de EE.UU.; KPMG, a 2,131 líderes senior de 20 países; JLL, a 150 responsables de decisiones sobre espacios de trabajo de Argentina, Brasil, Colombia y México; Gallup, a 21,648 empleados de EE.UU. Por eso, el cruce permite comparar lo que viven los empleados con lo que deciden los líderes, aunque en muestras distintas.",
    "alcance_en": "PwC surveyed 1,004 executives at U.S. financial services firms; KPMG, 2,131 senior leaders in 20 countries; JLL, 150 workplace decision-makers in Argentina, Brazil, Colombia and Mexico; Gallup, 21,648 U.S. employees. As a result, the cross-read makes it possible to compare what employees experience with what leaders decide, although in different samples.",
    "mirada_es": null,
    "mirada_en": null,
    "preguntas_es": [
      "¿Qué tareas cambiaron ya en los equipos que usan IA, y quién define cómo se reorganiza ese trabajo?",
      "¿Qué reglas establecen hoy qué puede hacer la IA y qué queda a cargo de las personas?",
      "¿Cómo se comunican a los equipos las expectativas de rendimiento cuando adoptan IA?",
      "¿Qué parte de la planificación de la IA analiza los procesos y no solo el número de empleados?"
    ],
    "preguntas_en": [
      "Which tasks have already changed in the teams that use AI, and who defines how that work is reorganized?",
      "What rules currently establish what AI can do and what remains in people's hands?",
      "How are output expectations communicated to teams when they adopt AI?",
      "What part of AI planning analyzes processes and not just headcount?"
    ],
    "lectura_min": 4,
    "patron_titulo_es": "Cuatro pasos, cuatro estudios",
    "patron_titulo_en": "Four steps, four studies",
    "patron_intro_es": "La IA es prioridad, su uso frecuente crece y el trabajo diario cambia, pero el rediseño de los procesos va detrás. Cada paso muestra su dato.",
    "patron_intro_en": "AI is a priority, its frequent use is growing and daily work is changing, but process redesign lags behind. Each step shows its data point.",
    "alcance_corto_es": "Tres encuestan a ejecutivos y líderes (PwC, 1,004 ejecutivos; KPMG, 2,131 líderes; JLL, 150 líderes) y uno a empleados (Gallup, 21,648).",
    "alcance_corto_en": "Three survey executives and leaders (PwC, 1,004 executives; KPMG, 2,131 leaders; JLL, 150 leaders) and one surveys employees (Gallup, 21,648).",
    "muestras": {
      "Gallup": {
        "es": "21,648 empleados",
        "en": "21,648 employees"
      },
      "KPMG": {
        "es": "2,131 líderes",
        "en": "2,131 leaders"
      },
      "PwC": {
        "es": "1,004 ejecutivos",
        "en": "1,004 executives"
      },
      "JLL": {
        "es": "150 líderes",
        "en": "150 leaders"
      }
    }
  },
  {
    id: "i-2026-12-consumo-credibilidad-marcas",
    numero: "06",
    publicado: "2026-12-07",
    tema: "consumo_masivo",
    industrias: ["consumo_masivo"],
    estudios: [
      "h-2026-11-bcg-confianza-ofertas",
      "h-2026-11-accenture-consumo-local",
      "h-2026-12-bcg-consumo-valor",
    ],
    titulo_es: "Los consumidores confían solo en parte en las marcas,",
    titulo2_es: "y la mayoría dice notar cuándo solo aparentan.",
    titulo_en: "Consumers only partly trust brands,",
    titulo2_en: "and most say they notice when brands are only pretending.",
    corto_es: "Credibilidad de las marcas",
    corto_en: "Brand credibility",
    resumen_es: "Dos estudios de BCG y uno de Accenture analizan cómo deciden los consumidores qué comprar y a quién creerle. En conjunto, muestran que la confianza en lo que anuncian las marcas es parcial, mientras que la reputación del comercio, las garantías y el valor percibido pesan más en la decisión.",
    resumen_en: "Two BCG studies and one by Accenture analyze how consumers decide what to buy and whom to believe. Together, they show that trust in what brands announce is partial, while a retailer's reputation, guarantees and perceived value carry more weight in the decision.",
    bajada_es: "Tres estudios recientes con consumidores de entre 10 y 26 países muestran que la confianza en lo que comunican las marcas es parcial. Si bien los mensajes de urgencia son habituales en las ofertas, el estudio de BCG muestra que la reputación del comercio y las garantías generan más confianza.",
    bajada_en: "Three recent studies of consumers in 10 to 26 countries show that trust in what brands communicate is partial. While urgency messages are common in sales events, BCG's study shows that a retailer's reputation and guarantees build more trust.",
    tesis_es: "BCG, en dos estudios, y Accenture encuestan a consumidores de entre 10 y 26 países sobre cómo eligen qué comprar y a quién creerle. **El estudio de BCG sobre las ofertas de fin de año y el de Accenture coinciden en que los consumidores no dan por cierto todo lo que comunican las marcas.** El segundo estudio de BCG muestra que el valor percibido pesa en la compra.",
    tesis_en: "BCG, in two studies, and Accenture survey consumers in 10 to 26 countries about how they choose what to buy and whom to believe. **BCG's study on year-end sales events and Accenture's agree that consumers do not take everything brands communicate at face value.** BCG's second study shows that perceived value weighs on the purchase.",
    universo_es: "Tres estudios independientes, cada uno con su propia muestra: BCG, en dos estudios, y Accenture encuestaron en conjunto a más de 51,000 consumidores de entre 10 y 26 países.",
    universo_en: "Three independent studies, each with its own sample: BCG, in two studies, and Accenture surveyed a combined total of more than 51,000 consumers in 10 to 26 countries.",
    portada: [
      {
        id: "h-2026-11-bcg-confianza-ofertas",
        industria: "consumo_masivo",
        postura_es: "La confianza en lo que anuncian las marcas es parcial",
        postura_en: "Trust in what brands announce is partial",
        dato_es: "54%",
        dato_en: "54%",
        texto_es: "de los consumidores de 10 mercados confía en los precios anunciados en las ofertas de fin de año; alrededor de uno de cada cinco desconfía activamente de ellos",
        texto_en: "of consumers in 10 markets trust the prices announced in year-end sales; about one in five actively distrust them",
      },
      {
        id: "h-2026-11-accenture-consumo-local",
        industria: "consumo_masivo",
        postura_es: "la mayoría distingue cuándo una marca solo aparenta",
        postura_en: "most can tell when a brand is only pretending",
        dato_es: "62%",
        dato_en: "62%",
        texto_es: "de los consumidores de 26 países afirma distinguir cuándo una marca entiende de verdad su cultura y cuándo solo aparenta hacerlo",
        texto_en: "of consumers in 26 countries say they can tell when a brand truly understands their culture and when it is only pretending",
      },
    ],
    portada_conector_es: "y",
    portada_conector_en: "and",
    coinciden_titulo_es: "Lo que se repite en los tres estudios",
    coinciden_titulo_en: "What repeats across the three studies",
    coinciden_intro_es: "Leídos juntos, los tres estudios permiten ordenar cuatro momentos de la decisión de compra, cada uno medido en una muestra distinta: el consumidor recibe más información de la que puede procesar, confía solo en parte en lo que anuncian las marcas, evalúa si lo que dicen es auténtico y compra cuando percibe un valor sólido.",
    coinciden_intro_en: "Read together, the three studies make it possible to order four moments in the purchase decision, each measured in a different sample: consumers receive more information than they can process, only partly trust what brands announce, assess whether what brands say is authentic and buy when they see strong value.",
    cadena: [
      {
        id: "h-2026-12-bcg-consumo-valor",
        dato: "43%",
        titulo_es: "Mucha información, poca confianza plena",
        titulo_en: "Too much information, little full trust",
        texto_es: "de los consumidores de 12 mercados se siente mentalmente abrumado por la cantidad de información que recibe, y más de la mitad no confía plenamente en ninguna fuente.",
        texto_en: "of consumers in 12 markets feel mentally overwhelmed by the volume of information they encounter, and more than half do not fully trust any source.",
      },
      {
        id: "h-2026-11-bcg-confianza-ofertas",
        dato: "54%",
        titulo_es: "La confianza en el anuncio es parcial",
        titulo_en: "Trust in what is announced is partial",
        texto_es: "de los consumidores de 10 mercados confía en los precios anunciados en las ofertas de fin de año.",
        texto_en: "of consumers in 10 markets trust the prices announced in year-end sales events.",
      },
      {
        id: "h-2026-11-accenture-consumo-local",
        dato: "62%",
        titulo_es: "Se evalúa la autenticidad",
        titulo_en: "Consumers assess authenticity",
        texto_es: "de los consumidores de 26 países afirma distinguir cuándo una marca entiende de verdad su cultura y cuándo solo aparenta hacerlo.",
        texto_en: "of consumers in 26 countries say they can tell when a brand truly understands their culture and when it is only pretending.",
      },
      {
        id: "h-2026-12-bcg-consumo-valor",
        dato: "67%",
        titulo_es: "El valor decide la compra",
        titulo_en: "Value decides the purchase",
        texto_es: "de los consumidores de 12 mercados no compraría un producto, aunque pueda pagarlo, si no percibe en él un valor sólido.",
        texto_en: "of consumers in 12 markets would not buy a product, even if they could afford it, unless they see strong value in it.",
      },
    ],
    coinciden: [
      {
        titulo_es: "Los consumidores no dan por cierto todo lo que comunican las marcas",
        titulo_en: "Consumers do not take everything brands communicate at face value",
        tarjeta_es: "Los consumidores no dan por cierto todo lo que comunican las marcas",
        tarjeta_en: "Consumers do not take everything brands communicate at face value",
        resumen_es: "Así lo indican dos estudios. Solo 54% de los consumidores encuestados por BCG confía en los precios de las ofertas de fin de año, y 62% de los encuestados por Accenture afirma distinguir cuándo una marca solo aparenta entender su cultura.",
        resumen_en: "Two studies point to this. Only 54% of consumers surveyed by BCG trust year-end sale prices, and 62% of those surveyed by Accenture say they can tell when a brand is only pretending to understand their culture.",
        sub_es: "En el estudio de BCG, la reputación del comercio genera más confianza que los mensajes de urgencia.",
        sub_en: "In BCG's study, a retailer's reputation builds more trust than urgency messages.",
        eje_es: "Dos medidas de la cautela del consumidor",
        eje_en: "Two measures of consumer caution",
        lados: [
          {
            id: "h-2026-11-bcg-confianza-ofertas",
            industria: "consumo_masivo",
            etiqueta_es: "Consumidores de 10 mercados",
            etiqueta_en: "Consumers in 10 markets",
            dato_es: "54%",
            dato_en: "54%",
            texto_es: "de los consumidores confía en los precios anunciados en las ofertas de fin de año",
            texto_en: "of consumers trust the prices announced in year-end sales events",
            v: 54,
          },
          {
            id: "h-2026-11-accenture-consumo-local",
            industria: "consumo_masivo",
            etiqueta_es: "Consumidores de 26 países",
            etiqueta_en: "Consumers in 26 countries",
            dato_es: "62%",
            dato_en: "62%",
            texto_es: "de los consumidores afirma distinguir cuándo una marca entiende de verdad su cultura y cuándo solo aparenta hacerlo",
            texto_en: "of consumers say they can tell when a brand truly understands their culture and when it is only pretending",
            v: 62,
          },
        ],
        lectura_es: "En el estudio de BCG sobre las ofertas de fin de año, 54% de los consumidores de 10 mercados confía en los precios anunciados y alrededor de uno de cada cinco desconfía activamente de ellos. El mismo estudio mide un saldo neto de confianza, es decir, quienes dicen que un factor aumenta su confianza menos quienes dicen que la reduce. La reputación del comercio y las políticas de devolución del dinero alcanzan 65% cada una, frente a 8% de los mensajes de escasez en tiempo real. En el estudio de Accenture, 62% de los consumidores de 26 países afirma distinguir cuándo una marca entiende de verdad su cultura y cuándo solo aparenta hacerlo; en América Latina, la proporción sube a 66%.\n\nLeídos juntos, los dos estudios sugieren que el consumidor no toma lo que comunica una marca como un dato cierto, sino como una afirmación que evalúa. Los datos no prueban que la desconfianza en los precios y la capacidad de detectar a una marca que aparenta estén relacionadas, pero sugieren que la credibilidad se apoya en lo que la marca puede respaldar, como su trayectoria o sus garantías, más que en la urgencia del mensaje.",
        lectura_en: "In BCG's study on year-end sales events, 54% of consumers in 10 markets trust the announced prices and about one in five actively distrust them. The same study measures a net trust score, that is, the share who say a factor increases their trust minus the share who say it reduces it. A retailer's reputation and money-back policies each reach 65%, compared with 8% for real-time scarcity messages. In Accenture's study, 62% of consumers in 26 countries say they can tell when a brand truly understands their culture and when it is only pretending; in Latin America, the share rises to 66%.\n\nRead together, the two studies suggest that consumers do not take what a brand communicates as a given, but as a claim they assess. The data do not prove that distrust of prices and the ability to spot a brand that is pretending are related, but they suggest that credibility rests on what a brand can back up, such as its track record or guarantees, more than on the urgency of the message.",
        nota_es: "BCG encuestó a 10,220 consumidores de 10 mercados (entre ellos, EE.UU. y Canadá) y mide la confianza en los precios de un evento concreto, las ofertas de fin de año. Accenture encuestó a 28,209 consumidores de 26 países (entre ellos, Argentina, Brasil, Colombia y México) y mide la capacidad de distinguir la autenticidad de una marca. Las dos cifras no se comparan entre sí: BCG mide cuántos confían y Accenture, cuántos afirman detectar a una marca que solo aparenta. Juntas indican que una parte relevante de los consumidores no toma lo que comunica una marca como un dato cierto.",
        nota_en: "BCG surveyed 10,220 consumers in 10 markets (including the U.S. and Canada) and measures trust in prices at a specific event, year-end sales. Accenture surveyed 28,209 consumers in 26 countries (including Argentina, Brazil, Colombia and Mexico) and measures the ability to tell whether a brand is authentic. The two figures are not compared with each other: BCG measures how many trust, while Accenture measures how many say they can spot a brand that is only pretending. Together, they indicate that a significant share of consumers do not take what a brand communicates as a given.",
      },
    ],
    difieren_intro_es: "Donde los estudios llegan a conclusiones distintas sobre una misma pregunta.",
    difieren_intro_en: "Where the studies reach different conclusions on the same question.",
    difieren: [],
    dicen: [
      {
        id: "h-2026-11-bcg-confianza-ofertas",
        postura_es: "La reputación y las garantías generan más confianza que la urgencia.",
        postura_en: "Reputation and guarantees build more trust than urgency.",
        dato_es: "54%",
        dato_en: "54%",
        frase_es: "de los consumidores confía en los precios anunciados en las ofertas de fin de año; la reputación del comercio obtiene un saldo neto de confianza de 65%, frente a 8% de los mensajes de escasez.",
        frase_en: "of consumers trust the prices announced in year-end sales; a retailer's reputation earns a net trust score of 65%, compared with 8% for scarcity messages.",
      },
      {
        id: "h-2026-11-accenture-consumo-local",
        postura_es: "El consumidor reconoce cuándo una marca solo aparenta entender su cultura.",
        postura_en: "Consumers recognize when a brand is only pretending to understand their culture.",
        dato_es: "62%",
        dato_en: "62%",
        frase_es: "de los consumidores de 26 países distingue cuándo una marca entiende de verdad su cultura; en América Latina, 66%.",
        frase_en: "of consumers in 26 countries can tell when a brand truly understands their culture; in Latin America, 66%.",
      },
      {
        id: "h-2026-12-bcg-consumo-valor",
        postura_es: "El precio abre la consideración, pero el valor decide la compra.",
        postura_en: "Price opens consideration, but value decides the purchase.",
        dato_es: "67%",
        dato_en: "67%",
        frase_es: "de los consumidores de 12 mercados no compraría un producto sin un valor sólido, y solo 14% de las más de 1,000 marcas analizadas gana de forma consistente en valor.",
        frase_en: "of consumers in 12 markets would not buy a product without strong value, and only 14% of the more than 1,000 brands analyzed consistently win on value.",
      },
    ],
    alcance_titulo_es: "Los tres estudios encuestan a consumidores.",
    alcance_titulo_en: "All three studies survey consumers.",
    alcance_es: "En su estudio sobre las ofertas de fin de año, BCG encuestó a 10,220 consumidores de 18 a 75 años en 10 mercados de Norteamérica, Europa y Australia. En su estudio sobre cambios en el comportamiento del consumidor, encuestó a más de 13,000 consumidores de 12 mercados, incluidos EE.UU. y Brasil. Accenture encuestó a 28,209 consumidores de 26 países, 4,035 de ellos de América Latina. Por eso, el cruce reúne respuestas de consumidores, aunque de muestras distintas y a preguntas distintas.",
    alcance_en: "In its study on year-end sales events, BCG surveyed 10,220 consumers aged 18 to 75 in 10 markets in North America, Europe and Australia. In its study on consumer behavior shifts, it surveyed more than 13,000 consumers in 12 markets, including the U.S. and Brazil. Accenture surveyed 28,209 consumers in 26 countries, 4,035 of them in Latin America. As a result, the cross-read brings together consumer responses, although from different samples and to different questions.",
    alcance_corto_es: "Los tres encuestan a consumidores: BCG, a 10,220 (ofertas de fin de año) y a más de 13,000 (cambios en el comportamiento del consumidor); Accenture, a 28,209.",
    alcance_corto_en: "All three survey consumers: BCG, 10,220 (year-end sales events) and more than 13,000 (consumer behavior shifts); Accenture, 28,209.",
    mirada_es: null,
    mirada_en: null,
    preguntas_es: [
      "¿Qué pruebas concretas respaldan hoy lo que comunica cada marca, más allá del precio o de la oferta?",
      "¿Qué peso tienen la reputación y las garantías frente a los mensajes de urgencia en la comunicación comercial de la compañía?",
      "¿Cómo se verifica que lo que una marca dice sobre la cultura local coincide con lo que hace en cada mercado?",
    ],
    preguntas_en: [
      "What concrete proof backs up what each brand communicates today, beyond price or promotions?",
      "How much weight do reputation and guarantees carry, compared with urgency messages, in the company's commercial communication?",
      "How is it verified that what a brand says about local culture matches what it does in each market?",
    ],
    lectura_min: 3,
    patron_titulo_es: "Cuatro pasos, tres estudios",
    patron_titulo_en: "Four steps, three studies",
    patron_intro_es: "Cada paso muestra una cifra de un estudio distinto, con su propia muestra.",
    patron_intro_en: "Each step shows a figure from a different study, with its own sample.",
    muestras: {
      "BCG": { es: "10,220 y más de 13,000 consumidores (dos estudios)", en: "10,220 and more than 13,000 consumers (two studies)" },
      "Accenture": { es: "28,209 consumidores", en: "28,209 consumers" },
    },
  },
  {
    id: "i-2026-12-liderazgo-jefes-de-equipo",
    numero: "07",
    publicado: "2026-12-14",
    tema: "liderazgo_cultura",
    industrias: [],
    estudios: [
      "h-2026-11-workshop-comunicacion-interna",
      "h-2026-12-gallup-agotamiento",
      "h-2026-12-kpmg-trabajadores-ia",
    ],
    titulo_es: "Las áreas de comunicación apuestan por los jefes,",
    titulo2_es: "pero ese es el rol con más agotamiento.",
    titulo_en: "Communication teams are counting on managers,",
    titulo2_en: "but that is the role with the most burnout.",
    corto_es: "Los jefes de equipo",
    corto_en: "Team managers",
    resumen_es: "Workshop, Gallup y KPMG aportan datos sobre los jefes de equipo, desde la mirada de los comunicadores internos y de los propios empleados. Si bien las áreas de comunicación buscan apoyarse en ellos para transmitir los mensajes, los datos muestran un rol con una carga alta de responsabilidades y el mayor nivel de agotamiento.",
    resumen_en: "Workshop, Gallup and KPMG provide data on team managers, from the perspective of internal communicators and of employees themselves. While communication teams seek to rely on them to convey messages, the data show a role with a heavy load of responsibilities and the highest level of burnout.",
    bajada_es: "Tres estudios recientes, con comunicadores internos y con más de 23,700 empleados y jefes, muestran el peso que tienen hoy los jefes de equipo en el trabajo diario y en la adopción de la IA. Si bien las áreas de comunicación quieren darles más protagonismo, los datos muestran un rol muy exigido y un apoyo en el uso de la IA que, según los trabajadores encuestados por KPMG, retrocede.",
    bajada_en: "Three recent studies, of internal communicators and of more than 23,700 employees and managers, show how much weight team managers carry today in daily work and in AI adoption. While communication teams want to give them a bigger role, the data show a highly demanding role and support with AI that, according to workers surveyed by KPMG, is declining.",
    tesis_es: "Workshop encuesta a comunicadores internos, mientras que Gallup y KPMG encuestan a empleados y jefes sobre el agotamiento y la adopción de la IA. **Gallup y KPMG coinciden en que el rol de jefe de equipo es muy exigido**, mientras que Workshop y KPMG muestran brechas en cómo estos mandos transmiten los mensajes a sus equipos.",
    tesis_en: "Workshop surveys internal communicators, while Gallup and KPMG survey employees and managers about burnout and AI adoption. **Gallup and KPMG agree that the team manager role is highly demanding**, while Workshop and KPMG show gaps in how these managers convey messages to their teams.",
    universo_es: "Tres estudios independientes, cada uno con su propia muestra: Gallup y KPMG encuestaron en conjunto a más de 23,700 empleados y jefes; Workshop, a más de 300 comunicadores internos.",
    universo_en: "Three independent studies, each with its own sample: Gallup and KPMG surveyed a combined total of more than 23,700 employees and managers; Workshop, more than 300 internal communicators.",
    portada: [
      {
        id: "h-2026-11-workshop-comunicacion-interna",
        industria: null,
        etiqueta_es: "Comunicadores internos",
        etiqueta_en: "Internal communicators",
        postura_es: "La comunicación interna quiere apoyarse en las jefaturas",
        postura_en: "Internal communication wants to rely on managers",
        dato_es: "77%",
        dato_en: "77%",
        texto_es: "de los comunicadores internos quiere priorizar la comunicación de líderes y jefaturas en 2027",
        texto_en: "of internal communicators want to prioritize communication by leaders and managers in 2027",
      },
      {
        id: "h-2026-12-gallup-agotamiento",
        industria: null,
        etiqueta_es: "Jefes de equipo",
        etiqueta_en: "Team managers",
        postura_es: "los jefes de equipo son el rol con más agotamiento",
        postura_en: "managers are the role with the most burnout",
        dato_es: "32%",
        dato_en: "32%",
        texto_es: "de los jefes de equipo de EE.UU. reporta agotamiento frecuente, frente a 27% de los colaboradores sin personal a cargo",
        texto_en: "of U.S. managers report frequent burnout, compared with 27% of individual contributors",
      },
    ],
    portada_conector_es: "pero",
    portada_conector_en: "but",
    coinciden_titulo_es: "Lo que muestran los tres estudios",
    coinciden_titulo_en: "What the three studies show",
    coinciden_intro_es: "Leídos juntos, Workshop, KPMG y Gallup describen cuatro rasgos del rol de jefe de equipo. La comunicación interna lo prioriza, pero pocos comunicadores lo consideran efectivo; además, estos jefes se sienten responsables del bienestar de su equipo y son el rol con más agotamiento.",
    coinciden_intro_en: "Read together, Workshop, KPMG and Gallup describe four features of the team manager role. Internal communication prioritizes it, but few communicators consider it effective; these managers also feel responsible for their team's wellbeing and are the role with the most burnout.",
    cadena: [
      {
        id: "h-2026-11-workshop-comunicacion-interna",
        dato: "77%",
        titulo_es: "Las jefaturas, prioridad de la comunicación interna",
        titulo_en: "Managers, a priority for internal communication",
        texto_es: "de los comunicadores internos quiere priorizar la comunicación de líderes y jefaturas en 2027.",
        texto_en: "of internal communicators want to prioritize communication by leaders and managers in 2027.",
      },
      {
        id: "h-2026-11-workshop-comunicacion-interna",
        dato: "17%",
        titulo_es: "Pocos comunicadores ven efectivas a las jefaturas",
        titulo_en: "Few communicators see managers as effective",
        texto_es: "de los comunicadores internos considera efectivas a las jefaturas para transmitir los mensajes a sus equipos.",
        texto_en: "of internal communicators consider managers effective at conveying messages to their teams.",
      },
      {
        id: "h-2026-12-kpmg-trabajadores-ia",
        dato: "79.9%",
        titulo_es: "Los jefes se sienten responsables de su equipo",
        titulo_en: "Managers feel responsible for their team",
        texto_es: "de los encuestados con personal a cargo en grandes empresas de EE.UU. se siente responsable del bienestar de su equipo.",
        texto_en: "of respondents who manage people at large U.S. companies feel responsible for their team's wellbeing.",
      },
      {
        id: "h-2026-12-gallup-agotamiento",
        dato: "32%",
        titulo_es: "El rol con más agotamiento",
        titulo_en: "The role with the most burnout",
        texto_es: "de los jefes de equipo de EE.UU. reporta agotamiento frecuente, frente a 29% de quienes lideran a otros jefes y 27% de los colaboradores sin personal a cargo.",
        texto_en: "of U.S. managers report frequent burnout, compared with 29% of those who lead other managers and 27% of individual contributors.",
      },
    ],
    coinciden: [
      {
        titulo_es: "Los jefes de equipo se sienten responsables de las personas a su cargo y son el rol más agotado",
        titulo_en: "Managers feel responsible for their people and are the most burned-out role",
        tarjeta_es: "Los jefes de equipo se sienten responsables de las personas a su cargo y son el rol más agotado",
        tarjeta_en: "Managers feel responsible for their people and are the most burned-out role",
        resumen_es: "Así lo muestran KPMG y Gallup. 79.9% de los encuestados con personal a cargo en grandes empresas de EE.UU. se siente responsable del bienestar de su equipo, según KPMG. A su vez, 32% de los jefes de equipo encuestados por Gallup reporta agotamiento frecuente, frente a 27% de los colaboradores sin personal a cargo.",
        resumen_en: "KPMG and Gallup show this. 79.9% of respondents who manage people at large U.S. companies feel responsible for their team's wellbeing, according to KPMG. In addition, 32% of the managers surveyed by Gallup report frequent burnout, compared with 27% of individual contributors.",
        sub_es: "Al mismo tiempo, los trabajadores encuestados por KPMG perciben menos apoyo de sus jefes para usar la IA que en 2025.",
        sub_en: "Meanwhile, workers surveyed by KPMG perceive less support from their managers in using AI than in 2025.",
        eje_es: "Dos medidas de la exigencia sobre los jefes de equipo",
        eje_en: "Two measures of the demands on managers",
        lados: [
          {
            id: "h-2026-12-kpmg-trabajadores-ia",
            industria: null,
            etiqueta_es: "Jefes en EE.UU. (KPMG)",
            etiqueta_en: "U.S. managers (KPMG)",
            dato_es: "79.9%",
            dato_en: "79.9%",
            texto_es: "de los encuestados con personal a cargo se siente responsable del bienestar de su equipo",
            texto_en: "of respondents who manage people feel responsible for their team's wellbeing",
            v: 79.9,
          },
          {
            id: "h-2026-12-gallup-agotamiento",
            industria: null,
            etiqueta_es: "Jefes de equipo en EE.UU. (Gallup)",
            etiqueta_en: "U.S. managers (Gallup)",
            dato_es: "32%",
            dato_en: "32%",
            texto_es: "de los jefes de equipo reporta agotamiento frecuente, frente a 27% de los colaboradores sin personal a cargo",
            texto_en: "of managers report frequent burnout, compared with 27% of individual contributors",
            v: 32,
          },
        ],
        lectura_es: "En el estudio de KPMG, 79.9% de los encuestados con personal a cargo en grandes empresas de EE.UU. se siente responsable del bienestar de su equipo. Además, la proporción de trabajadores que dice que su jefe le comunica cómo usar la IA cayó 13.3 puntos frente a 2025. En el de Gallup, 32% de los jefes de equipo reporta agotamiento frecuente, frente a 29% de quienes lideran a otros jefes y 27% de los colaboradores sin personal a cargo. Workshop suma la mirada de las áreas de comunicación: 77% de los comunicadores internos quiere priorizar la comunicación de líderes y jefaturas en 2027, pero solo 17% considera efectivas a las jefaturas para transmitir los mensajes.\n\nLeídos juntos, los estudios sugieren que las organizaciones esperan mucho de los jefes de equipo en un rol que ya concentra una carga alta. Los datos no prueban que el agotamiento explique la baja eficacia que perciben los comunicadores internos. Sin embargo, sugieren que dar a los jefes de equipo más protagonismo en los mensajes del cambio exige asegurarles antes tiempo, información y respaldo.",
        lectura_en: "In KPMG's study, 79.9% of respondents who manage people at large U.S. companies feel responsible for their team's wellbeing. In addition, the share of workers who say their manager communicates how to use AI fell 13.3 points from 2025. In Gallup's, 32% of managers report frequent burnout, compared with 29% of those who lead other managers and 27% of individual contributors. Workshop adds the view of communication teams: 77% of internal communicators want to prioritize communication by leaders and managers in 2027, but only 17% consider managers effective at conveying messages.\n\nRead together, the studies suggest that organizations expect a great deal from managers in a role that already carries a heavy load. The data do not prove that burnout explains the low effectiveness internal communicators perceive. However, they suggest that giving managers a bigger role in messages about change first requires ensuring they have time, information and backing.",
        nota_es: "KPMG encuestó a más de 2,100 empleados de grandes empresas de EE.UU. y mide cuántos de quienes tienen personal a cargo se sienten responsables del bienestar de su equipo. Gallup encuestó a 21,648 trabajadores de EE.UU. y mide la frecuencia del agotamiento según el rol. Las dos cifras no se comparan entre sí: una mide responsabilidad percibida y la otra, agotamiento. Juntas describen la carga que hoy recae sobre el rol de jefe de equipo.",
        nota_en: "KPMG surveyed more than 2,100 employees of large U.S. companies and measures how many of those who manage people feel responsible for their team's wellbeing. Gallup surveyed 21,648 U.S. workers and measures how often burnout occurs by role. The two figures are not compared with each other: one measures perceived responsibility and the other, burnout. Together, they describe the load that currently falls on the team manager role.",
      },
    ],
    difieren_intro_es: "Donde los estudios llegan a conclusiones distintas sobre una misma pregunta.",
    difieren_intro_en: "Where the studies reach different conclusions on the same question.",
    difieren: [],
    dicen: [
      {
        id: "h-2026-11-workshop-comunicacion-interna",
        postura_es: "Las áreas de comunicación quieren apoyarse más en las jefaturas, pero pocas las consideran efectivas.",
        postura_en: "Communication teams want to rely more on managers, but few consider them effective.",
        dato_es: "17%",
        dato_en: "17%",
        frase_es: "de los comunicadores internos considera efectivas a las jefaturas para transmitir los mensajes, aunque 77% quiere priorizar su comunicación en 2027.",
        frase_en: "of internal communicators consider managers effective at conveying messages, although 77% want to prioritize their communication in 2027.",
      },
      {
        id: "h-2026-12-gallup-agotamiento",
        postura_es: "Los jefes de equipo son el rol más expuesto al agotamiento.",
        postura_en: "Managers are the role most exposed to burnout.",
        dato_es: "32%",
        dato_en: "32%",
        frase_es: "de los jefes de equipo de EE.UU. reporta agotamiento frecuente, frente a 27% de los colaboradores sin personal a cargo.",
        frase_en: "of U.S. managers report frequent burnout, compared with 27% of individual contributors.",
      },
      {
        id: "h-2026-12-kpmg-trabajadores-ia",
        postura_es: "Los jefes se sienten responsables del bienestar de su equipo, mientras que su apoyo en el uso de la IA retrocede.",
        postura_en: "Managers take on their team's wellbeing, while their support with AI declines.",
        dato_es: "79.9%",
        dato_en: "79.9%",
        frase_es: "de los encuestados con personal a cargo se siente responsable del bienestar de su equipo; la proporción de trabajadores que dice que su jefe le comunica cómo usar la IA cayó 13.3 puntos en un año.",
        frase_en: "of respondents who manage people feel responsible for their team's wellbeing; the share of workers who say their manager communicates how to use AI fell 13.3 points in one year.",
      },
    ],
    alcance_titulo_es: "Dos estudios encuestan a empleados y jefes; uno, a comunicadores internos.",
    alcance_titulo_en: "Two studies survey employees and managers; one surveys internal communicators.",
    alcance_es: "Gallup encuestó a 21,648 trabajadores de organizaciones de EE.UU. en agosto de 2026. KPMG encuestó a más de 2,100 empleados de empresas de EE.UU. con 5,000 empleados o más. Workshop, empresa que vende una plataforma de comunicación interna, encuestó a más de 300 comunicadores internos de empresas de distintos tamaños. En conjunto, el cruce reúne la mirada de quienes ejercen el rol de jefe de equipo o trabajan con él y la de quienes diseñan la comunicación interna.",
    alcance_en: "Gallup surveyed 21,648 workers at U.S. organizations in August 2026. KPMG surveyed more than 2,100 employees of U.S. companies with 5,000 or more employees. Workshop, a company that sells an internal communication platform, surveyed more than 300 internal communicators at companies of different sizes. Together, the cross-read brings together the view of those who hold the team manager role or work with it and the view of those who design internal communication.",
    alcance_corto_es: "Gallup encuestó a 21,648 trabajadores; KPMG, a más de 2,100 empleados, y Workshop, a más de 300 comunicadores internos.",
    alcance_corto_en: "Gallup surveyed 21,648 workers; KPMG, more than 2,100 employees; and Workshop, more than 300 internal communicators.",
    mirada_es: null,
    mirada_en: null,
    preguntas_es: [
      "¿Qué se espera hoy de los jefes de equipo en la comunicación del cambio, y con qué tiempo y respaldo cuentan para hacerlo?",
      "¿Qué indicadores permiten saber si los mensajes de la organización llegan a los equipos a través de sus jefes?",
      "¿Qué información reciben los jefes de equipo para explicar a sus equipos cómo cambia su trabajo con la IA?",
      "¿Cómo se mide y se atiende el agotamiento de quienes tienen personal a cargo?",
    ],
    preguntas_en: [
      "What is expected of managers today in communicating change, and what time and backing do they have to do it?",
      "Which indicators show whether the organization's messages reach teams through their managers?",
      "What information do managers receive to explain to their teams how their work is changing with AI?",
      "How is burnout among people who manage others measured and addressed?",
    ],
    lectura_min: 3,
    patron_titulo_es: "Cuatro rasgos, tres estudios",
    patron_titulo_en: "Four features, three studies",
    patron_intro_es: "Cada paso muestra una cifra de un estudio, con su propia muestra.",
    patron_intro_en: "Each step shows a figure from a study, with its own sample.",
    muestras: {
      "Workshop": { es: "más de 300 comunicadores internos", en: "more than 300 internal communicators" },
      "Gallup": { es: "21,648 trabajadores", en: "21,648 workers" },
      "KPMG": { es: "más de 2,100 empleados", en: "more than 2,100 employees" },
    },
  },
  {
    id: "i-2026-12-cambio-prioridades-equipos",
    numero: "08",
    publicado: "2026-12-21",
    tema: "gestion_cambio",
    industrias: [],
    estudios: [
      "h-2026-10-sia-cambio",
      "h-2026-10-deloitte-cambio",
      "h-2026-12-gallup-jefes-comunicacion",
    ],
    titulo_es: "Las organizaciones acumulan cambios,",
    titulo2_es: "pero las prioridades no llegan claras a los equipos.",
    titulo_en: "Organizations are piling up changes,",
    titulo2_en: "but priorities are not reaching teams clearly.",
    corto_es: "Cambios y prioridades",
    corto_en: "Changes and priorities",
    resumen_es: "Sia y Deloitte miden cómo se vive el cambio en las organizaciones, y Gallup, cómo comunican los jefes las prioridades a sus equipos. Si bien las empresas suman transformaciones al mismo tiempo, los datos muestran que las prioridades para ordenarlas no llegan con claridad a los equipos.",
    resumen_en: "Sia and Deloitte measure how change is experienced in organizations, and Gallup measures how managers communicate priorities to their teams. While companies are running several transformations at once, the data show that the priorities to organize them do not reach teams clearly.",
    bajada_es: "Tres estudios recientes, con más de 24,000 colaboradores, jefes y líderes, describen cómo se acumulan los cambios y cómo llegan las prioridades a los equipos. Si bien los líderes de gestión del cambio asocian esa acumulación con más fatiga, pocos empleados reciben de sus jefes prioridades claras para ordenar el trabajo.",
    bajada_en: "Three recent studies, of more than 24,000 employees, managers and leaders, describe how changes pile up and how priorities reach teams. While change leaders associate this build-up with greater fatigue, few employees receive clear priorities from their managers to organize their work.",
    tesis_es: "Sia y Gallup encuestan a colaboradores, jefes y líderes, mientras que Deloitte encuesta a líderes de gestión del cambio. **Sia muestra que las organizaciones acumulan cambios simultáneos, y Deloitte, que esa acumulación se asocia con más fatiga de cambio**; a su vez, Sia y Gallup muestran que pocos empleados cuentan con prioridades claras para ordenarlos.",
    tesis_en: "Sia and Gallup survey employees, managers and leaders, while Deloitte surveys change management leaders. **Sia shows that organizations are piling up simultaneous changes, and Deloitte that this build-up is associated with greater change fatigue**; Sia and Gallup, in turn, show that few employees have clear priorities to organize them.",
    universo_es: "Tres estudios independientes, cada uno con su propia muestra: Sia y Gallup encuestaron en conjunto a 23,098 colaboradores, jefes y líderes; Deloitte, a 1,000 líderes de gestión del cambio.",
    universo_en: "Three independent studies, each with its own sample: Sia and Gallup surveyed a combined total of 23,098 employees, managers and leaders; Deloitte, 1,000 change management leaders.",
    portada: [
      {
        id: "h-2026-10-sia-cambio",
        industria: null,
        etiqueta_es: "Colaboradores y líderes",
        etiqueta_en: "Employees and leaders",
        postura_es: "Las organizaciones intentan hacer todo a la vez",
        postura_en: "Organizations try to do everything at once",
        dato_es: "41%",
        dato_en: "41%",
        texto_es: "de los colaboradores y líderes encuestados por Sia afirma que su organización intenta hacer todo a la vez",
        texto_en: "of the employees and leaders surveyed by Sia say their organization tries to do everything at once",
      },
      {
        id: "h-2026-12-gallup-jefes-comunicacion",
        industria: null,
        etiqueta_es: "Empleados",
        etiqueta_en: "Employees",
        postura_es: "las prioridades no llegan claras a los equipos",
        postura_en: "priorities do not reach teams clearly",
        dato_es: "26%",
        dato_en: "26%",
        texto_es: "de los empleados de EE.UU. está totalmente de acuerdo en que su jefe le comunica con claridad las prioridades de la empresa, frente a 44% de los jefes",
        texto_en: "of U.S. employees strongly agree that their manager clearly communicates company priorities, compared with 44% of managers",
      },
    ],
    portada_conector_es: "pero",
    portada_conector_en: "but",
    coinciden_titulo_es: "Lo que muestran los tres estudios",
    coinciden_titulo_en: "What the three studies show",
    coinciden_intro_es: "Leídos juntos, Sia, Deloitte y Gallup describen dos rasgos del cambio en las organizaciones. Sia muestra que las iniciativas se acumulan y Deloitte, que esa acumulación se asocia con más fatiga, mientras que Sia y Gallup muestran que pocos empleados reciben prioridades claras para ordenarlas.",
    coinciden_intro_en: "Read together, Sia, Deloitte and Gallup describe two features of change in organizations. Sia shows that initiatives pile up and Deloitte that this build-up is associated with greater fatigue, while Sia and Gallup show that few employees receive clear priorities to organize them.",
    cadena: [
      {
        id: "h-2026-10-sia-cambio",
        dato: "30%",
        titulo_es: "Varios cambios al mismo tiempo",
        titulo_en: "Several changes at once",
        texto_es: "de los colaboradores y líderes encuestados por Sia atraviesa entre 3 y 5 cambios al mismo tiempo.",
        texto_en: "of the employees and leaders surveyed by Sia are going through 3 to 5 changes at the same time.",
      },
      {
        id: "h-2026-10-sia-cambio",
        dato: "41%",
        titulo_es: "Organizaciones que intentan hacer todo a la vez",
        titulo_en: "Organizations that try to do everything at once",
        texto_es: "de los colaboradores y líderes encuestados por Sia afirma que su organización intenta hacer todo a la vez.",
        texto_en: "of the employees and leaders surveyed by Sia say their organization tries to do everything at once.",
      },
      {
        id: "h-2026-10-deloitte-cambio",
        dato: "73%",
        titulo_es: "La fatiga de cambio",
        titulo_en: "Change fatigue",
        texto_es: "de los líderes de gestión del cambio encuestados por Deloitte reporta fatiga de cambio, es decir, desgaste por la sucesión de cambios.",
        texto_en: "of the change management leaders surveyed by Deloitte report change fatigue, that is, strain from a succession of changes.",
      },
      {
        id: "h-2026-12-gallup-jefes-comunicacion",
        dato: "26%",
        titulo_es: "Prioridades que llegan claras",
        titulo_en: "Priorities that arrive clearly",
        texto_es: "de los empleados de EE.UU. encuestados por Gallup está totalmente de acuerdo en que su jefe le comunica con claridad las prioridades de la empresa.",
        texto_en: "of the U.S. employees surveyed by Gallup strongly agree that their manager clearly communicates company priorities.",
      },
    ],
    coinciden: [
      {
        titulo_es: "La acumulación de cambios se asocia con más fatiga en las organizaciones",
        titulo_en: "The build-up of changes is associated with greater fatigue in organizations",
        tarjeta_es: "La acumulación de cambios se asocia con más fatiga en las organizaciones",
        tarjeta_en: "The build-up of changes is associated with greater fatigue in organizations",
        resumen_es: "Así lo muestran Sia y Deloitte. 41% de los colaboradores y líderes encuestados por Sia afirma que su organización intenta hacer todo a la vez, y 30% atraviesa entre 3 y 5 cambios al mismo tiempo. A su vez, 73% de los líderes de gestión del cambio encuestados por Deloitte reporta fatiga de cambio.",
        resumen_en: "Sia and Deloitte show this. 41% of the employees and leaders surveyed by Sia say their organization tries to do everything at once, and 30% are going through 3 to 5 changes at the same time. In addition, 73% of the change management leaders surveyed by Deloitte report change fatigue.",
        sub_es: "Según Deloitte, con cuatro o más iniciativas simultáneas la probabilidad de una fatiga alta se multiplica por 6.4.",
        sub_en: "According to Deloitte, with four or more simultaneous initiatives the likelihood of high fatigue rises 6.4 times.",
        eje_es: "Dos medidas de la acumulación de cambios",
        eje_en: "Two measures of the build-up of changes",
        lados: [
          {
            id: "h-2026-10-sia-cambio",
            industria: null,
            etiqueta_es: "Colaboradores y líderes (Sia)",
            etiqueta_en: "Employees and leaders (Sia)",
            dato_es: "41%",
            dato_en: "41%",
            texto_es: "de los colaboradores y líderes afirma que su organización intenta hacer todo a la vez",
            texto_en: "of employees and leaders say their organization tries to do everything at once",
            v: 41,
          },
          {
            id: "h-2026-10-deloitte-cambio",
            industria: null,
            etiqueta_es: "Líderes de gestión del cambio (Deloitte)",
            etiqueta_en: "Change management leaders (Deloitte)",
            dato_es: "73%",
            dato_en: "73%",
            texto_es: "de los líderes de gestión del cambio reporta fatiga de cambio, es decir, desgaste por la sucesión de cambios",
            texto_en: "of change management leaders report change fatigue, that is, strain from a succession of changes",
            v: 73,
          },
        ],
        lectura_es: "En el estudio de Sia, 30% de los colaboradores y líderes atraviesa entre 3 y 5 cambios al mismo tiempo y 41% afirma que su organización intenta hacer todo a la vez. Además, 22% señala que hay iniciativas pausadas o retrasadas. En el de Deloitte, 73% de los líderes de gestión del cambio reporta fatiga de cambio, y con cuatro o más iniciativas simultáneas la probabilidad de una fatiga alta se multiplica por 6.4.\n\nLeídos juntos, los dos estudios describen organizaciones que suman transformaciones al mismo tiempo. Los datos no prueban que la acumulación explique por sí sola el desgaste en cada empresa. Sin embargo, sugieren que el número de cambios simultáneos es una decisión de gestión, y no solo un dato del contexto.",
        lectura_en: "In Sia's study, 30% of employees and leaders are going through 3 to 5 changes at the same time and 41% say their organization tries to do everything at once. In addition, 22% report paused or delayed initiatives. In Deloitte's, 73% of change management leaders report change fatigue, and with four or more simultaneous initiatives the likelihood of high fatigue rises 6.4 times.\n\nRead together, the two studies describe organizations that run several transformations at the same time. The data do not prove that this build-up alone explains the strain in each company. However, they suggest that the number of simultaneous changes is a management decision, not just a feature of the context.",
        nota_es: "Sia encuestó a 1,450 colaboradores, jefes y líderes de Norteamérica, Asia-Pacífico, Europa, Reino Unido e Irlanda y Emiratos Árabes Unidos, y mide cómo perciben la gestión de los cambios en su organización. Deloitte encuestó a 1,000 líderes de gestión del cambio de EE.UU., Reino Unido, Australia y Canadá, y mide la fatiga de cambio que reportan. Las dos cifras no se comparan entre sí: una describe la acumulación de iniciativas y la otra, el desgaste. Juntas muestran dos caras del mismo fenómeno.",
        nota_en: "Sia surveyed 1,450 employees, managers and leaders in North America, Asia-Pacific, Europe, the UK and Ireland, and the United Arab Emirates, and measures how they perceive the management of change in their organization. Deloitte surveyed 1,000 change management leaders in the U.S., UK, Australia and Canada, and measures the change fatigue they report. The two figures are not compared with each other: one describes the build-up of initiatives and the other, the strain. Together they show two sides of the same phenomenon.",
      },
      {
        titulo_es: "Las prioridades no siempre llegan claras a los equipos",
        titulo_en: "Priorities do not always reach teams clearly",
        tarjeta_es: "Las prioridades no siempre llegan claras a los equipos",
        tarjeta_en: "Priorities do not always reach teams clearly",
        resumen_es: "Así lo muestran Sia y Gallup. 21% de los colaboradores y líderes encuestados por Sia indica que los equipos deben resolver por su cuenta qué priorizar cuando las demandas entran en conflicto. En el estudio de Gallup, solo 26% de los empleados de EE.UU. está totalmente de acuerdo en que su jefe le comunica con claridad las prioridades de la empresa.",
        resumen_en: "Sia and Gallup show this. 21% of the employees and leaders surveyed by Sia say teams must decide on their own what to prioritize when demands conflict. In Gallup's study, only 26% of U.S. employees strongly agree that their manager clearly communicates company priorities.",
        sub_es: "Los jefes lo perciben de otra forma: 44% de los jefes de equipo encuestados por Gallup está totalmente de acuerdo en que comunica con claridad esas prioridades.",
        sub_en: "Managers see it differently: 44% of the managers surveyed by Gallup strongly agree that they communicate those priorities clearly.",
        eje_es: "Dos señales de cómo llegan las prioridades a los equipos",
        eje_en: "Two signals of how priorities reach teams",
        lados: [
          {
            id: "h-2026-10-sia-cambio",
            industria: null,
            etiqueta_es: "Colaboradores y líderes (Sia)",
            etiqueta_en: "Employees and leaders (Sia)",
            dato_es: "21%",
            dato_en: "21%",
            texto_es: "de los colaboradores y líderes indica que los equipos deciden por su cuenta qué priorizar cuando las demandas entran en conflicto",
            texto_en: "of employees and leaders say teams decide on their own what to prioritize when demands conflict",
            v: 21,
          },
          {
            id: "h-2026-12-gallup-jefes-comunicacion",
            industria: null,
            etiqueta_es: "Empleados en EE.UU. (Gallup)",
            etiqueta_en: "U.S. employees (Gallup)",
            dato_es: "26%",
            dato_en: "26%",
            texto_es: "de los empleados está totalmente de acuerdo en que su jefe le comunica con claridad las prioridades de la empresa",
            texto_en: "of employees strongly agree that their manager clearly communicates company priorities",
            v: 26,
          },
        ],
        lectura_es: "En el estudio de Sia, 21% de los colaboradores y líderes indica que los equipos deben resolver por su cuenta qué priorizar cuando las demandas entran en conflicto. En el de Gallup, 26% de los empleados de EE.UU. está totalmente de acuerdo en que su jefe le comunica con claridad las prioridades de la empresa, frente a 44% de los jefes de equipo. Además, 31% de quienes lideran a otros jefes considera que la alta dirección define las prioridades con claridad, frente a 19% de los colaboradores sin personal a cargo.\n\nLos datos no prueban que una cosa cause la otra, pero sugieren que la claridad sobre las prioridades se concentra en los roles que las definen y llega diluida a los equipos. Para ordenar varios cambios a la vez, no basta con anunciar las prioridades: la empresa necesita verificar que cada equipo sabe qué hacer primero cuando las demandas compiten.",
        lectura_en: "In Sia's study, 21% of employees and leaders say teams must decide on their own what to prioritize when demands conflict. In Gallup's, 26% of U.S. employees strongly agree that their manager clearly communicates company priorities, compared with 44% of managers. In addition, 31% of those who lead other managers consider that senior leaders set priorities clearly, compared with 19% of individual contributors.\n\nThe data do not prove that one causes the other, but they suggest that clarity about priorities is concentrated in the roles that set them and reaches teams diluted. To organize several changes at once, announcing priorities is not enough: the company needs to verify that each team knows what to do first when demands compete.",
        nota_es: "Sia encuestó a 1,450 colaboradores, jefes y líderes, y mide cuántos señalan que los equipos deciden solos qué priorizar. Gallup encuestó a 21,648 trabajadores de EE.UU., y mide cuántos empleados reciben de su jefe prioridades claras. Las dos cifras no miden lo mismo: una describe la falta de criterio para priorizar y la otra, la claridad con que llegan las prioridades. Ambas apuntan a una misma brecha en la forma en que las prioridades llegan a los equipos.",
        nota_en: "Sia surveyed 1,450 employees, managers and leaders, and measures how many say teams decide on their own what to prioritize. Gallup surveyed 21,648 U.S. workers, and measures how many employees receive clear priorities from their manager. The two figures do not measure the same thing: one describes the lack of criteria for prioritizing and the other, how clearly priorities arrive. Both point to the same gap in how priorities reach teams.",
      },
    ],
    difieren_intro_es: "Donde los estudios llegan a conclusiones distintas sobre una misma pregunta.",
    difieren_intro_en: "Where the studies reach different conclusions on the same question.",
    difieren: [],
    dicen: [
      {
        id: "h-2026-10-sia-cambio",
        postura_es: "Las organizaciones suman cambios al mismo tiempo y no siempre los ordenan.",
        postura_en: "Organizations add changes at the same time and do not always organize them.",
        dato_es: "41%",
        dato_en: "41%",
        frase_es: "de los colaboradores y líderes afirma que su organización intenta hacer todo a la vez; 21% indica que los equipos deciden solos qué priorizar.",
        frase_en: "of employees and leaders say their organization tries to do everything at once; 21% say teams decide on their own what to prioritize.",
      },
      {
        id: "h-2026-10-deloitte-cambio",
        postura_es: "La acumulación de iniciativas se asocia con más fatiga de cambio.",
        postura_en: "The build-up of initiatives is associated with greater change fatigue.",
        dato_es: "73%",
        dato_en: "73%",
        frase_es: "de los líderes de gestión del cambio reporta fatiga de cambio; con cuatro o más iniciativas simultáneas, la probabilidad de una fatiga alta se multiplica por 6.4.",
        frase_en: "of change management leaders report change fatigue; with four or more simultaneous initiatives, the likelihood of high fatigue rises 6.4 times.",
      },
      {
        id: "h-2026-12-gallup-jefes-comunicacion",
        postura_es: "Los jefes creen comunicar las prioridades con más claridad de lo que perciben sus equipos.",
        postura_en: "Managers rate their communication of priorities more highly than their teams do.",
        dato_es: "26%",
        dato_en: "26%",
        frase_es: "de los empleados de EE.UU. está totalmente de acuerdo en que su jefe le comunica con claridad las prioridades de la empresa, frente a 44% de los jefes.",
        frase_en: "of U.S. employees strongly agree that their manager clearly communicates company priorities, compared with 44% of managers.",
      },
    ],
    alcance_titulo_es: "Dos estudios encuestan a colaboradores, jefes y líderes; uno, a líderes de gestión del cambio.",
    alcance_titulo_en: "Two studies survey employees, managers and leaders; one surveys change management leaders.",
    alcance_es: "Sia encuestó a 1,450 colaboradores, jefes de equipo y líderes de Norteamérica, Asia-Pacífico, Europa, Reino Unido e Irlanda y Emiratos Árabes Unidos a inicios de 2026. Deloitte encuestó a 1,000 líderes de gestión del cambio de EE.UU., Reino Unido, Australia y Canadá en junio y julio de 2026. Gallup encuestó a 21,648 trabajadores de EE.UU. en agosto de 2026. En conjunto, el cruce reúne la mirada de quienes lideran las transformaciones y la de quienes las viven en el trabajo diario.",
    alcance_en: "Sia surveyed 1,450 employees, managers and leaders in North America, Asia-Pacific, Europe, the UK and Ireland, and the United Arab Emirates in early 2026. Deloitte surveyed 1,000 change management leaders in the U.S., UK, Australia and Canada in June and July 2026. Gallup surveyed 21,648 U.S. workers in August 2026. Together, the cross-read brings together the view of those who lead transformations and the view of those who experience them in their daily work.",
    alcance_corto_es: "Sia encuestó a 1,450 colaboradores y líderes; Deloitte, a 1,000 líderes de gestión del cambio, y Gallup, a 21,648 trabajadores.",
    alcance_corto_en: "Sia surveyed 1,450 employees and leaders; Deloitte, 1,000 change management leaders; and Gallup, 21,648 workers.",
    mirada_es: null,
    mirada_en: null,
    preguntas_es: [
      "¿Cuántas iniciativas de cambio conviven hoy en la organización, y quién decide cuáles se pausan cuando compiten entre sí?",
      "¿Cómo se verifica que las prioridades de la empresa llegan con claridad a cada equipo, y no solo que fueron anunciadas?",
      "¿Qué información reciben los jefes de equipo para ordenar las prioridades cuando las demandas entran en conflicto?",
      "¿Qué indicadores permiten detectar la fatiga de cambio antes de que afecte los resultados?",
    ],
    preguntas_en: [
      "How many change initiatives are running in the organization today, and who decides which are paused when they compete?",
      "How is it verified that company priorities reach each team clearly, and not only that they were announced?",
      "What information do managers receive to set priorities when demands conflict?",
      "Which indicators make it possible to detect change fatigue before it affects results?",
    ],
    lectura_min: 3,
    patron_titulo_es: "Cuatro cifras, tres estudios",
    patron_titulo_en: "Four figures, three studies",
    patron_intro_es: "Cada paso muestra una cifra de un estudio, con su propia muestra.",
    patron_intro_en: "Each step shows a figure from a study, with its own sample.",
    muestras: {
      "Sia": { es: "1,450 colaboradores y líderes", en: "1,450 employees and leaders" },
      "Deloitte": { es: "1,000 líderes de gestión del cambio", en: "1,000 change management leaders" },
      "Gallup": { es: "21,648 trabajadores", en: "21,648 workers" },
    },
  },
  {
    id: "i-2026-12-ia-uso-formacion-rediseno",
    numero: "09",
    publicado: "2026-12-28",
    tema: "ia_personas",
    industrias: [],
    estudios: [
      "h-2026-12-ey-trabajo-ia",
      "h-2026-12-wef-futuro-empleo",
      "h-2026-12-mckinsey-atencion-cliente-ia",
    ],
    titulo_es: "La IA ya está en el trabajo y en la formación,",
    titulo2_es: "pero el rediseño del trabajo avanza menos.",
    titulo_en: "AI is already in daily work and in training,",
    titulo2_en: "but work redesign is moving more slowly.",
    corto_es: "Uso de la IA y rediseño",
    corto_en: "AI use and redesign",
    resumen_es: "EY encuesta a empleados, y el Foro Económico Mundial y McKinsey, a empleadores y ejecutivos, sobre cómo la IA cambia el trabajo. Si bien casi todos los empleados ya usan la IA, el rediseño de sus tareas y flujos de trabajo llega solo a una minoría.",
    resumen_en: "EY surveys employees, and the World Economic Forum and McKinsey survey employers and executives, on how AI is changing work. While almost all employees already use AI, the redesign of their tasks and workflows reaches only a minority.",
    bajada_es: "Tres estudios recientes, con más de 23,000 empleadores, ejecutivos y empleados, describen cómo cambia el trabajo con la IA. Si bien casi todos los empleados ya usan la IA, el rediseño de sus tareas y flujos de trabajo llega solo a una minoría.",
    bajada_en: "Three recent studies, covering more than 23,000 employers, executives and employees, describe how AI is changing work. While almost all employees already use AI, the redesign of their tasks and workflows reaches only a minority.",
    tesis_es: "EY encuesta a empleados, y el Foro Económico Mundial y McKinsey, a empleadores y ejecutivos, sobre cómo la IA cambia el trabajo. **EY y el Foro coinciden en que el rediseño del trabajo va detrás del uso de la IA y de la formación**, mientras que McKinsey muestra que pocas áreas de atención al cliente alinean su estrategia de talento con ese cambio.",
    tesis_en: "EY surveys employees, and the World Economic Forum and McKinsey survey employers and executives, on how AI is changing work. **EY and the Forum agree that work redesign trails AI use and training**, while McKinsey shows that few customer care functions align their talent strategy with that change.",
    universo_es: "Tres estudios independientes, cada uno con su propia muestra: el Foro Económico Mundial y McKinsey encuestaron en conjunto a 2,053 empleadores y ejecutivos; EY, a 21,500 empleados.",
    universo_en: "Three independent studies, each with its own sample: the World Economic Forum and McKinsey surveyed a combined total of 2,053 employers and executives; EY, 21,500 employees.",
    portada: [
      {
        id: "h-2026-12-wef-futuro-empleo",
        industria: null,
        etiqueta_es: "Empleadores",
        etiqueta_en: "Employers",
        postura_es: "Pocos empleadores priorizan el rediseño del trabajo",
        postura_en: "Few employers prioritize work redesign",
        dato_es: "26%",
        dato_en: "26%",
        texto_es: "de los grandes empleadores encuestados por el Foro Económico Mundial señala el rediseño de estructuras y flujos de trabajo entre las estrategias con mayor potencial de productividad",
        texto_en: "of the large employers surveyed by the World Economic Forum point to redesigning structures and workflows among the strategies with the greatest productivity potential",
      },
      {
        id: "h-2026-12-ey-trabajo-ia",
        industria: null,
        etiqueta_es: "Empleados",
        etiqueta_en: "Employees",
        postura_es: "el rediseño llega a una minoría de los empleados",
        postura_en: "redesign reaches a minority of employees",
        dato_es: "35%",
        dato_en: "35%",
        texto_es: "de los empleados encuestados por EY ha visto rediseñar sus flujos de trabajo junto con la IA",
        texto_en: "of the employees surveyed by EY have seen their workflows redesigned alongside AI",
      },
    ],
    portada_conector_es: "y",
    portada_conector_en: "and",
    coinciden_titulo_es: "Lo que muestran los tres estudios",
    coinciden_titulo_en: "What the three studies show",
    coinciden_intro_es: "Leídos juntos, EY y el Foro Económico Mundial muestran que el rediseño del trabajo es minoritario, tanto en lo que viven los empleados como en lo que priorizan los empleadores. McKinsey agrega el lado de las personas: pocas áreas de atención al cliente alinean su estrategia de talento con las nuevas capacidades.",
    coinciden_intro_en: "Read together, EY and the World Economic Forum show that work redesign remains a minority, both in what employees experience and in what employers prioritize. McKinsey adds the people side: few customer care functions align their talent strategy with the new capabilities.",
    cadena: [
      {
        id: "h-2026-12-ey-trabajo-ia",
        dato: "95%",
        titulo_es: "La IA ya está en el trabajo",
        titulo_en: "AI is already at work",
        texto_es: "de los empleados encuestados por EY usa IA en su trabajo.",
        texto_en: "of the employees surveyed by EY use AI in their work.",
      },
      {
        id: "h-2026-12-ey-trabajo-ia",
        dato: "35%",
        titulo_es: "Trabajo rediseñado junto con la IA",
        titulo_en: "Work redesigned alongside AI",
        texto_es: "de los empleados encuestados por EY ha visto rediseñar sus flujos de trabajo junto con la IA.",
        texto_en: "of the employees surveyed by EY have seen their workflows redesigned alongside AI.",
      },
      {
        id: "h-2026-12-wef-futuro-empleo",
        dato: "26%",
        titulo_es: "El rediseño como estrategia de productividad",
        titulo_en: "Redesign as a productivity strategy",
        texto_es: "de los grandes empleadores encuestados por el Foro Económico Mundial señala el rediseño de estructuras y flujos de trabajo entre las estrategias con mayor potencial de productividad, frente a 44% que señala la formación.",
        texto_en: "of the large employers surveyed by the World Economic Forum point to redesigning structures and workflows among the strategies with the greatest productivity potential, compared with 44% who point to training.",
      },
      {
        id: "h-2026-12-mckinsey-atencion-cliente-ia",
        dato: "15%",
        titulo_es: "Estrategias de talento alineadas",
        titulo_en: "Aligned talent strategies",
        texto_es: "de los ejecutivos de atención al cliente encuestados por McKinsey cuenta con una estrategia de talento alineada con las nuevas capacidades.",
        texto_en: "of the customer care executives surveyed by McKinsey have a talent strategy aligned with the new capabilities.",
      },
    ],
    coinciden: [
      {
        titulo_es: "El rediseño del trabajo va detrás del uso de la IA y de la formación",
        titulo_en: "Work redesign lags behind AI use and training",
        tarjeta_es: "El rediseño del trabajo va detrás del uso de la IA y de la formación",
        tarjeta_en: "Work redesign lags behind AI use and training",
        resumen_es: "Así lo muestran EY y el Foro Económico Mundial. Solo 35% de los empleados encuestados por EY ha visto rediseñar sus flujos de trabajo junto con la IA, frente a 95% que ya la usa. A su vez, 26% de los grandes empleadores encuestados por el Foro señala el rediseño entre las estrategias con mayor potencial de productividad, frente a 44% que señala la formación.",
        resumen_en: "EY and the World Economic Forum show this. Only 35% of the employees surveyed by EY have seen their workflows redesigned alongside AI, compared with 95% who already use it. In addition, 26% of the large employers surveyed by the Forum point to redesign among the strategies with the greatest productivity potential, compared with 44% who point to training.",
        sub_es: "La mayoría de los empleados lo pide: 63% de los encuestados por EY afirma que ese rediseño es necesario para obtener todo el valor de la IA.",
        sub_en: "Most employees call for it: 63% of those surveyed by EY say this redesign is needed to capture the full value of AI.",
        eje_es: "Dos señales de cuánto se rediseña el trabajo",
        eje_en: "Two signals of how much work is being redesigned",
        lados: [
          {
            id: "h-2026-12-ey-trabajo-ia",
            industria: null,
            etiqueta_es: "Empleados (EY)",
            etiqueta_en: "Employees (EY)",
            dato_es: "35%",
            dato_en: "35%",
            texto_es: "de los empleados ha visto rediseñar sus flujos de trabajo junto con la IA",
            texto_en: "of employees have seen their workflows redesigned alongside AI",
            v: 35,
          },
          {
            id: "h-2026-12-wef-futuro-empleo",
            industria: null,
            etiqueta_es: "Grandes empleadores (Foro Económico Mundial)",
            etiqueta_en: "Large employers (World Economic Forum)",
            dato_es: "26%",
            dato_en: "26%",
            texto_es: "de los grandes empleadores señala el rediseño de estructuras y flujos de trabajo entre las estrategias con mayor potencial de productividad con la IA",
            texto_en: "of large employers point to redesigning structures and workflows among the strategies with the greatest productivity potential from AI",
            v: 26,
          },
        ],
        lectura_es: "En el estudio de EY, 95% de los empleados ya usa la IA en su trabajo, pero solo 35% ha visto rediseñar sus tareas junto con ella. Además, 63% considera necesario ese rediseño para obtener todo su valor. En el del Foro Económico Mundial, 26% de los grandes empleadores señala el rediseño de estructuras, flujos de trabajo y responsabilidades entre las estrategias con mayor potencial de productividad, frente a 44% que señala la formación de las personas. En el de McKinsey, solo 15% de los ejecutivos de atención al cliente cuenta con una estrategia de talento alineada con las nuevas capacidades.\n\nLeídos juntos, los estudios sugieren que el rediseño del trabajo avanza menos que el uso de la IA y que la formación: los empleados lo ven poco en su día a día y una minoría de los empleadores lo prioriza. Los datos no prueban que esa brecha limite los resultados. Sin embargo, la mayoría de los empleados encuestados por EY lo considera una condición para obtener el valor de la IA.",
        lectura_en: "In EY's study, 95% of employees already use AI in their work, but only 35% have seen their tasks redesigned alongside it. In addition, 63% consider that redesign necessary to capture its full value. In the World Economic Forum's, 26% of large employers point to redesigning structures, workflows and job responsibilities among the strategies with the greatest productivity potential, compared with 44% who point to training people. In McKinsey's, only 15% of customer care executives have a talent strategy aligned with the new capabilities.\n\nRead together, the studies suggest that work redesign is advancing less than AI use and training: employees see little of it in their daily work, and only a minority of employers prioritize it. The data do not prove that this gap limits results. However, most of the employees surveyed by EY see redesign as a condition for capturing the value of AI.",
        nota_es: "EY encuestó a 21,500 empleados de más de 70 países y mide cuántos han visto rediseñar su trabajo junto con la IA. El Foro Económico Mundial encuestó a 1,568 grandes empleadores y mide cuántos señalan el rediseño de estructuras y flujos de trabajo entre las estrategias con mayor potencial de productividad. Una cifra describe lo que viven los empleados y la otra, lo que priorizan los empleadores; ambas muestran que el rediseño del trabajo sigue siendo minoritario como práctica y como prioridad.",
        nota_en: "EY surveyed 21,500 employees in more than 70 countries and measures how many have seen their work redesigned alongside AI. The World Economic Forum surveyed 1,568 large employers and measures how many point to redesigning structures and workflows among the strategies with the greatest productivity potential. One figure describes what employees experience and the other, what employers prioritize; both show that work redesign remains a minority practice and priority.",
      },
    ],
    difieren_intro_es: "Donde los estudios llegan a conclusiones distintas sobre una misma pregunta.",
    difieren_intro_en: "Where the studies reach different conclusions on the same question.",
    difieren: [],
    dicen: [
      {
        id: "h-2026-12-ey-trabajo-ia",
        postura_es: "La IA ya se usa, pero el trabajo no se rediseña al mismo ritmo.",
        postura_en: "AI is already in use, but work is not being redesigned at the same pace.",
        dato_es: "35%",
        dato_en: "35%",
        frase_es: "de los empleados ha visto rediseñar sus flujos de trabajo junto con la IA, aunque 95% ya la usa en su trabajo.",
        frase_en: "of employees have seen their workflows redesigned alongside AI, although 95% already use it in their work.",
      },
      {
        id: "h-2026-12-wef-futuro-empleo",
        postura_es: "Los empleadores prevén cambiar las tareas de los puestos, y priorizan la formación sobre el rediseño.",
        postura_en: "Employers expect jobs to change tasks, and prioritize training over redesign.",
        dato_es: "59%",
        dato_en: "59%",
        frase_es: "de los grandes empleadores planea reestructurar los puestos para que las personas realicen tareas distintas; 26% señala el rediseño de flujos de trabajo entre las estrategias con mayor potencial, frente a 44% que señala la formación.",
        frase_en: "of large employers plan to restructure jobs so that workers perform different tasks; 26% point to workflow redesign among the strategies with the greatest potential, compared with 44% who point to training.",
      },
      {
        id: "h-2026-12-mckinsey-atencion-cliente-ia",
        postura_es: "Se planifica un equipo más pequeño antes de preparar a las personas.",
        postura_en: "A smaller team is planned before people are prepared.",
        dato_es: "64%",
        dato_en: "64%",
        frase_es: "de los ejecutivos de atención al cliente prevé reducir su personal de primera línea; solo 15% cuenta con una estrategia de talento alineada con las nuevas capacidades.",
        frase_en: "of customer care executives expect to reduce their frontline workforce; only 15% have a talent strategy aligned with the new capabilities.",
      },
    ],
    alcance_titulo_es: "Dos estudios encuestan a empleadores y ejecutivos; uno, a empleados.",
    alcance_titulo_en: "Two studies survey employers and executives; one surveys employees.",
    alcance_es: "El Foro Económico Mundial encuestó a 1,568 grandes empleadores de 55 economías, entre ellas Argentina, Brasil, Canadá, Colombia, Estados Unidos, México y Perú, entre mayo y septiembre de 2026. McKinsey encuestó a 485 ejecutivos de atención al cliente de 15 países, 52% de ellos de Norteamérica, en julio y agosto de 2026. EY encuestó a 21,500 empleados de más de 70 países en agosto y septiembre de 2026. En conjunto, el cruce reúne la mirada de quienes deciden los cambios y la de quienes los viven en su trabajo.",
    alcance_en: "The World Economic Forum surveyed 1,568 large employers in 55 economies, including Argentina, Brazil, Canada, Colombia, Mexico, Peru and the United States, between May and September 2026. McKinsey surveyed 485 customer care executives in 15 countries, 52% of them in North America, in July and August 2026. EY surveyed 21,500 employees in more than 70 countries in August and September 2026. Together, the cross-read brings together the view of those who decide the changes and the view of those who experience them in their work.",
    alcance_corto_es: "El Foro Económico Mundial encuestó a 1,568 grandes empleadores; McKinsey, a 485 ejecutivos de atención al cliente, y EY, a 21,500 empleados.",
    alcance_corto_en: "The World Economic Forum surveyed 1,568 large employers; McKinsey, 485 customer care executives; and EY, 21,500 employees.",
    mirada_es: null,
    mirada_en: null,
    preguntas_es: [
      "¿Qué parte de la inversión en IA se destina a rediseñar el trabajo, y qué parte a herramientas y formación?",
      "¿Quién define en la organización qué tareas asumirá la IA en cada flujo de trabajo?",
      "¿Cómo se explica a cada equipo qué tareas asumirá la IA antes de ajustar su tamaño?",
      "¿Qué indicadores muestran si el uso de la IA ya modificó la forma en que trabajan los equipos?",
    ],
    preguntas_en: [
      "What share of the investment in AI goes to redesigning work, and what share to tools and training?",
      "Who in the organization decides which tasks AI will take on in each workflow?",
      "How is each team told which tasks AI will take on before its size is adjusted?",
      "Which indicators show whether AI use has already changed the way teams work?",
    ],
    lectura_min: 3,
    patron_titulo_es: "Cuatro cifras, tres estudios",
    patron_titulo_en: "Four figures, three studies",
    patron_intro_es: "Cada paso muestra una cifra de un estudio, con su propia muestra.",
    patron_intro_en: "Each step shows a figure from a study, with its own sample.",
    muestras: {
      "World Economic Forum": { es: "1,568 grandes empleadores", en: "1,568 large employers" },
      "EY": { es: "21,500 empleados", en: "21,500 employees" },
      "McKinsey & Company": { es: "485 ejecutivos de atención al cliente", en: "485 customer care executives" },
    },
  },
];
