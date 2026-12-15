import { TRANSPORTE_MODULE } from './data-transporte.js';
import { AEROPUERTO_MODULE } from './data-aeropuerto.js';
import { COMBINADO_MODULE } from './data-combinado.js';
import { TAXI_MODULE } from './data-taxi.js';

const MODULES = [TRANSPORTE_MODULE, AEROPUERTO_MODULE, COMBINADO_MODULE, TAXI_MODULE];
const STORAGE_KEY_COMPLETED = 'es_hy_completed_lessons_v1';
const STORAGE_KEY_MODE = 'es_hy_direction_mode_v1';

// Flat list of all navigable lessons across all modules
const ALL_LESSONS = [];
MODULES.forEach((mod) => {
  mod.sections.forEach((sec) => {
    ALL_LESSONS.push({
      moduleId: mod.id,
      moduleEs: mod.titleEs,
      moduleHy: mod.titleHy,
      sectionId: sec.id,
      section: sec,
    });
  });
});

// Application State
const state = {
  activeModuleId: 'transporte',
  activeSectionId: 'tr-generales',
  activeDialogueNum: null, // null = all dialogues in section, or specific number
  direction: loadStoredMode(), // 'es-hy' | 'hy-es' | 'both'
  hideAnswers: false, // for situation-qa / imagina self-test
  searchQuery: '',
  mobileMenuOpen: false,
  vocabView: 'list', // 'list' | 'flashcards'
  flashcardIndex: 0,
  flashcardFlipped: false,
  flashcardOrder: [],
  completedIds: loadCompletedIds(),
  openedSet: new Set(), // currently expanded item keys
  selectedBranch: {}, // turnKey -> 'A' | 'B'
  speakingText: null,
};

function loadCompletedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_COMPLETED);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveCompletedIds() {
  try {
    localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify([...state.completedIds]));
  } catch {
    // ignore storage quota errors
  }
}

function loadStoredMode() {
  try {
    const val = localStorage.getItem(STORAGE_KEY_MODE);
    if (val === 'es-hy' || val === 'hy-es' || val === 'both') return val;
  } catch {
    // ignore
  }
  return 'es-hy';
}

