/* ==========================================================================
   YO BIOCONSCIENCIA — Lógica Interactiva (React + Vite Lovable-Ready)
   Usa AbortController para limpiar todos los listeners en StrictMode.
   ========================================================================== */

import { DAILY_EXERCISES, EXERCISE_CATEGORIES, type DailyExercise } from './ejerciciosDb';

export const APP_CONFIG = {
  appUrl: 'https://yobioconsciencia.lovable.app',
  appAccessUrl: 'https://yobioconsciencia.lovable.app/acceso',
  checkoutUrl: 'https://hotm.io/AccesoYoBioconsciencia',
  instagramUrl: 'https://www.instagram.com/yo_bioconsciencia/',
  price: '$60.000',
  currency: 'COP',
  priceNote: 'Pago seguro vía Hotmart · Todo se abre en la app con tu correo',
  ctaLabel: 'Desbloquear la app completa',
};

const SYMPTOMS = [
  {
    id: 'espalda',
    title: 'Dolor de espalda',
    zone: 'Sistema Locomotor · Espalda y hombros',
    emotion: 'Sobrecarga silenciosa',
    keywords: ['espalda', 'hombros', 'cuello', 'lumbar', 'peso', 'carga', 'tension', 'mochila'],
    meaning:
      'Suele aparecer cuando sostienes demasiadas exigencias («tengo que poder con todo») o cargas problemas ajenos sin darte permiso de descansar.',
    question: '«¿Qué piedra de esta mochila no me corresponde cargar hoy?»',
    tool: 'Audio voz real · TRE: Liberación del Psoas',
  },
  {
    id: 'garganta',
    title: 'Nudo en la garganta',
    zone: 'Sistema Respiratorio · Garganta y voz',
    emotion: 'Palabras guardadas',
    keywords: ['garganta', 'nudo', 'voz', 'callar', 'hablar', 'llorar', 'limites', 'tragar'],
    meaning:
      'Aparece cuando te tragas lo que necesitas decir para evitar una discusión o no incomodar. Lo no expresado se queda apretando en la voz.',
    question: '«¿Qué necesito decirme hoy con honestidad antes de callármelo otra vez?»',
    tool: 'Audio voz real · Claridad de Futuro y Límites sin Culpa',
  },
  {
    id: 'estomago',
    title: 'Estómago apretado',
    zone: 'Sistema Digestivo · Abdomen',
    emotion: 'Algo difícil de «digerir»',
    keywords: ['estomago', 'barriga', 'acidez', 'digestion', 'nervios', 'apretado'],
    meaning:
      'Cuando vives una situación injusta, una deuda o una discusión que cuesta asimilar, el estómago se cierra como si intentara procesar algo indigesto.',
    question: '«¿Qué situación de estos días estoy intentando tragarme a la fuerza?»',
    tool: 'Audio voz real · Digerir y Soltar lo Indigesto',
  },
  {
    id: 'pecho',
    title: 'Presión en el pecho',
    zone: 'Cuerpo y Respiración',
    emotion: 'Alerta acumulada',
    keywords: ['pecho', 'ahogo', 'aire', 'respirar', 'angustia', 'tristeza'],
    meaning:
      'Llega cuando pasas horas en modo resistencia aguantando miedo o tristeza sin espacio para desahogarte. (Ante dolor intenso, acude siempre a un médico).',
    question: '«¿En qué momento del día estoy conteniendo el aire esperando lo peor?»',
    tool: 'Pausa Exprés · 2 min para regular el sistema nervioso',
  },
  {
    id: 'cabeza',
    title: 'Dolor de cabeza',
    zone: 'Cerebral y Nervioso',
    emotion: 'Exceso de control mental',
    keywords: ['cabeza', 'migrana', 'sienes', 'mente', 'pensar', 'control'],
    meaning:
      'Aparece cuando intentas tener todas las respuestas en la cabeza al mismo tiempo, rumias escenarios o te exiges no cometer errores.',
    question: '«¿Qué pensamiento estoy intentando resolver a la fuerza cuando necesito parar?»',
    tool: 'Audio voz real · Apagar Efecto Lupa y Cortisol',
  },
  {
    id: 'mandibula',
    title: 'Mandíbula tensa',
    zone: 'Sistema Locomotor · Rostro',
    emotion: 'Enojo contenido',
    keywords: ['mandibula', 'dientes', 'bruxismo', 'rabia', 'enojo', 'apretar'],
    meaning:
      'Apretar los dientes refleja frustración o rabia guardada bajo llave para «no perder la calma» frente a otros.',
    question: '«¿Con qué situación me quedé aguantando las ganas de decir “hasta aquí”?»',
    tool: 'Modo Espejo · «Alguien me molestó hoy» (3 pasos)',
  },
  {
    id: 'limites',
    title: 'Miedo a poner límites',
    zone: 'SOS · Decisiones',
    emotion: 'Miedo a decepcionar',
    keywords: ['limites', 'decir no', 'culpa', 'decision', 'miedo', 'sos', 'salto'],
    meaning:
      'Cuando sabes que necesitas decir «no» o decidir un cambio, pero te paralizas por culpa, tu cuerpo está intentando proteger tu pertenencia.',
    question: '«Si hoy digo “sí” por compromiso, ¿a qué parte de mi paz le digo “no”?»',
    tool: 'Botón SOS · «El Salto al Vacío»',
  },
  {
    id: 'cansancio',
    title: 'Cansancio acumulado',
    zone: 'Energía y Descanso',
    emotion: 'Agotamiento emocional',
    keywords: ['cansancio', 'agotamiento', 'fatiga', 'sueno', 'insomnio'],
    meaning:
      'Aunque duermas, el cuerpo sigue cansado cuando pasas el día en alerta, cuidando el ánimo de todos sin darte un respiro real.',
    question: '«¿Qué pequeña tarea puedo soltar hoy para regalarme 10 minutos de calma?»',
    tool: 'Audio voz real · Escucha Biológica Somática',
  },
];

