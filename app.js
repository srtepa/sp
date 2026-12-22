/* ==========================================================================
   Движок приложения «Системное программирование (ОС Windows)»
   Чистый JS, без ES-модулей, без CDN, без inline onclick.
   Хранение прогресса, темы, ошибок, черновиков и чек-листов в localStorage.
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'sp_win_exam_v1';

  /* ---------- Модули курса ---------- */
  window.MODULES = [
    { id: 'main', group: 'main', title: 'Главные вопросы (на «4»)', range: 'Г1–Г10', desc: '10 ключевых вопросов с максимальной детализацией' },
    { id: 'm1', group: 'exam', title: 'Архитектура ОС, API и реестр', range: '1–3', desc: 'Модель API, user/kernel mode, память, реестр' },
    { id: 'm2', group: 'exam', title: 'Окна, GDI/Direct2D, шрифты и ресурсы', range: '4–13', desc: 'Окна, сообщения, ввод, WM_PAINT, растры, координаты, ресурсы' },
    { id: 'm3', group: 'exam', title: 'DLL, объекты ядра, SMP/NUMA', range: '14–19', desc: 'Load-time/run-time DLL, защита объектов, file mapping, барьеры памяти' },
    { id: 'm4', group: 'exam', title: 'Процессы, потоки, пул и приоритеты', range: '20–23', desc: 'Создание процессов/потоков, контекст, thread pool, планирование' },
    { id: 'm5', group: 'exam', title: 'Синхронизация потоков и объектов ядра', range: '24–28', desc: 'Critical Section, CV, Interlocked, Mutex, Semaphore, Event, таймеры' },
    { id: 'm6', group: 'exam', title: 'Native API, syscall, отладка, структуры', range: '29–32', desc: 'Nt/Zw, KiServiceTable, WinDbg, UNICODE_STRING, LIST_ENTRY' },
    { id: 'm7', group: 'exam', title: 'Прерывания, IRQL, DPC, APC и Work Item', range: '33–39', desc: 'IDT, PIC/APIC, IRQL x86/x64, ISR, DPC, APC, IO_WORKITEM' },
    { id: 'm8', group: 'exam', title: 'Управление памятью, пулы ядра и MDL', range: '40–47', desc: 'Heap, LFH, TLB, пулы, POOL_HEADER, Look-aside, объекты, MDL' },
    { id: 'm9', group: 'exam', title: 'Драйверы Windows и пакеты IRP', range: '48–51', desc: 'DriverEntry, DRIVER/DEVICE/FILE_OBJECT, стек драйверов, IRP' },
    { id: 'm10', group: 'exam', title: 'Перехват API (user и kernel mode)', range: '52–58', desc: 'Hooks, IAT/Detours, SSDT, KPP, Callbacks, Minifilter' }
  ];

  /* ---------- Таблица «Не перепутай» ---------- */
  window.CONFUSIONS = [
    { a: 'Объект ядра', b: 'Описатель (handle)', diff: 'Объект ядра — структура данных в памяти ОС (Non-Paged Pool); handle — контролируемый индекс в таблице описателей процесса (HANDLE_TABLE_ENTRY), а не прямой указатель.' },
    { a: 'User mode', b: 'Kernel mode', diff: 'User mode изолирован (ограниченный доступ, падает только процесс); Kernel mode имеет полный доступ к памяти и аппаратуре (ошибка драйвера валит всю ОС).' },
    { a: 'HKLM / HKU', b: 'HKCU / HKCR / HKCC', diff: 'HKLM и HKU — главные корневые разделы (основные кусты); HKCU, HKCR и HKCC — короткие пути (ссылки) внутрь главных разделов.' },
    { a: 'PostMessage()', b: 'SendMessage()', diff: 'PostMessage ставит сообщение в очередь асинхронно и сразу возвращается; SendMessage вызывает оконную процедуру синхронно и ждёт результата.' },
    { a: 'BeginPaint / EndPaint', b: 'GetDC / ReleaseDC', diff: 'BeginPaint / EndPaint применяются строго внутри WM_PAINT (валидируют update region и шлют WM_ERASEBKGND при нужде); GetDC / ReleaseDC — вне WM_PAINT.' },
    { a: 'DDB (Device-Dependent)', b: 'DIB (Device-Independent)', diff: 'DDB привязан к пиксельному формату устройства (быстрый, не универсальный); DIB хранит таблицу цветов и пиксели раздельно (универсальный, для диска, поддерживает RLE).' },
    { a: 'Физический шрифт', b: 'Логический шрифт', diff: 'Физический — файл шрифта, установленный в C:\\Windows\\Fonts; логический — описание желаемых параметров (LOGFONT), запрашиваемое программой у ОС.' },
    { a: 'Load-time импорт DLL', b: 'Run-time импорт DLL', diff: 'Load-time: нужна библиотека импорта .lib, загрузчик связывает при старте; Run-time: ручная загрузка через LoadLibrary и поиск адресов через GetProcAddress.' },
    { a: '__cdecl', b: '__stdcall', diff: 'В обоих параметры кладутся справа налево, но при __cdecl стек очищает вызывающая программа, а при __stdcall — вызванная (стандарт WinAPI/DLL Windows).' },
    { a: 'Процесс (Process)', b: 'Поток (Thread)', diff: 'Процесс владеет виртуальным адресным пространством и ресурсами (надёжнее); поток — единица исполнения внутри процесса со своим стеком и контекстом (быстрее).' },
    { a: 'Critical Section', b: 'Mutex', diff: 'Critical Section работает только между потоками одного процесса (быстрее, структура user mode); Mutex — объект ядра для разных процессов (поддерживает WaitFor… и именование).' },
    { a: 'Mutex', b: 'Semaphore', diff: 'Mutex — бинарный (эксклюзивный доступ одного владельца); Semaphore хранит счётчик 0..N и позволяет одновременно занять до N однотипных ресурсов.' },
    { a: 'Event (событие)', b: 'Condition Variable', diff: 'Event — объект ядра с ручным/автосбросом для уведомлений между процессами; Condition Variable работает в одном процессе в паре с Critical Section или SRWLock для ожидания предиката.' },
    { a: 'Manual-reset Event', b: 'Auto-reset Event', diff: 'При PulseEvent (или SetEvent) manual-reset будит все ожидающие потоки (остаётся signalled до ResetEvent); auto-reset будит только один поток и сбрасывается сам.' },
    { a: 'Оконный таймер (SetTimer)', b: 'Ожидаемый таймер (Waitable Timer)', diff: 'Оконный шлёт WM_TIMER в очередь сообщений окна; ожидаемый — объект ядра с signaled-состоянием, пригодный для WaitForSingleObject и APC-процедур.' },
    { a: 'SMP', b: 'NUMA', diff: 'SMP — общая шина и равное время доступа всех CPU к единой RAM; NUMA — локальная RAM на каждый узел, удалённый доступ идёт через маршрутизатор (Router) с большей задержкой.' },
    { a: 'Nt-функции', b: 'Zw-функции', diff: 'В user mode эквивалентны (экспортирует NtDll.dll); в режиме ядра драйверы вызывают Zw*, чтобы не выполнялась проверка указателей как пользовательских (Nt* для указателей ядра даст ошибку).' },
    { a: 'Прерывание', b: 'Исключение / системный вызов', diff: 'Прерывание — асинхронное событие (внешнее/внутреннее); исключение — синхронное событие ошибки/условия; системный вызов — намеренное внутреннее синхронное событие.' },
    { a: 'Приоритет потока', b: 'IRQL (приоритет прерывания)', diff: 'Приоритет потока (0..31) управляет планировщиком потоков; IRQL (0..31 на x86, 0..15 на x64) управляет прерываниями процессора и маскированием более низких IRQL.' },
    { a: 'ISR', b: 'DPC', diff: 'ISR работает на высоком DIRQL и делает абсолютный минимум; DPC выполняется позже на IRQL = 2 (DISPATCH_LEVEL) в контексте произвольного потока на отдельном DpcStack.' },
    { a: 'DPC', b: 'APC', diff: 'DPC (IRQL = 2) работает в произвольном потоке без paged pool и без ожиданий; APC (IRQL = 0/1) ставится в очередь конкретного потока, имеет доступ к его адресному пространству и paged memory.' },
    { a: 'Special Kernel APC', b: 'Normal Kernel APC', diff: 'У Special Kernel APC NormalRoutine == NULL и KernelRoutine выполняется на APC_LEVEL перед обычными; Normal выполняется на PASSIVE_LEVEL и может делать все системные вызовы.' },
    { a: 'DPC', b: 'Work Item (IO_WORKITEM)', diff: 'DPC работает на DISPATCH_LEVEL (2) в произвольном потоке без ожиданий; Work Item выполняется системным рабочим потоком на PASSIVE_LEVEL (0) и допускает ожидания и paged memory.' },
    { a: 'Reserved (страница)', b: 'Committed (страница)', diff: 'Reserved резервирует диапазон виртуальных адресов в таблице без выделения физической памяти (пример — стек 1 МБ); Committed реально передана в физическую память / pagefile.' },
    { a: 'Non-Paged Pool', b: 'Paged Pool', diff: 'Non-Paged всегда резидентен в RAM (нужен на IRQL ≥ DISPATCH_LEVEL); Paged может выгружаться на диск и доступен только при IRQL < DISPATCH_LEVEL.' },
    { a: 'Пул памяти', b: 'Look-aside List', diff: 'Пул выделяет блоки произвольного размера; Look-aside List — быстрый кэш (LIFO) свободных блоков строго фиксированного размера для снижения нагрузки на пул.' },
    { a: 'Look-aside List', b: 'LFH (Low Fragmentation Heap)', diff: 'Look-aside переиспользует освобождённые блоки одинакового размера; LFH — режим кучи, группирующий одинаковые по размеру блоки и масштабируемый по числу CPU (×2).' },
    { a: 'MDL (таблица описания)', b: 'Буфер данных', diff: 'MDL не хранит копию данных, а описывает отображение непрерывного виртуального диапазона (StartVa, ByteOffset, ByteCount) в массив физических страниц PFN.' },
    { a: 'DRIVER_OBJECT', b: 'DEVICE_OBJECT / FILE_OBJECT', diff: 'DRIVER_OBJECT — загруженный модуль драйвера (единственный экземпляр); DEVICE_OBJECT — физическое/логическое устройство; FILE_OBJECT — открытый экземпляр файла/доступа к устройству.' },
    { a: 'IRP', b: 'IO_STACK_LOCATION', diff: 'IRP — весь пакет запроса ввода-вывода; IO_STACK_LOCATION — элемент массива внутри IRP с параметрами для конкретного драйвера в стеке.' },
    { a: 'IAT Hooking', b: 'Inline Hooking (Detours)', diff: 'IAT меняет адрес импортируемой функции только в таблице импорта конкретного модуля; Inline переписывает первые машинные инструкции самой функции (с трамплином) для всех вызовов.' },
    { a: 'KeServiceDescriptorTable', b: 'KeServiceDescriptorTableShadow', diff: 'SSDT экспортируется ядром и видна драйверам (Ntoskrnl); Shadow SSDT содержит также Win32k.sys (UI/GDI), не экспортируется и находится через ETHREAD.Tcb.ServiceTable.' },
    { a: 'Legacy Filter Driver', b: 'File System Mini-Filter', diff: 'Legacy-фильтр устарел, работает напрямую с IRP и не имеет высот; Mini-Filter управляется fltmgr.sys, выгружается без перезагрузки, упорядочивается по Altitude и получает разобранные параметры.' },
    { a: 'Посмертный анализ', b: 'Живая отладка', diff: 'Postmortem исследует уже сохранённый дамп MEMORY.DMP после сбоя; Live debugging подключает отладчик к работающему ядру по Serial/IEEE 1394/USB 2.0 в реальном времени.' }
  ];

  const UNIVERSAL_ORAL_STEPS = [
    'Определение (1–2 чёткие фразы: что это и к какому уровню ОС относится)',
    'Назначение (какую проблему решает, зачем нужно в Windows)',
    'Ключевые элементы / структура / этапы / классификация',
    'Принцип работы (пошаговый алгоритм, состояния, уровни IRQL/доступа)',
    'Конкретный пример из лекции (API-функция, структура или сценарий)',
    'Сравнение со смежным понятием и короткий итоговый вывод'
  ];

  /* ---------- Утилиты ---------- */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normText(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[«»"'`()\[\]{},.;:!?—–]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function formatClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function getQuestions() {
    const raw = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
    return raw.slice().sort((a, b) => {
      if (a.group !== b.group) return a.group === 'main' ? -1 : 1;
      return (a.num || 0) - (b.num || 0);
    });
  }

  function getQuestionById(id) {
    return getQuestions().find(q => q.id === id) || null;
  }

  function getModuleById(id) {
    return window.MODULES.find(m => m.id === id) || { id: id, title: id, range: '', group: 'exam' };
  }

  function stripTags(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* ---------- Состояние ---------- */
  function defaultState() {
    return {
      theme: 'light',
      mastered: {},
      quizStats: {},
      errors: [],
      drafts: {},
      checks: {},
      practiceDone: {},
      lastId: null
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed || {});
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* ignore quota errors */
    }
  }

  let ui = {
    view: 'overview',
    currentId: null,
    tab: 'theory',
    scope: 'all',
    sort: 'num',
    filter: 'all',
    search: '',
    examSession: null,
    flashDeck: 'all',
    flashIndex: 0,
    flashFlipped: false,
    flashItems: [],
    confusionSearch: '',
    timerSec: 180,
    timerPreset: 180,
    timerRunning: false,
    timerInterval: null
  };

  function stopTimer() {
    if (ui.timerInterval) {
      clearInterval(ui.timerInterval);
      ui.timerInterval = null;
    }
    ui.timerRunning = false;
  }

  function applyTheme() {
    const t = state.theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    const icon = document.getElementById('themeIcon');
    if (icon) icon.textContent = t === 'dark' ? '☀️' : '🌙';
  }

  function updateErrorsBadge() {
    const badge = document.getElementById('errorsBadge');
    if (!badge) return;
    const count = (state.errors || []).length;
    badge.textContent = String(count);
    badge.classList.toggle('hidden', count === 0);
  }

  function updateNavActive() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === ui.view);
    });
  }

  function addError(qid, qIndex, item) {
    const qObj = getQuestionById(qid);
    const key = `${qid}::${qIndex}`;
    state.errors = (state.errors || []).filter(e => e.key !== key);
    state.errors.unshift({
      key,
      qid,
      qIndex,
      refCode: qObj ? qObj.code : qid,
      refTitle: qObj ? qObj.title : '',
      type: item.type,
      q: item.q,
      options: item.options || null,
      answer: item.answer,
      synonyms: item.synonyms || [],
      explain: item.explain || ''
    });
    saveState();
    updateErrorsBadge();
  }

  function removeError(qid, qIndex) {
    const key = `${qid}::${qIndex}`;
    const prevLen = (state.errors || []).length;
    state.errors = (state.errors || []).filter(e => e.key !== key);
    if (state.errors.length !== prevLen) {
      saveState();
      updateErrorsBadge();
    }
  }

  function checkInputAnswer(val, item) {
    const userNorm = normText(val);
    if (!userNorm) return false;
    const candidates = [item.answer].concat(Array.isArray(item.synonyms) ? item.synonyms : []);
    return candidates.some(c => {
      const target = normText(c);
      if (!target) return false;
      return userNorm === target || (target.length >= 4 && userNorm.includes(target));
    });
  }

  /* ---------- Боковая панель ---------- */
  function getFilteredQuestions() {
    const all = getQuestions();
    const qStr = normText(ui.search);
    return all.filter(q => {
      if (ui.scope === 'main' && q.group !== 'main') return false;
      if (ui.scope === 'exam' && q.group !== 'exam') return false;
      if (ui.filter === 'done' && !state.mastered[q.id]) return false;
      if (!qStr) return true;
      const hay = normText(`${q.code} ${q.title} ${stripTags(q.theory)}`);
      return hay.includes(qStr);
    });
  }

  function renderSidebar() {
    const all = getQuestions();
    const mainCount = all.filter(q => q.group === 'main').length;
    const examCount = all.filter(q => q.group === 'exam').length;
    const cAll = document.getElementById('cntAll');
    const cMain = document.getElementById('cntMain');
    const cExam = document.getElementById('cntExam');
    if (cAll) cAll.textContent = `(${all.length})`;
    if (cMain) cMain.textContent = `(${mainCount})`;
    if (cExam) cExam.textContent = `(${examCount})`;

    const listEl = document.getElementById('questionList');
    const statsEl = document.getElementById('sidebarStats');
    if (!listEl) return;

    const items = getFilteredQuestions();
    if (statsEl) {
      const doneCnt = items.filter(q => state.mastered[q.id]).length;
      statsEl.textContent = `Показано: ${items.length} · освоено: ${doneCnt}`;
    }

    if (!items.length) {
      listEl.innerHTML = `<div class="q-empty">Вопросы не найдены. Измените поиск или фильтр.</div>`;
      return;
    }

    function renderItem(q) {
      const isAct = ui.view === 'question' && ui.currentId === q.id;
      const isDone = !!state.mastered[q.id];
      const st = state.quizStats[q.id];
      let scoreHtml = '';
      if (st && typeof st.best === 'number') {
        const cls = st.best >= 80 ? 'high' : st.best >= 50 ? 'mid' : 'low';
        scoreHtml = `<span class="q-score ${cls}">${st.best}%</span>`;
      }
      const pDone = state.practiceDone[q.id] ? `<span>🛠</span>` : '';
      return `<button type="button" class="q-item ${isAct ? 'active' : ''} ${q.group === 'main' ? 'is-main' : ''}" data-qid="${esc(q.id)}" role="listitem">
        <span class="q-code">${esc(q.code)}</span>
        <span class="q-body">
          <span class="q-title">${esc(q.title)}</span>
          <span class="q-indicators">
            ${isDone ? '<span class="q-done-dot">✓ освоен</span>' : '<span>не освоен</span>'}
            ${pDone}
            ${scoreHtml}
          </span>
        </span>
      </button>`;
    }

    let html = '';
    if (ui.sort === 'topic') {
      window.MODULES.forEach(mod => {
        const groupItems = items.filter(q => q.module === mod.id);
        if (!groupItems.length) return;
        const headCls = mod.id === 'main' ? 'list-group-head' : 'list-group-head mod-head';
        html += `<div class="${headCls}"><span>${esc(mod.title)}</span><span>${esc(mod.range)}</span></div>`;
        html += groupItems.map(renderItem).join('');
      });
    } else {
      const mains = items.filter(q => q.group === 'main');
      const exams = items.filter(q => q.group === 'exam');
      if (mains.length) {
        html += `<div class="list-group-head"><span>Главные вопросы (на «4»)</span><span>${mains.length}</span></div>`;
        html += mains.map(renderItem).join('');
      }
      if (exams.length) {
        html += `<div class="list-group-head mod-head"><span>Все вопросы экзамена (1–58)</span><span>${exams.length}</span></div>`;
        html += exams.map(renderItem).join('');
      }
    }

    listEl.innerHTML = html;
    listEl.querySelectorAll('.q-item').forEach(btn => {
      btn.addEventListener('click', () => {
        openQuestion(btn.dataset.qid, 'theory');
        closeMobileSidebar();
      });
    });
  }

  function closeMobileSidebar() {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebarBackdrop');
    const tg = document.getElementById('sidebarToggle');
    if (sb) sb.classList.remove('open');
    if (bd) bd.classList.add('hidden');
    if (tg) tg.setAttribute('aria-expanded', 'false');
  }

  function openMobileSidebar() {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebarBackdrop');
    const tg = document.getElementById('sidebarToggle');
    if (sb) sb.classList.add('open');
    if (bd) bd.classList.remove('hidden');
    if (tg) tg.setAttribute('aria-expanded', 'true');
  }

  /* ---------- Навигация ---------- */
  function navigate(view) {
    stopTimer();
    ui.view = view;
    updateNavActive();
    renderSidebar();
    const root = document.getElementById('viewRoot');
    if (!root) return;
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (view === 'overview') renderOverview(root);
    else if (view === 'exam') renderExam(root);
    else if (view === 'cards') renderFlashcards(root);
    else if (view === 'cheats') {
      if (typeof window.renderAllCheats === 'function') {
        window.renderAllCheats(root);
      } else {
        root.innerHTML = `<div class="card"><h2>Шпаргалка</h2><p>Файл <code>cheats.js</code> не подключён или ещё не добавлен.</p></div>`;
      }
    } else if (view === 'errors') renderErrors(root);
    else if (view === 'confusions') renderConfusions(root);
    else if (view === 'question') renderQuestion(root);
  }

  function openQuestion(id, tab) {
    const q = getQuestionById(id);
    if (!q) {
      showToast('Вопрос не найден');
      return;
    }
    state.lastId = q.id;
    saveState();
    ui.currentId = q.id;
    ui.tab = tab || 'theory';
    navigate('question');
  }

  window.APP = {
    openQuestion,
    navigate,
    esc,
    normText,
    showToast
  };

  /* ---------- 1. ОБЗОР ---------- */
  function renderOverview(root) {
    const all = getQuestions();
    const mains = all.filter(q => q.group === 'main');
    const exams = all.filter(q => q.group === 'exam');

    const totalMastered = all.filter(q => state.mastered[q.id]).length;
    const mainMastered = mains.filter(q => state.mastered[q.id]).length;
    const examMastered = exams.filter(q => state.mastered[q.id]).length;

    const quizVals = Object.values(state.quizStats || {}).map(s => s.best).filter(v => typeof v === 'number');
    const avgQuiz = quizVals.length ? Math.round(quizVals.reduce((a, b) => a + b, 0) / quizVals.length) : 0;

    const totalQuizBank = all.reduce((sum, q) => sum + ((q.quiz && q.quiz.length) || 0), 0);
    const totalPct = all.length ? Math.round((totalMastered / all.length) * 100) : 0;
    const mainPct = mains.length ? Math.round((mainMastered / mains.length) * 100) : 0;
    const examPct = exams.length ? Math.round((examMastered / exams.length) * 100) : 0;

    const continueId = (state.lastId && getQuestionById(state.lastId)) ? state.lastId : (all[0] ? all[0].id : null);
    const continueQ = continueId ? getQuestionById(continueId) : null;

    let modsHtml = '';
    window.MODULES.forEach(mod => {
      const mQs = all.filter(q => q.module === mod.id);
      if (!mQs.length) return;
      const mDone = mQs.filter(q => state.mastered[q.id]).length;
      const mPct = Math.round((mDone / mQs.length) * 100);
      modsHtml += `<button type="button" class="mod-card ${mod.id === 'main' ? 'is-main-mod' : ''}" data-open-mod="${esc(mod.id)}">
        <div class="mod-card-head">
          <span class="mod-card-title">${esc(mod.title)}</span>
          <span class="badge ${mod.id === 'main' ? 'badge-accent' : 'badge-primary'}">${esc(mod.range)}</span>
        </div>
        <div class="mod-card-meta">${esc(mod.desc || '')}</div>
        <div class="progress-bar"><div class="progress-fill ${mPct === 100 ? 'ok' : ''}" style="width:${mPct}%"></div></div>
        <div class="mod-card-meta">Освоено: ${mDone} из ${mQs.length} (${mPct}%)</div>
      </button>`;
    });

    root.innerHTML = `
      <section class="hero">
        <div class="btn-row">
          <span class="badge badge-accent">10 главных вопросов (Г1–Г10)</span>
          <span class="badge badge-primary">58 вопросов экзамена (1–58)</span>
          <span class="badge badge-ok">База тестов: ${totalQuizBank} вопросов</span>
        </div>
        <h1>Системное программирование · ОС Windows</h1>
        <p>Тренажёр для устного экзамена по слайдам К. А. Суркова и В. А. Савёнка (185 слайдов). Отдельно вынесены <strong>10 главных вопросов на «4»</strong> и отдельно расписаны <strong>все 58 билетов курса</strong> — с подробной теорией, SVG-схемами, практикой, тестами и таймером устного ответа.</p>
        <div class="btn-row">
          ${continueQ ? `<button type="button" id="btnContinue" class="btn btn-primary">▶ Продолжить: ${esc(continueQ.code)}</button>` : ''}
          <button type="button" id="btnDrawTicket" class="btn btn-accent">🎲 Тянуть билет</button>
          <button type="button" id="btnOpenCheats" class="btn">⚡ Шпаргалка</button>
          <button type="button" id="btnOpenMain" class="btn">★ Открыть главные (10)</button>
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <span class="stat-label">Главные вопросы (Г1–Г10)</span>
          <span class="stat-value">${mainMastered}/${mains.length}</span>
          <div class="progress-bar"><div class="progress-fill ok" style="width:${mainPct}%"></div></div>
          <span class="stat-sub">${mainPct}% освоено</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Все вопросы (1–58)</span>
          <span class="stat-value">${examMastered}/${exams.length}</span>
          <div class="progress-bar"><div class="progress-fill" style="width:${examPct}%"></div></div>
          <span class="stat-sub">${examPct}% освоено</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Средняя точность тестов</span>
          <span class="stat-value">${avgQuiz}%</span>
          <span class="stat-sub">Пройдено тестов: ${quizVals.length} из ${all.length}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Ошибок в повторении</span>
          <span class="stat-value">${(state.errors || []).length}</span>
          <span class="stat-sub">Общий прогресс: ${totalMastered}/${all.length} (${totalPct}%)</span>
        </div>
      </section>

      <section class="card">
        <h2 class="section-title">
          <span>Модули курса</span>
          <span class="badge">${all.length} карточек</span>
        </h2>
        <div class="modules-grid">${modsHtml || '<p>Файлы data-*.js ещё не загружены.</p>'}</div>
      </section>

      <section class="card card-tight">
        <div class="notice-row">
          <div>
            <strong>Управление прогрессом</strong>
            <div class="stat-sub">Данные сохраняются локально в браузере (localStorage).</div>
          </div>
          <div class="btn-row">
            <button type="button" id="btnExportJson" class="btn btn-sm">⬇ Экспорт JSON</button>
            <button type="button" id="btnResetProgress" class="btn btn-sm btn-danger">🗑 Сбросить прогресс</button>
          </div>
        </div>
      </section>
    `;

    const cBtn = root.querySelector('#btnContinue');
    if (cBtn && continueQ) cBtn.addEventListener('click', () => openQuestion(continueQ.id, 'theory'));

    root.querySelector('#btnDrawTicket').addEventListener('click', () => {
      ui.examSession = null;
      navigate('exam');
    });
    root.querySelector('#btnOpenCheats').addEventListener('click', () => navigate('cheats'));
    root.querySelector('#btnOpenMain').addEventListener('click', () => {
      ui.scope = 'main';
      document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.scope === 'main'));
      renderSidebar();
      if (mains[0]) openQuestion(mains[0].id, 'theory');
    });

    root.querySelectorAll('[data-open-mod]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modId = btn.dataset.openMod;
        const first = getQuestions().find(q => q.module === modId);
        if (first) openQuestion(first.id, 'theory');
      });
    });

    root.querySelector('#btnExportJson').addEventListener('click', () => {
      const payload = JSON.stringify({ exportedAt: new Date().toISOString(), state }, null, 2);
      const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sp-windows-progress.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Прогресс экспортирован в JSON');
    });

    root.querySelector('#btnResetProgress').addEventListener('click', () => {
      if (!confirm('Сбросить весь прогресс, результаты тестов, ошибки и черновики устных ответов?')) return;
      const keepTheme = state.theme;
      state = defaultState();
      state.theme = keepTheme;
      saveState();
      updateErrorsBadge();
      renderSidebar();
      renderOverview(root);
      showToast('Прогресс сброшен');
    });
  }

  /* ---------- 2. ЭКЗАМЕН ---------- */
  function collectQuizPool(filterFn) {
    const out = [];
    getQuestions().forEach(q => {
      if (!filterFn(q)) return;
      (q.quiz || []).forEach((item, idx) => {
        out.push({
          qid: q.id,
          qIndex: idx,
          code: q.code,
          qTitle: q.title,
          item
        });
      });
    });
    return out;
  }

  function startQuizSession(title, poolItems, ticketQs) {
    ui.examSession = {
      title,
      ticketQs: ticketQs || null,
      items: poolItems.map(entry => ({
        qid: entry.qid,
        qIndex: entry.qIndex,
        code: entry.code,
        qTitle: entry.qTitle,
        item: entry.item,
        shuffledOpts: entry.item.type === 'mcq' ? shuffle(entry.item.options.map((t, i) => ({ t, orig: i }))) : null,
        answered: false,
        correct: false,
        chosen: null
      })),
      correctCount: 0,
      answeredCount: 0
    };
    renderExam(document.getElementById('viewRoot'));
  }

  function renderExam(root) {
    const modOpts = window.MODULES.map(m => `<option value="${esc(m.id)}">${esc(m.title)} (${esc(m.range)})</option>`).join('');

    if (!ui.examSession) {
      root.innerHTML = `
        <section class="card">
          <h1 class="section-title">Режим экзамена</h1>
          <p class="stat-sub">Выберите формат тренировки. Неверные ответы автоматически попадают в банк «Ошибки».</p>
          <div class="ticket-grid" style="margin-top:12px">
            <div class="ticket-card">
              <div>
                <h3>🎲 Случайный билет (2 вопроса + блиц)</h3>
                <p class="stat-sub">Вытягивает 2 случайных вопроса и 5 проверочных вопросов по ним.</p>
                <select id="ticketPool" class="select" style="margin-top:8px">
                  <option value="exam">Только из всех экзаменационных (1–58)</option>
                  <option value="main">Только из главных (Г1–Г10)</option>
                  <option value="all">Из всех карточек (Г1–Г10 и 1–58)</option>
                </select>
              </div>
              <button type="button" id="btnGenTicket" class="btn btn-accent">Тянуть билет</button>
            </div>

            <div class="ticket-card">
              <div>
                <h3>⚡ Блиц на 15 случайных вопросов</h3>
                <p class="stat-sub">Быстрая проверка памяти по всему курсу за 3–5 минут.</p>
              </div>
              <button type="button" id="btnStartBlitz" class="btn btn-primary">Начать блиц (15)</button>
            </div>

            <div class="ticket-card">
              <div>
                <h3>🏁 Полный марафон</h3>
                <p class="stat-sub">Все тестовые вопросы выбранного раздела без пропусков.</p>
                <select id="marathonPool" class="select" style="margin-top:8px">
                  <option value="main">Главные вопросы (Г1–Г10)</option>
                  <option value="exam">Все вопросы экзамена (1–58)</option>
                  <option value="all">Весь банк (Г1–Г10 + 1–58)</option>
                </select>
              </div>
              <button type="button" id="btnStartMarathon" class="btn">Запустить марафон</button>
            </div>

            <div class="ticket-card">
              <div>
                <h3>📚 Опрос по выбранному модулю</h3>
                <p class="stat-sub">Прицельно проработать одну тему перед сдачей.</p>
                <select id="modulePool" class="select" style="margin-top:8px">${modOpts}</select>
              </div>
              <button type="button" id="btnStartModule" class="btn">Опрос по модулю</button>
            </div>
          </div>
        </section>
      `;

      root.querySelector('#btnGenTicket').addEventListener('click', () => {
        const mode = root.querySelector('#ticketPool').value;
        const poolQs = getQuestions().filter(q => mode === 'all' ? true : q.group === mode);
        if (poolQs.length < 2) {
          showToast('Недостаточно вопросов в выбранном разделе');
          return;
        }
        const picked = shuffle(poolQs).slice(0, 2);
        const qSet = new Set(picked.map(x => x.id));
        const blitz = shuffle(collectQuizPool(q => qSet.has(q.id))).slice(0, 5);
        startQuizSession(`Билет: ${picked[0].code} + ${picked[1].code}`, blitz, picked);
      });

      root.querySelector('#btnStartBlitz').addEventListener('click', () => {
        const pool = shuffle(collectQuizPool(() => true)).slice(0, 15);
        if (!pool.length) { showToast('Нет тестовых вопросов'); return; }
        startQuizSession('Блиц: 15 случайных вопросов', pool, null);
      });

      root.querySelector('#btnStartMarathon').addEventListener('click', () => {
        const mode = root.querySelector('#marathonPool').value;
        const pool = shuffle(collectQuizPool(q => mode === 'all' ? true : q.group === mode));
        if (!pool.length) { showToast('Нет тестовых вопросов'); return; }
        const label = mode === 'main' ? 'Марафон: Главные (Г1–Г10)' : mode === 'exam' ? 'Марафон: Экзамен (1–58)' : 'Полный марафон (все)';
        startQuizSession(label, pool, null);
      });

      root.querySelector('#btnStartModule').addEventListener('click', () => {
        const modId = root.querySelector('#modulePool').value;
        const mod = getModuleById(modId);
        const pool = shuffle(collectQuizPool(q => q.module === modId));
        if (!pool.length) { showToast('В этом модуле нет тестов'); return; }
        startQuizSession(`Модуль: ${mod.title}`, pool, null);
      });
      return;
    }

    const ses = ui.examSession;
    const pct = ses.answeredCount ? Math.round((ses.correctCount / ses.answeredCount) * 100) : 0;

    let ticketHtml = '';
    if (ses.ticketQs) {
      ticketHtml = `<div class="ticket-grid" style="margin-bottom:14px">` + ses.ticketQs.map(q => `
        <div class="ticket-card">
          <div>
            <span class="badge ${q.group === 'main' ? 'badge-accent' : 'badge-primary'}">${esc(q.code)}</span>
            <h3 style="margin-top:8px">${esc(q.title)}</h3>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-sm btn-primary" data-go-q="${esc(q.id)}" data-go-tab="oral">🎙 Устный ответ</button>
            <button type="button" class="btn btn-sm" data-go-q="${esc(q.id)}" data-go-tab="theory">📖 Теория</button>
          </div>
        </div>`).join('') + `</div>`;
    }

    const itemsHtml = ses.items.map((entry, idx) => renderQuizItemHtml(entry, idx, true)).join('');

    root.innerHTML = `
      <section class="card">
        <div class="quiz-head">
          <div>
            <h1 style="margin:0;font-size:20px">${esc(ses.title)}</h1>
            <div class="stat-sub">Отвечено: ${ses.answeredCount} / ${ses.items.length} · Верно: ${ses.correctCount} (${pct}%)</div>
          </div>
          <div class="btn-row">
            <button type="button" id="btnBackExam" class="btn btn-sm">← Другой режим</button>
          </div>
        </div>
        <div style="margin-top:12px">${ticketHtml}</div>
        <div style="display:flex;flex-direction:column;gap:12px;margin-top:10px">${itemsHtml}</div>
      </section>
    `;

    root.querySelector('#btnBackExam').addEventListener('click', () => {
      ui.examSession = null;
      renderExam(root);
    });

    root.querySelectorAll('[data-go-q]').forEach(btn => {
      btn.addEventListener('click', () => openQuestion(btn.dataset.goQ, btn.dataset.goTab));
    });

    bindQuizEvents(root, ses.items, (entry, isOk) => {
      if (!entry._counted) {
        entry._counted = true;
        ses.answeredCount++;
        if (isOk) ses.correctCount++;
      }
      if (isOk) removeError(entry.qid, entry.qIndex);
      else addError(entry.qid, entry.qIndex, entry.item);
      renderExam(root);
    });
  }

  /* ---------- Общий рендер вопроса теста ---------- */
  function renderQuizItemHtml(entry, idx, showRef) {
    const it = entry.item;
    const statusCls = entry.answered ? (entry.correct ? 'answered-ok' : 'answered-bad') : '';
    const refBadge = showRef ? `<span class="badge">${esc(entry.code)}</span> ` : '';
    let body = '';

    if (it.type === 'mcq') {
      const opts = entry.shuffledOpts || it.options.map((t, i) => ({ t, orig: i }));
      body = `<div class="quiz-opts">` + opts.map((o, i) => {
        let cls = 'quiz-opt';
        if (entry.answered) {
          if (o.orig === it.answer) cls += ' ok';
          else if (entry.chosen === o.orig) cls += ' bad';
        }
        return `<button type="button" class="${cls}" data-qidx="${idx}" data-orig="${o.orig}" ${entry.answered ? 'disabled' : ''}>${i + 1}. ${esc(o.t)}</button>`;
      }).join('') + `</div>`;
    } else if (it.type === 'tf') {
      const tCls = entry.answered ? (it.answer === true ? 'ok' : (entry.chosen === true ? 'bad' : '')) : '';
      const fCls = entry.answered ? (it.answer === false ? 'ok' : (entry.chosen === false ? 'bad' : '')) : '';
      body = `<div class="quiz-tf-row">
        <button type="button" class="quiz-opt ${tCls}" data-qidx="${idx}" data-tf="true" ${entry.answered ? 'disabled' : ''}>✓ Верно</button>
        <button type="button" class="quiz-opt ${fCls}" data-qidx="${idx}" data-tf="false" ${entry.answered ? 'disabled' : ''}>✕ Неверно</button>
      </div>`;
    } else {
      body = `<div class="quiz-input-row">
        <input type="text" class="input" data-qinput="${idx}" value="${esc(entry.chosen || '')}" placeholder="Введите термин или ответ…" ${entry.answered ? 'disabled' : ''}>
        <button type="button" class="btn btn-primary btn-sm" data-qsubmit="${idx}" ${entry.answered ? 'disabled' : ''}>Проверить</button>
      </div>`;
    }

    const exp = entry.answered
      ? `<div class="quiz-explain"><strong>${entry.correct ? '✅ Верно!' : '❌ Неверно.'}</strong> ${it.type === 'input' && !entry.correct ? `Эталон: <code>${esc(it.answer)}</code>. ` : ''}${esc(it.explain || '')}</div>`
      : '';

    return `<div class="quiz-item ${statusCls}">
      <div class="quiz-q">${refBadge}${idx + 1}. ${esc(it.q)}</div>
      ${body}
      ${exp}
    </div>`;
  }

  function bindQuizEvents(container, list, onAnswer) {
    container.querySelectorAll('[data-orig]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.qidx);
        const orig = Number(btn.dataset.orig);
        const entry = list[idx];
        if (!entry || entry.answered) return;
        entry.answered = true;
        entry.chosen = orig;
        entry.correct = orig === entry.item.answer;
        onAnswer(entry, entry.correct);
      });
    });

    container.querySelectorAll('[data-tf]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.qidx);
        const val = btn.dataset.tf === 'true';
        const entry = list[idx];
        if (!entry || entry.answered) return;
        entry.answered = true;
        entry.chosen = val;
        entry.correct = val === entry.item.answer;
        onAnswer(entry, entry.correct);
      });
    });

    container.querySelectorAll('[data-qsubmit]').forEach(btn => {
      const submit = () => {
        const idx = Number(btn.dataset.qsubmit);
        const entry = list[idx];
        if (!entry || entry.answered) return;
        const inp = container.querySelector(`[data-qinput="${idx}"]`);
        const val = inp ? inp.value : '';
        if (!val.trim()) { showToast('Введите ответ перед проверкой'); return; }
        entry.answered = true;
        entry.chosen = val;
        entry.correct = checkInputAnswer(val, entry.item);
        onAnswer(entry, entry.correct);
      };
      btn.addEventListener('click', submit);
      const idx = btn.dataset.qsubmit;
      const inp = container.querySelector(`[data-qinput="${idx}"]`);
      if (inp) {
        inp.addEventListener('keydown', e => {
          if (e.key === 'Enter') { e.preventDefault(); submit(); }
        });
      }
    });
  }

  /* ---------- 3. КАРТОЧКИ ---------- */
  function buildFlashDeck(deck) {
    const out = [];
    const cheats = window.CHEATS || {};
    if (deck !== 'confusions') {
      getQuestions().forEach(q => {
        if (deck === 'main' && q.group !== 'main') return;
        if (deck === 'exam' && q.group !== 'exam') return;
        const ch = cheats[q.id];
        const back = ch
          ? `<strong>${esc(ch.essence)}</strong><ul style="margin:6px 0 0;padding-left:18px">${(ch.points || []).map(p => `<li>${esc(p)}</li>`).join('')}</ul>${ch.mnemonic ? `<p style="margin:8px 0 0">💡 ${esc(ch.mnemonic)}</p>` : ''}`
          : (q.oral && q.oral.length ? `<ul style="margin:0;padding-left:18px">${q.oral.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : esc(stripTags(q.theory).slice(0, 320)));
        out.push({
          tag: q.group === 'main' ? `Главный · ${q.code}` : `Билет ${q.code}`,
          front: q.title,
          back,
          qid: q.id
        });
      });
    }
    if (deck === 'all' || deck === 'confusions') {
      window.CONFUSIONS.forEach(c => {
        out.push({
          tag: 'Не перепутай',
          front: `Чем отличается «${c.a}» от «${c.b}»?`,
          back: `<strong>${esc(c.a)} vs ${esc(c.b)}</strong><p style="margin:8px 0 0">${esc(c.diff)}</p>`,
          qid: null
        });
      });
    }
    return out;
  }

  function renderFlashcards(root) {
    if (!ui.flashItems.length) {
      ui.flashItems = buildFlashDeck(ui.flashDeck);
      ui.flashIndex = 0;
      ui.flashFlipped = false;
    }
    const items = ui.flashItems;
    const cur = items[ui.flashIndex] || null;

    root.innerHTML = `
      <section class="card">
        <div class="quiz-head">
          <h1 style="margin:0;font-size:20px">Интерактивные карточки</h1>
          <div class="cheats-chips">
            <button type="button" class="chip ${ui.flashDeck === 'all' ? 'active' : ''}" data-deck="all">Все</button>
            <button type="button" class="chip chip-main ${ui.flashDeck === 'main' ? 'active' : ''}" data-deck="main">Главные (10)</button>
            <button type="button" class="chip ${ui.flashDeck === 'exam' ? 'active' : ''}" data-deck="exam">Билеты (1–58)</button>
            <button type="button" class="chip ${ui.flashDeck === 'confusions' ? 'active' : ''}" data-deck="confusions">Не перепутай</button>
          </div>
        </div>

        <div class="flash-wrap" style="margin-top:18px">
          ${cur ? `
            <div class="stat-sub">Карточка ${ui.flashIndex + 1} из ${items.length}</div>
            <div class="flash-scene">
              <button type="button" id="flashCardBtn" class="flash-card ${ui.flashFlipped ? 'flipped' : ''}" aria-label="Перевернуть карточку">
                <div class="flash-face flash-front">
                  <span class="badge ${cur.tag.startsWith('Главный') ? 'badge-accent' : 'badge-primary'}">${esc(cur.tag)}</span>
                  <div class="flash-front-text">${esc(cur.front)}</div>
                  <div class="flash-hint">Нажмите на карточку, чтобы увидеть ответ ↻</div>
                </div>
                <div class="flash-face flash-back">
                  <span class="badge badge-ok">Ответ</span>
                  <div class="flash-back-text">${cur.back}</div>
                  <div class="flash-hint">Нажмите снова, чтобы вернуться к вопросу ↺</div>
                </div>
              </button>
            </div>
            <div class="btn-row">
              <button type="button" id="fcPrev" class="btn">← Назад</button>
              <button type="button" id="fcFlip" class="btn btn-primary">Перевернуть</button>
              <button type="button" id="fcNext" class="btn">Далее →</button>
              <button type="button" id="fcShuffle" class="btn">🔀 Перемешать</button>
              ${cur.qid ? `<button type="button" id="fcOpen" class="btn btn-sm">Открыть билет →</button>` : ''}
            </div>
          ` : '<p>Нет карточек в выбранной колоде.</p>'}
        </div>
      </section>
    `;

    root.querySelectorAll('[data-deck]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.flashDeck = btn.dataset.deck;
        ui.flashItems = buildFlashDeck(ui.flashDeck);
        ui.flashIndex = 0;
        ui.flashFlipped = false;
        renderFlashcards(root);
      });
    });

    const cardBtn = root.querySelector('#flashCardBtn');
    const flip = () => {
      ui.flashFlipped = !ui.flashFlipped;
      if (cardBtn) cardBtn.classList.toggle('flipped', ui.flashFlipped);
    };
    if (cardBtn) cardBtn.addEventListener('click', flip);
    const fBtn = root.querySelector('#fcFlip');
    if (fBtn) fBtn.addEventListener('click', flip);

    const prev = root.querySelector('#fcPrev');
    if (prev) prev.addEventListener('click', () => {
      ui.flashIndex = (ui.flashIndex - 1 + items.length) % items.length;
      ui.flashFlipped = false;
      renderFlashcards(root);
    });
    const next = root.querySelector('#fcNext');
    if (next) next.addEventListener('click', () => {
      ui.flashIndex = (ui.flashIndex + 1) % items.length;
      ui.flashFlipped = false;
      renderFlashcards(root);
    });
    const shuf = root.querySelector('#fcShuffle');
    if (shuf) shuf.addEventListener('click', () => {
      ui.flashItems = shuffle(ui.flashItems);
      ui.flashIndex = 0;
      ui.flashFlipped = false;
      renderFlashcards(root);
    });
    const opn = root.querySelector('#fcOpen');
    if (opn && cur && cur.qid) opn.addEventListener('click', () => openQuestion(cur.qid, 'theory'));
  }

  /* ---------- 5. ОШИБКИ ---------- */
  function renderErrors(root) {
    const errs = state.errors || [];
    if (!errs.length) {
      root.innerHTML = `<section class="card">
        <h1 class="section-title">Банк ошибок</h1>
        <p>🎉 Пока ошибок нет! Все вопросы, на которые вы ответите неверно в опросах или экзамене, будут автоматически сохраняться здесь для отработки.</p>
      </section>`;
return;
    }

    const entries = errs.map(e => ({
      qid: e.qid,
      qIndex: e.qIndex,
      code: e.refCode,
      qTitle: e.refTitle,
      key: e.key,
      item: {
        type: e.type,
        q: e.q,
        options: e.options,
        answer: e.answer,
        synonyms: e.synonyms || [],
        explain: e.explain || ''
      },
      shuffledOpts: e.type === 'mcq' && Array.isArray(e.options)
        ? shuffle(e.options.map((t, i) => ({ t, orig: i })))
        : null,
      answered: false,
      correct: false,
      chosen: null
    }));

    function drawErrors() {
      root.innerHTML = `
        <section class="card">
          <div class="quiz-head">
            <div>
              <h1 style="margin:0;font-size:20px">Банк ошибок (${entries.length})</h1>
              <div class="stat-sub">Ответьте правильно, чтобы автоматически удалить вопрос из списка ошибок.</div>
            </div>
            <div class="btn-row">
              <button type="button" id="btnClearErrors" class="btn btn-sm btn-danger">Очистить всё</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;margin-top:14px">
            ${entries.map((entry, idx) => `
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:8px">
                  <span class="stat-sub">${esc(entry.code)} · ${esc(entry.qTitle)}</span>
                  <button type="button" class="link-btn" data-err-open="${esc(entry.qid)}">Открыть билет →</button>
                </div>
                ${renderQuizItemHtml(entry, idx, true)}
              </div>
            `).join('')}
          </div>
        </section>
      `;

      root.querySelector('#btnClearErrors').addEventListener('click', () => {
        if (!confirm('Очистить весь банк ошибок?')) return;
        state.errors = [];
        saveState();
        updateErrorsBadge();
        renderErrors(root);
        showToast('Банк ошибок очищен');
      });

      root.querySelectorAll('[data-err-open]').forEach(btn => {
        btn.addEventListener('click', () => openQuestion(btn.dataset.errOpen, 'theory'));
      });

      bindQuizEvents(root, entries, (entry, isOk) => {
        if (isOk) {
          removeError(entry.qid, entry.qIndex);
          showToast('Верно! Вопрос убран из «Ошибок»');
        }
        drawErrors();
      });
    }

    drawErrors();
  }

  /* ---------- 6. НЕ ПЕРЕПУТАЙ ---------- */
  function renderConfusions(root) {
    const qStr = normText(ui.confusionSearch);
    const rows = window.CONFUSIONS.filter(c => {
      if (!qStr) return true;
      return normText(`${c.a} ${c.b} ${c.diff}`).includes(qStr);
    });

    root.innerHTML = `
      <section class="card">
        <div class="quiz-head">
          <div>
            <h1 style="margin:0;font-size:20px">Не перепутай (${rows.length} / ${window.CONFUSIONS.length})</h1>
            <div class="stat-sub">Сводная таблица смежных понятий курса для быстрой самопроверки перед устным ответом.</div>
          </div>
        </div>
        <div style="margin:12px 0">
          <input type="search" id="confSearch" class="input" value="${esc(ui.confusionSearch)}" placeholder="Фильтр по терминам (например: DPC, Mutex, MDL, SSDT)…" aria-label="Поиск по таблице Не перепутай">
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:22%">Понятие А</th>
                <th style="width:22%">Понятие Б</th>
                <th>Главное различие</th>
              </tr>
            </thead>
            <tbody>
              ${rows.length ? rows.map(r => `
                <tr>
                  <td><strong>${esc(r.a)}</strong></td>
                  <td><strong>${esc(r.b)}</strong></td>
                  <td>${esc(r.diff)}</td>
                </tr>
              `).join('') : `<tr><td colspan="3" style="text-align:center;color:var(--text-muted)">Ничего не найдено</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    `;

    const inp = root.querySelector('#confSearch');
    if (inp) {
      inp.addEventListener('input', () => {
        ui.confusionSearch = inp.value;
        const pos = inp.selectionStart;
        renderConfusions(root);
        const inp2 = root.querySelector('#confSearch');
        if (inp2) {
          inp2.focus();
          try { inp2.setSelectionRange(pos, pos); } catch (e) {}
        }
      });
    }
  }

  /* ---------- 7. СТРАНИЦА ВОПРОСА (5 ВКЛАДОК) ---------- */
  const quizTabCache = {};
  const practiceCache = {};

  function getAdjacentQuestions(id) {
    const all = getQuestions();
    const idx = all.findIndex(q => q.id === id);
    return {
      prev: idx > 0 ? all[idx - 1] : null,
      next: idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null
    };
  }

  function renderQuestion(root) {
    const q = getQuestionById(ui.currentId);
    if (!q) {
      root.innerHTML = `<div class="card"><p>Вопрос не найден. Выберите вопрос в боковой панели.</p></div>`;
      return;
    }

    const mod = getModuleById(q.module);
    const isDone = !!state.mastered[q.id];
    const st = state.quizStats[q.id];
    const adj = getAdjacentQuestions(q.id);

    let relHtml = '';
    if (q.group === 'main' && Array.isArray(q.covers) && q.covers.length) {
      relHtml = `<div class="q-covers"><span>Покрывает билеты экзамена:</span>` +
        q.covers.map(num => `<button type="button" class="btn btn-sm" data-rel-q="q${num}">№ ${num}</button>`).join('') +
        `</div>`;
    } else if (q.group === 'exam' && q.coveredBy) {
      const mQ = getQuestionById(q.coveredBy);
      if (mQ) {
        relHtml = `<div class="q-covers"><span>Входит в главный вопрос:</span>` +
          `<button type="button" class="btn btn-sm" data-rel-q="${esc(mQ.id)}">${esc(mQ.code)} — открыть</button></div>`;
      }
    }

    const tabDefs = [
      { id: 'theory', label: '📖 Теория' },
      { id: 'diagrams', label: `🖼 Схемы (${(q.diagrams && q.diagrams.length) || 0})` },
      { id: 'practice', label: `🛠 Практика${state.practiceDone[q.id] ? ' ✓' : ''}` },
      { id: 'quiz', label: `❓ Опрос (${(q.quiz && q.quiz.length) || 0})` },
      { id: 'oral', label: '🎙 Устный ответ' }
    ];

    root.innerHTML = `
      <section class="card q-header">
        <div class="q-header-top">
          <div class="btn-row">
            <span class="badge ${q.group === 'main' ? 'badge-accent' : 'badge-primary'}">${esc(q.group === 'main' ? 'Главный вопрос · ' + q.code : 'Билет ' + q.code)}</span>
            <span class="badge">${esc(mod.title)}</span>
            ${q.slides ? `<span class="badge">Слайды: ${esc(q.slides)}</span>` : ''}
            ${st && typeof st.best === 'number' ? `<span class="badge ${st.best >= 80 ? 'badge-ok' : 'badge-warn'}">Лучший тест: ${st.best}%</span>` : ''}
          </div>
          <button type="button" id="btnToggleMaster" class="btn btn-sm ${isDone ? 'btn-ok' : ''}">
            ${isDone ? '✓ Освоен' : '○ Отметить освоенным'}
          </button>
        </div>
        <h1>${esc(q.title)}</h1>
        ${relHtml}
      </section>

      <div class="tabs" role="tablist" aria-label="Разделы вопроса">
        ${tabDefs.map(t => `<button type="button" role="tab" aria-selected="${ui.tab === t.id}" class="tab-btn ${ui.tab === t.id ? 'active' : ''}" data-tab="${t.id}">${esc(t.label)}</button>`).join('')}
      </div>

      <section id="tabPane" class="card"></section>

      <nav class="q-nav-footer" aria-label="Переход между вопросами">
        <div>
          ${adj.prev ? `<button type="button" id="btnPrevQ" class="btn">← ${esc(adj.prev.code)}</button>` : ''}
        </div>
        <button type="button" id="btnToCheats" class="btn btn-sm">⚡ Открыть шпаргалку</button>
        <div>
          ${adj.next ? `<button type="button" id="btnNextQ" class="btn btn-primary">${esc(adj.next.code)} →</button>` : ''}
        </div>
      </nav>
    `;

    root.querySelector('#btnToggleMaster').addEventListener('click', () => {
      if (state.mastered[q.id]) delete state.mastered[q.id];
      else state.mastered[q.id] = true;
      saveState();
      renderSidebar();
      renderQuestion(root);
      showToast(state.mastered[q.id] ? 'Вопрос отмечен как освоенный' : 'Отметка освоения снята');
    });

    root.querySelectorAll('[data-rel-q]').forEach(btn => {
      btn.addEventListener('click', () => openQuestion(btn.dataset.relQ, 'theory'));
    });

    root.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        stopTimer();
        ui.tab = btn.dataset.tab;
        renderQuestion(root);
      });
    });

    if (adj.prev) root.querySelector('#btnPrevQ').addEventListener('click', () => openQuestion(adj.prev.id, 'theory'));
    if (adj.next) root.querySelector('#btnNextQ').addEventListener('click', () => openQuestion(adj.next.id, 'theory'));
    root.querySelector('#btnToCheats').addEventListener('click', () => navigate('cheats'));

    const pane = root.querySelector('#tabPane');
    if (ui.tab === 'theory') renderTheoryTab(pane, q);
    else if (ui.tab === 'diagrams') renderDiagramsTab(pane, q);
    else if (ui.tab === 'practice') renderPracticeTab(pane, q);
    else if (ui.tab === 'quiz') renderQuizTab(pane, q);
    else if (ui.tab === 'oral') renderOralTab(pane, q);
  }

  /* ---------- Вкладка 1: Теория ---------- */
  function renderTheoryTab(pane, q) {
    pane.innerHTML = `<article class="theory">${q.theory || '<p>Теория отсутствует.</p>'}</article>`;
  }

  /* ---------- Вкладка 2: Схемы ---------- */
  function renderDiagramsTab(pane, q) {
    const keys = Array.isArray(q.diagrams) ? q.diagrams : [];
    const dict = window.DIAGRAMS || {};
    if (!keys.length) {
      pane.innerHTML = `<p>Для этого вопроса схемы не прикреплены.</p>`;
      return;
    }
    pane.innerHTML = keys.map(k => {
      const d = dict[k];
      if (!d) {
        return `<div class="callout callout-note"><div class="callout-title">Схема не найдена</div>Ключ <code>${esc(k)}</code> отсутствует в <code>window.DIAGRAMS</code>.</div>`;
      }
      return `<figure class="diagram-card">
        <figcaption class="diagram-title">${esc(d.title)}</figcaption>
        <div class="diagram-svg-wrap">${d.svg}</div>
        ${d.caption ? `<div class="diagram-caption">${esc(d.caption)}</div>` : ''}
      </figure>`;
    }).join('');
  }

  /* ---------- Вкладка 3: Практика ---------- */
  function renderPracticeTab(pane, q) {
    const p = q.practice;
    if (!p) {
      pane.innerHTML = `<p>Практическое задание не задано.</p>`;
      return;
    }

    function markPracticeDone() {
      state.practiceDone[q.id] = true;
      saveState();
      renderSidebar();
    }

    if (p.type === 'classify') {
      if (!practiceCache[q.id]) {
        practiceCache[q.id] = {
          items: shuffle(p.items.map((it, i) => ({ id: i, text: it.text, group: it.group }))),
          placed: {},
          selected: null,
          checked: false
        };
      }
      const st = practiceCache[q.id];

      const draw = () => {
        const bankItems = st.items.filter(it => st.placed[it.id] == null);
        let okCnt = 0;
        if (st.checked) {
          st.items.forEach(it => { if (st.placed[it.id] === it.group) okCnt++; });
        }

        pane.innerHTML = `<div class="practice-box">
          <div class="practice-prompt">🛠 ${esc(p.prompt)}</div>
          <div class="stat-sub">Нажмите на карточку, чтобы выбрать её, затем нажмите на заголовок нужной группы (повторный клик по карточке в группе вернёт её обратно).</div>
          <div class="cls-bank">
            ${bankItems.length ? bankItems.map(it => `
              <button type="button" class="cls-chip ${st.selected === it.id ? 'selected' : ''}" data-pick="${it.id}">${esc(it.text)}</button>
            `).join('') : '<span class="stat-sub">Все карточки распределены по группам</span>'}
          </div>
          <div class="cls-groups">
            ${p.groups.map((gName, gi) => {
              const gItems = st.items.filter(it => st.placed[it.id] === gi);
              return `<div class="cls-group">
                <button type="button" class="cls-group-head" data-drop="${gi}">
                  <span>${esc(gName)}</span>
                  <span class="badge">${gItems.length}</span>
                </button>
                <div class="cls-group-items">
                  ${gItems.map(it => {
                    const cls = st.checked ? (it.group === gi ? 'ok' : 'bad') : '';
                    return `<button type="button" class="cls-chip ${cls}" data-unpick="${it.id}" title="Вернуть в список">${esc(it.text)} ↩</button>`;
                  }).join('')}
                </div>
              </div>`;
            }).join('')}
          </div>
          <div class="btn-row">
            <button type="button" id="prCheck" class="btn btn-primary">Проверить</button>
            <button type="button" id="prReset" class="btn">Сбросить</button>
          </div>
          ${st.checked ? `<div class="feedback ${okCnt === st.items.length ? 'ok' : 'bad'}">Результат: ${okCnt} из ${st.items.length}. ${esc(p.explain || '')}</div>` : ''}
        </div>`;

        pane.querySelectorAll('[data-pick]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = Number(btn.dataset.pick);
            st.selected = st.selected === id ? null : id;
            st.checked = false;
            draw();
          });
        });
        pane.querySelectorAll('[data-drop]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (st.selected == null) { showToast('Сначала выберите карточку сверху'); return; }
            st.placed[st.selected] = Number(btn.dataset.drop);
            st.selected = null;
            st.checked = false;
            draw();
          });
        });
        pane.querySelectorAll('[data-unpick]').forEach(btn => {
          btn.addEventListener('click', () => {
            delete st.placed[Number(btn.dataset.unpick)];
            st.checked = false;
            draw();
          });
        });
        pane.querySelector('#prCheck').addEventListener('click', () => {
          st.checked = true;
          const allOk = st.items.every(it => st.placed[it.id] === it.group);
          if (allOk) markPracticeDone();
          draw();
        });
        pane.querySelector('#prReset').addEventListener('click', () => {
          delete practiceCache[q.id];
          renderPracticeTab(pane, q);
        });
      };
      draw();
      return;
    }

    if (p.type === 'match') {
      if (!practiceCache[q.id]) {
        practiceCache[q.id] = {
          rights: shuffle(p.pairs.map(pr => pr.right)),
          chosen: {},
          checked: false
        };
      }
      const st = practiceCache[q.id];

      const draw = () => {
        let okCnt = 0;
        if (st.checked) {
          p.pairs.forEach((pr, i) => { if (st.chosen[i] === pr.right) okCnt++; });
        }

        pane.innerHTML = `<div class="practice-box">
          <div class="practice-prompt">🛠 ${esc(p.prompt)}</div>
          <div class="match-list">
            ${p.pairs.map((pr, i) => {
              const rowCls = st.checked ? (st.chosen[i] === pr.right ? 'ok' : 'bad') : '';
              return `<div class="match-row ${rowCls}">
                <div><strong>${esc(pr.left)}</strong></div>
                <div>
                  <select class="select" data-midx="${i}" aria-label="${esc(pr.left)}">
                    <option value="">— Выберите соответствие —</option>
                    ${st.rights.map(r => `<option value="${esc(r)}" ${st.chosen[i] === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
                  </select>
                </div>
              </div>`;
            }).join('')}
          </div>
          <div class="btn-row">
            <button type="button" id="prCheck" class="btn btn-primary">Проверить</button>
            <button type="button" id="prReset" class="btn">Сбросить</button>
          </div>
          ${st.checked ? `<div class="feedback ${okCnt === p.pairs.length ? 'ok' : 'bad'}">Результат: ${okCnt} из ${p.pairs.length}. ${esc(p.explain || '')}</div>` : ''}
        </div>`;

        pane.querySelectorAll('[data-midx]').forEach(sel => {
          sel.addEventListener('change', () => {
            st.chosen[Number(sel.dataset.midx)] = sel.value;
            st.checked = false;
          });
        });
        pane.querySelector('#prCheck').addEventListener('click', () => {
          st.checked = true;
          const allOk = p.pairs.every((pr, i) => st.chosen[i] === pr.right);
          if (allOk) markPracticeDone();
          draw();
        });
        pane.querySelector('#prReset').addEventListener('click', () => {
          delete practiceCache[q.id];
          renderPracticeTab(pane, q);
        });
      };
      draw();
      return;
    }

    if (p.type === 'order') {
      if (!practiceCache[q.id]) {
        let shuffled = shuffle(p.steps.map((t, i) => ({ orig: i, text: t })));
        if (shuffled.length > 1 && shuffled.every((x, i) => x.orig === i)) {
          shuffled = shuffled.reverse();
        }
        practiceCache[q.id] = { list: shuffled, checked: false };
      }
      const st = practiceCache[q.id];

      const draw = () => {
        let okCnt = 0;
        if (st.checked) {
          st.list.forEach((it, i) => { if (it.orig === i) okCnt++; });
        }

        pane.innerHTML = `<div class="practice-box">
          <div class="practice-prompt">🛠 ${esc(p.prompt)}</div>
          <div class="stat-sub">Выстройте шаги в правильном порядке кнопками ↑ и ↓.</div>
          <div class="order-list">
            ${st.list.map((it, i) => {
              const cls = st.checked ? (it.orig === i ? 'ok' : 'bad') : '';
              return `<div class="order-item ${cls}">
                <span class="order-num">${i + 1}</span>
                <span class="order-text">${esc(it.text)}</span>
                <span class="order-btns">
                  <button type="button" class="btn btn-sm" data-up="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Вверх">↑</button>
                  <button type="button" class="btn btn-sm" data-dn="${i}" ${i === st.list.length - 1 ? 'disabled' : ''} aria-label="Вниз">↓</button>
                </span>
              </div>`;
            }).join('')}
          </div>
          <div class="btn-row">
            <button type="button" id="prCheck" class="btn btn-primary">Проверить порядок</button>
            <button type="button" id="prReset" class="btn">Перемешать заново</button>
          </div>
          ${st.checked ? `<div class="feedback ${okCnt === st.list.length ? 'ok' : 'bad'}">На своих местах: ${okCnt} из ${st.list.length}. ${esc(p.explain || '')}</div>` : ''}
        </div>`;

        pane.querySelectorAll('[data-up]').forEach(btn => {
          btn.addEventListener('click', () => {
            const i = Number(btn.dataset.up);
            if (i <= 0) return;
            const tmp = st.list[i - 1];
            st.list[i - 1] = st.list[i];
            st.list[i] = tmp;
            st.checked = false;
            draw();
          });
        });
        pane.querySelectorAll('[data-dn]').forEach(btn => {
          btn.addEventListener('click', () => {
            const i = Number(btn.dataset.dn);
            if (i >= st.list.length - 1) return;
            const tmp = st.list[i + 1];
            st.list[i + 1] = st.list[i];
            st.list[i] = tmp;
            st.checked = false;
            draw();
          });
        });
        pane.querySelector('#prCheck').addEventListener('click', () => {
          st.checked = true;
          const allOk = st.list.every((it, i) => it.orig === i);
          if (allOk) markPracticeDone();
          draw();
        });
        pane.querySelector('#prReset').addEventListener('click', () => {
          delete practiceCache[q.id];
          renderPracticeTab(pane, q);
        });
      };
      draw();
      return;
    }

    if (p.type === 'case') {
      const draftKey = `case_${q.id}`;
      pane.innerHTML = `<div class="practice-box">
        <div class="practice-prompt">🛠 Практический кейс</div>
        <div class="callout callout-example" style="margin:0">${esc(p.scenario)}</div>
        <textarea id="caseDraft" class="textarea" style="min-height:110px" placeholder="Запишите ваш разбор и решение…">${esc(state.drafts[draftKey] || '')}</textarea>
        <div class="btn-row">
          <button type="button" id="btnCaseHint" class="btn btn-sm">💡 Показать подсказку</button>
          <button type="button" id="btnCaseSol" class="btn btn-primary btn-sm">Показать эталонный разбор</button>
          <button type="button" id="btnCaseDone" class="btn btn-sm ${state.practiceDone[q.id] ? 'btn-ok' : ''}">${state.practiceDone[q.id] ? '✓ Разобрано' : 'Отметить выполненным'}</button>
        </div>
        <div id="caseHintBox" class="case-hint hidden"><strong>Подсказка:</strong> ${esc(p.hint || '')}</div>
        <div id="caseSolBox" class="case-answer hidden"><strong>Эталонный разбор:</strong><div style="margin-top:6px">${p.solution || ''}</div></div>
      </div>`;

      pane.querySelector('#caseDraft').addEventListener('input', e => {
        state.drafts[draftKey] = e.target.value;
        saveState();
      });
      pane.querySelector('#btnCaseHint').addEventListener('click', () => {
        pane.querySelector('#caseHintBox').classList.toggle('hidden');
      });
      pane.querySelector('#btnCaseSol').addEventListener('click', () => {
        pane.querySelector('#caseSolBox').classList.toggle('hidden');
      });
      pane.querySelector('#btnCaseDone').addEventListener('click', () => {
        markPracticeDone();
        renderPracticeTab(pane, q);
        showToast('Кейс отмечен выполненным');
      });
    }
  }

  /* ---------- Вкладка 4: Опрос ---------- */
  function renderQuizTab(pane, q) {
    const rawQuiz = Array.isArray(q.quiz) ? q.quiz : [];
    if (!rawQuiz.length) {
      pane.innerHTML = `<p>Тестовые вопросы для этого билета отсутствуют.</p>`;
      return;
    }
    if (!quizTabCache[q.id]) {
      quizTabCache[q.id] = rawQuiz.map((item, idx) => ({
        qid: q.id,
        qIndex: idx,
        code: q.code,
        item,
        shuffledOpts: item.type === 'mcq' ? shuffle(item.options.map((t, i) => ({ t, orig: i }))) : null,
        answered: false,
        correct: false,
        chosen: null
      }));
    }
    const list = quizTabCache[q.id];

    const draw = () => {
      const answeredCnt = list.filter(e => e.answered).length;
      const okCnt = list.filter(e => e.answered && e.correct).length;
      const pct = answeredCnt ? Math.round((okCnt / answeredCnt) * 100) : 0;

      pane.innerHTML = `
        <div class="quiz-head">
          <div>
            <strong>Опрос по билету (${answeredCnt} / ${list.length})</strong>
            <div class="stat-sub">Правильных: ${okCnt} · Текущий результат: ${pct}%</div>
          </div>
          <div class="btn-row">
            <button type="button" id="qRestart" class="btn btn-sm">↻ Пройти заново</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;margin-top:12px">
          ${list.map((entry, idx) => renderQuizItemHtml(entry, idx, false)).join('')}
        </div>
        ${answeredCnt === list.length ? `<div class="feedback ${pct >= 80 ? 'ok' : pct >= 50 ? 'info' : 'bad'}" style="margin-top:14px">Тест завершён! Итог: ${okCnt} из ${list.length} (${pct}%). Результат сохранён.</div>` : ''}
      `;

      pane.querySelector('#qRestart').addEventListener('click', () => {
        delete quizTabCache[q.id];
        renderQuizTab(pane, q);
      });

      bindQuizEvents(pane, list, (entry, isOk) => {
        if (isOk) removeError(q.id, entry.qIndex);
        else addError(q.id, entry.qIndex, entry.item);

        const doneNow = list.filter(e => e.answered).length;
        if (doneNow === list.length) {
          const score = Math.round((list.filter(e => e.correct).length / list.length) * 100);
          const prev = state.quizStats[q.id] || { best: 0, attempts: 0 };
          state.quizStats[q.id] = {
            best: Math.max(prev.best || 0, score),
            last: score,
            attempts: (prev.attempts || 0) + 1
          };
          saveState();
          renderSidebar();
        }
        draw();
      });
    };
    draw();
  }

  /* ---------- Вкладка 5: Устный ответ ---------- */
  function renderOralTab(pane, q) {
    stopTimer();
    ui.timerSec = ui.timerPreset;
    const savedDraft = state.drafts[q.id] || '';
    const savedChecks = state.checks[q.id] || {};
    const mandatory = Array.isArray(q.oral) ? q.oral : [];

    pane.innerHTML = `
      <div class="practice-box">
        <div class="timer-bar">
          <div>
            <div class="stat-label">Таймер устного ответа</div>
            <div id="oralClock" class="timer-clock">${formatClock(ui.timerSec)}</div>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-sm ${ui.timerPreset === 180 ? 'active' : ''}" data-preset="180">3 мин</button>
            <button type="button" class="btn btn-sm ${ui.timerPreset === 300 ? 'active' : ''}" data-preset="300">5 мин</button>
            <button type="button" id="tmStart" class="btn btn-primary btn-sm">▶ Старт</button>
            <button type="button" id="tmReset" class="btn btn-sm">↻ Сброс</button>
          </div>
        </div>

        <div class="check-grid">
          <div>
            <h3 style="margin:0 0 8px">Обязательные пункты билета</h3>
            <ul class="check-list">
              ${mandatory.map((p, i) => {
                const k = `m_${i}`;
                return `<li><label><input type="checkbox" data-chk="${k}" ${savedChecks[k] ? 'checked' : ''}><span>${esc(p)}</span></label></li>`;
              }).join('')}
            </ul>
          </div>
          <div>
            <h3 style="margin:0 0 8px">Универсальный план (6 шагов)</h3>
            <ul class="check-list">
              ${UNIVERSAL_ORAL_STEPS.map((p, i) => {
                const k = `u_${i}`;
                return `<li><label><input type="checkbox" data-chk="${k}" ${savedChecks[k] ? 'checked' : ''}><span><strong>${i + 1}.</strong> ${esc(p)}</span></label></li>`;
              }).join('')}
            </ul>
          </div>
        </div>

        <div>
          <label for="oralDraft" style="display:block;font-weight:700;margin-bottom:6px">Черновик устного ответа (автосохранение)</label>
          <textarea id="oralDraft" class="textarea" placeholder="Проговорите ответ вслух или набросайте тезисы сюда…">${esc(savedDraft)}</textarea>
        </div>

        <div class="btn-row">
          <button type="button" id="btnCopyPrompt" class="btn btn-primary">📋 Скопировать для проверки в чате</button>
          <button type="button" id="btnClearChecks" class="btn btn-sm">Снять галочки</button>
        </div>
      </div>
    `;

    const clockEl = pane.querySelector('#oralClock');
    const startBtn = pane.querySelector('#tmStart');

    function syncClock() {
      if (!clockEl) return;
      clockEl.textContent = formatClock(ui.timerSec);
      clockEl.classList.toggle('low', ui.timerSec <= 30 && ui.timerSec > 0);
    }

    pane.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopTimer();
        ui.timerPreset = Number(btn.dataset.preset);
        ui.timerSec = ui.timerPreset;
        pane.querySelectorAll('[data-preset]').forEach(b => b.classList.toggle('active', b === btn));
        startBtn.textContent = '▶ Старт';
        syncClock();
      });
    });

    startBtn.addEventListener('click', () => {
      if (ui.timerRunning) {
        stopTimer();
        startBtn.textContent = '▶ Продолжить';
      } else {
        if (ui.timerSec <= 0) ui.timerSec = ui.timerPreset;
        ui.timerRunning = true;
        startBtn.textContent = '⏸ Пауза';
        ui.timerInterval = setInterval(() => {
          ui.timerSec--;
          syncClock();
          if (ui.timerSec <= 0) {
            stopTimer();
            startBtn.textContent = '▶ Старт';
            showToast('⏰ Время устного ответа вышло!');
          }
        }, 1000);
      }
    });

    pane.querySelector('#tmReset').addEventListener('click', () => {
      stopTimer();
      ui.timerSec = ui.timerPreset;
      startBtn.textContent = '▶ Старт';
      syncClock();
    });

    pane.querySelectorAll('[data-chk]').forEach(cb => {
      cb.addEventListener('change', () => {
        state.checks[q.id] = state.checks[q.id] || {};
        state.checks[q.id][cb.dataset.chk] = cb.checked;
        saveState();
      });
    });

    pane.querySelector('#btnClearChecks').addEventListener('click', () => {
      state.checks[q.id] = {};
      saveState();
      pane.querySelectorAll('[data-chk]').forEach(cb => { cb.checked = false; });
    });

    pane.querySelector('#oralDraft').addEventListener('input', e => {
      state.drafts[q.id] = e.target.value;
      saveState();
    });

    pane.querySelector('#btnCopyPrompt').addEventListener('click', () => {
      const draft = (state.drafts[q.id] || '').trim();
      const label = q.group === 'main' ? `Главный вопрос ${q.code}` : `Экзаменационный вопрос №${q.code}`;
      const prompt = [
        'Проверь мой устный ответ по предмету «Системное программирование (ОС Windows)» как строгий преподаватель на экзамене.',
        `${label}: ${q.title}`,
        '',
        'Оцени по пунктам: точность терминов, полноту, наличие важных деталей (функций/структур/уровней IRQL), логические ошибки и что добавить до оценки «5».',
        '',
        'Мой ответ:',
        draft || '(черновик пока пуст — сначала впишите тезисы или ответ)'
      ].join('\n');

      const fallbackCopy = () => {
        const ta = document.createElement('textarea');
        ta.value = prompt;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast('Промт скопирован в буфер обмена');
        } catch (e) {
          showToast('Не удалось скопировать автоматически');
        }
        document.body.removeChild(ta);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(prompt).then(
          () => showToast('Промт скопирован в буфер обмена'),
          fallbackCopy
        );
      } else {
        fallbackCopy();
      }
    });
  }

  /* ---------- Инициализация ---------- */
  function init() {
    applyTheme();
    updateErrorsBadge();

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.view === 'exam') ui.examSession = null;
        navigate(btn.dataset.view);
      });
    });

    const brandBtn = document.getElementById('brandBtn');
    if (brandBtn) brandBtn.addEventListener('click', () => navigate('overview'));

    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        saveState();
        applyTheme();
      });
    }

    const sbToggle = document.getElementById('sidebarToggle');
    const sbClose = document.getElementById('sidebarClose');
    const sbBackdrop = document.getElementById('sidebarBackdrop');
    if (sbToggle) sbToggle.addEventListener('click', openMobileSidebar);
    if (sbClose) sbClose.addEventListener('click', closeMobileSidebar);
    if (sbBackdrop) sbBackdrop.addEventListener('click', closeMobileSidebar);

    const searchEl = document.getElementById('sidebarSearch');
    if (searchEl) {
      searchEl.addEventListener('input', () => {
        ui.search = searchEl.value;
        renderSidebar();
      });
    }

    document.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.scope = btn.dataset.scope;
        document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
        renderSidebar();
      });
    });

    document.querySelectorAll('[data-sort]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.sort = btn.dataset.sort;
        document.querySelectorAll('[data-sort]').forEach(b => b.classList.toggle('active', b === btn));
        renderSidebar();
      });
    });

    document.querySelectorAll('[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.filter = btn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b === btn));
        renderSidebar();
      });
    });

    navigate('overview');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();