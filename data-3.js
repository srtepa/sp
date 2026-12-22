/* ==========================================================================
   Экзаменационные вопросы 21–30 (модули m4, m5, m6)
   Источник: слайды К. А. Суркова и В. А. Савёнка (185 слайдов).
   ========================================================================== */
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
  {
    id: 'q21',
    group: 'exam',
    module: 'm4',
    num: 21,
    code: '21',
    coveredBy: 'main3',
    slides: '66, 70–71',
    title: 'Средства распараллеливания вычислений в ОС Windows. Понятия процесса и потока. Создание и завершение потока. Приостановка и возобновление потока. Контекст потока.',
    diagrams: ['proc_thread'],
    theory: `
      <h2>1. Создание и завершение потока (слайд 70)</h2>
      <p><strong>Поток (thread)</strong> — выполняемая подпрограмма внутри процесса, разделяющая с другими потоками общие ресурсы и адресное пространство процесса (собственный только стек и контекст).</p>
      <ul>
        <li><code>HANDLE CreateThread(SECURITY_ATTRIBUTES* lpThreadAttributes, SIZE_T dwStackSize, THREAD_START_ROUTINE* lpStartAddress, void* lpParameter, DWORD dwCreationFlags, DWORD* lpThreadId)</code>.</li>
        <li>Функция потока: <code>DWORD WINAPI ThreadProc(void* lpParameter);</code></li>
        <li>Флаг <code>dwCreationFlags: CREATE_SUSPENDED</code> — создать поток сразу приостановленным.</li>
        <li><code>CreateRemoteThread(hProcess, …)</code> — поток в другом процессе; <code>CreateRemoteThreadEx</code> добавляет <code>PROC_THREAD_ATTRIBUTE_LIST* lpAttributeList</code> (можно задать процессор запуска).</li>
        <li>Завершение: <code>void ExitThread(DWORD dwExitCode)</code> (упорядоченное) и <code>bool TerminateThread(HANDLE hThread, DWORD dwExitCode)</code> (аварийное, не вызывает <code>DllMain</code>!).</li>
      </ul>

      <h2>2. Приостановка, возобновление и контекст _CONTEXT (слайд 71)</h2>
      <p><code>DWORD SuspendThread(HANDLE hThread)</code> и <code>DWORD ResumeThread(HANDLE hThread)</code> — <strong>на слайде 71 прямо помечены «(не применять)»</strong>: приостановленный поток может удерживать критическую секцию или блокировку кучи, вызывая deadlock.</p>
      <p><strong>Контекст потока (<code>struct _CONTEXT</code>, x86)</strong> сохраняет состояние процессора при переключении потоков:</p>
      <pre><code>struct _CONTEXT { // специфична для процессора x86
  DWORD ContextFlags;
  DWORD Dr0, Dr1, Dr2, Dr3, Dr6, Dr7;            // отладочные регистры
  FLOATING_SAVE_AREA FloatSave;                  // состояние FPU
  DWORD SegGs, SegFs, SegEs, SegDs;              // сегментные регистры
  DWORD Edi, Esi, Ebx, Edx, Ecx, Eax, Ebp;       // регистры общего назначения
  DWORD Eip, SegCs, EFlags;                      // команда, код, флаги
  DWORD Esp, SegSs;                              // вершина стека, стек
  BYTE ExtendedRegisters[MAXIMUM_SUPPORTED_EXTENSION];
};</code></pre>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите регистры и поля struct _CONTEXT (x86) по группам:',
      groups: ['Управление потоком и стеком', 'Отладочные и FPU', 'Общего назначения (GPR)'],
      items: [
        { text: 'Eip (указатель команд)', group: 0 },
        { text: 'Esp (вершина стека)', group: 0 },
        { text: 'EFlags', group: 0 },
        { text: 'Dr0–Dr3, Dr6–Dr7', group: 1 },
        { text: 'FloatSave', group: 1 },
        { text: 'Eax, Ebx, Ecx, Edx, Esi, Edi, Ebp', group: 2 }
      ],
      explain: 'Структура _CONTEXT полностью приведена на слайде 71.'
    },
    quiz: [
      { type: 'mcq', q: 'Какой флаг dwCreationFlags передают в CreateThread, чтобы поток не стартовал сразу?', options: ['CREATE_SUSPENDED', 'CS_OWNDC', 'HANDLE_FLAG_INHERIT', 'GM_ADVANCED'], answer: 0, explain: 'Слайд 70.' },
      { type: 'tf', q: 'Слайд 71 рекомендует SuspendThread и ResumeThread как основной способ синхронизации потоков.', answer: false, explain: 'На слайде 71 написано: «Приостановка и возобновление потока (не применять)».' },
      { type: 'mcq', q: 'Какую возможность добавляет CreateRemoteThreadEx по сравнению с CreateRemoteThread?', options: ['Выбор процессора для запуска через PROC_THREAD_ATTRIBUTE_LIST', 'Отмену вызова ExitThread', 'Работу без описателя процесса', 'Запуск кода в kernel mode'], answer: 0, explain: 'Слайд 70.' },
      { type: 'input', q: 'Как называется структура ядра/ОС (с подчёркиванием), хранящая состояние регистров потока x86?', answer: '_CONTEXT', synonyms: ['context', 'struct _context'], explain: 'Слайд 71.' },
      { type: 'tf', q: 'TerminateThread() гарантированно вызывает DllMain с кодом DLL_THREAD_DETACH.', answer: false, explain: 'Аварийное завершение TerminateThread не вызывает DllMain (слайд 52).' },
      { type: 'mcq', q: 'Зачем в структуре _CONTEXT присутствуют поля Dr0, Dr1, Dr2, Dr3, Dr6, Dr7?', options: ['Это аппаратные отладочные регистры x86', 'Это коды ошибок Win32', 'Это приоритеты IRQL', 'Это дескрипторы файлов'], answer: 0, explain: 'Отладочные регистры поддерживают контрольные точки на чтение/запись/I-O.' }
    ],
    oral: [
      'CreateThread (параметры, ThreadProc, CREATE_SUSPENDED)',
      'CreateRemoteThread и CreateRemoteThreadEx (lpAttributeList)',
      'ExitThread vs TerminateThread',
      'Почему SuspendThread/ResumeThread нельзя применять',
      'Состав структуры _CONTEXT (x86)'
    ]
  },

  {
    id: 'q22',
    group: 'exam',
    module: 'm4',
    num: 22,
    code: '22',
    slides: '72 (+ справочное дополнение)',
    title: 'Понятие пула потоков. Архитектура пула потоков. Операции с потоками при работе с пулом потоков.',
    diagrams: ['thread_pool'],
    theory: `
      <h2>1. Зачем нужен пул потоков (слайд 72)</h2>
      <p><strong>Пул потоков (thread pool)</strong> — заранее управляемый набор рабочих потоков процесса, многократно исполняющих короткие задачи. Причины появления (слайд 72):</p>
      <ol>
        <li>Старт нового потока занимает много времени (и памяти на стек).</li>
        <li>Количество процессоров ограничено — лишние потоки лишь тратят время на переключение контекстов.</li>
      </ol>

      <h2>2. Архитектура пула потоков (слайд 72)</h2>
      <ul>
        <li><strong>Рабочие потоки (worker threads)</strong> — вызывают переданные callback-функции.</li>
        <li><strong>Ожидающие потоки</strong> — ждут на объектах ожидания (<em>wait handles</em>).</li>
        <li><strong>Очередь рабочих задач (work queue)</strong> — хранит поступившие задания.</li>
        <li><strong>Стандартный пул потоков</strong> выделяется на каждый процесс.</li>
        <li><strong>Менеджер рабочих потоков (worker factory)</strong> — регулирует число и распределение потоков.</li>
        <li><strong>Стандартный размер пула</strong>, указанный на слайде 72, — <strong>500 рабочих потоков</strong> (ориентир рассматриваемой модели Windows).</li>
      </ul>

      <h2>3. Операции с пулом потоков</h2>
      <div class="callout callout-note"><div class="callout-title">📌 Пометка по источнику</div>Слайд 72 содержит только 3 ссылки MSDN (<em>Thread Pooling</em>, <em>Thread Pools / Thread Pool API</em>, <em>Pooled Threads</em>) без прототипов функций. <strong>Справочно:</strong> классический API — <code>QueueUserWorkItem()</code>, <code>RegisterWaitForSingleObject()</code>; новый Thread Pool API (с Vista) — <code>CreateThreadpool()</code>, <code>CreateThreadpoolWork()</code>, <code>SubmitThreadpoolWork()</code>, <code>WaitForThreadpoolWorkCallbacks()</code>, <code>CloseThreadpoolWork()</code>, <code>SetThreadpoolThreadMinimum/Maximum()</code>.</div>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте компонент архитектуры пула потоков (слайд 72) с его ролью:',
      pairs: [
        { left: 'Worker threads', right: 'Рабочие потоки, вызывающие callback-функции задач' },
        { left: 'Ожидающие потоки', right: 'Ждут сигнализации объектов ожидания (wait handles)' },
        { left: 'Work queue', right: 'Очередь поставленных на выполнение задач' },
        { left: 'Worker factory', right: 'Менеджер рабочих потоков, регулирующий пул' },
        { left: '500 потоков', right: 'Стандартный предел рабочих потоков на слайде 72' }
      ],
      explain: 'Все 5 элементов архитектуры указаны на слайде 72.'
    },
    quiz: [
      { type: 'mcq', q: 'Какие две причины необходимости пула потоков названы на слайде 72?', options: ['Долгий старт потока и ограниченное число процессоров', 'Запрет DllMain и размер кучи', 'Отсутствие VirtualAlloc и IRQL', 'Ограничение IDT в 256 записей'], answer: 0, explain: 'Слайд 72: «Старт нового потока занимает много времени. Количество процессоров ограничено».' },
      { type: 'input', q: 'Какой стандартный размер пула рабочих потоков указан на слайде 72 (число)?', answer: '500', synonyms: ['500 потоков'], explain: 'В современных выпусках размер динамически управляется ОС, но на слайде 72 указано 500.' },
      { type: 'mcq', q: 'Как называется менеджер рабочих потоков в терминологии слайда 72?', options: ['worker factory', 'Object Manager', 'I/O Manager', 'Filter Manager'], answer: 0, explain: 'Слайд 72: «Менеджер рабочих потоков (worker factory)».' },
      { type: 'tf', q: 'Стандартный пул потоков один на весь компьютер для всех процессов сразу.', answer: false, explain: 'Слайд 72: «Стандартный пул потоков на каждый процесс».' },
      { type: 'mcq', q: 'Какая функция относится к новому Thread Pool API (справочно)?', options: ['CreateThreadpoolWork / SubmitThreadpoolWork', 'CreateWindow', 'IoAllocateIrp', 'SetMapMode'], answer: 0, explain: 'Старый API — QueueUserWorkItem; новый — семейство *ThreadpoolWork.' },
      { type: 'tf', q: 'В пуле потоков существуют отдельные ожидающие потоки, ждущие на объектах ожидания (wait handles).', answer: true, explain: 'Слайд 72.' }
    ],
    oral: [
      '2 причины использования пула потоков',
      'Архитектура: worker threads, ожидающие потоки (wait handles), work queue, worker factory, пул на процесс, ориентир 500',
      'Оговорка: на слайде 72 только ссылки на MSDN; кратко назвать QueueUserWorkItem и CreateThreadpoolWork/SubmitThreadpoolWork'
    ]
  },

  {
    id: 'q23',
    group: 'exam',
    module: 'm4',
    num: 23,
    code: '23',
    slides: '73–76',
    title: 'Распределение процессорного времени между потоками ОС Windows. Механизм приоритетов. Класс приоритета процесса. Относительный уровень приоритета потока. Базовый и динамический приоритеты потока. Операции с приоритетами.',
    diagrams: ['priorities'],
    theory: `
      <h2>1. Механизм приоритетов (0..31) (слайд 73)</h2>
      <p>Активным потокам назначаются уровни приоритета от <strong>0 (низший)</strong> до <strong>31 (высший)</strong>. <strong>Уровень 0</strong> зарезервирован за особым потоком обнуления неиспользуемых страниц памяти — никакой другой поток его иметь не может. Для каждого уровня ведётся своя очередь. Появление более приоритетного потока <em>немедленно</em> приостанавливает текущий (не дожидаясь конца кванта времени); потоки с равным приоритетом равноправны.</p>
      <p>Приоритет назначается в 2 этапа: 1) <strong>класс приоритета процесса</strong>; 2) <strong>относительный уровень потока</strong> (результат определяется по таблице ОС).</p>

      <h2>2. Классы процесса и относительные уровни (слайд 74)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Класс приоритета процесса</th><th>Значение</th><th>Относительный уровень потока</th><th>Сдвиг / Итог</th></tr></thead>
        <tbody>
          <tr><td><code>IDLE_PRIORITY_CLASS</code></td><td>4</td><td><code>THREAD_PRIORITY_IDLE</code></td><td>1 (общий)</td></tr>
          <tr><td><code>BELOW_NORMAL_PRIORITY_CLASS</code></td><td><em>(между 4 и 8)</em></td><td><code>THREAD_PRIORITY_LOWEST</code></td><td>−2</td></tr>
          <tr><td><code>NORMAL_PRIORITY_CLASS</code></td><td>8</td><td><code>THREAD_PRIORITY_BELOW_NORMAL</code></td><td>−1</td></tr>
          <tr><td><code>ABOVE_NORMAL_PRIORITY_CLASS</code></td><td><em>(между 8 и 13)</em></td><td><code>THREAD_PRIORITY_NORMAL</code></td><td>+0</td></tr>
          <tr><td><code>HIGH_PRIORITY_CLASS</code></td><td>13</td><td><code>THREAD_PRIORITY_ABOVE_NORMAL</code></td><td>+1</td></tr>
          <tr><td><code>REALTIME_PRIORITY_CLASS</code></td><td>24</td><td><code>THREAD_PRIORITY_HIGHEST</code></td><td>+2</td></tr>
          <tr><td>—</td><td>—</td><td><code>THREAD_PRIORITY_TIME_CRITICAL</code></td><td>15 (общий)</td></tr>
        </tbody>
      </table></div>

      <h2>3. Динамический приоритет и операции (слайды 75–76)</h2>
      <p>Когда окно потока активизируется, GUI-поток получает сообщение или освобождается ожидаемый объект ядра, ОС <strong>увеличивает приоритет на +2</strong>, затем после кванта понижает на <strong>−1</strong>, и ещё через квант на <strong>−1</strong>. Динамический приоритет не может опуститься ниже базового и подняться выше <strong>15</strong>. Уровни <strong>16–31 (реального времени)</strong> не корректируются и <strong>не рекомендуются</strong>: такой поток опережает даже драйверы мыши и клавиатуры!</p>
      <p><strong>Функции (слайд 76):</strong> <code>Set/GetPriorityClass</code>, <code>Set/GetThreadPriority</code>, <code>Set/GetProcessPriorityBoost</code>, <code>Set/GetThreadPriorityBoost</code>, <code>SwitchToThread()</code> (уступить CPU другому потоку), <code>Sleep(ms)</code>, <code>SleepEx(ms, bAlertable)</code>.</p>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте константу приоритета с числом на слайде 74:',
      pairs: [
        { left: 'IDLE_PRIORITY_CLASS', right: '4' },
        { left: 'NORMAL_PRIORITY_CLASS', right: '8' },
        { left: 'HIGH_PRIORITY_CLASS', right: '13' },
        { left: 'REALTIME_PRIORITY_CLASS', right: '24' },
        { left: 'THREAD_PRIORITY_TIME_CRITICAL', right: '15 (общий результат)' }
      ],
      explain: 'Таблица значений взята прямо со слайда 74.'
    },
    quiz: [
      { type: 'mcq', q: 'Какому потоку принадлежит единственный допустимый приоритет планирования 0?', options: ['Потоку обнуления неиспользуемых страниц памяти', 'Программе Блокнот', 'Потоку WinMain', 'Драйверу мыши'], answer: 0, explain: 'Слайд 73.' },
      { type: 'input', q: 'Каким максимальным числом ограничен динамический приоритет обычных (не real-time) потоков?', answer: '15', synonyms: ['уровень 15'], explain: 'Слайд 75: приоритеты 16–31 — реального времени, динамически не корректируются.' },
      { type: 'tf', q: 'Если появляется поток с более высоким приоритетом, ОС ждёт истечения текущего кванта времени.', answer: false, explain: 'Слайд 73: текущий поток приостанавливается немедленно, не дожидаясь конца кванта.' },
      { type: 'mcq', q: 'Какой функцией поток может добровольно уступить оставшийся квант времени другому потоку?', options: ['SwitchToThread()', 'SetPriorityClass()', 'TerminateThread()', 'SleepConditionVariableCS()'], answer: 0, explain: 'Слайд 76: bool SwitchToThread(); // yield execution to another thread.' },
      { type: 'mcq', q: 'На сколько ОС повышает динамический приоритет при получении сообщения/освобождении объекта (слайд 75)?', options: ['+2, затем −1 и −1 по квантам', '+10 навсегда', '+5 на одну секунду', 'Не повышает'], answer: 0, explain: 'Повышение на 2 и плавный возврат к базовому уровню по 1 за квант.' },
      { type: 'tf', q: 'Поток с приоритетом реального времени (16–31) имеет приоритет выше драйвера клавиатуры и мыши.', answer: true, explain: 'Поэтому на слайде 75 указано не использовать их даже для критических по времени операций.' }
    ],
    oral: [
      'Шкала 0..31, нулевой поток, вытеснение без ожидания конца кванта',
      'Два этапа: класс процесса (4, 8, 13, 24) + относительный уровень (−2..+2, 1, 15)',
      'Динамический приоритет (+2 → −1 → −1), потолок 15',
      'Почему опасны приоритеты 16–31',
      'Функции: Set/GetPriorityClass, Set/GetThreadPriority, *PriorityBoost, SwitchToThread, Sleep/Ex'
    ]
  },

  {
    id: 'q24',
    group: 'exam',
    module: 'm5',
    num: 24,
    code: '24',
    coveredBy: 'main4',
    slides: '77',
    title: 'Механизмы синхронизации потоков одного и разных процессов в ОС Windows. Обзор и сравнительная характеристика механизмов синхронизации.',
    diagrams: ['sync_map'],
    theory: `
      <h2>Обзор и сравнительная таблица (слайды 77–87)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Область</th><th>Механизм</th><th>Суть / особенности</th></tr></thead>
        <tbody>
          <tr><td>1 процесс</td><td><strong>Critical Section</strong></td><td>Монопольный доступ, структура user mode, быстрая, рекурсивная</td></tr>
          <tr><td>1 процесс</td><td><strong>Condition Variable</strong></td><td>Монитор Хора: ожидание сложного условия вместе с CS / SRWLock</td></tr>
          <tr><td>1 процесс</td><td><strong>Interlocked</strong></td><td>Атомарные операции над машинным словом (без блокировок)</td></tr>
          <tr><td>1 процесс</td><td><strong>Synchronization Barrier</strong></td><td>Ожидание группы потоков в точке синхронизации</td></tr>
          <tr><td>Локальные процессы</td><td><strong>Mutex</strong></td><td>Бинарный семафор ядра, эксклюзивный доступ</td></tr>
          <tr><td>Локальные процессы</td><td><strong>Semaphore</strong></td><td>Счётчик <code>0..N</code> для учёта нескольких одинаковых ресурсов</td></tr>
          <tr><td>Локальные процессы</td><td><strong>Event</strong></td><td>Уведомление: <code>manual-reset</code> и <code>auto-reset</code></td></tr>
          <tr><td>Локальные процессы</td><td><strong>Waitable Timer</strong></td><td>Автоматический переход в signaled по времени/периоду (+ APC)</td></tr>
          <tr><td>Удалённые процессы</td><td><strong>Mailslot</strong></td><td>Почтовый ящик (IPC)</td></tr>
          <tr><td>Удалённые процессы</td><td><strong>Named / Unnamed Pipe</strong></td><td>Именованные и безымянные каналы (трубы)</td></tr>
          <tr><td>Удалённые процессы</td><td><strong>Windows Socket</strong></td><td>Сетевые сокеты</td></tr>
        </tbody>
      </table></div>
      <div class="callout callout-mnemonic"><div class="callout-title">💡 Как быстро выбрать механизм на экзамене</div>1) Короткий блок в 1 процессе → <strong>Critical Section</strong>; 2) Счётчик/флаг в 1 процессе → <strong>Interlocked</strong>; 3) Сложный предикат в 1 процессе → <strong>Condition Variable</strong>; 4) Разные процессы, 1 ресурс → <strong>Mutex</strong>; 5) N ресурсов → <strong>Semaphore</strong>; 6) Сигнал → <strong>Event</strong>; 7) Время → <strong>Waitable Timer</strong>; 8) Сеть → <strong>Mailslot/Pipe/Socket</strong>.</div>
    `,
    practice: {
      type: 'match',
      prompt: 'Подберите оптимальный механизм под задачу синхронизации:',
      pairs: [
        { left: 'Увеличить общий счётчик из 4 потоков одного процесса', right: 'InterlockedIncrement()' },
        { left: 'Защитить связный список внутри одного процесса', right: 'Critical Section' },
        { left: 'Не дать запустить вторую копию программы (2 процесса)', right: 'Именованный Mutex' },
        { left: 'Пустить не более 5 клиентов к пулу соединений', right: 'Semaphore (MaxCount = 5)' },
        { left: 'Разбудить все ожидающие потоки после загрузки файла', right: 'Manual-reset Event' }
      ],
      explain: 'Выбор минимально тяжёлого примитива, решающего задачу — главный принцип синхронизации.'
    },
    quiz: [
      { type: 'mcq', q: 'Какой из механизмов относится к синхронизации между удалёнными процессами (слайд 77)?', options: ['Mailslot', 'Critical Section', 'Mutex', 'Condition Variable'], answer: 0, explain: 'К удалённым относятся Mailslot, Named/Unnamed Pipe и Windows Socket.' },
      { type: 'tf', q: 'Critical Section быстрее Mutex, потому что работает в пределах одного процесса без постоянного перехода в ядро.', answer: true, explain: 'Переход в kernel mode требуется лишь при реальной конкуренции через LockSemaphore.' },
      { type: 'mcq', q: 'Какой механизм НЕ является объектом ядра?', options: ['Critical Section', 'Mutex', 'Semaphore', 'Waitable Timer'], answer: 0, explain: 'Critical Section — структура в адресном пространстве процесса.' },
      { type: 'input', q: 'Как называется примитив синхронизации для ожидания группы потоков в одной точке внутри процесса (слайд 77)?', answer: 'Synchronization Barrier', synonyms: ['барьер синхронизации', 'barrier'], explain: 'Четвёртый пункт первой группы на слайде 77.' },
      { type: 'mcq', q: 'Какой объект позволяет одновременно работать до N потокам разных процессов?', options: ['Semaphore', 'Mutex', 'Critical Section', 'Condition Variable'], answer: 0, explain: 'Mutex — только 1 владелец, Semaphore — от 0 до N.' },
      { type: 'tf', q: 'Между двумя процессами на одной машине можно синхронизироваться через Named Mutex или Event.', answer: true, explain: 'Все 4 объекта ядра (Mutex, Semaphore, Event, Waitable Timer) поддерживают межпроцессную работу.' }
    ],
    oral: [
      'Три группы механизмов (1 процесс / локальные процессы / удалённые)',
      'Сравнение скорости и возможностей (user mode vs kernel objects)',
      'Конкретный критерий выбора для каждого из 11 механизмов'
    ]
  },

  {
    id: 'q25',
    group: 'exam',
    module: 'm5',
    num: 25,
    code: '25',
    coveredBy: 'main4',
    slides: '78, 82',
    title: 'Синхронизация потоков в пределах одного процесса ОС Windows. Критическая секция. Операции с критической секцией. Атомарные операции.',
    diagrams: ['sync_map'],
    theory: `
      <h2>1. Критическая секция (слайд 78)</h2>
      <p><strong>Критическая секция</strong> — небольшой участок кода, требующий монопольного доступа к общим данным внутри одного процесса.</p>
      <pre><code>struct CRITICAL_SECTION {
  LONG      LockCount;      // счётчик ожидающих / захватов
  LONG      RecursionCount; // сколько раз захватил текущий поток-владелец
  HANDLE    OwningThread;   // поток, владеющий секцией
  HANDLE    LockSemaphore;  // объект ожидания ядра (при конкуренции)
  ULONG_PTR SpinCount;      // число попыток активного ожидания (SMP)
};</code></pre>
      <ul>
        <li><code>void InitializeCriticalSection(CRITICAL_SECTION*)</code> — инициализация.</li>
        <li><code>void EnterCriticalSection(CRITICAL_SECTION*)</code> — вход (при занятости ждёт).</li>
        <li><code>void LeaveCriticalSection(CRITICAL_SECTION*)</code> — выход.</li>
        <li><code>bool TryEnterCriticalSection(CRITICAL_SECTION*)</code> — неблокирующая попытка входа.</li>
        <li><code>bool InitializeCriticalSectionAndSpinCount(cs, dwSpinCount)</code> и <code>SetCriticalSectionSpinCount</code> — задают счётчик активного ожидания на многопроцессорных системах.</li>
      </ul>

      <h2>2. Атомарные операции Interlocked (слайд 82)</h2>
      <p><strong>Атомарная операция</strong> — простая операция над машинным словом, которая выполняется <em>целиком или не выполняется вообще</em>:</p>
      <ul>
        <li><code>InterlockedIncrement(LONG* Addend)</code>, <code>Decrement</code>, <code>And</code>, <code>Or</code>, <code>Xor</code>.</li>
        <li><code>InterlockedExchange(LONG* Target, LONG Value)</code>, <code>InterlockedExchangePointer</code>.</li>
        <li><code>InterlockedCompareExchange(Destination, Exchange, Comparand)</code>, <code>…Pointer</code>.</li>
        <li><code>InterlockedBitTestAndSet</code> / <code>Reset</code> / <code>Complement</code>.</li>
        <li>Варианты: <code>InterlockedXxx64</code>, <code>…NoFence</code>, <code>…Acquire</code>, <code>…Release</code> (связаны с барьерами памяти).</li>
      </ul>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте поле или функцию с назначением (слайды 78, 82):',
      pairs: [
        { left: 'RecursionCount', right: 'Число повторных входов потока-владельца' },
        { left: 'SpinCount', right: 'Число циклов активного ожидания перед засыпанием' },
        { left: 'TryEnterCriticalSection()', right: 'Пытается войти без блокировки потока' },
        { left: 'InterlockedCompareExchange()', right: 'Атомарная замена значения при совпадении с Comparand' },
        { left: 'Acquire / Release суффиксы', right: 'Задают семантику барьера памяти для атомарной операции' }
      ],
      explain: 'Все элементы взяты напрямую со слайдов 78 и 82.'
    },
    quiz: [
      { type: 'mcq', q: 'Какая функция позволяет попытаться захватить критическую секцию без ожидания?', options: ['TryEnterCriticalSection()', 'EnterCriticalSection()', 'LeaveCriticalSection()', 'SetCriticalSectionSpinCount()'], answer: 0, explain: 'Возвращает true при успехе и false, если секция уже занята другим потоком.' },
      { type: 'tf', q: 'Один и тот же поток может рекурсивно войти в одну CRITICAL_SECTION несколько раз.', answer: true, explain: 'Для этого в структуре есть поле RecursionCount (выйти нужно столько же раз!).' },
      { type: 'input', q: 'Какое поле struct CRITICAL_SECTION хранит описатель потока-владельца?', answer: 'OwningThread', synonyms: ['owning thread'], explain: 'Слайд 78.' },
      { type: 'mcq', q: 'Над каким объёмом данных работает простая атомарная операция по слайду 82?', options: ['Над машинным словом', 'Над целым файлом на диске', 'Над массивом произвольных структур', 'Над окном Windows'], answer: 0, explain: 'Слайд 82: «простая операция над машинным словом».' },
      { type: 'mcq', q: 'Зачем нужен параметр SpinCount в InitializeCriticalSectionAndSpinCount?', options: ['На SMP короткое активное ожидание дешевле перехода в ядро', 'Ограничивает число потоков в процессе', 'Увеличивает приоритет потока на +2', 'Заменяет LockSemaphore для межпроцессной работы'], answer: 0, explain: 'Активное ожидание (spin) полезно, если секция держится очень короткое время.' },
      { type: 'tf', q: 'InterlockedCompareExchange() заменяет критическую секцию для согласованного обновления сразу нескольких несвязанных полей структуры.', answer: false, explain: 'Она гарантирует атомарность только одной операции над одним словом.' }
    ],
    oral: [
      'Определение критической секции и все 5 полей struct CRITICAL_SECTION',
      'Операции: Initialize, Enter, Leave, TryEnter, Initialize*AndSpinCount, Set*SpinCount',
      'Определение атомарной операции',
      'Группы функций Interlocked (Increment/And/Or/Xor, Exchange, CompareExchange, BitTestAnd*, суффиксы 64/NoFence/Acquire/Release)'
    ]
  },

  {
    id: 'q26',
    group: 'exam',
    module: 'm5',
    num: 26,
    code: '26',
    coveredBy: 'main4',
    slides: '79–81',
    title: 'Синхронизация потоков в пределах одного процесса ОС Windows. Ожидаемое условие (монитор Хора). Операции с ожидаемым условием. Пример использования ожидаемого условия для синхронизации потоков.',
    diagrams: ['sync_map'],
    theory: `
      <h2>1. Понятие и API ожидаемого условия (слайд 79)</h2>
      <p><strong>Ожидаемое условие (Condition Variable, монитор Хора)</strong> — механизм синхронизации, позволяющий потокам дождаться выполнения сложного логического условия. Состоит из <strong>критической секции</strong> (или SRW-блокировки) и <strong>переменной условия</strong>.</p>
      <ul>
        <li><code>void InitializeConditionVariable(CONDITION_VARIABLE*)</code></li>
        <li><code>bool SleepConditionVariableCS(cv, CriticalSection, dwMilliseconds)</code> — атомарно выходит из CS и усыпляет поток; при пробуждении снова захватывает CS.</li>
        <li><code>bool SleepConditionVariableSRW(cv, SRWLock, dwMilliseconds, Flags)</code></li>
        <li><code>void WakeConditionVariable(CONDITION_VARIABLE*)</code> — будит <strong>один</strong> ожидающий поток.</li>
        <li><code>void WakeAllConditionVariable(CONDITION_VARIABLE*)</code> — будит <strong>все</strong> ожидающие потоки.</li>
      </ul>

      <h2>2. Типовой пример (слайды 80–81)</h2>
      <pre><code>// Поток-потребитель (ждёт условия, слайд 80):
EnterCriticalSection(&amp;criticalSection);
try {
  while (DataDoesNotSatisfyCondition()) // обязательно while, а НЕ if!
    SleepConditionVariableCS(&amp;conditionVariable, &amp;criticalSection, INFINITE);
  // работа с готовыми данными под защитой criticalSection
} catch (...) { LeaveCriticalSection(&amp;criticalSection); throw; }
LeaveCriticalSection(&amp;criticalSection);

// Поток-производитель (меняет данные и будит, слайд 81):
EnterCriticalSection(&amp;criticalSection);
try {
  ChangeData();
  WakeAllConditionVariable(&amp;conditionVariable); // всё ещё внутри CS!
} catch (...) { LeaveCriticalSection(&amp;criticalSection); throw; }
LeaveCriticalSection(&amp;criticalSection);</code></pre>
      <div class="callout callout-note"><div class="callout-title">📌 Пометка по слайду 81</div>На слайде 81 в коде допущена опечатка <code>WakeAllConditionVariableCS</code>; реальное имя функции (как на слайде 79) — <code>WakeAllConditionVariable</code>.</div>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте шаги работы потока, ожидающего выполнения условия (монитор Хора):',
      steps: [
        'Захватить критическую секцию EnterCriticalSection(&cs)',
        'Проверить условие в цикле while (DataDoesNotSatisfyCondition())',
        'Вызвать SleepConditionVariableCS(&cv, &cs, INFINITE) — выход из CS и сон',
        'После пробуждения и повторного захвата CS заново проверить предикат в while',
        'Обработать данные и вызвать LeaveCriticalSection(&cs)'
      ],
      explain: 'Такова точная схема слайдов 80–81, защищающая от ложных пробуждений.'
    },
    quiz: [
      { type: 'mcq', q: 'Из каких двух частей состоит ожидаемое условие по слайду 79?', options: ['Критическая секция и переменная условия', 'Мьютекс и оконный таймер', 'Семафор и сокет', 'DPC и APC'], answer: 0, explain: 'Также в API предусмотрена работа с SRWLOCK (SleepConditionVariableSRW).' },
      { type: 'mcq', q: 'Что атомарно делает SleepConditionVariableCS() при засыпании?', options: ['Освобождает критическую секцию и переводит поток в ожидание', 'Уничтожает критическую секцию', 'Будит все остальные потоки', 'Увеличивает приоритет потока на 2'], answer: 0, explain: 'А после пробуждения функция снова захватывает ту же CS перед возвратом.' },
      { type: 'tf', q: 'Проверку DataDoesNotSatisfyCondition() безопасно заменить с while на if.', answer: false, explain: 'Пробуждение не гарантирует истинности условия (другой поток мог забрать данные раньше или возникло ложное пробуждение).' },
      { type: 'input', q: 'Как называется функция, пробуждающая ровно ОДИН поток, спящий на CONDITION_VARIABLE?', answer: 'WakeConditionVariable', synonyms: ['wakeconditionvariable()'], explain: 'Для всех потоков — WakeAllConditionVariable.' },
      { type: 'tf', q: 'В примере слайда 81 вызов пробуждения (WakeAllConditionVariable) выполняется ещё внутри критической секции.', answer: true, explain: 'Комментарий слайда 81: «// всё ещё внутри критической секции».' },
      { type: 'mcq', q: 'Какая функция позволяет ждать на переменной условия совместно с SRWLOCK?', options: ['SleepConditionVariableSRW()', 'WaitForSingleObject()', 'EnterCriticalSection()', 'WakeConditionVariable()'], answer: 0, explain: 'Слайд 79.' }
    ],
    oral: [
      'Назначение ожидаемого условия (монитор Хора) и состав (CS/SRW + CV)',
      '5 функций со слайда 79 (Initialize, Sleep*CS, Sleep*SRW, Wake, WakeAll)',
      'Полный сценарий «потребитель» (while + try/catch) и «производитель» (ChangeData + WakeAll)',
      'Почему нужен именно while, а не if'
    ]
  },

  {
    id: 'q27',
    group: 'exam',
    module: 'm5',
    num: 27,
    code: '27',
    coveredBy: 'main4',
    slides: '83–86',
    title: 'Синхронизация потоков разных процессов с помощью объектов ядра. Понятие свободного и занятого состояния объекта ядра. Процедуры ожидания освобождения объекта ядра. Перевод объекта ядра в свободное состояние. Объекты синхронизации: блокировки, семафоры, события.',
    diagrams: ['sync_map'],
    theory: `
      <h2>1. Состояния объектов ядра и ожидание (слайд 83)</h2>
      <p>Каждый объект синхронизации ядра находится либо в <strong>свободном состоянии (<code>signaled</code>)</strong>, либо в <strong>занятом (<code>not signaled</code>)</strong>.</p>
      <ul>
        <li><code>DWORD WaitForSingleObject(HANDLE hHandle, DWORD dwMilliseconds)</code></li>
        <li><code>DWORD WaitForMultipleObjects(nCount, lpHandles, bWaitAll, dwMilliseconds)</code></li>
        <li>Alertable-версии (пробуждаются также для APC): <code>WaitForSingleObjectEx</code>, <code>WaitForMultipleObjectsEx</code>.</li>
        <li>Возвращаемые значения: <code>WAIT_OBJECT_0</code> (свободен), <code>WAIT_TIMEOUT</code> (истёк таймаут), <code>WAIT_ABANDONED</code> (владелец mutex завершился, не освободив его).</li>
      </ul>

      <h2>2. Блокировки, семафоры и события (слайды 84–86)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Объект</th><th>Суть и когда signaled</th><th>Функции создания/освобождения</th></tr></thead>
        <tbody>
          <tr><td><strong>Mutex (блокировка)</strong></td><td>Mutually exclusive, бинарный семафор для монопольного доступа (1 владелец). <code>signaled</code>, когда никто не владеет.</td><td><code>CreateMutex(SA, bInitialOwner, lpName)</code>, <code>OpenMutex</code>, <code>WaitForSingleObject</code>, <code>ReleaseMutex</code>, <code>CloseHandle</code></td></tr>
          <tr><td><strong>Semaphore (семафор)</strong></td><td>Счётчик ресурсов <code>0..N</code>: <code>0</code> — занят, <code>1..N</code> — свободен (<code>signaled</code>). Обобщение блокировки на N ресурсов.</td><td><code>CreateSemaphore(SA, lInit, lMax, lpName)</code>, <code>OpenSemaphore</code>, <code>WaitForSingleObject</code>, <code>ReleaseSemaphore(h, lReleaseCount, &amp;prev)</code>, <code>CloseHandle</code></td></tr>
          <tr><td><strong>Event (событие)</strong></td><td>Уведомление потоков. 2 типа: <strong>manual-reset</strong> и <strong>auto-reset</strong>. Пример: выполнение действий в контексте другого потока.</td><td><code>CreateEvent(SA, bManualReset, bInitialState, lpName)</code>, <code>OpenEvent</code>, <code>SetEvent</code>, <code>ResetEvent</code>, <code>PulseEvent</code>, <code>CloseHandle</code></td></tr>
        </tbody>
      </table></div>
      <p>При <code>PulseEvent(hEvent)</code>: для <strong>manual-reset</strong> запускаются <em>все</em> ожидающие потоки; для <strong>auto-reset</strong> запускается лишь <em>один</em>.</p>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите функции по типам объектов ядра:',
      groups: ['Mutex', 'Semaphore', 'Event'],
      items: [
        { text: 'CreateMutex() / ReleaseMutex()', group: 0 },
        { text: 'bInitialOwner (параметр создания)', group: 0 },
        { text: 'lInitialCount / lMaximumCount', group: 1 },
        { text: 'ReleaseSemaphore(h, count, &prev)', group: 1 },
        { text: 'SetEvent() / ResetEvent()', group: 2 },
        { text: 'PulseEvent() и bManualReset', group: 2 }
      ],
      explain: 'Функции и параметры прямо соответствуют слайдам 84–86.'
    },
    quiz: [
      { type: 'mcq', q: 'В каком диапазоне значений счётчика семафор является свободным (signaled) по слайду 85?', options: ['1..N', 'Только 0', 'От −1 до +1', 'Только N'], answer: 0, explain: 'При 0 семафор занят; при 1..N — свободен.' },
      { type: 'input', q: 'Какая константа возвращается WaitForSingleObject при истечении интервала ожидания?', answer: 'WAIT_TIMEOUT', synonyms: ['wait timeout'], explain: 'Слайд 83: WAIT_OBJECT_0, WAIT_TIMEOUT, WAIT_ABANDONED.' },
      { type: 'tf', q: 'При PulseEvent() для события со сбросом вручную (manual-reset) просыпаются все ожидающие потоки.', answer: true, explain: 'Слайд 86.' },
      { type: 'mcq', q: 'Как расшифровывается термин Mutex на слайде 84?', options: ['mutually exclusive', 'multi execution', 'memory exchange', 'module extension'], answer: 0, explain: 'Взаимное исключение — бинарный семафор.' },
      { type: 'mcq', q: 'Для чего в WaitForSingleObjectEx() добавлен параметр bool bAlertable?', options: ['Чтобы ожидание могло прерываться для выполнения APC-процедур', 'Чтобы игнорировать таймаут', 'Чтобы открыть именованный объект', 'Чтобы запретить закрытие описателя'], answer: 0, explain: 'Alertable wait нужно для User Mode APC и TimerAPCProc.' },
      { type: 'tf', q: 'Чтобы перевести занятый Mutex обратно в свободное состояние, используется функция ResetMutex().', answer: false, explain: 'Функция называется ReleaseMutex(hMutex)!' }
    ],
    oral: [
      'Два состояния: signaled / not signaled',
      'WaitForSingleObject, WaitForMultipleObjects (bWaitAll), *Ex (bAlertable), коды возврата',
      'Mutex (Create/Open/Release, bInitialOwner)',
      'Semaphore (счётчик 0..N, ReleaseSemaphore)',
      'Event (manual-reset vs auto-reset, Set/Reset/PulseEvent)'
    ]
  },

  {
    id: 'q28',
    group: 'exam',
    module: 'm5',
    num: 28,
    code: '28',
    coveredBy: 'main4',
    slides: '17, 83, 87',
    title: 'Синхронизация потоков разных процессов с помощью объектов ядра. Понятие свободного и занятого состояния объекта ядра. Процедуры ожидания освобождения объекта ядра. Ожидаемые таймеры. Оконные таймеры.',
    diagrams: ['sync_map'],
    theory: `
      <h2>1. Состояния объектов ядра и ожидание (слайд 83)</h2>
      <p>Объект ядра бывает <strong>signaled</strong> (свободен) или <strong>not signaled</strong> (занят). Ожидание: <code>WaitForSingleObject</code>, <code>WaitForMultipleObjects</code> и alertable-варианты <code>…Ex(…, bAlertable)</code>. Результаты: <code>WAIT_OBJECT_0</code>, <code>WAIT_TIMEOUT</code>, <code>WAIT_ABANDONED</code>.</p>

      <h2>2. Ожидаемый таймер (Waitable Timer) (слайд 87)</h2>
      <p><strong>Ожидаемый таймер</strong> — объект ядра, самостоятельно переходящий в свободное (<code>signaled</code>) состояние в определённое время и/или через определённые промежутки времени (может синхронизировать потоки разных процессов!). Функции:</p>
      <ul>
        <li><code>HANDLE CreateWaitableTimer(SA, BOOL bManualReset, LPCTSTR lpTimerName)</code></li>
        <li><code>HANDLE OpenWaitableTimer(dwDesiredAccess, bool bInheritHandle, LPCTSTR lpTimerName)</code></li>
        <li><code>bool SetWaitableTimer(hTimer, const LARGE_INTEGER* pDueTime, LONG lPeriod, TIMERAPCROUTINE* pfnCompletionRoutine, void* lpArg, bool fResume)</code></li>
        <li>Callback: <code>void CALLBACK TimerAPCProc(void* lpArg, DWORD dwLow, DWORD dwHigh)</code> — вызывается системой с помощью <strong><code>QueueUserAPC</code></strong> (нужно alertable-ожидание!).</li>
        <li><code>bool CancelWaitableTimer(HANDLE hTimer)</code> и <code>bool CloseHandle(HANDLE hObject)</code>.</li>
      </ul>

      <h2>3. Оконный таймер (слайд 17)</h2>
      <p><strong>Оконный таймер</strong> — механизм посылки таймерных сообщений <strong><code>WM_TIMER</code></strong> через заданные промежутки времени (<em>не является объектом ядра!</em>):</p>
      <ul>
        <li><code>UINT_PTR SetTimer(HWND hWnd, UINT_PTR nIDEvent, UINT uElapse, TIMERPROC lpTimerFunc)</code></li>
        <li><code>void CALLBACK TimerProc(HWND hwnd, UINT uMsg, UINT_PTR idEvent, DWORD dwTime)</code></li>
        <li><code>bool KillTimer(HWND hWnd, UINT_PTR uIDEvent)</code></li>
      </ul>
      <div class="callout callout-trap"><div class="callout-title">⚠️ Главное отличие</div>Оконный таймер работает через очередь оконных сообщений (<code>WM_TIMER</code>) и не может использоваться с <code>WaitForSingleObject</code> или между процессами; ожидаемый таймер — полноценный объект ядра с <code>signaled</code>-состоянием и поддержкой APC.</div>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите характеристики между ожидаемым таймером и оконным таймером:',
      groups: ['Ожидаемый таймер (Waitable Timer)', 'Оконный таймер (SetTimer)'],
      items: [
        { text: 'Объект ядра с signaled/not signaled', group: 0 },
        { text: 'SetWaitableTimer() / CancelWaitableTimer()', group: 0 },
        { text: 'TimerAPCProc через QueueUserAPC', group: 0 },
        { text: 'Посылает WM_TIMER в очередь окна', group: 1 },
        { text: 'SetTimer() / KillTimer()', group: 1 },
        { text: 'Не может передаваться в WaitForSingleObject', group: 1 }
      ],
      explain: 'Слайды 17 и 87.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое сообщение генерирует оконный таймер, установленный через SetTimer()?', options: ['WM_TIMER', 'WM_PAINT', 'WM_FONTCHANGE', 'WM_USER'], answer: 0, explain: 'Слайд 17.' },
      { type: 'input', q: 'Какая функция удаляет (останавливает) оконный таймер?', answer: 'KillTimer', synonyms: ['killtimer()'], explain: 'bool KillTimer(HWND hWnd, UINT_PTR uIDEvent).' },
      { type: 'mcq', q: 'Как система вызывает процедуру завершения TimerAPCProc() ожидаемого таймера?', options: ['Через QueueUserAPC', 'Через SendMessage', 'Через PostQuitMessage', 'Через DPC на IRQL=2'], answer: 0, explain: 'Слайд 87: поток должен ждать в alertable-режиме.' },
      { type: 'tf', q: 'Ожидаемый таймер может быть открыт из другого процесса по имени через OpenWaitableTimer().', answer: true, explain: 'Это именованный объект ядра с атрибутами защиты.' },
      { type: 'tf', q: 'Оконный таймер SetTimer() является объектом ядра и имеет состояние signaled.', answer: false, explain: 'Он является механизмом оконной подсистемы и шлёт WM_TIMER.' },
      { type: 'mcq', q: 'Какой тип имеет первый момент срабатывания pDueTime в SetWaitableTimer?', options: ['const LARGE_INTEGER*', 'DWORD', 'UINT_PTR', 'POINT'], answer: 0, explain: 'Слайд 87.' }
    ],
    oral: [
      'Состояния signaled/not signaled и WaitForSingleObject/MultipleObjects/Ex',
      'Ожидаемый таймер: Create/Open/Set/Cancel/CloseHandle, TimerAPCProc + QueueUserAPC',
      'Оконный таймер: WM_TIMER, SetTimer, TimerProc, KillTimer',
      'Сравнение двух типов таймеров'
    ]
  },

  {
    id: 'q29',
    group: 'exam',
    module: 'm6',
    num: 29,
    code: '29',
    coveredBy: 'main5',
    slides: '89–90, 93',
    title: 'Структура системного программного интерфейса ОС Windows (Native API). Nt-функции и Zw-функции в пользовательском режиме и режиме ядра ОС Windows.',
    diagrams: ['native_api_stack', 'syscall_flow'],
    theory: `
      <h2>1. Цепочка системного вызова Win 7/8+ (слайд 89)</h2>
      <p>В Windows 7, 8 и выше между Win32 DLL и <code>NtDll.dll</code> добавлены переходники (<code>jmp</code> на адрес):</p>
      <p><code>Application → Advapi32.dll → api-ms-win-core-*.dll → Kernel32.dll → KernelBase.dll → NtDll.dll → [режим ядра] Ntoskrnl.exe</code>.</p>
      <div class="callout callout-note"><div class="callout-title">📌 Опечатка на слайде 89</div>В самой нижней ячейке рисунка на слайде 89 написано <code>Ntoskrnl.dll</code> вместо <code>Ntoskrnl.exe</code> (на слайде 7 имя указано правильно — <code>Ntoskrnl.exe</code>).</div>

      <h2>2. Native API: Nt- и Zw-функции (слайды 90, 93)</h2>
      <ul>
        <li>Все функции ядра, доступные пользовательским приложениям, экспортируются библиотекой <strong><code>NtDll.dll</code></strong> и называются <strong>Native API</strong> (префикс <code>Nt</code>, напр. <code>NtReadFile</code>).</li>
        <li>В <strong>пользовательском режиме</strong> <code>Zw</code>-имена тоже объявлены, но полностью <strong>эквивалентны</strong> <code>Nt</code>-именам.</li>
        <li>В <strong>режиме ядра</strong> драйверы вызывают парные <strong><code>Zw</code>-функции</strong> (напр. <code>ZwReadFile</code>) вместо <code>Nt</code>: вызов <code>Nt</code> из ядра с указателем на память ядра завершится ошибкой, и не все <code>Nt</code> экспортируются <code>Ntoskrnl.exe</code>. <code>Zw</code>-обёртка передаёт параметры со стека ядра и <strong>отключает проверку параметров</strong>.</li>
      </ul>

      <h2>3. Номер службы и таблицы SSDT (слайд 90)</h2>
      <p>Каждой <code>Nt</code>-функции сопоставлен <strong>номер</strong> (индекс, зависит от версии Windows!). Он индексирует две таблицы:</p>
      <ul>
        <li><code>nt!KiServiceTable</code> (<strong>SSDT</strong> — System Service Descriptor Table) — адреса <code>Nt</code>-функций.</li>
        <li><code>nt!KiArgumentTable</code> — объём параметров каждой функции в байтах.</li>
      </ul>
      <p>Глобальная переменная <strong><code>nt!KeServiceDescriptorTable</code></strong> хранит 3 значения: указатель на <code>nt!KiServiceTable</code>, указатель на <code>nt!KiArgumentTable</code> и количество элементов в этих таблицах.</p>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите утверждения между Nt-функциями и Zw-функциями:',
      groups: ['Nt-функции (в ядре)', 'Zw-функции (в ядре)'],
      items: [
        { text: 'При вызове из user mode выполняют проверку параметров', group: 0 },
        { text: 'Передача указателя ядра вызовет ошибку', group: 0 },
        { text: 'Часть может не экспортироваться Ntoskrnl.exe', group: 0 },
        { text: 'Используются драйверами внутри режима ядра', group: 1 },
        { text: 'Кладёт в EDX вершину стека ядра и отключает проверку параметров', group: 1 }
      ],
      explain: 'В user mode Nt* и Zw* эквивалентны, а в kernel mode драйверам нужно звать Zw* (слайды 90 и 93).'
    },
    quiz: [
      { type: 'mcq', q: 'Какая библиотека экспортирует Native API для пользовательских приложений?', options: ['NtDll.dll', 'KernelBase.dll', 'Hal.dll', 'Win32k.sys'], answer: 0, explain: 'Слайд 90.' },
      { type: 'tf', q: 'В пользовательском режиме функции ZwReadFile и NtReadFile ведут себя по-разному.', answer: false, explain: 'Слайд 90: «В пользовательском режиме Zw-имена тоже объявлены, но эквивалентны Nt-именам».' },
      { type: 'input', q: 'Как называется таблица размеров параметров в байтах для каждой Nt-функции?', answer: 'KiArgumentTable', synonyms: ['nt!kiargumenttable'], explain: 'Вторая таблица рядом с nt!KiServiceTable (слайд 90).' },
      { type: 'mcq', q: 'Какие модули-переходники (jmp на адрес) показаны на слайде 89 для Windows 7/8+?', options: ['api-ms-win-core-*.dll и KernelBase.dll', 'Gdi32.dll и User32.dll', 'Ntfs.sys и Ndis.sys', 'fltmgr.sys и Win32k.sys'], answer: 0, explain: 'Слайд 89.' },
      { type: 'mcq', q: 'Сколько значений хранит nt!KeServiceDescriptorTable по слайду 90?', options: ['3', '2', '4', '256'], answer: 0, explain: 'Два указателя на таблицы и количество элементов.' },
      { type: 'tf', q: 'Можно безопасно жёстко «зашить» номер NtReadFile в программе, так как он одинаков во всех версиях Windows.', answer: false, explain: 'Номера зависят от версии ОС, полагаться на них нельзя.' }
    ],
    oral: [
      'Схема вызовов Win 7/8+ (Advapi32 → api-ms-win-core-* → Kernel32 → KernelBase → NtDll → Ntoskrnl.exe)',
      'Native API в NtDll.dll, префиксы Nt и Zw в user mode vs kernel mode',
      'Номера служб (зависимость от версии ОС)',
      'KiServiceTable (SSDT), KiArgumentTable, KeServiceDescriptorTable (3 поля)'
    ]
  },

  {
    id: 'q30',
    group: 'exam',
    module: 'm6',
    num: 30,
    code: '30',
    coveredBy: 'main5',
    slides: '91–93',
    title: 'Системный вызов ОС Windows. Алгоритм системного вызова. Особенность системного вызова из режима ядра.',
    diagrams: ['syscall_flow'],
    theory: `
      <h2>1. Действия Nt-функции в NtDll.dll (слайд 91)</h2>
      <ol class="steps-list">
        <li><div>Загрузить в регистр <strong><code>EAX</code></strong> номер вызываемой <code>Nt</code>-функции.</div></li>
        <li><div>Загрузить в регистр <strong><code>EDX</code></strong> указатель на вершину стека параметров (<code>ESP</code>).</div></li>
        <li><div>Перевести процессор в режим ядра: <strong><code>int 0x2E</code></strong> (старые CPU → ISR в IDT вызывает <code>KiSystemService()</code>), <strong><code>sysenter</code></strong> (Intel) или <strong><code>syscall</code></strong> (AMD → адрес в MSR указывает на <code>KiFastCallEntry()</code>). После перехода параметры остаются на стеке user mode.</div></li>
        <li><div>Вернуться из <code>Nt</code>-функции инструкцией <strong><code>ret</code></strong>.</div></li>
      </ol>

      <h2>2. Действия обработчика в ядре (слайд 92)</h2>
      <ol class="steps-list">
        <li><div>По номеру в <code>EAX</code> найти в <strong><code>nt!KiArgumentTable</code></strong> количество байт параметров на стеке.</div></li>
        <li><div>Скопировать параметры со стека user mode на переключённый стек ядра.</div></li>
        <li><div>По номеру в <code>EAX</code> найти в <strong><code>nt!KiServiceTable</code></strong> адрес целевой функции.</div></li>
        <li><div>Вызвать функцию в контексте вызывающего процесса и потока. Если вызов пришёл из user mode, выполняется <strong>проверка параметров</strong>: скаляры — на диапазоны; указатели — через <code>ProbeForRead()</code> и <code>ProbeForWrite()</code> в блоке <code>__try { } __except { }</code>.</div></li>
        <li><div>Вернуться в user mode: <strong><code>iret</code></strong> (старые CPU), <strong><code>sysexit</code></strong> (Intel) или <strong><code>sysret</code></strong> (AMD).</div></li>
      </ol>

      <h2>3. Особенность вызова из режима ядра (слайд 93)</h2>
      <p>При прямом вызове <code>Nt</code>-функции из ядра проверка параметров не должна выполняться (но передача указателя на память ядра в user-mode трактовке завершится ошибкой, а часть <code>Nt</code> вообще не экспортируется <code>Ntoskrnl.exe</code>). Поэтому модули ядра вызывают <strong><code>Zw</code>-функцию</strong>, которая: 1) кладёт номер в <code>EAX</code>; 2) кладёт в <code>EDX</code> указатель на вершину параметров в <em>стеке ядра</em>; 3) вызывает соответствующую <code>Nt</code>-функцию <strong>без проверки параметров</strong>.</p>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте инструкцию входа в ядро с парной инструкцией возврата и обработчиком:',
      pairs: [
        { left: 'int 0x2E (старые CPU)', right: 'KiSystemService() (IDT) и возврат iret' },
        { left: 'sysenter (Intel)', right: 'KiFastCallEntry() (MSR) и возврат sysexit' },
        { left: 'syscall (AMD)', right: 'KiFastCallEntry() (MSR) и возврат sysret' },
        { left: 'Регистр EAX', right: 'Индекс в KiServiceTable и KiArgumentTable' },
        { left: 'Регистр EDX', right: 'Указатель на вершину стека параметров (ESP)' }
      ],
      explain: 'Точное соответствие со слайдов 91–92.'
    },
    quiz: [
      { type: 'mcq', q: 'Какая инструкция возвращает процессор из режима ядра в user mode на процессорах Intel (пара к sysenter)?', options: ['sysexit', 'sysret', 'iret', 'ret'], answer: 0, explain: 'Слайд 92: int 0x2E ↔ iret, sysenter ↔ sysexit, syscall ↔ sysret.' },
      { type: 'mcq', q: 'Где хранится адрес функции KiFastCallEntry()?', options: ['В специальном регистре процессора MSR', 'В таблице описателей процесса', 'В ключе реестра HKCU', 'В поле POOL_HEADER'], answer: 0, explain: 'MSR — Model Specific Register (слайд 91).' },
      { type: 'input', q: 'Какая функция проверяет пользовательский указатель на возможность чтения в ядре?', answer: 'ProbeForRead', synonyms: ['probeforread()'], explain: 'Используется вместе с ProbeForWrite() внутри __try { } __except { }.' },
      { type: 'tf', q: 'При обработке системного вызова функция ядра исполняется в контексте отдельного системного потока.', answer: false, explain: 'Слайд 92: «Функция выполняется в контексте вызывающего процесса и потока».' },
      { type: 'tf', q: 'Вызов Zw-функции внутри ядра загружает в EDX указатель на параметры в стеке ядра и не проверяет их.', answer: true, explain: 'Слайд 93.' },
      { type: 'mcq', q: 'Какая таблица используется на первом шаге обработчика прерывания системного вызова?', options: ['nt!KiArgumentTable (узнать объём параметров)', 'nt!KiServiceTable (найти адрес функции)', 'IDT', 'MDL'], answer: 0, explain: 'Сначала узнают размер параметров и копируют их со стека user mode на стек ядра.' }
    ],
    oral: [
      '4 действия в NtDll.dll (EAX, EDX, int 0x2E / sysenter / syscall, ret)',
      '5 действий обработчика ядра (KiArgumentTable, копирование стека, KiServiceTable, ProbeForRead/Write, iret/sysexit/sysret)',
      'KiSystemService (IDT) vs KiFastCallEntry (MSR)',
      'Особенность системного вызова из режима ядра (почему Zw*, а не Nt*)'
    ]
  }
);