const TOUR_MODULES: Record<
  string,
  {
    image: string;
    badge: string;
    kicker: string;
    title: string;
    text: string;
    bullets: string[];
    link: string;
    linkLabel: string;
  }
> = {
  descodificador: {
    image: '/assets/senales-cuerpo.jpg',
    badge: '3 gratis sin registro · 163 completos',
    kicker: 'Módulo 2 · Descodificador Biológico',
    title: 'Traduce el malestar físico en claridad humana',
    text:
      'Busca por palabra clave o zona del cuerpo y descubre el sentido biológico, el conflicto originario, una pregunta práctica para ti y el audio recomendado.',
    bullets: [
      '10 zonas corporales (digestivo, locomotor, respiratorio, nervioso y más)',
      'Sin jerga médica ni diagnósticos clínicos',
      'Enlace directo a la práctica para empezar a soltar',
    ],
    link: 'https://yobioconsciencia.lovable.app/descodificador',
    linkLabel: 'Probar 3 síntomas gratis →',
  },
  audios: {
    image: '/assets/ritual-bolsillo.jpg',
    badge: '17 audios voz real · Descargables offline',
    kicker: 'Módulo 3 · Cuerpo y Emoción (Wizard de 4 pasos)',
    title: 'Pasa de pensar el síntoma a aflojarlo en tu cuerpo',
    text:
      'Ubica la molestia, mide tu carga del 1 al 10 (en Alerta 7–10 prioriza respiración antes de analizar), escucha la voz real de la autora y cierra con una acción cotidiana.',
    bullets: [
      'Reproductor con voz real humana, control ±15 s y descarga offline',
      '17 sesiones grabadas + 6 Declaraciones de Poder Biológico',
      'Historial automático de tu carga antes y después',
    ],
    link: 'https://yobioconsciencia.lovable.app/somatico',
    linkLabel: 'Probar escucha somática gratis →',
  },
  sos: {
    image: '/assets/hero-calma.jpg',
    badge: 'Pausa 2 min + Modo Espejo gratis',
    kicker: 'Módulo 1 y 5 · Rescate Diario',
    title: 'Calma en 2 minutos ante crisis, conflictos o bloqueo',
    text:
      'Usa la Pausa Exprés de 2 min cuando no tengas tiempo, el Modo Espejo cuando alguien te detone y el Botón SOS «El Salto al Vacío» cuando el miedo a decidir te paralice.',
    bullets: [
      'La Mochila con Piedras: conecta pensamientos, emociones y cuerpo',
      'Modo Espejo en 3 pasos para entender qué límite se tocó',
      'Botón SOS para desbloquear decisiones y poner límites sin culpa',
    ],
    link: 'https://yobioconsciencia.lovable.app/',
    linkLabel: 'Abrir panel diario gratis →',
  },
  programa: {
    image: '/assets/ritual-bolsillo.jpg',
    badge: 'Día 1 gratis sin registro · 3 fases',
    kicker: 'Módulo 6 · Programa de 21 Días',
    title: 'Retorno a la Coherencia Biológica paso a paso',
    text:
      'Tres semanas progresivas con pregunta del día, audio de la autora, identificación del Beneficio Secundario Oculto y una acción real para completar en 24 horas.',
    bullets: [
      'Fase 1 (Días 1–7): Habitar tu cuerpo y soltar la alarma',
      'Fase 2 (Días 8–14): Ver tus espejos y soltar el pasado',
      'Fase 3 (Días 15–21): Soltar el control y vivir en coherencia',
    ],
    link: 'https://yobioconsciencia.lovable.app/programa',
    linkLabel: 'Hacer el Día 1 gratis →',
  },
  nutricion: {
    image: '/assets/senales-cuerpo.jpg',
    badge: 'Diario privado + exportación propia',
    kicker: 'Módulo 4 y 5 · Nutrición Consciente y Mi Viaje',
    title: 'Observa el hambre emocional sin dietas ni culpa',
    text:
      'Explora los 3 conflictos biológicos del peso (protección, abandono/soledad y reservas), silueta interactiva y diario con fotos comprimidas automáticamente.',
    bullets: [
      'Privacidad individual por cuenta y exportación de tu diario',
      'Acompañamiento sereno: siempre recomienda evaluación médica en peso y tiroides',
      'Funciona igual en iPhone, Android, tablet y computador',
    ],
    link: 'https://yobioconsciencia.lovable.app/nutricion',
    linkLabel: 'Conocer la app →',
  },
};