function saveStoredMode(mode) {
  try {
    localStorage.setItem(STORAGE_KEY_MODE, mode);
  } catch {
    // ignore
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getModule(moduleId) {
  return MODULES.find((m) => m.id === moduleId) || MODULES[0];
}

function getSection(moduleId, sectionId) {
  const mod = getModule(moduleId);
  return mod.sections.find((s) => s.id === sectionId) || mod.sections[0];
}

function getLessonKey() {
  return state.activeDialogueNum !== null
    ? `${state.activeSectionId}:d${state.activeDialogueNum}`
    : state.activeSectionId;
}

function countSectionUnits(sec) {
  if (sec.type === 'qa-dialogue' || sec.type === 'imagina' || sec.type === 'situation-qa') {
    return sec.items.length;
  }
  if (sec.type === 'dialogue-list' || sec.type === 'branch-dialogue-list') {
    return sec.dialogues.length;
  }
  if (sec.type === 'vocab') {
    return sec.items.length;
  }
  return 0;
}

function unitLabel(sec) {
  const n = countSectionUnits(sec);
  if (sec.type === 'qa-dialogue') return `${n} вопросов`;
  if (sec.type === 'dialogue-list' || sec.type === 'branch-dialogue-list') return `${n} диалогов`;
  if (sec.type === 'imagina') return `${n} заданий`;
  if (sec.type === 'situation-qa') return `${n} ситуаций`;
  if (sec.type === 'vocab') return `${n} фраз`;
  return String(n);
}

// Web Speech API for Spanish audio pronunciation
function speakSpanish(text, btnEl) {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    if (state.speakingText === text) {
      state.speakingText = null;
      document.querySelectorAll('.audio-btn.is-speaking').forEach((b) => b.classList.remove('is-speaking'));
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-ES';
    utter.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const esVoice =
      voices.find((v) => v.lang === 'es-ES') ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('es'));
    if (esVoice) utter.voice = esVoice;

    state.speakingText = text;
    document.querySelectorAll('.audio-btn.is-speaking').forEach((b) => b.classList.remove('is-speaking'));
    if (btnEl) btnEl.classList.add('is-speaking');

    const cleanup = () => {
      state.speakingText = null;
      document.querySelectorAll('.audio-btn.is-speaking').forEach((b) => b.classList.remove('is-speaking'));
    };
    utter.onend = cleanup;
    utter.onerror = cleanup;
    window.speechSynthesis.speak(utter);
  } catch {
    state.speakingText = null;
  }
}

// Inline SVG icons (affordance-only)
const ICONS = {
  chevron: `<svg class="chevron-icon w-5 h-5 shrink-0 text-orange-400 transition-transform duration-150" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8l4 4 4-4"/></svg>`,
  volume: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  search: `<svg class="w-4 h-4 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  menu: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
  close: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  check: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  shuffle: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
  arrowLeft: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
  arrowRight: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
};

// Reusable clickable bilingual phrase renderer
function renderPhraseRow({
  key,
  es,
  hy,
  label = '',
  labelTone = 'neutral',
  compact = false,
  highlight = false,
  extraClasses = '',
}) {
  const isBoth = state.direction === 'both';
  const isHyFirst = state.direction === 'hy-es';
  const isOpen = isBoth || state.openedSet.has(key);

  const primaryText = isHyFirst ? hy : es;
  const secondaryText = isHyFirst ? es : hy;
  const secondaryLangLabel = isHyFirst ? 'Español' : 'Հայերեն';

  const labelColor =
    labelTone === 'teacher'
      ? 'text-[#C2410C]'
      : labelTone === 'student'
        ? 'text-stone-700'
        : labelTone === 'question'
          ? 'text-[#EA580C]'
          : labelTone === 'answer'
            ? 'text-emerald-700'
            : 'text-stone-500';

  const containerPadding = compact ? 'px-4 sm:px-5 py-3.5' : 'px-5 sm:px-6 py-4';
  const bgClass = highlight
    ? 'bg-[#FFF7ED] border-orange-200/90'
    : 'bg-white border-orange-200/60 hover:border-orange-300';

  return `
    <div
      class="phrase-card group rounded-xl border ${bgClass} transition-colors duration-150 ${extraClasses}"
      data-phrase-card="${escapeHtml(key)}"
    >
      <div class="flex items-start gap-2.5 ${containerPadding}">
        <button
          type="button"
          class="phrase-trigger flex-1 min-w-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 rounded-md cursor-pointer"
          data-toggle-phrase="${escapeHtml(key)}"
          aria-expanded="${isOpen ? 'true' : 'false'}"
        >
          ${
            label
              ? `<div class="text-[13.5px] font-semibold tracking-tight ${labelColor} mb-1">${escapeHtml(label)}</div>`
              : ''
          }
          <div class="flex items-start justify-between gap-3">
            <span class="text-[18.5px] sm:text-[20px] leading-relaxed font-medium text-stone-900">
              ${escapeHtml(primaryText)}
            </span>
            <span class="mt-1.5 flex items-center gap-1.5 shrink-0">
              ${
                !isBoth
                  ? `<span class="hidden sm:inline text-[13.5px] text-stone-400 group-hover:text-[#EA580C] transition-colors whitespace-nowrap" data-hint-for="${escapeHtml(key)}">${isOpen ? 'Скрыть' : 'Перевод'}</span>`
                  : ''
              }
              <span class="chevron-wrap inline-flex transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}">
                ${ICONS.chevron}
              </span>
            </span>
          </div>
          <div class="translation-panel ${isOpen ? 'is-open' : ''}" data-panel-for="${escapeHtml(key)}">
            <div>
              <div class="rounded-lg bg-[#FFF7ED] border border-[#FED7AA] px-4 py-3">
                <div class="text-xs font-semibold text-[#C2410C] mb-1">${secondaryLangLabel}</div>
                <div class="text-[17.5px] sm:text-[19px] leading-relaxed text-stone-900">${escapeHtml(secondaryText)}</div>
              </div>
            </div>
          </div>
        </button>
        <button
          type="button"
          class="audio-btn mt-0.5 shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-lg text-stone-400 hover:text-[#EA580C] hover:bg-orange-50 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          data-speak="${escapeHtml(es)}"
          title="Озвучить на испанском"
          aria-label="Озвучить на испанском"
        >
          ${ICONS.volume}
        </button>
      </div>
    </div>
  `;
}

function getSpeakerTone(speaker) {
  const s = (speaker || '').toLowerCase();
  if (s.includes('profesora') || s.includes('agente') || s.includes('empleada') || s.includes('camarera') || s.includes('dependienta') || s.includes('taxista') || s.includes('conductora') || s.includes('auxiliar')) {
    return 'teacher';
  }
  return 'student';
}

// Renderers for each section type
function renderQaDialogueSection(sec) {
  return `
    <div class="space-y-6">
      ${sec.items
        .map((item) => {
          const baseKey = `${sec.id}-q${item.num}`;
          return `
            <article class="bg-white rounded-2xl border border-orange-200/70 p-5 sm:p-7">
              <div class="flex items-baseline gap-2.5 mb-4 text-sm text-stone-500">
                <span class="font-mono-num font-semibold text-[#EA580C]">${String(item.num).padStart(2, '0')}</span>
                <span aria-hidden="true">·</span>
                <span>Pregunta y conversación</span>
              </div>
              <div class="space-y-3.5">
                ${renderPhraseRow({
                  key: `${baseKey}-prompt`,
                  es: item.question.es,
                  hy: item.question.hy,
                  label: 'Pregunta',
                  labelTone: 'question',
                  highlight: true,
                })}
                ${item.lines
                  .map((line, idx) =>
                    renderPhraseRow({
                      key: `${baseKey}-line-${idx}`,
                      es: line.es,
                      hy: line.hy,
                      label: line.speaker,
                      labelTone: getSpeakerTone(line.speaker),
                    })
                  )
                  .join('')}
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderDialogueSelector(sec) {
  const list = sec.dialogues || [];
  if (list.length <= 1) return '';
  return `
    <div class="mb-6 bg-white rounded-xl border border-orange-200/70 p-4">
      <div class="flex items-center justify-between gap-2 mb-3">
        <span class="text-sm font-medium text-stone-600">Выберите диалог (${list.length})</span>
        ${
          state.activeDialogueNum !== null
            ? `<button type="button" data-select-dialogue="all" class="text-sm font-medium text-[#EA580C] hover:underline cursor-pointer whitespace-nowrap shrink-0">Показать все</button>`
            : ''
        }
      </div>
      <div class="flex flex-wrap gap-2">
        <button
          type="button"
          data-select-dialogue="all"
          class="px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            state.activeDialogueNum === null
              ? 'bg-stone-900 text-white'
              : 'bg-orange-50 text-stone-700 hover:bg-orange-100'
          }"
        >
          Все (${list.length})
        </button>
        ${list
          .map((d) => {
            const active = state.activeDialogueNum === d.num;
            const cleanShort = d.titleEs.replace(/^(Situación\s+\d+\.|\d+\.)\s*/, '');
            return `
              <button
                type="button"
                data-select-dialogue="${d.num}"
                class="px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 max-w-[260px] truncate ${
                  active
                    ? 'bg-[#EA580C] text-white'
                    : 'bg-orange-50/80 text-stone-700 hover:bg-orange-100'
                }"
                title="${escapeHtml(d.titleEs)} — ${escapeHtml(d.titleHy)}"
              >
                <span class="font-mono-num mr-1">${d.num}.</span>${escapeHtml(cleanShort)}
              </button>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderDialogueListSection(sec) {
  const dialogues =
    state.activeDialogueNum !== null
      ? sec.dialogues.filter((d) => d.num === state.activeDialogueNum)
      : sec.dialogues;

  return `
    ${renderDialogueSelector(sec)}
    <div class="space-y-8">
      ${dialogues
        .map((dlg) => {
          const titleKey = `${sec.id}-dlg${dlg.num}-title`;
          const isTitleOpen = state.direction === 'both' || state.openedSet.has(titleKey);
          return `
            <article class="bg-white rounded-2xl border border-orange-200/70 p-5 sm:p-7">
              <div class="pb-4 mb-5 border-b border-orange-100">
                <div class="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    data-toggle-phrase="${escapeHtml(titleKey)}"
                    aria-expanded="${isTitleOpen ? 'true' : 'false'}"
                    class="text-left flex-1 min-w-0 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-md"
                  >
                    <div class="flex items-center gap-2 text-sm text-stone-500 mb-1.5">
                      <span class="font-mono-num font-semibold text-[#EA580C]">Diálogo ${dlg.num}</span>
                      <span aria-hidden="true">·</span>
                      <span>${dlg.lines.length} реплик</span>
                    </div>
                    <h3 class="text-xl sm:text-2xl font-semibold text-stone-900 group-hover:text-[#EA580C] transition-colors">
                      ${escapeHtml(state.direction === 'hy-es' ? dlg.titleHy : dlg.titleEs)}
                    </h3>
                    <div class="translation-panel ${isTitleOpen ? 'is-open' : ''}" data-panel-for="${escapeHtml(titleKey)}">
                      <div>
                        <p class="text-base sm:text-lg text-[#9A3412] bg-[#FFF7ED] border border-[#FED7AA] rounded-lg px-3.5 py-2 inline-block">
                          ${escapeHtml(state.direction === 'hy-es' ? dlg.titleEs : dlg.titleHy)}
                        </p>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    data-open-dialogue="${sec.id}-dlg${dlg.num}"
                    class="px-3.5 py-2 text-sm font-medium text-[#C2410C] hover:text-white bg-orange-50 hover:bg-[#EA580C] border border-orange-200/80 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Открыть диалог
                  </button>
                </div>
              </div>
              <div class="space-y-3">
                ${dlg.lines
                  .map((line, idx) =>
                    renderPhraseRow({
                      key: `${sec.id}-dlg${dlg.num}-l${idx}`,
                      es: line.es,
                      hy: line.hy,
                      label: line.speaker,
                      labelTone: getSpeakerTone(line.speaker),
                      compact: true,
                    })
                  )
                  .join('')}
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderBranchDialogueListSection(sec) {
  const dialogues =
    state.activeDialogueNum !== null
      ? sec.dialogues.filter((d) => d.num === state.activeDialogueNum)
      : sec.dialogues;

  return `
    ${renderDialogueSelector(sec)}
    <div class="space-y-8">
      ${dialogues
        .map((dlg) => {
          const titleKey = `${sec.id}-bdlg${dlg.num}-title`;
          const isTitleOpen = state.direction === 'both' || state.openedSet.has(titleKey);
          return `
            <article class="bg-white rounded-2xl border border-orange-200/70 p-5 sm:p-7">
              <div class="pb-4 mb-5 border-b border-orange-100">
                <div class="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    data-toggle-phrase="${escapeHtml(titleKey)}"
                    aria-expanded="${isTitleOpen ? 'true' : 'false'}"
                    class="text-left flex-1 min-w-0 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-md"
                  >
                    <div class="flex items-center gap-2 text-sm text-stone-500 mb-1.5">
                      <span class="font-mono-num font-semibold text-[#EA580C]">Escena ${dlg.num}</span>
                      <span aria-hidden="true">·</span>
                      <span>2 варианта ответа (A / B)</span>
                    </div>
                    <h3 class="text-xl sm:text-2xl font-semibold text-stone-900 group-hover:text-[#EA580C] transition-colors">
                      ${escapeHtml(state.direction === 'hy-es' ? dlg.titleHy : dlg.titleEs)}
                    </h3>
                    <div class="translation-panel ${isTitleOpen ? 'is-open' : ''}" data-panel-for="${escapeHtml(titleKey)}">
                      <div>
                        <p class="text-base sm:text-lg text-[#9A3412] bg-[#FFF7ED] border border-[#FED7AA] rounded-lg px-3.5 py-2 inline-block">
                          ${escapeHtml(state.direction === 'hy-es' ? dlg.titleEs : dlg.titleHy)}
                        </p>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    data-open-dialogue="${sec.id}-bdlg${dlg.num}"
                    class="px-3.5 py-2 text-sm font-medium text-[#C2410C] hover:text-white bg-orange-50 hover:bg-[#EA580C] border border-orange-200/80 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Открыть всё
                  </button>
                </div>
              </div>

              <div class="space-y-6">
                ${dlg.turns
                  .map((turn, tIdx) => {
                    const turnKey = `${sec.id}-bdlg${dlg.num}-t${tIdx}`;
                    const chosen = state.selectedBranch[turnKey] || null;
                    return `
                      <div class="space-y-3 pb-6 border-b border-orange-100 last:border-b-0 last:pb-0">
                        ${renderPhraseRow({
                          key: `${turnKey}-q`,
                          es: turn.es,
                          hy: turn.hy,
                          label: turn.speaker,
                          labelTone: getSpeakerTone(turn.speaker),
                          highlight: true,
                        })}
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pl-0 sm:pl-4">
                          ${turn.options
                            .map((opt) => {
                              const optKey = `${turnKey}-opt-${opt.key}`;
                              const isChosen = chosen === opt.key;
                              const optLabel = opt.speaker ? `Вариант ${opt.key} · ${opt.speaker}` : `Вариант ${opt.key}`;
                              return `
                                <div class="flex flex-col">
                                  ${renderPhraseRow({
                                    key: optKey,
                                    es: opt.es,
                                    hy: opt.hy,
                                    label: optLabel,
                                    labelTone: isChosen ? 'teacher' : 'student',
                                    compact: true,
                                    extraClasses: isChosen ? 'ring-1 ring-[#EA580C] border-orange-400' : '',
                                  })}
                                  <button
                                    type="button"
                                    data-choose-branch="${escapeHtml(turnKey)}"
                                    data-branch-key="${escapeHtml(opt.key)}"
                                    class="self-start mt-1.5 px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                                      isChosen
                                        ? 'text-[#C2410C] bg-orange-100'
                                        : 'text-stone-500 hover:text-stone-800'
                                    }"
                                  >
                                    ${isChosen ? 'Выбран ответ ' + opt.key : 'Выбрать вариант ' + opt.key}
                                  </button>
                                </div>
                              `;
                            })
                            .join('')}
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
    ${sec.note ? renderSectionNote(sec.note, `${sec.id}-note`) : ''}
  `;
}

function renderImaginaSection(sec) {
  return `
    <div class="space-y-5">
      ${sec.items
        .map((item) => {
          const baseKey = `${sec.id}-im${item.num}`;
          const answerHidden = state.hideAnswers && !state.openedSet.has(`${baseKey}-reveal-ans`);
          return `
            <article class="bg-white rounded-2xl border border-orange-200/70 p-5 sm:p-7">
              <div class="flex items-baseline gap-2.5 mb-3.5 text-sm text-stone-500">
                <span class="font-mono-num font-semibold text-[#EA580C]">${String(item.num).padStart(2, '0')}</span>
                <span aria-hidden="true">·</span>
                <span>Imagina y responde</span>
              </div>
              <div class="space-y-3.5">
                ${renderPhraseRow({
                  key: `${baseKey}-q`,
                  es: item.question.es,
                  hy: item.question.hy,
                  label: 'Pregunta',
                  labelTone: 'question',
                  highlight: true,
                })}
                ${
                  answerHidden
                    ? `<button type="button" data-reveal-answer="${escapeHtml(`${baseKey}-reveal-ans`)}" class="w-full text-left px-5 py-3.5 rounded-xl border border-dashed border-orange-300 text-base font-medium text-stone-600 hover:border-[#EA580C] hover:text-[#C2410C] transition-colors cursor-pointer">Показать пример ответа →</button>`
                    : renderPhraseRow({
                        key: `${baseKey}-a`,
                        es: item.answer.es,
                        hy: item.answer.hy,
                        label: 'Respuesta modelo',
                        labelTone: 'answer',
                      })
                }
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderSituationQaSection(sec) {
  return `
    <div class="space-y-5">
      ${sec.items
        .map((item) => {
          const baseKey = `${sec.id}-sqa${item.num}`;
          const titleKey = `${baseKey}-title`;
          const isTitleOpen = state.direction === 'both' || state.openedSet.has(titleKey);
          const answerHidden = state.hideAnswers && !state.openedSet.has(`${baseKey}-reveal-ans`);

          return `
            <article class="bg-white rounded-2xl border border-orange-200/70 p-5 sm:p-7">
              <div class="flex items-start justify-between gap-3 mb-3.5">
                <div>
                  <div class="flex items-center gap-2 text-sm text-stone-500">
                    <span class="font-mono-num font-semibold text-[#EA580C]">${String(item.num).padStart(2, '0')}</span>
                    ${
                      item.titleEs
                        ? `<span aria-hidden="true">·</span>
                           <button type="button" data-toggle-phrase="${escapeHtml(titleKey)}" class="text-base font-semibold text-stone-900 hover:text-[#EA580C] transition-colors cursor-pointer text-left">
                             ${escapeHtml(state.direction === 'hy-es' ? item.titleHy : item.titleEs)}
                           </button>`
                        : `<span aria-hidden="true">·</span><span>Situación</span>`
                    }
                  </div>
                  ${
                    item.titleEs
                      ? `<div class="translation-panel ${isTitleOpen ? 'is-open' : ''}" data-panel-for="${escapeHtml(titleKey)}">
                           <div><span class="text-sm text-[#C2410C]">${escapeHtml(state.direction === 'hy-es' ? item.titleEs : item.titleHy)}</span></div>
                         </div>`
                      : ''
                  }
                </div>
              </div>
              <div class="space-y-3">
                ${renderPhraseRow({
                  key: `${baseKey}-sit`,
                  es: item.situation.es,
                  hy: item.situation.hy,
                  label: 'Situación',
                  labelTone: 'neutral',
                  compact: true,
                })}
                ${renderPhraseRow({
                  key: `${baseKey}-q`,
                  es: item.question.es,
                  hy: item.question.hy,
                  label: 'Pregunta',
                  labelTone: 'question',
                  compact: true,
                  highlight: true,
                })}
                ${
                  answerHidden
                    ? `<button type="button" data-reveal-answer="${escapeHtml(`${baseKey}-reveal-ans`)}" class="w-full text-left px-5 py-3.5 rounded-xl border border-dashed border-orange-300 text-base font-medium text-stone-600 hover:border-[#EA580C] hover:text-[#C2410C] transition-colors cursor-pointer">Показать ответ →</button>`
                    : renderPhraseRow({
                        key: `${baseKey}-a`,
                        es: item.answer.es,
                        hy: item.answer.hy,
                        label: 'Respuesta',
                        labelTone: 'answer',
                        compact: true,
                      })
                }
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderVocabSection(sec) {
  const isFlashcards = state.vocabView === 'flashcards';
  const order =
    state.flashcardOrder.length === sec.items.length
      ? state.flashcardOrder
      : sec.items.map((_, i) => i);

  const toggleBar = `
    <div class="mb-5 flex flex-wrap items-center justify-between gap-3 bg-white rounded-xl border border-orange-200/70 p-3.5">
      <div class="flex items-center gap-1 p-1 bg-orange-50 rounded-lg">
        <button
          type="button"
          data-vocab-view="list"
          class="px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            !isFlashcards ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
          }"
        >
          Список (${sec.items.length})
        </button>
        <button
          type="button"
          data-vocab-view="flashcards"
          class="px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isFlashcards ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
          }"
        >
          Карточки для запоминания
        </button>
      </div>
      ${
        isFlashcards
          ? `<button type="button" data-shuffle-cards="true" class="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#C2410C] bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0">
               ${ICONS.shuffle}
               <span>Перемешать</span>
             </button>`
          : `<span class="text-sm text-stone-500">Нажмите на фразу, чтобы открыть перевод</span>`
      }
    </div>
  `;

  if (isFlashcards) {
    const safeIdx = Math.min(state.flashcardIndex, order.length - 1);
    const currentItem = sec.items[order[safeIdx]];
    const isHyFirst = state.direction === 'hy-es';
    const frontLang = isHyFirst ? 'Հայերեն' : 'Español';
    const backLang = isHyFirst ? 'Español' : 'Հայերեն';
    const frontText = isHyFirst ? currentItem.hy : currentItem.es;
    const backText = isHyFirst ? currentItem.es : currentItem.hy;

    return `
      ${toggleBar}
      <div class="max-w-2xl mx-auto">
        <div class="flex items-center justify-between text-sm text-stone-500 mb-3">
          <span class="font-mono-num">Карточка ${safeIdx + 1} из ${order.length}</span>
          <span>Нажмите на карточку, чтобы перевернуть</span>
        </div>
        <div class="bg-white rounded-2xl border border-orange-200/80 p-8 sm:p-10 min-h-[290px] flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-sm font-semibold text-[#EA580C]">${state.flashcardFlipped ? backLang : frontLang}</span>
            <button
              type="button"
              class="audio-btn inline-flex items-center justify-center w-10 h-10 rounded-lg text-stone-400 hover:text-[#EA580C] hover:bg-orange-50 transition-colors cursor-pointer"
              data-speak="${escapeHtml(currentItem.es)}"
              title="Озвучить на испанском"
            >
              ${ICONS.volume}
            </button>
          </div>
          <button
            type="button"
            data-flip-card="true"
            class="my-6 text-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-xl py-4"
          >
            <div class="font-display text-3xl sm:text-4xl font-semibold text-stone-900 leading-snug">
              ${escapeHtml(frontText)}
            </div>
            ${
              state.flashcardFlipped || state.direction === 'both'
                ? `<div class="mt-6 pt-6 border-t border-orange-100">
                     <div class="text-sm font-medium text-[#C2410C] mb-1.5">${backLang}</div>
                     <div class="text-2xl sm:text-3xl font-medium text-[#9A3412]">${escapeHtml(backText)}</div>
                   </div>`
                : `<div class="mt-6 text-sm text-stone-400">Показать перевод</div>`
            }
          </button>
          <div class="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              data-card-nav="prev"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm sm:text-base font-medium text-stone-700 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              ${ICONS.arrowLeft}
              <span>Назад</span>
            </button>
            <button
              type="button"
              data-flip-card="true"
              class="px-4 py-2.5 text-sm sm:text-base font-medium text-[#C2410C] bg-orange-100 hover:bg-orange-200/80 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              ${state.flashcardFlipped ? 'Скрыть перевод' : 'Открыть перевод'}
            </button>
            <button
              type="button"
              data-card-nav="next"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm sm:text-base font-medium text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Далее</span>
              ${ICONS.arrowRight}
            </button>
          </div>
        </div>
      </div>
      ${sec.note ? renderSectionNote(sec.note, `${sec.id}-note`) : ''}
    `;
  }

  return `
    ${toggleBar}
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      ${sec.items
        .map((item, idx) =>
          renderPhraseRow({
            key: `${sec.id}-v${idx}`,
            es: item.es,
            hy: item.hy,
            compact: true,
          })
        )
        .join('')}
    </div>
    ${sec.note ? renderSectionNote(sec.note, `${sec.id}-note`) : ''}
  `;
}

function renderSectionNote(note, key) {
  return `
    <div class="mt-6">
      ${renderPhraseRow({
        key,
        es: note.es,
        hy: note.hy,
        label: 'Nota',
        labelTone: 'neutral',
        compact: true,
      })}
    </div>
  `;
}

// Global Search across all 3 modules
function collectSearchMatches(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const matches = [];
  const pushIfMatch = (mod, sec, key, es, hy, context) => {
    if (
      (es && es.toLowerCase().includes(q)) ||
      (hy && hy.toLowerCase().includes(q)) ||
      (context && context.toLowerCase().includes(q))
    ) {
      matches.push({ mod, sec, key, es, hy, context });
    }
  };

  for (const mod of MODULES) {
    for (const sec of mod.sections) {
      if (sec.type === 'qa-dialogue') {
        sec.items.forEach((it) => {
          pushIfMatch(mod, sec, `sr-${sec.id}-q${it.num}`, it.question.es, it.question.hy, `${sec.titleEs} · №${it.num}`);
          it.lines.forEach((l, i) => {
            pushIfMatch(mod, sec, `sr-${sec.id}-q${it.num}-l${i}`, l.es, l.hy, `${sec.titleEs} · ${l.speaker}`);
          });
        });
      } else if (sec.type === 'dialogue-list') {
        sec.dialogues.forEach((d) => {
          d.lines.forEach((l, i) => {
            pushIfMatch(mod, sec, `sr-${sec.id}-d${d.num}-l${i}`, l.es, l.hy, `${d.titleEs} · ${l.speaker}`);
          });
        });
      } else if (sec.type === 'branch-dialogue-list') {
        sec.dialogues.forEach((d) => {
          d.turns.forEach((t, ti) => {
            pushIfMatch(mod, sec, `sr-${sec.id}-bd${d.num}-t${ti}`, t.es, t.hy, `${d.titleEs} · ${t.speaker}`);
            t.options.forEach((o) => {
              pushIfMatch(mod, sec, `sr-${sec.id}-bd${d.num}-t${ti}-${o.key}`, o.es, o.hy, `${d.titleEs} · Вариант ${o.key}`);
            });
          });
        });
      } else if (sec.type === 'imagina') {
        sec.items.forEach((it) => {
          pushIfMatch(mod, sec, `sr-${sec.id}-im${it.num}-q`, it.question.es, it.question.hy, `${sec.titleEs} · №${it.num}`);
          pushIfMatch(mod, sec, `sr-${sec.id}-im${it.num}-a`, it.answer.es, it.answer.hy, `${sec.titleEs} · Ответ №${it.num}`);
        });
      } else if (sec.type === 'situation-qa') {
        sec.items.forEach((it) => {
          const ctx = it.titleEs ? `${sec.titleEs} · ${it.num}. ${it.titleEs}` : `${sec.titleEs} · №${it.num}`;
          pushIfMatch(mod, sec, `sr-${sec.id}-sq${it.num}-s`, it.situation.es, it.situation.hy, `${ctx} · Situación`);
          pushIfMatch(mod, sec, `sr-${sec.id}-sq${it.num}-q`, it.question.es, it.question.hy, `${ctx} · Pregunta`);
          pushIfMatch(mod, sec, `sr-${sec.id}-sq${it.num}-a`, it.answer.es, it.answer.hy, `${ctx} · Respuesta`);
        });
      } else if (sec.type === 'vocab') {
        sec.items.forEach((it, idx) => {
          pushIfMatch(mod, sec, `sr-${sec.id}-v${idx}`, it.es, it.hy, sec.titleEs);
        });
      }
      if (matches.length >= 80) break;
    }
    if (matches.length >= 80) break;
  }
  return matches;
}

function renderSearchResults() {
  const matches = collectSearchMatches(state.searchQuery);
  return `
    <div>
      <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 class="text-3xl font-bold text-stone-900">Результаты поиска</h1>
          <p class="text-base text-stone-500 mt-1">
            Запрос: «${escapeHtml(state.searchQuery)}» · Найдено: <span class="font-mono-num">${matches.length}</span>${matches.length >= 80 ? '+' : ''}
          </p>
        </div>
        <button
          type="button"
          data-clear-search="true"
          class="px-4 py-2 text-sm font-medium text-stone-700 bg-white border border-orange-200 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Сбросить поиск
        </button>
      </div>
      ${
        matches.length === 0
          ? `<div class="bg-white rounded-2xl border border-orange-200/70 p-10 text-center">
               <p class="text-lg text-stone-800 font-medium">Ничего не найдено</p>
               <p class="text-base text-stone-500 mt-1.5">Попробуйте другое слово на испанском или армянском (например: taxi, avión, autobús, տոմս, ճամպրուկ).</p>
             </div>`
          : `<div class="space-y-4">
               ${matches
                 .map(
                   (m) => `
                     <div>
                       <div class="flex items-center justify-between gap-2 px-1 mb-1.5 text-sm text-stone-500">
                         <span>${escapeHtml(m.mod.titleEs)} · ${escapeHtml(m.context)}</span>
                         <button
                           type="button"
                           data-jump-lesson="${escapeHtml(m.mod.id)}::${escapeHtml(m.sec.id)}"
                           class="text-[#EA580C] font-medium hover:underline cursor-pointer whitespace-nowrap shrink-0"
                         >
                           Перейти в раздел →
                         </button>
                       </div>
                       ${renderPhraseRow({
                         key: m.key,
                         es: m.es,
                         hy: m.hy,
                         compact: true,
                       })}
                     </div>
                   `
                 )
                 .join('')}
             </div>`
      }
    </div>
  `;
}

// Sidebar HTML
function renderSidebarContent() {
  const mod = getModule(state.activeModuleId);
  const completedCount = state.completedIds.size;

  return `
    <div class="p-4 border-b border-orange-200/70">
      <div class="relative">
        <span class="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
          ${ICONS.search}
        </span>
        <input
          id="global-search-input"
          type="search"
          value="${escapeHtml(state.searchQuery)}"
          placeholder="Поиск (исп. или арм.)..."
          class="w-full pl-10 pr-3 py-2.5 text-[15px] bg-orange-50/50 border border-orange-200/80 rounded-xl text-stone-900 placeholder:text-stone-400 focus:outline-none focus:bg-white focus:border-[#EA580C] focus:ring-2 focus:ring-orange-100 transition-colors"
        />
      </div>
      <div class="mt-3 flex items-center justify-between text-sm text-stone-500">
        <span>Пройдено разделов</span>
        <span class="font-mono-num font-semibold text-[#C2410C]">${completedCount} / ${ALL_LESSONS.length}</span>
      </div>
    </div>

    <div class="p-3.5 space-y-5 flex-1 overflow-y-auto sidebar-scroll">
      <div>
        <div class="px-2.5 mb-2.5">
          <div class="text-base font-bold text-stone-900">${escapeHtml(mod.titleEs)}</div>
          <div class="text-sm text-stone-500">${escapeHtml(mod.titleHy)}</div>
        </div>
        <ul class="space-y-1.5">
          ${mod.sections
            .map((sec) => {
              const isActive = !state.searchQuery && state.activeSectionId === sec.id;
              const isDone = state.completedIds.has(sec.id);
              return `
                <li>
                  <button
                    type="button"
                    data-select-section="${escapeHtml(mod.id)}::${escapeHtml(sec.id)}"
                    class="w-full text-left px-3.5 py-3 rounded-xl transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                      isActive
                        ? 'bg-[#FFF7ED] text-[#C2410C] font-semibold border border-orange-200/80'
                        : 'text-stone-700 hover:bg-orange-50/60 border border-transparent'
                    }"
                  >
                    <div class="min-w-0">
                      <div class="text-[15.5px] leading-snug">${escapeHtml(sec.titleEs)}</div>
                      <div class="text-[14px] ${isActive ? 'text-[#EA580C]' : 'text-stone-500'} mt-0.5 leading-snug">
                        ${escapeHtml(sec.titleHy)}
                      </div>
                      <div class="text-xs font-mono-num ${isActive ? 'text-[#C2410C]/80' : 'text-stone-400'} mt-1">
                        ${unitLabel(sec)}
                      </div>
                    </div>
                    ${
                      isDone
                        ? `<span class="mt-0.5 text-emerald-600" title="Пройдено">${ICONS.check}</span>`
                        : ''
                    }
                  </button>
                </li>
              `;
            })
            .join('')}
        </ul>
      </div>

      <div class="pt-3.5 border-t border-orange-200/70">
        <div class="px-2.5 mb-2 text-xs font-semibold uppercase tracking-wide text-stone-400">Другие темы курса</div>
        <div class="space-y-1.5">
          ${MODULES.filter((m) => m.id !== mod.id)
            .map(
              (other) => `
                <button
                  type="button"
                  data-select-module="${escapeHtml(other.id)}"
                  class="w-full text-left px-3.5 py-2.5 rounded-xl text-sm text-stone-600 hover:bg-orange-50 hover:text-stone-900 transition-colors cursor-pointer"
                >
                  <div class="font-semibold text-stone-800">${escapeHtml(other.titleEs)}</div>
                  <div class="text-stone-500 text-[13.5px]">${escapeHtml(other.titleHy)} · ${other.sections.length} разд.</div>
                </button>
              `
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
}

// Main Lesson View
function renderMainLesson() {
  if (state.searchQuery.trim()) {
    return renderSearchResults();
  }

  const mod = getModule(state.activeModuleId);
  const sec = getSection(state.activeModuleId, state.activeSectionId);
  const lessonIndex = ALL_LESSONS.findIndex(
    (l) => l.moduleId === mod.id && l.sectionId === sec.id
  );
  const prevLesson = lessonIndex > 0 ? ALL_LESSONS[lessonIndex - 1] : null;
  const nextLesson =
    lessonIndex >= 0 && lessonIndex < ALL_LESSONS.length - 1
      ? ALL_LESSONS[lessonIndex + 1]
      : null;

  const isCompleted = state.completedIds.has(sec.id);
  const hasAnswerToggle = sec.type === 'imagina' || sec.type === 'situation-qa';

  let contentHtml = '';
  if (sec.type === 'qa-dialogue') contentHtml = renderQaDialogueSection(sec);
  else if (sec.type === 'dialogue-list') contentHtml = renderDialogueListSection(sec);
  else if (sec.type === 'branch-dialogue-list') contentHtml = renderBranchDialogueListSection(sec);
  else if (sec.type === 'imagina') contentHtml = renderImaginaSection(sec);
  else if (sec.type === 'situation-qa') contentHtml = renderSituationQaSection(sec);
  else if (sec.type === 'vocab') contentHtml = renderVocabSection(sec);

  return `
    <!-- Lesson Header -->
    <div class="mb-6">
      <div class="flex flex-wrap items-center gap-2 text-sm text-stone-500 mb-2">
        <span class="font-medium text-[#C2410C]">${escapeHtml(mod.titleEs)}</span>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(mod.titleHy)}</span>
        <span aria-hidden="true">·</span>
        <span class="font-mono-num">${unitLabel(sec)}</span>
      </div>
      <h1 class="font-display text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
        ${escapeHtml(sec.titleEs)}
      </h1>
      <p class="text-lg sm:text-xl text-stone-600 mt-1.5">
        ${escapeHtml(sec.titleHy)}
      </p>
    </div>

    <!-- Workspace Toolbar -->
    <div class="mb-6 bg-white rounded-2xl border border-orange-200/70 p-4 flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <div class="inline-flex items-center gap-1 p-1 bg-orange-50 rounded-lg" role="group" aria-label="Направление перевода">
          <button
            type="button"
            data-set-direction="es-hy"
            class="px-3.5 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              state.direction === 'es-hy'
                ? 'bg-[#EA580C] text-white shadow-sm'
                : 'text-stone-700 hover:text-stone-900'
            }"
          >
            Исп → Арм
          </button>
          <button
            type="button"
            data-set-direction="hy-es"
            class="px-3.5 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              state.direction === 'hy-es'
                ? 'bg-[#EA580C] text-white shadow-sm'
                : 'text-stone-700 hover:text-stone-900'
            }"
          >
            Арм → Исп
          </button>
          <button
            type="button"
            data-set-direction="both"
            class="px-3.5 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              state.direction === 'both'
                ? 'bg-[#EA580C] text-white shadow-sm'
                : 'text-stone-700 hover:text-stone-900'
            }"
          >
            Оба языка
          </button>
        </div>

        ${
          state.direction !== 'both'
            ? `<div class="flex items-center gap-1.5">
                 <button
                   type="button"
                   data-toggle-all="open"
                   class="px-3.5 py-2 text-sm font-medium text-[#C2410C] bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                 >
                   Открыть все переводы
                 </button>
                 <button
                   type="button"
                   data-toggle-all="close"
                   class="px-3.5 py-2 text-sm font-medium text-stone-600 hover:text-stone-900 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                 >
                   Скрыть
                 </button>
               </div>`
            : ''
        }

        ${
          hasAnswerToggle
            ? `<button
                 type="button"
                 data-toggle-hide-answers="true"
                 class="px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                   state.hideAnswers
                     ? 'bg-orange-100 text-[#C2410C] border-orange-300'
                     : 'bg-white text-stone-700 border-orange-200 hover:bg-orange-50'
                 }"
               >
                 ${state.hideAnswers ? 'Режим проверки: вкл.' : 'Скрыть ответы'}
               </button>`
            : ''
        }
      </div>

      <button
        type="button"
        data-toggle-complete="${escapeHtml(sec.id)}"
        class="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          isCompleted
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : 'bg-white text-stone-700 border-orange-200 hover:bg-orange-50'
        }"
      >
        ${isCompleted ? ICONS.check : ''}
        <span>${isCompleted ? 'Раздел пройден' : 'Отметить пройденным'}</span>
      </button>
    </div>

    ${
      state.direction === 'es-hy'
        ? `<p class="text-[15px] text-stone-500 mb-5">Нажмите на любую фразу на испанском, чтобы открыть перевод на армянский. Значок динамика озвучивает фразу.</p>`
        : state.direction === 'hy-es'
          ? `<p class="text-[15px] text-stone-500 mb-5">Режим перевода с армянского на испанский: переведите вслух и нажмите на фразу, чтобы проверить себя на испанском.</p>`
          : `<p class="text-[15px] text-stone-500 mb-5">Показаны оба языка одновременно. Вы можете переключиться в режим «Исп → Арм» для проверки по клику.</p>`
    }

    <!-- Lesson Content -->
    ${contentHtml}

    <!-- Prev / Next Lesson Footer -->
    <div class="mt-10 pt-6 border-t border-orange-200/70 flex flex-wrap items-center justify-between gap-4">
      ${
        prevLesson
          ? `<button
               type="button"
               data-select-section="${escapeHtml(prevLesson.moduleId)}::${escapeHtml(prevLesson.sectionId)}"
               class="inline-flex items-center gap-2 px-4 py-3 text-base font-medium text-stone-700 bg-white border border-orange-200 hover:border-orange-300 hover:bg-orange-50 rounded-xl transition-colors cursor-pointer"
             >
               ${ICONS.arrowLeft}
               <span class="truncate max-w-[260px]">${escapeHtml(prevLesson.section.titleEs)}</span>
             </button>`
          : `<div></div>`
      }
      ${
        nextLesson
          ? `<button
               type="button"
               data-select-section="${escapeHtml(nextLesson.moduleId)}::${escapeHtml(nextLesson.sectionId)}"
               class="inline-flex items-center gap-2 px-5 py-3 text-base font-medium text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-xl transition-colors cursor-pointer"
             >
               <span class="truncate max-w-[260px]">${escapeHtml(nextLesson.section.titleEs)}</span>
               ${ICONS.arrowRight}
             </button>`
          : `<div></div>`
      }
    </div>
  `;
}

// Root Render
function render() {
  const root = document.getElementById('app');
  if (!root) return;

  const isVocabSection =
    state.activeSectionId === 'ae-vocabulario' ||
    state.activeSectionId === 'ae-expresiones' ||
    state.activeSectionId === 'cb-vocabulario';

  root.innerHTML = `
    <div class="min-h-screen flex flex-col">
      <!-- Strict 3-Zone Top Navigation Bar -->
      <header class="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur border-b border-orange-200/80">
        <div class="max-w-[1440px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-6">
          <!-- Zone 1: Single-line Brand Wordmark -->
          <div class="flex items-center gap-3 shrink-0">
            <button
              type="button"
              data-toggle-mobile-menu="true"
              class="lg:hidden inline-flex items-center justify-center w-10 h-10 -ml-1 rounded-lg text-stone-700 hover:bg-orange-50 cursor-pointer"
              aria-label="Открыть разделы"
            >
              ${ICONS.menu}
            </button>
            <a
              href="#top"
              data-select-module="transporte"
              class="font-display text-xl font-bold tracking-tight text-[#C2410C] whitespace-nowrap shrink-0"
            >
              Español · Հայերեն
            </a>
          </div>

          <!-- Zone 2: Concise single-line navigation links -->
          <nav class="hidden md:flex items-center gap-6 text-[15px] font-medium text-stone-600" aria-label="Основные разделы">
            <button
              type="button"
              data-select-module="transporte"
              class="py-1.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                state.activeModuleId === 'transporte' && !isVocabSection
                  ? 'border-[#EA580C] text-[#9A3412] font-semibold'
                  : 'border-transparent hover:text-[#C2410C]'
              }"
            >
              El transporte
            </button>
            <button
              type="button"
              data-select-module="aeropuerto"
              class="py-1.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                state.activeModuleId === 'aeropuerto' && !isVocabSection
                  ? 'border-[#EA580C] text-[#9A3412] font-semibold'
                  : 'border-transparent hover:text-[#C2410C]'
              }"
            >
              En el aeropuerto
            </button>
            <button
              type="button"
              data-select-module="combinado"
              class="py-1.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                state.activeModuleId === 'combinado' && !isVocabSection
                  ? 'border-[#EA580C] text-[#9A3412] font-semibold'
                  : 'border-transparent hover:text-[#C2410C]'
              }"
            >
              Combinado
            </button>
            <button
              type="button"
              data-select-module="taxi"
              class="py-1.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                state.activeModuleId === 'taxi'
                  ? 'border-[#EA580C] text-[#9A3412] font-semibold'
                  : 'border-transparent hover:text-[#C2410C]'
              }"
            >
              Pedir un taxi
            </button>
            <button
              type="button"
              data-select-section="aeropuerto::ae-vocabulario"
              class="py-1.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isVocabSection
                  ? 'border-[#EA580C] text-[#9A3412] font-semibold'
                  : 'border-transparent hover:text-[#C2410C]'
              }"
            >
              Vocabulario
            </button>
          </nav>

          <!-- Zone 3: Single Primary Action -->
          <div class="shrink-0">
            <button
              type="button"
              data-random-lesson="true"
              class="px-4 py-2.5 text-sm font-medium text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Случайный диалог
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Module Switcher Strip -->
      <div class="md:hidden bg-white border-b border-orange-200/80 px-4 py-2.5 flex items-center gap-2 overflow-x-auto">
        ${MODULES.map(
          (m) => `
            <button
              type="button"
              data-select-module="${escapeHtml(m.id)}"
              class="px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                state.activeModuleId === m.id
                  ? 'bg-[#EA580C] text-white'
                  : 'bg-orange-50 text-stone-700'
              }"
            >
              ${escapeHtml(m.titleEs)}
            </button>
          `
        ).join('')}
      </div>

      <!-- Mobile Sidebar Drawer -->
      ${
        state.mobileMenuOpen
          ? `
            <div class="fixed inset-0 z-40 lg:hidden flex">
              <div class="fixed inset-0 bg-stone-900/35" data-close-mobile-menu="true"></div>
              <aside class="relative z-10 w-[340px] max-w-[88vw] bg-white h-full flex flex-col shadow-xl">
                <div class="h-16 px-4 border-b border-orange-200/80 flex items-center justify-between">
                  <span class="font-display text-lg font-semibold text-stone-900">Разделы курса</span>
                  <button
                    type="button"
                    data-close-mobile-menu="true"
                    class="w-10 h-10 inline-flex items-center justify-center rounded-lg text-stone-500 hover:bg-orange-50 cursor-pointer"
                    aria-label="Закрыть меню"
                  >
                    ${ICONS.close}
                  </button>
                </div>
                ${renderSidebarContent()}
              </aside>
            </div>
          `
          : ''
      }

      <!-- Two-Zone Workspace Body -->
      <div class="flex-1 max-w-[1440px] w-full mx-auto flex items-start">
        <!-- Desktop Left Sidebar -->
        <aside class="hidden lg:flex lg:flex-col w-[340px] shrink-0 sticky top-16 h-[calc(100vh-4rem)] bg-white border-r border-orange-200/70">
          ${renderSidebarContent()}
        </aside>

        <!-- Reading & Practice Stage -->
        <main class="flex-1 min-w-0 px-4 sm:px-8 lg:px-10 py-8 sm:py-10">
          <div class="max-w-4xl mx-auto">
            ${renderMainLesson()}
          </div>
        </main>
      </div>
    </div>
  `;

  bindSearchInput();
}

// Preserve focus on search input across re-renders
function bindSearchInput() {
  const input = document.getElementById('global-search-input');
  if (!input) return;
  input.addEventListener('input', (e) => {
    const val = e.target.value;
    const pos = e.target.selectionStart;
    state.searchQuery = val;
    render();
    const nextInput = document.getElementById('global-search-input');
    if (nextInput) {
      nextInput.focus();
      if (typeof pos === 'number') {
        nextInput.setSelectionRange(pos, pos);
      }
    }
  });
}

// Fast in-place DOM toggle for a single phrase (no full re-render, preserves scroll!)
function togglePhraseInPlace(key) {
  if (state.direction === 'both') return;
  const isNowOpen = !state.openedSet.has(key);
  if (isNowOpen) state.openedSet.add(key);
  else state.openedSet.delete(key);

  const panel = document.querySelector(`[data-panel-for="${CSS.escape(key)}"]`);
  const trigger = document.querySelector(`[data-toggle-phrase="${CSS.escape(key)}"]`);
  const hint = document.querySelector(`[data-hint-for="${CSS.escape(key)}"]`);

  if (panel) {
    panel.classList.toggle('is-open', isNowOpen);
  }
  if (trigger) {
    trigger.setAttribute('aria-expanded', isNowOpen ? 'true' : 'false');
    const chev = trigger.querySelector('.chevron-wrap');
    if (chev) chev.classList.toggle('rotate-180', isNowOpen);
  }
  if (hint) {
    hint.textContent = isNowOpen ? 'Скрыть' : 'Перевод';
  }
}

// Open or close all phrases currently visible in DOM
function toggleAllVisiblePhrases(open) {
  const triggers = document.querySelectorAll('[data-toggle-phrase]');
  triggers.forEach((trigger) => {
    const key = trigger.getAttribute('data-toggle-phrase');
    if (!key) return;
    if (open) state.openedSet.add(key);
    else state.openedSet.delete(key);

    const panel = document.querySelector(`[data-panel-for="${CSS.escape(key)}"]`);
    const hint = document.querySelector(`[data-hint-for="${CSS.escape(key)}"]`);
    if (panel) panel.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    const chev = trigger.querySelector('.chevron-wrap');
    if (chev) chev.classList.toggle('rotate-180', open);
    if (hint) hint.textContent = open ? 'Скрыть' : 'Перевод';
  });
}

// Open all phrases belonging to one specific dialogue prefix
function openDialoguePhrases(prefix) {
  const triggers = document.querySelectorAll('[data-toggle-phrase]');
  let allOpen = true;
  const matching = [];
  triggers.forEach((tr) => {
    const key = tr.getAttribute('data-toggle-phrase');
    if (key && key.startsWith(prefix)) {
      matching.push({ tr, key });
      if (!state.openedSet.has(key)) allOpen = false;
    }
  });
  const targetOpen = !allOpen;
  matching.forEach(({ tr, key }) => {
    if (targetOpen) state.openedSet.add(key);
    else state.openedSet.delete(key);
    const panel = document.querySelector(`[data-panel-for="${CSS.escape(key)}"]`);
    const hint = document.querySelector(`[data-hint-for="${CSS.escape(key)}"]`);
    if (panel) panel.classList.toggle('is-open', targetOpen);
    tr.setAttribute('aria-expanded', targetOpen ? 'true' : 'false');
    const chev = tr.querySelector('.chevron-wrap');
    if (chev) chev.classList.toggle('rotate-180', targetOpen);
    if (hint) hint.textContent = targetOpen ? 'Скрыть' : 'Перевод';
  });
}

function selectModule(moduleId) {
  const mod = getModule(moduleId);
  state.activeModuleId = mod.id;
  state.activeSectionId = mod.sections[0].id;
  state.activeDialogueNum = null;
  state.searchQuery = '';
  state.mobileMenuOpen = false;
  state.vocabView = 'list';
  state.flashcardIndex = 0;
  state.flashcardFlipped = false;
  state.flashcardOrder = [];
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectSection(moduleId, sectionId) {
  const mod = getModule(moduleId);
  const sec = getSection(mod.id, sectionId);
  state.activeModuleId = mod.id;
  state.activeSectionId = sec.id;
  state.activeDialogueNum = null;
  state.searchQuery = '';
  state.mobileMenuOpen = false;
  state.vocabView = 'list';
  state.flashcardIndex = 0;
  state.flashcardFlipped = false;
  state.flashcardOrder = [];
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openRandomDialogue() {
  const dialogueEntries = [];
  MODULES.forEach((mod) => {
    mod.sections.forEach((sec) => {
      if (sec.type === 'dialogue-list' || sec.type === 'branch-dialogue-list') {
        sec.dialogues.forEach((d) => {
          dialogueEntries.push({ moduleId: mod.id, sectionId: sec.id, num: d.num });
        });
      }
    });
  });
  if (dialogueEntries.length === 0) return;
  const pick = dialogueEntries[Math.floor(Math.random() * dialogueEntries.length)];
  state.activeModuleId = pick.moduleId;
  state.activeSectionId = pick.sectionId;
  state.activeDialogueNum = pick.num;
  state.searchQuery = '';
  state.mobileMenuOpen = false;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Delegated Event Handling
document.addEventListener('click', (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;

  // 1. Audio speak button
  const speakBtn = target.closest('[data-speak]');
  if (speakBtn) {
    e.stopPropagation();
    speakSpanish(speakBtn.getAttribute('data-speak') || '', speakBtn);
    return;
  }

  // 2. Toggle single phrase translation (core click-to-translate interaction!)
  const phraseBtn = target.closest('[data-toggle-phrase]');
  if (phraseBtn) {
    const key = phraseBtn.getAttribute('data-toggle-phrase');
    if (key) togglePhraseInPlace(key);
    return;
  }

  // 3. Reveal hidden answer in self-test mode
  const revealAns = target.closest('[data-reveal-answer]');
  if (revealAns) {
    const key = revealAns.getAttribute('data-reveal-answer');
    if (key) {
      state.openedSet.add(key);
      render();
    }
    return;
  }

  // 4. Open / close all lines in a specific dialogue card
  const openDlgBtn = target.closest('[data-open-dialogue]');
  if (openDlgBtn) {
    const prefix = openDlgBtn.getAttribute('data-open-dialogue');
    if (prefix) openDialoguePhrases(prefix);
    return;
  }

  // 5. Choose A/B branch highlight
  const branchBtn = target.closest('[data-choose-branch]');
  if (branchBtn) {
    const turnKey = branchBtn.getAttribute('data-choose-branch');
    const branchKey = branchBtn.getAttribute('data-branch-key');
    if (turnKey && branchKey) {
      state.selectedBranch[turnKey] =
        state.selectedBranch[turnKey] === branchKey ? null : branchKey;
      render();
    }
    return;
  }

  // 6. Select module
  const modBtn = target.closest('[data-select-module]');
  if (modBtn) {
    e.preventDefault();
    selectModule(modBtn.getAttribute('data-select-module'));
    return;
  }

  // 7. Select section (from sidebar, nav, footer, or search jump)
  const secBtn = target.closest('[data-select-section], [data-jump-lesson]');
  if (secBtn) {
    const raw =
      secBtn.getAttribute('data-select-section') ||
      secBtn.getAttribute('data-jump-lesson') ||
      '';
    const [mId, sId] = raw.split('::');
    if (mId && sId) selectSection(mId, sId);
    return;
  }

  // 8. Select specific dialogue number inside a section
  const dlgSelect = target.closest('[data-select-dialogue]');
  if (dlgSelect) {
    const val = dlgSelect.getAttribute('data-select-dialogue');
    state.activeDialogueNum = val === 'all' ? null : Number(val);
    render();
    return;
  }

  // 9. Direction mode switcher
  const dirBtn = target.closest('[data-set-direction]');
  if (dirBtn) {
    const dir = dirBtn.getAttribute('data-set-direction');
    if (dir === 'es-hy' || dir === 'hy-es' || dir === 'both') {
      state.direction = dir;
      saveStoredMode(dir);
      render();
    }
    return;
  }

  // 10. Open / close all translations in view
  const toggleAllBtn = target.closest('[data-toggle-all]');
  if (toggleAllBtn) {
    toggleAllVisiblePhrases(toggleAllBtn.getAttribute('data-toggle-all') === 'open');
    return;
  }

  // 11. Toggle hide answers self-test mode
  if (target.closest('[data-toggle-hide-answers]')) {
    state.hideAnswers = !state.hideAnswers;
    render();
    return;
  }

  // 12. Mark section completed
  const compBtn = target.closest('[data-toggle-complete]');
  if (compBtn) {
    const id = compBtn.getAttribute('data-toggle-complete');
    if (id) {
      if (state.completedIds.has(id)) state.completedIds.delete(id);
      else state.completedIds.add(id);
      saveCompletedIds();
      render();
    }
    return;
  }

  // 13. Vocab view (list vs flashcards)
  const vocabViewBtn = target.closest('[data-vocab-view]');
  if (vocabViewBtn) {
    const view = vocabViewBtn.getAttribute('data-vocab-view');
    if (view === 'list' || view === 'flashcards') {
      state.vocabView = view;
      state.flashcardFlipped = false;
      render();
    }
    return;
  }

  // 14. Flashcard flip / nav / shuffle
  if (target.closest('[data-flip-card]')) {
    state.flashcardFlipped = !state.flashcardFlipped;
    render();
    return;
  }

  const cardNavBtn = target.closest('[data-card-nav]');
  if (cardNavBtn) {
    const sec = getSection(state.activeModuleId, state.activeSectionId);
    const total = sec.items ? sec.items.length : 0;
    if (total > 0) {
      const dir = cardNavBtn.getAttribute('data-card-nav');
      state.flashcardIndex =
        dir === 'next'
          ? (state.flashcardIndex + 1) % total
          : (state.flashcardIndex - 1 + total) % total;
      state.flashcardFlipped = false;
      render();
    }
    return;
  }

  if (target.closest('[data-shuffle-cards]')) {
    const sec = getSection(state.activeModuleId, state.activeSectionId);
    if (sec.items) {
      const arr = sec.items.map((_, i) => i);
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      state.flashcardOrder = arr;
      state.flashcardIndex = 0;
      state.flashcardFlipped = false;
      render();
    }
    return;
  }

  // 15. Random dialogue CTA
  if (target.closest('[data-random-lesson]')) {
    openRandomDialogue();
    return;
  }

  // 16. Clear search
  if (target.closest('[data-clear-search]')) {
    state.searchQuery = '';
    render();
    return;
  }

  // 17. Mobile menu open/close
  if (target.closest('[data-toggle-mobile-menu]')) {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    render();
    return;
  }
  if (target.closest('[data-close-mobile-menu]')) {
    state.mobileMenuOpen = false;
    render();
    return;
  }
});

// Close mobile drawer on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.mobileMenuOpen) {
    state.mobileMenuOpen = false;
    render();
  }
});

// Initial render
render();