const PRACTICE_STORAGE_KEY = 'ybc_daily_practices_v1';

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function loadPracticeState(): {
  completedByDate: Record<string, string[]>;
  notes: Record<string, string>;
} {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(PRACTICE_STORAGE_KEY) || '{}');
    return { completedByDate: parsed.completedByDate || {}, notes: parsed.notes || {} };
  } catch {
    return { completedByDate: {}, notes: {} };
  }
}

function savePracticeState(state: {
  completedByDate: Record<string, string[]>;
  notes: Record<string, string>;
}) {
  try {
    window.localStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

function formatTimer(seconds: number) {
  const safe = Math.max(0, seconds);
  return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`;
}

export function initBioConsciencia(): () => void {
  const controller = new AbortController();
  const { signal } = controller;
  const activeTimeouts: number[] = [];
  const activeIntervals: number[] = [];

  const trackTimeout = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    activeTimeouts.push(id);
    return id;
  };

  /* 1. Configuración */
  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.getAttribute('data-config') as keyof typeof APP_CONFIG | null;
    if (key && APP_CONFIG[key] !== undefined) el.textContent = APP_CONFIG[key];
  });

  document.querySelectorAll('[data-config-href]').forEach((el) => {
    const key = el.getAttribute('data-config-href') as keyof typeof APP_CONFIG | null;
    if (key && APP_CONFIG[key]) {
      el.setAttribute('href', APP_CONFIG[key]);
      if (/^https?:\/\//i.test(APP_CONFIG[key])) {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      }
    }
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* 2. Mini termómetro del Hero */
  const gaugeButtons = document.querySelectorAll<HTMLButtonElement>('.mg-step');
  const heroGaugeLabel = document.getElementById('heroGaugeLabel');
  const heroGaugeTip = document.getElementById('heroGaugeTip');
  gaugeButtons.forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        gaugeButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (heroGaugeLabel) heroGaugeLabel.textContent = btn.dataset.text || '';
        if (heroGaugeTip) heroGaugeTip.textContent = btn.dataset.tip || '';
      },
      { signal }
    );
  });

  /* 3. Pestañas unificadas */
  const tabSymptoms = document.getElementById('tabSymptoms');
  const tabPractices = document.getElementById('tabPractices');
  const panelSymptoms = document.getElementById('panelSymptoms');
  const panelPractices = document.getElementById('panelPractices');
  if (tabSymptoms && tabPractices && panelSymptoms && panelPractices) {
    const activate = (which: 'symptoms' | 'practices') => {
      const isSymptoms = which === 'symptoms';
      tabSymptoms.classList.toggle('is-active', isSymptoms);
      tabSymptoms.setAttribute('aria-selected', String(isSymptoms));
      panelSymptoms.hidden = !isSymptoms;

      tabPractices.classList.toggle('is-active', !isSymptoms);
      tabPractices.setAttribute('aria-selected', String(!isSymptoms));
      panelPractices.hidden = isSymptoms;
    };
    tabSymptoms.addEventListener('click', () => activate('symptoms'), { signal });
    tabPractices.addEventListener('click', () => activate('practices'), { signal });
  }

  /* 4. Buscador de síntomas */
  const chipsContainer = document.getElementById('symptomChips');
  const symptomSearch = document.getElementById('symptomSearch') as HTMLInputElement | null;
  const symptomCount = document.getElementById('symptomCount');
  const demoEmpty = document.getElementById('demoEmpty');
  const resetSearchBtn = document.getElementById('resetSearchBtn');
  const symptomResult = document.getElementById('symptomResult');
  const resZone = document.getElementById('resZone');
  const resTitle = document.getElementById('resTitle');
  const resEmotion = document.getElementById('resEmotion');
  const resMeaning = document.getElementById('resMeaning');
  const resQuestion = document.getElementById('resQuestion');
  const resTool = document.getElementById('resTool');

  if (chipsContainer && symptomSearch && symptomResult) {
    let activeId = SYMPTOMS[0].id;
    let switchTimer = 0;

    const renderResult = (symptom: (typeof SYMPTOMS)[number], animate = true) => {
      activeId = symptom.id;
      const update = () => {
        if (resZone) resZone.textContent = symptom.zone;
        if (resTitle) resTitle.textContent = symptom.title;
        if (resEmotion) resEmotion.textContent = symptom.emotion;
        if (resMeaning) resMeaning.textContent = symptom.meaning;
        if (resQuestion) resQuestion.textContent = symptom.question;
        if (resTool) resTool.textContent = symptom.tool;
      };
      if (!animate) return update();
      window.clearTimeout(switchTimer);
      symptomResult.classList.add('is-switching');
      switchTimer = trackTimeout(() => {
        update();
        symptomResult.classList.remove('is-switching');
      }, 110);
    };

    const renderChips = (list: typeof SYMPTOMS) => {
      chipsContainer.innerHTML = '';
      if (symptomCount) symptomCount.textContent = list.length === 1 ? '1 señal' : `${list.length} señales`;
      if (demoEmpty) demoEmpty.hidden = list.length > 0;

      list.forEach((symptom) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'symptom-chip' + (symptom.id === activeId ? ' is-active' : '');
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', String(symptom.id === activeId));
        btn.dataset.id = symptom.id;
        btn.innerHTML = `<span class="chip-dot" aria-hidden="true"></span><span>${symptom.title}</span>`;
        btn.addEventListener(
          'click',
          () => {
            if (symptom.id !== activeId) {
              renderResult(symptom, true);
              chipsContainer.querySelectorAll<HTMLButtonElement>('.symptom-chip').forEach((chip) => {
                const selected = chip.dataset.id === symptom.id;
                chip.classList.toggle('is-active', selected);
                chip.setAttribute('aria-selected', String(selected));
              });
            }
          },
          { signal }
        );
        chipsContainer.appendChild(btn);
      });
    };

    symptomSearch.addEventListener(
      'input',
      () => {
        const q = normalizeText(symptomSearch.value);
        if (!q) return renderChips(SYMPTOMS);
        const filtered = SYMPTOMS.filter((item) =>
          normalizeText(`${item.title} ${item.zone} ${item.emotion} ${item.meaning} ${item.keywords.join(' ')}`).includes(q)
        );
        if (filtered.length > 0 && !filtered.some((i) => i.id === activeId)) {
          renderResult(filtered[0], true);
        }
        renderChips(filtered);
      },
      { signal }
    );

    resetSearchBtn?.addEventListener(
      'click',
      () => {
        symptomSearch.value = '';
        renderResult(SYMPTOMS[0], true);
        renderChips(SYMPTOMS);
      },
      { signal }
    );

    renderResult(SYMPTOMS[0], false);
    renderChips(SYMPTOMS);
  }

  /* 5. Respiración guiada */
  const breathBtn = document.getElementById('breathBtn');
  const breathBtnText = document.getElementById('breathBtnText');
  const breathWidget = document.getElementById('breathWidget');
  const breathOrb = document.getElementById('breathOrb');
  const breathPhase = document.getElementById('breathPhase');
  const breathHint = document.getElementById('breathHint');
  const breathStopBtn = document.getElementById('breathStopBtn');

  if (breathBtn && breathWidget && breathOrb) {
    let active = false;
    let breathTimers: number[] = [];
    const steps = [
      { cls: 'is-inhale', phase: 'Inhala despacio...', hint: 'Abre el pecho sin forzar (4 s)', duration: 4000 },
      { cls: 'is-hold', phase: 'Sostén un instante...', hint: 'Suelta hombros y mandíbula (2 s)', duration: 2000 },
      { cls: 'is-exhale', phase: 'Exhala largo...', hint: 'Deja caer el peso (5 s)', duration: 5000 },
    ];

    const clearBreath = () => {
      breathTimers.forEach((id) => window.clearTimeout(id));
      breathTimers = [];
    };

    const stopBreath = () => {
      active = false;
      clearBreath();
      breathWidget.hidden = true;
      breathBtn.setAttribute('aria-pressed', 'false');
      if (breathBtnText) breathBtnText.textContent = 'Respirar 1 min ahora';
      breathOrb.className = 'breath-orb';
    };

    const runCycle = (cycle = 0) => {
      if (!active) return;
      if (cycle >= 2) {
        breathOrb.className = 'breath-orb is-exhale';
        if (breathPhase) breathPhase.textContent = 'Muy bien. Ya bajaste el ritmo.';
        if (breathHint) breathHint.textContent = 'Así se siente la Pausa Exprés de 2 min en la app.';
        breathTimers.push(trackTimeout(() => { if (active) stopBreath(); }, 4000));
        return;
      }
      let elapsed = 0;
      steps.forEach((s) => {
        breathTimers.push(
          trackTimeout(() => {
            if (!active) return;
            breathOrb.className = `breath-orb ${s.cls}`;
            if (breathPhase) breathPhase.textContent = s.phase;
            if (breathHint) breathHint.textContent = s.hint;
          }, elapsed)
        );
        elapsed += s.duration;
      });
      breathTimers.push(trackTimeout(() => runCycle(cycle + 1), elapsed));
    };

    breathBtn.addEventListener(
      'click',
      () => {
        if (active) return stopBreath();
        active = true;
        breathWidget.hidden = false;
        breathBtn.setAttribute('aria-pressed', 'true');
        if (breathBtnText) breathBtnText.textContent = 'Respirando...';
        runCycle(0);
      },
      { signal }
    );
    breathStopBtn?.addEventListener('click', stopBreath, { signal });
  }

  /* 6. Base de prácticas diarias + Modal */
  const gridEl = document.getElementById('practicesGrid');
  const categoryBar = document.getElementById('practiceCategoryFilters');
  const practiceSearch = document.getElementById('practiceSearch') as HTMLInputElement | null;
  const countEl = document.getElementById('practicesResultCount');
  const moreRow = document.getElementById('practicesMoreRow');
  const toggleAllBtn = document.getElementById('toggleAllPracticesBtn');
  const emptyEl = document.getElementById('practicesEmpty');
  const resetPracticesBtn = document.getElementById('resetPracticesBtn');
  const spotlightCat = document.getElementById('spotlightCat');
  const spotlightTitle = document.getElementById('spotlightTitle');
  const spotlightStartBtn = document.getElementById('spotlightStartBtn');
  const spotlightShuffleBtn = document.getElementById('spotlightShuffleBtn');
  const doneTodayCountEl = document.getElementById('doneTodayCount');
  const exportNotesBtn = document.getElementById('exportNotesBtn');

  const modal = document.getElementById('practiceModal');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalIntention = document.getElementById('modalIntention');
  const modalImpulse = document.getElementById('modalImpulse');
  const modalSteps = document.getElementById('modalSteps');
  const modalPrompt = document.getElementById('modalPrompt');
  const modalNoteInput = document.getElementById('modalNoteInput') as HTMLTextAreaElement | null;
  const journalSavedHint = document.getElementById('journalSavedHint');
  const modalCompleteBtn = document.getElementById('modalCompleteBtn');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCloseFooterBtn = document.getElementById('modalCloseFooterBtn');
  const timerDisplay = document.getElementById('timerDisplay');
  const timerToggleBtn = document.getElementById('timerToggleBtn');
  const timerResetBtn = document.getElementById('timerResetBtn');

  if (gridEl && categoryBar && modal) {
    const todayKey = getTodayKey();
    const state = loadPracticeState();
    let activeCategory = 'todas';
    let activeQuery = '';
    let showAll = false;
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    let spotlightIndex = dayOfYear % DAILY_EXERCISES.length;
    let currentExercise: DailyExercise | null = null;
    let timerSeconds = 0;
    let timerInterval: number | null = null;
    let noteSaveTimer = 0;

    const getDoneSet = () => new Set(state.completedByDate[todayKey] || []);

    const updateStats = () => {
      if (doneTodayCountEl) doneTodayCountEl.textContent = String(getDoneSet().size);
    };

    const renderSpotlight = () => {
      const item = DAILY_EXERCISES[spotlightIndex];
      if (!item) return;
      if (spotlightTitle) spotlightTitle.textContent = item.title;
      if (spotlightCat) spotlightCat.textContent = `${item.categoryLabel} · ${item.durationMin} min`;
    };

    const getFiltered = () => {
      const q = normalizeText(activeQuery);
      return DAILY_EXERCISES.filter((ex) => {
        if (activeCategory !== 'todas' && ex.category !== activeCategory) return false;
        if (!q) return true;
        return normalizeText(
          `${ex.title} ${ex.categoryLabel} ${ex.moment} ${ex.bodyFocus} ${ex.intention} ${ex.impulseBridge} ${ex.keywords.join(' ')}`
        ).includes(q);
      });
    };

    const stopTimer = () => {
      if (timerInterval !== null) {
        window.clearInterval(timerInterval);
        timerInterval = null;
      }
      if (timerToggleBtn) timerToggleBtn.textContent = 'Iniciar';
    };

    const resetTimer = () => {
      stopTimer();
      timerSeconds = currentExercise ? currentExercise.durationMin * 60 : 180;
      if (timerDisplay) timerDisplay.textContent = formatTimer(timerSeconds);
    };

    const toggleTimer = () => {
      if (timerInterval !== null) return stopTimer();
      if (timerSeconds <= 0 && currentExercise) timerSeconds = currentExercise.durationMin * 60;
      if (timerToggleBtn) timerToggleBtn.textContent = 'Pausar';
      timerInterval = window.setInterval(() => {
        timerSeconds -= 1;
        if (timerSeconds <= 0) {
          timerSeconds = 0;
          if (timerDisplay) timerDisplay.textContent = '00:00 · Listo';
          stopTimer();
          return;
        }
        if (timerDisplay) timerDisplay.textContent = formatTimer(timerSeconds);
      }, 1000);
      activeIntervals.push(timerInterval);
    };

    const updateModalBtn = () => {
      if (!currentExercise || !modalCompleteBtn) return;
      modalCompleteBtn.textContent = getDoneSet().has(currentExercise.id)
        ? '✓ Practicada hoy (desmarcar)'
        : 'Marcar como practicada hoy';
    };

    const openPracticeModal = (ex: DailyExercise) => {
      currentExercise = ex;
      if (modalCategory) modalCategory.textContent = ex.categoryLabel;
      if (modalTitle) modalTitle.textContent = ex.title;
      if (modalMeta) modalMeta.textContent = `${ex.durationMin} min · ${ex.moment} · ${ex.bodyFocus}`;
      if (modalIntention) modalIntention.textContent = ex.intention;
      if (modalImpulse) modalImpulse.textContent = ex.impulseBridge;
      if (modalPrompt) modalPrompt.textContent = ex.reflectionPrompt;

      if (modalSteps) {
        modalSteps.innerHTML = '';
        ex.steps.forEach((step, idx) => {
          const li = document.createElement('li');
          li.className = 'modal-step-item';
          li.setAttribute('tabindex', '0');
          li.setAttribute('role', 'checkbox');
          li.setAttribute('aria-checked', 'false');
          li.innerHTML = `
            <span class="step-check-num" aria-hidden="true">${idx + 1}</span>
            <div class="modal-step-copy">
              <strong>${step.title}</strong>
              <span>${step.text}</span>
            </div>
          `;
          const toggle = () => {
            const checked = li.classList.toggle('is-checked');
            li.setAttribute('aria-checked', String(checked));
            const num = li.querySelector('.step-check-num');
            if (num) num.textContent = checked ? '✓' : String(idx + 1);
          };
          li.addEventListener('click', toggle, { signal });
          li.addEventListener(
            'keydown',
            (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle();
              }
            },
            { signal }
          );
          modalSteps.appendChild(li);
        });
      }

      if (modalNoteInput) modalNoteInput.value = state.notes[ex.id] || '';
      if (journalSavedHint) {
        journalSavedHint.textContent = state.notes[ex.id]
          ? 'Registro cargado desde este dispositivo.'
          : 'Se guarda automáticamente en este dispositivo.';
      }

      resetTimer();
      updateModalBtn();
      modal.hidden = false;
      document.body.classList.add('modal-open');
      modalCloseBtn?.focus();
    };

    const closePracticeModal = () => {
      stopTimer();
      modal.hidden = true;
      document.body.classList.remove('modal-open');
    };

    const renderGrid = () => {
      const allMatching = getFiltered();
      const visible = showAll || activeQuery ? allMatching : allMatching.slice(0, 4);
      const doneSet = getDoneSet();

      gridEl.innerHTML = '';
      if (emptyEl) emptyEl.hidden = allMatching.length > 0;
      if (moreRow) moreRow.hidden = allMatching.length === 0;
      if (countEl) countEl.textContent = `Mostrando ${visible.length} de ${allMatching.length} prácticas`;
      if (toggleAllBtn) {
        toggleAllBtn.hidden = allMatching.length <= 4 || Boolean(activeQuery);
        toggleAllBtn.textContent = showAll
          ? 'Mostrar vista compacta (4)'
          : `Ver las ${allMatching.length} prácticas diarias`;
      }

      visible.forEach((ex) => {
        const isDone = doneSet.has(ex.id);
        const card = document.createElement('article');
        card.className = 'practice-card' + (isDone ? ' is-completed' : '');
        card.innerHTML = `
          <div class="practice-card-top">
            <span class="practice-cat-tag practice-cat-${ex.category}">${ex.categoryLabel}</span>
            <span class="practice-duration">${ex.durationMin} min</span>
          </div>
          <h3>${ex.title}</h3>
          <p class="practice-intention">${ex.intention}</p>
          <div class="practice-card-footer">
            ${isDone ? '<span class="practice-done-chip">✓ Practicada hoy</span>' : `<span class="practice-moment">${ex.moment}</span>`}
            <button type="button" class="practice-open-btn" data-open-id="${ex.id}">Practicar →</button>
          </div>
        `;
        card.querySelector('[data-open-id]')?.addEventListener('click', () => openPracticeModal(ex), { signal });
        gridEl.appendChild(card);
      });
    };

    const renderCategoryTabs = () => {
      categoryBar.innerHTML = '';
      EXERCISE_CATEGORIES.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-tab' + (cat.id === activeCategory ? ' is-active' : '');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(cat.id === activeCategory));
        btn.textContent = cat.id === 'todas' ? 'Todas' : cat.label;
        btn.addEventListener(
          'click',
          () => {
            activeCategory = cat.id;
            showAll = cat.id !== 'todas';
            renderCategoryTabs();
            renderGrid();
          },
          { signal }
        );
        categoryBar.appendChild(btn);
      });
    };

    spotlightStartBtn?.addEventListener('click', () => openPracticeModal(DAILY_EXERCISES[spotlightIndex]), { signal });
    spotlightShuffleBtn?.addEventListener(
      'click',
      () => {
        spotlightIndex = (spotlightIndex + 1) % DAILY_EXERCISES.length;
        renderSpotlight();
      },
      { signal }
    );
    toggleAllBtn?.addEventListener(
      'click',
      () => {
        showAll = !showAll;
        renderGrid();
      },
      { signal }
    );
    practiceSearch?.addEventListener(
      'input',
      () => {
        activeQuery = practiceSearch.value;
        renderGrid();
      },
      { signal }
    );
    resetPracticesBtn?.addEventListener(
      'click',
      () => {
        activeCategory = 'todas';
        activeQuery = '';
        showAll = false;
        if (practiceSearch) practiceSearch.value = '';
        renderCategoryTabs();
        renderGrid();
      },
      { signal }
    );

    exportNotesBtn?.addEventListener(
      'click',
      () => {
        const lines = [
          'YO BIOCONSCIENCIA — Registro Privado de Observación',
          `Fecha: ${todayKey}`,
          '==================================================',
          '',
        ];
        let hasData = false;
        DAILY_EXERCISES.forEach((ex) => {
          const note = (state.notes[ex.id] || '').trim();
          const dates = Object.keys(state.completedByDate).filter((d) =>
            (state.completedByDate[d] || []).includes(ex.id)
          );
          if (note || dates.length) {
            hasData = true;
            lines.push(`• ${ex.title} (${ex.categoryLabel})`);
            if (dates.length) lines.push(`  Practicada: ${dates.join(', ')}`);
            if (note) lines.push(`  Observación: ${note}`);
            lines.push('');
          }
        });
        if (!hasData) lines.push('Aún no has guardado notas ni prácticas completadas.');
        const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `yo-bioconsciencia-notas-${todayKey}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      },
      { signal }
    );

    timerToggleBtn?.addEventListener('click', toggleTimer, { signal });
    timerResetBtn?.addEventListener('click', resetTimer, { signal });
    modalCloseBtn?.addEventListener('click', closePracticeModal, { signal });
    modalCloseFooterBtn?.addEventListener('click', closePracticeModal, { signal });
    modal.addEventListener('click', (e) => { if (e.target === modal) closePracticeModal(); }, { signal });

    modalNoteInput?.addEventListener(
      'input',
      () => {
        if (!currentExercise) return;
        state.notes[currentExercise.id] = modalNoteInput.value;
        window.clearTimeout(noteSaveTimer);
        noteSaveTimer = trackTimeout(() => {
          savePracticeState(state);
          if (journalSavedHint) journalSavedHint.textContent = 'Observación guardada ✓';
        }, 280);
      },
      { signal }
    );

    modalCompleteBtn?.addEventListener(
      'click',
      () => {
        if (!currentExercise) return;
        const set = getDoneSet();
        if (set.has(currentExercise.id)) set.delete(currentExercise.id);
        else set.add(currentExercise.id);
        state.completedByDate[todayKey] = Array.from(set);
        savePracticeState(state);
        updateStats();
        updateModalBtn();
        renderGrid();
      },
      { signal }
    );

    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && !modal.hidden) closePracticeModal();
      },
      { signal }
    );

    updateStats();
    renderSpotlight();
    renderCategoryTabs();
    renderGrid();
  }

  /* 7. Tour visual interactivo + Modal 17 audios */
  const tourNav = document.getElementById('tourNav');
  const tourStage = document.getElementById('tourStage');
  const tourImg = document.getElementById('tourImage') as HTMLImageElement | null;
  const tourBadge = document.getElementById('tourBadge');
  const tourKicker = document.getElementById('tourKicker');
  const tourTitle = document.getElementById('tourTitle');
  const tourText = document.getElementById('tourText');
  const tourBullets = document.getElementById('tourBullets');
  const tourLink = document.getElementById('tourLink') as HTMLAnchorElement | null;

  if (tourNav && tourStage) {
    let timer = 0;
    tourNav.querySelectorAll<HTMLButtonElement>('[data-tour]').forEach((btn) => {
      btn.addEventListener(
        'click',
        () => {
          const data = btn.dataset.tour ? TOUR_MODULES[btn.dataset.tour] : null;
          if (!data) return;
          tourNav.querySelectorAll<HTMLButtonElement>('[data-tour]').forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', String(active));
          });
          window.clearTimeout(timer);
          tourStage.classList.add('is-switching');
          timer = trackTimeout(() => {
            if (tourImg) tourImg.src = data.image;
            if (tourBadge) tourBadge.textContent = data.badge;
            if (tourKicker) tourKicker.textContent = data.kicker;
            if (tourTitle) tourTitle.textContent = data.title;
            if (tourText) tourText.textContent = data.text;
            if (tourBullets) tourBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
            if (tourLink) {
              tourLink.href = data.link;
              tourLink.textContent = data.linkLabel;
            }
            tourStage.classList.remove('is-switching');
          }, 110);
        },
        { signal }
      );
    });
  }

  const audioModal = document.getElementById('audioModal');
  const openAudioBtn = document.getElementById('openAudioListBtn');
  const closeAudioBtn = document.getElementById('audioModalCloseBtn');
  const closeAudioFooterBtn = document.getElementById('audioModalCloseFooterBtn');

  if (audioModal && openAudioBtn) {
    const closeAudio = () => {
      audioModal.hidden = true;
      document.body.classList.remove('modal-open');
    };
    openAudioBtn.addEventListener(
      'click',
      () => {
        audioModal.hidden = false;
        document.body.classList.add('modal-open');
        closeAudioBtn?.focus();
      },
      { signal }
    );
    closeAudioBtn?.addEventListener('click', closeAudio, { signal });
    closeAudioFooterBtn?.addEventListener('click', closeAudio, { signal });
    audioModal.addEventListener('click', (e) => { if (e.target === audioModal) closeAudio(); }, { signal });
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && !audioModal.hidden) closeAudio();
      },
      { signal }
    );
  }

  /* 8. Header y menú móvil */
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true, signal });
    onScroll();
  }

  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    };
    menuToggle.addEventListener(
      'click',
      () => {
        const open = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!open));
        mobileNav.hidden = open;
      },
      { signal }
    );
    mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu, { signal }));
  }

  return () => {
    controller.abort();
    activeTimeouts.forEach((id) => window.clearTimeout(id));
    activeIntervals.forEach((id) => window.clearInterval(id));
    document.body.classList.remove('modal-open');
  };
}
