/* ==========================================================================
   Экзаменационные вопросы 1–10 (модули m1 и m2)
   Источник: слайды К. А. Суркова и В. А. Савёнка (185 слайдов).
   Справочные дополнения вне слайдов помечены явно.
   ========================================================================== */
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
  {
    id: 'q1',
    group: 'exam',
    module: 'm1',
    num: 1,
    code: '1',
    slides: '3–4, 9, 55–57',
    title: 'Модель программного интерфейса операционной системы Windows. Нотация программного интерфейса. Понятие объекта ядра и описателя объекта ядра операционной системы Windows. Модель архитектуры ОС Windows.',
    diagrams: ['arch_simple', 'object_mem'],
    theory: `
      <h2>1. Модель программного интерфейса Windows (слайд 3)</h2>
      <ul>
        <li><strong>API (Application Programming Interface)</strong> — набор процедур взаимодействия прикладной программы с ОС.</li>
        <li><strong>Процедурный API</strong>: единая точка доступа к службе — за вызовом процедуры стоит программное прерывание (переход в режим ядра).</li>
        <li><strong>Объектный подход</strong>: отсутствие прямых указателей на внутренние структуры данных ОС; вместо них применяются <strong>описатели (дескрипторы, handles)</strong>.</li>
        <li><strong>«Венгерская» нотация</strong> в идентификаторах. Средства разработки, указанные на слайде: <code>Visual Studio</code>, <code>Delphi</code>.</li>
      </ul>

      <h2>2. Нотация Windows API (слайд 9)</h2>
      <p>Имена функций — <strong>«глагол–существительное»</strong>: <code>CreateWindow</code>, <code>ReadFile</code>, <code>SendMessage</code>. Имена переменных — префикс типа (Charles Simonyi):</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Префикс</th><th>Описание</th><th>Префикс</th><th>Описание</th></tr></thead>
        <tbody>
          <tr><td><code>a</code></td><td>Массив (array)</td><td><code>l</code></td><td>Длинное (long)</td></tr>
          <tr><td><code>b</code></td><td>Булевское (boolean)</td><td><code>n</code></td><td>Целое число (number)</td></tr>
          <tr><td><code>by</code></td><td>Байт (byte)</td><td><code>p</code></td><td>Указатель (pointer)</td></tr>
          <tr><td><code>c</code></td><td>Счётчик (counter)</td><td><code>s</code></td><td>Строка (string)</td></tr>
          <tr><td><code>ch</code></td><td>Символ (char)</td><td><code>sz</code></td><td>Строка формата ASCIIZ</td></tr>
          <tr><td><code>dw</code></td><td>Двойное слово (double word)</td><td><code>w</code></td><td>Слово (word)</td></tr>
          <tr><td><code>fn</code></td><td>Функция (function)</td><td><code>x</code>, <code>y</code></td><td>Координаты X, Y</td></tr>
          <tr><td><code>i</code></td><td>Целое (integer)</td><td>—</td><td>—</td></tr>
        </tbody>
      </table></div>

      <h2>3. Объект ядра и описатель (handle) (слайды 55–57)</h2>
      <p>В Windows выделяют 3 класса объектов: <strong>User Objects</strong> (окна), <strong>GDI Objects</strong> (графика) и <strong>Kernel Objects</strong> (объекты ядра: <code>Process</code>, <code>Thread</code>, <code>File</code>, <code>Mutex</code>, <code>Semaphore</code>, <code>Event</code>, <code>Timer</code>, <code>File mapping</code>, <code>Pipe</code>, <code>Mailslot</code>, <code>Job</code>, <code>Socket</code>, <code>Registry key</code>, <code>Access Token</code> и др.).</p>
      <p><strong>Описатель (handle)</strong> — не адрес структуры ядра, а индекс в таблице описателей процесса (<code>HANDLE_TABLE_ENTRY</code>), где хранится режим доступа и указатель на сам объект ядра. Создание — <code>CreateXxx</code>, открытие — <code>OpenXxx</code>, дублирование — <code>DuplicateHandle</code>, флаги (<code>HANDLE_FLAG_INHERIT</code>, <code>HANDLE_FLAG_PROTECT_FROM_CLOSE</code>) — <code>Set/GetHandleInformation</code>, закрытие — <code>CloseHandle</code>.</p>

      <h2>4. Упрощённая модель архитектуры ОС (слайд 4)</h2>
      <p>Снизу вверх: <strong>Hardware</strong> → <strong>Hal.dll</strong> (Hardware API, режим ядра) → <strong>Operating System</strong> (ядро и драйверы) → <strong>NtDll.dll</strong> (OS API — лежит на границе между режимами!) → <strong>Application</strong> (пользовательский режим).</p>
      <div class="callout callout-trap"><div class="callout-title">⚠️ Ловушка</div>Нельзя говорить, что <code>HANDLE</code> — это «указатель на объект в памяти». Приложение не имеет доступа к адресам ядра: передавая <code>handle</code>, оно обращается через таблицу описателей с проверкой прав доступа.</div>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте префиксы венгерской нотации со слайда 9 с их типами:',
      pairs: [
        { left: 'sz', right: 'Строка формата ASCIIZ (с нулём в конце)' },
        { left: 'dw', right: 'Двойное слово (double word)' },
        { left: 'by', right: 'Байт (byte)' },
        { left: 'fn', right: 'Функция (function)' },
        { left: 'ch', right: 'Символ (char)' }
      ],
      explain: 'Таблица префиксов приведена на слайде 9 лекции.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое утверждение верно о модели Windows API?', options: ['Процедурный API с объектным подходом через описатели', 'Прямой доступ к указателям на структуры ядра', 'Имена функций строятся как «существительное–глагол»', 'Для вызова служб ОС прерывание не требуется'], answer: 0, explain: 'Слайд 3: за вызовом процедуры стоит программное прерывание, а вместо указателей используются дескрипторы.' },
      { type: 'input', q: 'Как называется нотация с префиксами типов в именах переменных Windows API?', answer: 'венгерская', synonyms: ['венгерская нотация', 'hungarian notation'], explain: 'Предложена Charles Simonyi (слайд 9).' },
      { type: 'tf', q: 'Описатель (handle) является прямым физическим указателем на структуру объекта ядра.', answer: false, explain: 'Это индекс/ссылка в таблице описателей процесса.' },
      { type: 'mcq', q: 'Какой модуль на упрощённой схеме (слайд 4) реализует Hardware API?', options: ['Hal.dll', 'NtDll.dll', 'User32.dll', 'Kernel32.dll'], answer: 0, explain: 'NtDll.dll — OS API, Hal.dll — Hardware API.' },
      { type: 'mcq', q: 'Какая функция закрывает описатель объекта ядра?', options: ['CloseHandle()', 'DeleteObject()', 'FreeLibrary()', 'ReleaseDC()'], answer: 0, explain: 'DeleteObject — для GDI, CloseHandle — для объектов ядра.' },
      { type: 'tf', q: 'Библиотека NtDll.dll на схеме архитектуры (слайд 4) находится строго на границе user mode и kernel mode.', answer: true, explain: 'Через NtDll.dll выполняется переход из пользовательского режима в режим ядра (OS API).' }
    ],
    oral: [
      '4 свойства модели Windows API (API, процедурный, объектный, венгерская нотация)',
      'Схема «глагол–существительное» и основные префиксы венгерской нотации',
      'Различие User / GDI / Kernel Objects, роль handle vs указателя',
      'CreateXxx / OpenXxx / DuplicateHandle / SetHandleInformation / CloseHandle',
      'Слои упрощённой модели: Hardware → Hal.dll → OS → NtDll.dll → Application'
    ]
  },

  {
    id: 'q2',
    group: 'exam',
    module: 'm1',
    num: 2,
    code: '2',
    slides: '4–7',
    title: 'Понятие пользовательского режима и режима ядра операционной системы Windows. Модель виртуальной памяти процесса в пользовательском режиме и в режиме ядра операционной системы Windows. Архитектура приложения в пользовательском режиме работы и в режиме ядра ОС Windows. Основные модули ОС Windows.',
    diagrams: ['mem_32bit', 'arch_full'],
    theory: `
      <h2>1. Пользовательский режим и режим ядра (слайд 4)</h2>
      <ul>
        <li><strong>User mode</strong> — режим обычных приложений с ограниченными правами: нет прямого доступа к аппаратуре и памяти ядра; сбой завершает только процесс.</li>
        <li><strong>Kernel mode</strong> — привилегированный режим ОС, драйверов и HAL с полным доступом к памяти и оборудованию; ошибка кода ядра способна остановить всю систему.</li>
      </ul>

      <h2>2. Модель виртуальной памяти 32-разрядной ОС (слайд 5)</h2>
      <p>Общий объём виртуальной памяти 32-битного процесса составляет <strong>4 ГБ</strong> (<code>0x00000000</code> – <code>0xFFFFFFFF</code>):</p>
      <ul>
        <li><strong>Нижние 2 ГБ</strong> (<code>Application</code> + <code>NtDll.dll</code>) — <strong>собственная память процесса</strong> (изолированная).</li>
        <li><strong>Верхние 2 ГБ</strong> (<code>Operating System</code> + <code>Hal.dll</code>) — <strong>память, разделяемая всеми процессами</strong>.</li>
      </ul>
      <div class="callout callout-note"><div class="callout-title">📌 Замечание</div>Эта схема (2 ГБ / 2 ГБ) относится к базовой модели 32-разрядной Windows. Для 64-разрядной ОС виртуальное адресное пространство значительно больше (слайд 119 упоминает до 2 ТБ для процесса).</div>

      <h2>3. Основные модули user mode (слайд 6)</h2>
      <ul>
        <li><code>Kernel32.dll</code> — базовые функции ОС (процессы, потоки, память, файлы).</li>
        <li><code>Advapi32.dll</code> — реестр, безопасность, службы.</li>
        <li><code>User32.dll</code> — оконная подсистема, сообщения, элементы интерфейса.</li>
        <li><code>Gdi32.dll</code> — двумерная графика GDI, шрифты, вывод в DC.</li>
        <li><code>NtDll.dll</code> — <strong>интерфейсный модуль ядра</strong> (Native API, переход в kernel mode).</li>
      </ul>

      <h2>4. Основные модули kernel mode (слайд 7)</h2>
      <ul>
        <li><code>Ntoskrnl.exe: Executive + Kernel</code> — Executive (процессы/потоки, память, безопасность, I/O, сеть, обмен данными) и Kernel (планирование потоков, обработка прерываний и исключений, реализация объектов ядра).</li>
        <li><code>Ntfs.sys</code>, <code>Tcpip.sys</code>, <code>Ndis.sys</code> и др. — драйверы файловой системы, сети и устройств.</li>
        <li><code>Win32k.sys</code> — реализация функций <code>User32.dll</code> и <code>Gdi32.dll</code> в режиме ядра.</li>
        <li><code>Hal.dll</code> — интерфейсный модуль всей аппаратуры (слой аппаратных абстракций).</li>
      </ul>
    `,
    practice: {
      type: 'classify',
      prompt: 'Разделите системные модули Windows по режимам исполнения:',
      groups: ['User mode', 'Kernel mode'],
      items: [
        { text: 'Kernel32.dll', group: 0 },
        { text: 'Advapi32.dll', group: 0 },
        { text: 'User32.dll и Gdi32.dll', group: 0 },
        { text: 'Ntoskrnl.exe', group: 1 },
        { text: 'Win32k.sys', group: 1 },
        { text: 'Ntfs.sys, Tcpip.sys, Ndis.sys', group: 1 },
        { text: 'Hal.dll', group: 1 }
      ],
      explain: 'DLL подсистемы Win32 работают в user mode; Ntoskrnl.exe, драйверы .sys и Hal.dll — в kernel mode.'
    },
    quiz: [
      { type: 'mcq', q: 'Как делится 4 ГБ виртуальной памяти в базовой модели 32-разрядной ОС (слайд 5)?', options: ['2 ГБ процессу / 2 ГБ разделяемая память ОС', '1 ГБ процессу / 3 ГБ ОС', '3,5 ГБ процессу / 0,5 ГБ ОС', '4 ГБ только процессу'], answer: 0, explain: 'На слайде 5 показано деление пополам: 2 ГБ + 2 ГБ.' },
      { type: 'input', q: 'Какой драйвер режима ядра реализует функции библиотек User32.dll и Gdi32.dll?', answer: 'Win32k.sys', synonyms: ['win32k'], explain: 'Слайд 7: Win32k.sys — реализация функций User32.dll и Gdi32.dll.' },
      { type: 'tf', q: 'Планирование потоков и обработка прерываний выполняются в Kernel32.dll в пользовательском режиме.', answer: false, explain: 'Это задача ядра внутри Ntoskrnl.exe в kernel mode.' },
      { type: 'mcq', q: 'Какой модуль является интерфейсным модулем ядра в user mode (слайд 6)?', options: ['NtDll.dll', 'Hal.dll', 'Advapi32.dll', 'Gdi32.dll'], answer: 0, explain: 'NtDll.dll экспортирует Native API и выполняет переход в режим ядра.' },
      { type: 'mcq', q: 'К каким модулям относятся Ntfs.sys, Tcpip.sys и Ndis.sys?', options: ['Драйверы устройств (режим ядра)', 'Библиотеки оконного интерфейса', 'Модули-переходники Win32', 'Отладчики ядра'], answer: 0, explain: 'Слайд 7 относит их к драйверам устройств.' },
      { type: 'tf', q: 'Верхние 2 ГБ виртуального пространства 32-разрядной модели разделяются всеми процессами.', answer: true, explain: 'В них отображены Operating System и Hal.dll.' }
    ],
    oral: [
      'Отличия user mode от kernel mode по правам и надёжности',
      'Модель памяти 32-бит: 0x00000000..0xFFFFFFFF, 2 ГБ + 2 ГБ',
      'Модули user mode: Kernel32, Advapi32, User32, Gdi32, NtDll',
      'Модули kernel mode: Ntoskrnl (Executive + Kernel), Win32k.sys, Ntfs/Tcpip/Ndis, Hal.dll'
    ]
  },

  {
    id: 'q3',
    group: 'exam',
    module: 'm1',
    num: 3,
    code: '3',
    slides: '8 (+ справочное дополнение)',
    title: 'Системный реестр операционной системы Windows. Структура и главные разделы. Точки автозапуска программ. Средства редактирования реестра Windows. Функции работы с реестром из приложения.',
    diagrams: ['registry_tree'],
    theory: `
      <h2>1. Структура и разделы реестра (слайд 8)</h2>
      <p><strong>Реестр Windows</strong> — иерархическая база данных конфигурации ОС, оборудования, пользователей и ПО, состоящая из <strong>«кустов» (hives)</strong>.</p>
      <ul>
        <li><strong>Главные разделы (основные):</strong> <code>HKEY_LOCAL_MACHINE</code> (HKLM — ПК, драйверы, ПО) и <code>HKEY_USERS</code> (HKU — профили пользователей).</li>
        <li><strong>Короткие пути (ссылки):</strong> <code>HKEY_CURRENT_CONFIG</code> (HKCC — текущий аппаратный профиль), <code>HKEY_CLASSES_ROOT</code> (HKCR — классы и ассоциации файлов), <code>HKEY_CURRENT_USER</code> (HKCU — профиль текущего пользователя).</li>
      </ul>
      <p><strong>Средства редактирования (слайд 8):</strong> графический редактор <code>regedit.exe</code> и консольная утилита <code>reg.exe</code>.</p>

      <h2>2. Точки автозапуска и функции работы из приложения</h2>
      <div class="callout callout-note"><div class="callout-title">📌 Пометка по источнику</div>На слайде 8 указано наличие «точек автозапуска программ при старте ОС» и приведена ссылка на список средств, но конкретные ветки и прототипы Win32-функций не выписаны. Ниже приведено <strong>справочное дополнение</strong> (как в конспекте к экзамену).</div>
      <ul>
        <li><strong>Типовые точки автозапуска (справочно):</strong> значения <code>Run</code> и <code>RunOnce</code> в ветках <code>…\\Software\\Microsoft\\Windows\\CurrentVersion\\</code> (в <code>HKCU</code> и <code>HKLM</code>), а также службы в <code>HKLM\\SYSTEM\\CurrentControlSet\\Services</code>. <code>Run</code> запускает при каждом входе, <code>RunOnce</code> — однократно.</li>
      </ul>
      <div class="table-wrap"><table>
        <thead><tr><th>Функция Win32 API (справочно, Advapi32.dll)</th><th>Назначение</th></tr></thead>
        <tbody>
          <tr><td><code>RegOpenKeyEx</code> / <code>RegCreateKeyEx</code></td><td>Открыть существующий / создать или открыть ключ</td></tr>
          <tr><td><code>RegQueryValueEx</code> / <code>RegSetValueEx</code></td><td>Прочитать / записать значение (<code>REG_SZ</code>, <code>REG_DWORD</code>…)</td></tr>
          <tr><td><code>RegDeleteValue</code> / <code>RegDeleteKey</code></td><td>Удалить значение / ключ</td></tr>
          <tr><td><code>RegEnumKeyEx</code> / <code>RegEnumValue</code></td><td>Перечислить подключи / значения</td></tr>
          <tr><td><code>RegCloseKey</code></td><td>Закрыть описатель ключа (<code>HKEY</code>)</td></tr>
        </tbody>
      </table></div>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите разделы реестра на главные (по слайду 8) и короткие пути:',
      groups: ['Главные разделы', 'Короткие пути'],
      items: [
        { text: 'HKEY_LOCAL_MACHINE', group: 0 },
        { text: 'HKEY_USERS', group: 0 },
        { text: 'HKEY_CURRENT_CONFIG', group: 1 },
        { text: 'HKEY_CLASSES_ROOT', group: 1 },
        { text: 'HKEY_CURRENT_USER', group: 1 }
      ],
      explain: 'Слайд 8 прямо делит корневые ветки на 2 главных раздела и 3 коротких пути.'
    },
    quiz: [
      { type: 'mcq', q: 'Как в терминологии Windows называются физические файлы-составные части («кусты») реестра?', options: ['hives', 'clusters', 'pools', 'handles'], answer: 0, explain: 'Слайд 8: «иерархическая БД, состоящая из "кустов" — hives».' },
      { type: 'mcq', q: 'Какие два раздела на слайде 8 названы главными?', options: ['HKEY_LOCAL_MACHINE и HKEY_USERS', 'HKEY_CURRENT_USER и HKEY_CLASSES_ROOT', 'HKCC и HKCU', 'Только HKEY_LOCAL_MACHINE'], answer: 0, explain: 'Остальные три являются короткими путями.' },
      { type: 'input', q: 'Назовите консольную утилиту редактирования реестра Windows со слайда 8.', answer: 'reg.exe', synonyms: ['reg'], explain: 'Слайд 8: regedit.exe (GUI) и reg.exe (консоль).' },
      { type: 'tf', q: 'Функция RegCloseKey() закрывает описатель открытого ключа реестра HKEY (справочно).', answer: true, explain: 'Общий сценарий: RegOpenKeyEx → RegQuery/SetValueEx → RegCloseKey.' },
      { type: 'mcq', q: 'Чем RunOnce отличается от Run в точках автозапуска (справочно)?', options: ['Запускает программу однократно', 'Работает только в безопасном режиме', 'Запускается до загрузки драйверов', 'Открывает regedit.exe'], answer: 0, explain: 'Run — при каждом входе пользователя, RunOnce — один раз.' },
      { type: 'mcq', q: 'Какая системная DLL пользовательского режима традиционно обслуживает работу с реестром?', options: ['Advapi32.dll', 'Gdi32.dll', 'User32.dll', 'Hal.dll'], answer: 0, explain: 'Advapi32.dll отвечает за реестр, безопасность и службы.' }
    ],
    oral: [
      'Определение реестра и понятие «кустов» (hives)',
      '2 главных раздела (HKLM, HKU) и 3 коротких пути (HKCC, HKCR, HKCU)',
      'Средства редактирования: regedit.exe и reg.exe',
      'Точки автозапуска (Run, RunOnce, Services — пометить как справочное)',
      'Win32 API: RegOpenKeyEx, RegCreateKeyEx, RegQuery/SetValueEx, RegEnum*, RegDelete*, RegCloseKey'
    ]
  },

  {
    id: 'q4',
    group: 'exam',
    module: 'm2',
    num: 4,
    code: '4',
    coveredBy: 'main1',
    slides: '10–15',
    title: 'Понятие окна в ОС Windows. Основные элементы окна. Понятие родительского и дочернего окна. Структура программы с событийным управлением. Минимальная программа для ОС Windows с окном на экране. Создание и отображение окна.',
    diagrams: ['window_anatomy', 'event_loop'],
    theory: `
      <h2>1. Элементы окна и иерархия (слайд 10)</h2>
      <p>Окно в Windows идентифицируется описателем <code>HWND</code>. Типовое окно включает: <strong>кнопку системного меню</strong>, <strong>строку заголовка</strong>, <strong>кнопки минимизации, максимизации и закрытия</strong>, строку меню, <strong>рабочую область (client area)</strong>, вертикальную и горизонтальную <strong>полосы прокрутки</strong>.</p>
      <p><strong>Родительское окно</strong> содержит и управляет дочерними; <strong>дочернее окно</strong> (например, кнопка, поле ввода) существует внутри клиентской области родителя.</p>

      <h2>2. Структура программы с событийным управлением (слайд 11)</h2>
      <ol class="steps-list">
        <li><div><strong>Инициализация</strong> — регистрация класса окна, создание окна, подготовка ресурсов.</div></li>
        <li><div><strong>Получение события</strong> — извлечение следующего <code>MSG</code> из очереди.</div></li>
        <li><div><strong>Проверка выхода</strong> — если пришло сообщение о выходе (<code>WM_QUIT</code>), переход к деинициализации.</div></li>
        <li><div><strong>Диспетчеризация</strong> — вызов соответствующей процедуры обработки <code>P<sub>1</sub>…P<sub>n</sub></code> (<code>WndProc</code>) и возврат к получению события.</div></li>
        <li><div><strong>Деинициализация</strong> — освобождение ресурсов и возврат <code>msg.wParam</code>.</div></li>
      </ol>

      <h2>3. Минимальная программа: создание и показ (слайды 13–15)</h2>
      <pre><code>WNDCLASSEX wcex;
wcex.cbSize        = sizeof(WNDCLASSEX);
wcex.style         = CS_DBLCLKS;
wcex.lpfnWndProc   = WndProc;
wcex.cbClsExtra    = 0; wcex.cbWndExtra = 0;
wcex.hInstance     = hInstance;
wcex.hIcon         = LoadIcon(NULL, IDI_APPLICATION);
wcex.hCursor       = LoadCursor(NULL, IDC_ARROW);
wcex.hbrBackground = (HBRUSH)(COLOR_WINDOW + 1);
wcex.lpszMenuName  = NULL;
wcex.lpszClassName = "HelloWorldClass";
wcex.hIconSm       = wcex.hIcon;
RegisterClassEx(&amp;wcex);

HWND hWnd = CreateWindow("HelloWorldClass", "Hello, World!",
  WS_OVERLAPPEDWINDOW, CW_USEDEFAULT, 0, CW_USEDEFAULT, 0,
  NULL, NULL, hInstance, NULL);
ShowWindow(hWnd, nCmdShow);
UpdateWindow(hWnd);</code></pre>
      <p>Далее идёт цикл <code>while (GetMessage(&amp;msg, NULL, 0, 0)) { TranslateMessage(&amp;msg); DispatchMessage(&amp;msg); }</code> и оконная процедура <code>WndProc</code> (<code>WM_LBUTTONDBLCLK</code>, <code>WM_DESTROY</code> → <code>PostQuitMessage(0)</code>, <code>default: return DefWindowProc(...)</code>).</p>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте шаг минимальной Windows-программы с API-функцией:',
      pairs: [
        { left: 'Регистрация класса окна', right: 'RegisterClassEx(&wcex)' },
        { left: 'Создание экземпляра окна', right: 'CreateWindow(...)' },
        { left: 'Отображение на экране', right: 'ShowWindow(hWnd, nCmdShow)' },
        { left: 'Немедленная перерисовка', right: 'UpdateWindow(hWnd)' },
        { left: 'Обработка необработанных сообщений', right: 'DefWindowProc(...)' }
      ],
      explain: 'Все функции взяты напрямую из листинга на слайдах 13–15.'
    },
    quiz: [
      { type: 'mcq', q: 'Как называется внутренняя область окна, в которой рисует приложение?', options: ['Рабочая область (client area)', 'Строка заголовка', 'Update region', 'Неклиентская рамка'], answer: 0, explain: 'Слайд 10 подписывает её «Рабочая область окна (client area)».' },
      { type: 'input', q: 'Какая структура заполняется перед вызовом RegisterClassEx() в примере на слайде 13?', answer: 'WNDCLASSEX', synonyms: ['wndclassex'], explain: 'Поле cbSize равно sizeof(WNDCLASSEX).' },
      { type: 'tf', q: 'Имя класса окна в CreateWindow() должно совпадать со значением wcex.lpszClassName.', answer: true, explain: 'По имени класса ОС находит зарегистрированную WndProc, иконку, курсор и кисть фона.' },
      { type: 'mcq', q: 'Какое значение передаётся в CreateWindow() для выбора позиции и размера по умолчанию?', options: ['CW_USEDEFAULT', 'WS_OVERLAPPEDWINDOW', 'IDC_ARROW', 'NULL'], answer: 0, explain: 'Слайд 14: CW_USEDEFAULT.' },
      { type: 'mcq', q: 'Что делает ShowWindow(hWnd, nCmdShow)?', options: ['Задаёт видимость / состояние отображения окна', 'Удаляет окно', 'Запускает цикл сообщений', 'Регистрирует класс окна'], answer: 0, explain: 'CreateWindow создаёт окно, а ShowWindow делает его видимым.' },
      { type: 'tf', q: 'Точка входа GUI-программы в примере со слайда 13 называется WinMain.', answer: true, explain: 'int APIENTRY WinMain(hInstance, hPrevInstance, lpCmdLine, nCmdShow).' }
    ],
    oral: [
      'Все элементы окна на схеме (слайд 10) и родительское/дочернее окно',
      'Блок-схема событийного управления (6 блоков со слайда 11)',
      'Поля WNDCLASSEX и RegisterClassEx',
      'CreateWindow, ShowWindow, UpdateWindow',
      'Цикл сообщений и структура WndProc (включая DefWindowProc)'
    ]
  },

  {
    id: 'q5',
    group: 'exam',
    module: 'm2',
    num: 5,
    code: '5',
    coveredBy: 'main1',
    slides: '11–16',
    title: 'Структура программы с событийным управлением. Структура события — оконного сообщения Windows. Очередь сообщений. Цикл приема и обработки сообщений. Процедура обработки сообщений. Процедуры посылки сообщений. Синхронные и асинхронные сообщения.',
    diagrams: ['event_loop'],
    theory: `
      <h2>1. Структура сообщения MSG (слайд 12)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Поле</th><th>Тип</th><th>Назначение</th></tr></thead>
        <tbody>
          <tr><td><code>hwnd</code></td><td><code>HWND</code></td><td>Описатель окна, в котором возникло сообщение</td></tr>
          <tr><td><code>message</code></td><td><code>UINT</code></td><td>Код события: <code>WM_&lt;сообщение&gt;</code>; пользовательские начинаются с <code>WM_USER</code></td></tr>
          <tr><td><code>wParam</code>, <code>lParam</code></td><td><code>WPARAM</code>, <code>LPARAM</code></td><td>Дополнительная информация (смысл зависит от кода сообщения)</td></tr>
          <tr><td><code>time</code></td><td><code>DWORD</code></td><td>Время в мс от старта ОС до постановки в очередь</td></tr>
          <tr><td><code>pt</code></td><td><code>POINT</code></td><td>Экранные координаты курсора мыши в момент события</td></tr>
        </tbody>
      </table></div>

      <h2>2. Очередь и цикл сообщений (слайды 14–15)</h2>
      <p>ОС складывает события в очередь сообщений потока. Цикл:</p>
      <pre><code>while (GetMessage(&amp;msg, NULL, 0, 0)) { // возвращает 0 при WM_QUIT
  TranslateMessage(&amp;msg);               // клавиатурные → символьные WM_CHAR
  DispatchMessage(&amp;msg);                // вызывает WndProc окна msg.hwnd
}
return (int)msg.wParam;                 // код выхода из PostQuitMessage</code></pre>
      <p>Оконная процедура: <code>LRESULT CALLBACK WndProc(HWND hWnd, UINT message, WPARAM wParam, LPARAM lParam)</code>. Ненужные сообщения обязательно передаются в <code>DefWindowProc</code>.</p>

      <h2>3. Синхронные и асинхронные сообщения (слайд 16)</h2>
      <ul>
        <li><strong>Асинхронные</strong> (ставятся в очередь, отправитель <em>не ждёт</em>): <code>PostMessage(hWnd, Msg, wParam, lParam)</code>, <code>PostThreadMessage(idThread, Msg, wParam, lParam)</code>, <code>PostQuitMessage(nExitCode)</code>.</li>
        <li><strong>Синхронное</strong> (обходит очередь, напрямую вызывает <code>WndProc</code> и <em>ждёт результата</em> <code>LRESULT</code>): <code>SendMessage(hWnd, Msg, wParam, lParam)</code>.</li>
      </ul>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите функции посылки сообщений на синхронные и асинхронные:',
      groups: ['Синхронная (ждёт WndProc)', 'Асинхронные (ставят в очередь)'],
      items: [
        { text: 'SendMessage()', group: 0 },
        { text: 'PostMessage()', group: 1 },
        { text: 'PostThreadMessage()', group: 1 },
        { text: 'PostQuitMessage()', group: 1 }
      ],
      explain: 'SendMessage ждёт завершения оконной процедуры; семейство Post* возвращает управление сразу.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое поле struct MSG хранит время постановки сообщения в очередь?', options: ['time (DWORD, в мс с запуска системы)', 'pt', 'wParam', 'hwnd'], answer: 0, explain: 'Слайд 12: DWORD time — время в миллисекундах с момента запуска системы.' },
      { type: 'tf', q: 'Поле pt в struct MSG хранит координаты курсора в клиентской области окна.', answer: false, explain: 'Слайд 12: «в экранных координатах».' },
      { type: 'mcq', q: 'Какую роль выполняет TranslateMessage(&msg)?', options: ['Преобразует нажатия клавиш в символьные сообщения (WM_CHAR)', 'Отправляет сообщение в WndProc', 'Стирает фон окна', 'Закрывает очередь сообщений'], answer: 0, explain: 'Без TranslateMessage приложение не получит WM_CHAR и др.' },
      { type: 'input', q: 'Какая функция синхронно отправляет сообщение окну и возвращает LRESULT?', answer: 'SendMessage', synonyms: ['sendmessage()'], explain: 'Слайд 16: LRESULT SendMessage(HWND, UINT, WPARAM, LPARAM).' },
      { type: 'tf', q: 'PostThreadMessage() позволяет отправить сообщение конкретному потоку по его idThread.', answer: true, explain: 'Первый параметр — DWORD idThread.' },
      { type: 'mcq', q: 'Что возвращает GetMessage() при получении WM_QUIT?', options: ['0 (цикл while завершается)', '1', 'WM_USER', 'LRESULT'], answer: 0, explain: 'Именно поэтому условие while (GetMessage(...)) завершает работу программы.' }
    ],
    oral: [
      'Схема событийной программы (инициализация → цикл → деинициализация)',
      'Все 6 полей struct MSG и константа WM_USER',
      'Работа GetMessage, TranslateMessage, DispatchMessage и код выхода msg.wParam',
      'Сигнатура WndProc и назначение DefWindowProc',
      'Различие PostMessage / PostThreadMessage / PostQuitMessage и SendMessage'
    ]
  },

  {
    id: 'q6',
    group: 'exam',
    module: 'm2',
    num: 6,
    code: '6',
    slides: '18–19 (+ справка по фокусу)',
    title: 'Ввод данных с манипулятора «мышь». Обработка сообщений мыши. Ввод данных с клавиатуры. Понятие фокуса ввода. Обработка сообщений от клавиатуры.',
    diagrams: ['event_loop'],
    theory: `
      <h2>1. Сообщения мыши (слайд 18)</h2>
      <ul>
        <li>Основные коды: <code>WM_LBUTTONDOWN</code>, <code>WM_LBUTTONUP</code>, <code>WM_MOUSEMOVE</code>.</li>
        <li>Двойной щелчок: <code>WM_LBUTTONDBLCLK</code> приходит только при установленном флаге класса окна <code>CS_DBLCLKS</code>.</li>
        <li><code>wParam</code> — состояние кнопок мыши и клавиш <code>Ctrl</code> и <code>Shift</code>.</li>
        <li><code>lParam</code> — <strong>младшие 2 байта</strong> кодируют координату <code>X</code>, <strong>старшие 2 байта</strong> — координату <code>Y</code> (в клиентской области; справочно извлекаются макросами <code>GET_X_LPARAM</code> / <code>GET_Y_LPARAM</code>).</li>
      </ul>

      <h2>2. Сообщения клавиатуры (слайд 19)</h2>
      <ul>
        <li>Обычные клавиши: <code>WM_KEYDOWN</code>, <code>WM_KEYUP</code>.</li>
        <li>Системные (с удерживаемой клавишей <code>Alt</code>): <code>WM_SYSKEYDOWN</code>, <code>WM_SYSKEYUP</code>.</li>
        <li><code>wParam</code> — <strong>виртуальный код клавиши</strong> <code>VK_X</code>.</li>
        <li><code>lParam</code> содержит: счётчик повтора, индикатор расширенной клавиши, системной клавиши (удерживался ли <code>Alt</code>), предыдущего состояния (была ли нажата ранее), индикатор текущего состояния.</li>
        <li><code>TranslateMessage</code> порождает символьные сообщения: <code>WM_CHAR</code>, <code>WM_DEADCHAR</code>, <code>WM_SYSCHAR</code>, <code>WM_SYSDEADCHAR</code>.</li>
        <li>Проверка состояния клавиш (например, <code>Ctrl</code>, <code>Shift</code>): <code>short GetKeyState(int vKey)</code> и <code>GetAsyncKeyState(int vKey)</code>.</li>
        <li>Горячие клавиши: <code>TranslateAccelerators</code> → формирует <code>WM_COMMAND</code>.</li>
      </ul>

      <h2>3. Понятие фокуса ввода</h2>
      <p><strong>Фокус ввода</strong> определяет, какое конкретное окно (в том числе дочерний элемент управления) получает сообщения клавиатуры в данный момент.</p>
      <div class="callout callout-note"><div class="callout-title">📌 Справочное дополнение</div>Слайды 18–19 не выписывают функции фокуса. Справочно: установка — <code>SetFocus(hWnd)</code>; уведомления о получении и потере — <code>WM_SETFOCUS</code> и <code>WM_KILLFOCUS</code>.</div>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте параметр или функцию обработки ввода с её ролью:',
      pairs: [
        { left: 'lParam в WM_MOUSEMOVE', right: 'Младшие 2 байта = X, старшие 2 байта = Y' },
        { left: 'wParam в WM_KEYDOWN', right: 'Виртуальный код клавиши VK_X' },
        { left: 'TranslateMessage()', right: 'Генерирует WM_CHAR / WM_DEADCHAR / WM_SYSCHAR' },
        { left: 'TranslateAccelerators()', right: 'Преобразует горячие клавиши в WM_COMMAND' },
        { left: 'WM_SYSKEYDOWN', right: 'Нажатие клавиши при удерживаемом Alt' }
      ],
      explain: 'Все 5 фактов прямо указаны на слайдах 18 и 19.'
    },
    quiz: [
      { type: 'mcq', q: 'Какие координаты кодируют старшие 2 байта lParam в сообщениях мыши?', options: ['Координату Y', 'Координату X', 'Время события', 'Состояние клавиши Shift'], answer: 0, explain: 'Слайд 18: младшие 2 байта — X, старшие — Y.' },
      { type: 'tf', q: 'WM_SYSKEYDOWN и WM_SYSKEYUP относятся к комбинациям с клавишей Ctrl.', answer: false, explain: 'Слайд 19: WM_SYSKEYDOWN / WM_SYSKEYUP — с клавишей Alt.' },
      { type: 'input', q: 'Какое сообщение формирует TranslateAccelerators при нажатии горячей клавиши?', answer: 'WM_COMMAND', synonyms: ['wm command'], explain: 'Слайд 19: TranslateAccelerators – WM_COMMAND.' },
      { type: 'mcq', q: 'Какие функции позволяют узнать текущее состояние клавиш Ctrl и Shift?', options: ['GetKeyState / GetAsyncKeyState', 'GetDC / ReleaseDC', 'SetTimer / KillTimer', 'InvalidateRect / ValidateRect'], answer: 0, explain: 'Слайд 19.' },
      { type: 'mcq', q: 'Какой тип кода клавиши передаётся в wParam при WM_KEYDOWN?', options: ['Виртуальный код клавиши VK_X', 'Символ ASCII/Unicode', 'Экранная координата X', 'Уровень IRQL'], answer: 0, explain: 'Символ приходит уже после TranslateMessage в WM_CHAR.' },
      { type: 'tf', q: 'Чтобы окно получило WM_LBUTTONDBLCLK, достаточно обработать его в switch без изменения стиля класса.', answer: false, explain: 'Требуется флаг CS_DBLCLKS в WNDCLASSEX.style.' }
    ],
    oral: [
      'Сообщения мыши (включая CS_DBLCLKS), раскладка wParam и lParam (X/Y)',
      'Клавиатурные сообщения: WM_KEYDOWN/UP, WM_SYSKEYDOWN/UP (Alt)',
      'Содержание wParam (VK_X) и lParam (5 индикаторов со слайда 19)',
      'TranslateMessage (WM_CHAR, DEADCHAR, SYSCHAR), GetKeyState/GetAsyncKeyState, TranslateAccelerators (WM_COMMAND)',
      'Понятие фокуса ввода (+ справочно SetFocus, WM_SETFOCUS/KILLFOCUS)'
    ]
  },

  {
    id: 'q7',
    group: 'exam',
    module: 'm2',
    num: 7,
    code: '7',
    coveredBy: 'main1',
    slides: '20–21',
    title: 'Вывод информации в окно. Механизм перерисовки окна. Понятие области обновления окна. Операции с областью обновления окна.',
    diagrams: ['paint_cycle'],
    theory: `
      <h2>1. Область обновления (UPDATE REGION) (слайд 20)</h2>
      <p>ОС не требует перерисовывать окно в произвольный момент: при изменении или перекрытии окна помечается недействительная область — <strong>UPDATE REGION</strong>. Когда она непуста, в очередь (с низким приоритетом) поступает сообщение <code>WM_PAINT</code> для клиентской части (и <code>WM_NCPAINT</code> — для рамки и заголовка).</p>

      <h2>2. Операции с областью обновления</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Функция</th><th>Действие</th></tr></thead>
        <tbody>
          <tr><td><code>bool InvalidateRect(HWND, const RECT*, bool bErase)</code></td><td>Добавляет прямоугольник в update region (<code>NULL</code> — вся область); <code>bErase</code> — слать ли <code>WM_ERASEBKGND</code></td></tr>
          <tr><td><code>bool ValidateRect(HWND, const RECT*)</code></td><td>Парная: исключает прямоугольник из update region</td></tr>
          <tr><td><code>bool InvalidateRgn(HWND, HRGN, bool bErase)</code></td><td>Добавляет произвольный регион в update region</td></tr>
          <tr><td><code>bool ValidateRgn(HWND, HRGN)</code></td><td>Парная: исключает регион из update region</td></tr>
          <tr><td><code>void UpdateWindow(HWND)</code></td><td>Немедленный вызов <code>WM_NCPAINT</code> и <code>WM_PAINT</code> (в обход очереди)</td></tr>
        </tbody>
      </table></div>

      <h2>3. Обработка WM_PAINT и рисование вне его (слайд 21)</h2>
      <ul>
        <li>Внутри <code>WM_PAINT</code>: <code>HDC BeginPaint(HWND, PAINTSTRUCT*)</code> (шлёт <code>WM_ERASEBKGND</code> при нужде) → рисование (<code>Ellipse</code>, <code>Rectangle</code>…) → <code>bool EndPaint(HWND, const PAINTSTRUCT*)</code>.</li>
        <li>В любой момент времени (вне <code>WM_PAINT</code>): <code>HDC GetDC(HWND)</code> → рисование → <code>int ReleaseDC(HWND, HDC)</code>. Такое изображение пропадёт при следующей перерисовке, если не продублировано в <code>WM_PAINT</code>.</li>
        <li>Флаг класса окна <code>CS_OWNDC</code> выделяет окну собственный постоянный контекст устройства.</li>
      </ul>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите функции по их роли в механизме перерисовки:',
      groups: ['Управление UPDATE REGION', 'Получение/освобождение DC'],
      items: [
        { text: 'InvalidateRect()', group: 0 },
        { text: 'ValidateRgn()', group: 0 },
        { text: 'UpdateWindow()', group: 0 },
        { text: 'BeginPaint() / EndPaint()', group: 1 },
        { text: 'GetDC() / ReleaseDC()', group: 1 }
      ],
      explain: 'Первая группа формирует/очищает недействительную область и запускает WM_PAINT; вторая выдаёт HDC для рисования.'
    },
    quiz: [
      { type: 'mcq', q: 'За что отвечает флаг bErase в функции InvalidateRect?', options: ['Посылать ли WM_ERASEBKGND перед WM_PAINT', 'Удалять ли окно после перерисовки', 'Менять ли цвет кисти', 'Перерисовывать ли неклиентскую рамку'], answer: 0, explain: 'Слайд 20: bErase — посылать WM_ERASEBKGND перед WM_PAINT.' },
      { type: 'mcq', q: 'Какое сообщение отвечает за перерисовку неклиентской области (рамки, заголовка)?', options: ['WM_NCPAINT', 'WM_PAINT', 'WM_ERASEBKGND', 'WM_CHAR'], answer: 0, explain: 'NC = Non-Client.' },
      { type: 'tf', q: 'ValidateRect() добавляет прямоугольник в область обновления окна.', answer: false, explain: 'Добавляет InvalidateRect(), а ValidateRect() — парная процедура, помечающая область как уже актуальную.' },
      { type: 'input', q: 'Какая функция немедленно вызывает WM_NCPAINT и WM_PAINT (слайд 20)?', answer: 'UpdateWindow', synonyms: ['updatewindow()'], explain: 'Используется сразу после ShowWindow или при срочном обновлении.' },
      { type: 'tf', q: 'GetDC() и ReleaseDC() следует вызывать внутри обработчика WM_PAINT вместо BeginPaint/EndPaint.', answer: false, explain: 'GetDC не валидирует update region, что приведёт к бесконечному потоку WM_PAINT!' },
      { type: 'mcq', q: 'Какой флаг класса окна закрепляет за окном собственный контекст устройства?', options: ['CS_OWNDC', 'CS_DBLCLKS', 'WS_OVERLAPPEDWINDOW', 'MB_OK'], answer: 0, explain: 'Слайд 21.' }
    ],
    oral: [
      'Понятие UPDATE REGION и связь с WM_PAINT / WM_NCPAINT / WM_ERASEBKGND',
      'InvalidateRect/ValidateRect, InvalidateRgn/ValidateRgn, роль bErase',
      'UpdateWindow — немедленная перерисовка',
      'BeginPaint/EndPaint внутри WM_PAINT vs GetDC/ReleaseDC вне его, CS_OWNDC'
    ]
  },

  {
    id: 'q8',
    group: 'exam',
    module: 'm2',
    num: 8,
    code: '8',
    slides: '21–23',
    title: 'Принципы построения графической подсистемы ОС Windows. Понятие контекста устройства. Вывод графической информации на физическое устройство. Управление цветом. Палитры цветов. Графические инструменты. Рисование геометрических фигур.',
    diagrams: ['paint_cycle'],
    theory: `
      <h2>1. Контекст устройства (DC — Device Context) (слайды 21, 23)</h2>
      <p>GDI (<code>Gdi32.dll</code> / <code>Win32k.sys</code>) изолирует программу от конкретного экрана или принтера через <strong>контекст устройства (<code>HDC</code>)</strong>. В любой момент времени в DC выбрано ровно по одному объекту каждого типа (слайд 23):</p>
      <p><code>DC = 1 Bitmap + 1 Region + 1 Pen + 1 Brush + 1 Palette + 1 Font</code>.</p>
      <p>Рисование выполняется вызовами геометрических примитивов, принимающих <code>HDC</code>: <code>Ellipse(HDC, x1, y1, x2, y2)</code>, <code>Rectangle(HDC, x1, y1, x2, y2)</code> и др. (с использованием текущих пера и кисти).</p>

      <h2>2. Управление цветом и палитры (слайд 22)</h2>
      <ul>
        <li>Тип цвета: <code>typedef DWORD COLORREF;</code></li>
        <li>Макрос формирования (формат <code>0x00BBGGRR</code>!): <code>COLORREF color = RGB(255, 0, 0); // 0x000000FF</code></li>
        <li>Извлечение компонент: <code>GetRValue(rgb)</code>, <code>GetGValue(rgb)</code>, <code>GetBValue(rgb)</code>.</li>
        <li>Ближайший доступный цвет устройства: <code>GetNearestColor(HDC, COLORREF)</code>.</li>
        <li>Цвет фона: <code>SetBkColor(HDC, COLORREF)</code>, <code>GetBkColor(HDC)</code>.</li>
        <li><strong>Палитры</strong> (для устройств с ограниченным числом цветов): структура <code>LOGPALETTE</code>, функции <code>CreatePalette</code>, <code>SetPaletteEntries</code>, <code>GetPaletteEntries</code>, <code>SelectPalette</code>, <code>RealizePalette</code>, <code>DeleteObject</code>.</li>
      </ul>

      <h2>3. Графические инструменты GDI (слайд 23)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Инструмент</th><th>Структура</th><th>Создание</th></tr></thead>
        <tbody>
          <tr><td>Перо (<code>HPEN</code>)</td><td><code>LOGPEN</code></td><td><code>CreatePenIndirect</code>, <code>CreatePen</code></td></tr>
          <tr><td>Кисть (<code>HBRUSH</code>)</td><td><code>LOGBRUSH</code></td><td><code>CreateBrushIndirect</code>, <code>CreateBrush</code> (в WinAPI <code>CreateSolidBrush</code> и др.)</td></tr>
          <tr><td>Шрифт (<code>HFONT</code>)</td><td><code>LOGFONT</code></td><td><code>CreateFontIndirect</code>, <code>CreateFont</code></td></tr>
        </tbody>
      </table></div>
      <p>Стандартные объекты: <code>GetStockObject(int)</code>. Выбор в DC: <code>SelectObject(HDC, HANDLE)</code> (возвращает предыдущий объект — его нужно сохранить!). Удаление созданных инструментов: <code>DeleteObject(HANDLE)</code> (после возврата старого объекта в DC!).</p>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте функцию GDI с её действием:',
      pairs: [
        { left: 'RGB(255, 0, 0)', right: 'Возвращает 0x000000FF (красный цвет в COLORREF)' },
        { left: 'GetStockObject()', right: 'Возвращает стандартное перо, кисть или шрифт' },
        { left: 'SelectObject(hdc, obj)', right: 'Выбирает инструмент в DC и возвращает прежний' },
        { left: 'RealizePalette()', right: 'Отображает логическую палитру в системную' },
        { left: 'DeleteObject(obj)', right: 'Удаляет созданный GDI-объект' }
      ],
      explain: 'Слайды 22 и 23 описывают цвет, палитры и полный цикл работы с инструментами GDI.'
    },
    quiz: [
      { type: 'input', q: 'Какое шестнадцатеричное значение даст макрос RGB(255, 0, 0) (слайд 22)?', answer: '0x000000FF', synonyms: ['0x0000ff', '0xff'], explain: 'COLORREF хранит байты в порядке 0x00BBGGRR, поэтому красный — в младшем байте.' },
      { type: 'mcq', q: 'Сколько объектов каждого типа (Bitmap, Region, Pen, Brush, Palette, Font) одновременно выбрано в DC?', options: ['По 1 объекту каждого типа', 'Неограниченно', 'По 2 (активный и резервный)', 'Только Pen и Brush'], answer: 0, explain: 'Формула слайда 23: DC = 1 Bitmap, 1 Region, 1 Pen, 1 Brush, 1 Palette, 1 Font.' },
      { type: 'tf', q: 'Созданное перо HPEN можно безопасно удалить через DeleteObject, пока оно выбрано в активный DC.', answer: false, explain: 'Сначала нужно выбрать прежний объект обратно через SelectObject, иначе возможна утечка/ошибка.' },
      { type: 'mcq', q: 'Какая функция возвращает ближайший цвет, физически поддерживаемый устройством?', options: ['GetNearestColor()', 'GetRValue()', 'SetBkColor()', 'GetStockObject()'], answer: 0, explain: 'Слайд 22.' },
      { type: 'mcq', q: 'Какая структура описывает логическую палитру цветов?', options: ['LOGPALETTE', 'LOGBRUSH', 'PAINTSTRUCT', 'MSG'], answer: 0, explain: 'LOGPALETTE → CreatePalette → SelectPalette → RealizePalette.' },
      { type: 'tf', q: 'На слайде 22 тип COLORREF определён как typedef DWORD COLORREF.', answer: true, explain: 'Это 32-битное целое число.' }
    ],
    oral: [
      'Формула состава DC (6 объектов по 1 шт.)',
      'COLORREF, RGB(255,0,0) = 0x000000FF, GetR/G/BValue, GetNearestColor, Set/GetBkColor',
      'Работа с палитрами (LOGPALETTE → Create → Set/GetEntries → Select → Realize → DeleteObject)',
      'HPEN / HBRUSH / HFONT (LOG*, Create*Indirect, GetStockObject)',
      'Цикл SelectObject (сохранить старый) → рисование (Ellipse/Rectangle) → вернуть → DeleteObject'
    ]
  },

  {
    id: 'q9',
    group: 'exam',
    module: 'm2',
    num: 9,
    code: '9',
    slides: '24–28',
    title: 'Растровые изображения. Виды растровых изображений. Значки и курсоры. Способ вывода растровых изображений с эффектом прозрачного фона. Аппаратно-зависимые и аппаратно-независимые растровые изображения. Операции с растровыми изображениями. Вывод растровых изображений.',
    diagrams: ['gdi_bitmap'],
    theory: `
      <h2>1. Виды растровых изображений и прозрачный фон (слайд 24)</h2>
      <ul>
        <li><strong>Bitmap</strong> — базовый формат растрового изображения.</li>
        <li><strong>Icon (значок)</strong> — две маски: <strong>AND-маска</strong> и <strong>XOR-маска</strong>.</li>
        <li><strong>Cursor (курсор)</strong> — две маски + точка касания (<strong>Hot Spot</strong>).</li>
      </ul>
      <p><strong>Эффект прозрачного фона:</strong> <strong>AND-маска</strong> (монохромная) кодирует фигуру <code>0</code>, прозрачный фон — <code>1</code> и «вырезает чёрную дыру» на экране. <strong>XOR-маска</strong> (цветная) кодирует фигуру цветом, фон — <code>0</code> и врезает фигуру на место «чёрной дыры».</p>

      <h2>2. DDB и DIB (слайд 25)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Тип</th><th>Устройство</th><th>Плюсы / минусы и назначение</th></tr></thead>
        <tbody>
          <tr><td><strong>DDB</strong> (Device-Dependent Bitmap)</td><td>Точки прямо соответствуют пикселям экрана/поверхности</td><td>Быстрый, но не универсальный</td></tr>
          <tr><td><strong>DIB</strong> (Device-Independent Bitmap)</td><td>Таблица цветов и изображение хранятся раздельно (1, 4, 8, 16, 24 бит/пиксель)</td><td>Медленнее, но универсальный; для хранения на диске; возможно сжатие <strong>RLE</strong> (Run Length Encoding)</td></tr>
        </tbody>
      </table></div>

      <h2>3. Операции и вывод Bitmap (слайды 26–28)</h2>
      <p>Загрузка/копирование: <code>LoadBitmap</code>, <code>LoadIcon</code>, <code>LoadCursor</code>, универсальная <code>LoadImage</code>, <code>CopyImage</code>. Значки и курсоры выводятся напрямую через <code>DrawIcon</code> / <code>DrawIconEx</code>.</p>
      <p><strong>Вывести Bitmap одной функцией нельзя!</strong> Нужен <em>memory DC</em>:</p>
      <pre><code>void ShowBitmap(HWND hWnd, HBITMAP hBmp) {
  HDC winDC = GetDC(hWnd);
  HDC memDC = CreateCompatibleDC(winDC);
  HBITMAP oldBmp = (HBITMAP)SelectObject(memDC, hBmp);
  BitBlt(winDC, 10, 10, 64, 64, memDC, 0, 0, SRCCOPY);
  SelectObject(memDC, oldBmp);
  DeleteDC(memDC);
  ReleaseDC(hWnd, winDC);
}</code></pre>
      <p>Функции вывода (слайд 28): <code>BitBlt</code> (копирование 1:1 с растровой операцией <code>dwRop</code>), <code>StretchBlt</code> (с масштабированием), <code>AlphaBlend</code> (полупрозрачность, <code>BLENDFUNCTION</code>), <code>StretchDIBits</code> (вывод DIB прямо из массива <code>lpBits</code> и <code>BITMAPINFO</code>).</p>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите свойства между AND-маской и XOR-маской значка/курсора:',
      groups: ['AND-маска', 'XOR-маска'],
      items: [
        { text: 'Монохромная', group: 0 },
        { text: 'Фигура кодируется нулём, фон — единицей', group: 0 },
        { text: 'Вырезает «чёрную дыру» на экране', group: 0 },
        { text: 'Цветная', group: 1 },
        { text: 'Фигура кодируется цветом, фон — нулём', group: 1 },
        { text: 'Врезает фигуру на место дыры', group: 1 }
      ],
      explain: 'AND очищает область под фигуру (0), не трогая фон (1); XOR рисует цвет (0 не меняет фон).'
    },
    quiz: [
      { type: 'mcq', q: 'Чем курсор (Cursor) отличается от значка (Icon) на слайде 24?', options: ['Наличием точки касания — Hot Spot', 'Отсутствием AND-маски', 'Использованием RLE-сжатия', 'Хранением только 24-битного цвета'], answer: 0, explain: 'Курсор содержит две маски и точку касания Hot Spot.' },
      { type: 'mcq', q: 'Какой формат Bitmap применяется для хранения изображения на диске?', options: ['DIB (Device-Independent Bitmap)', 'DDB (Device-Dependent Bitmap)', 'HICON', 'LOGFONT'], answer: 0, explain: 'DIB универсален, хранит таблицу цветов отдельно и поддерживает RLE.' },
      { type: 'input', q: 'Как называется алгоритм сжатия, упомянутый для DIB на слайде 25 (аббревиатура)?', answer: 'RLE', synonyms: ['run length encoding'], explain: 'Run Length Encoding.' },
      { type: 'tf', q: 'Bitmap можно вывести в окно одним вызовом DrawIcon().', answer: false, explain: 'DrawIcon выводит значки и курсоры; для Bitmap нужны CreateCompatibleDC → SelectObject → BitBlt.' },
      { type: 'mcq', q: 'Какая функция выводит DIB непосредственно из массива байтов пикселей и структуры BITMAPINFO?', options: ['StretchDIBits()', 'BitBlt()', 'AlphaBlend()', 'LoadImage()'], answer: 0, explain: 'Слайд 28.' },
      { type: 'mcq', q: 'Какая функция выполняет вывод растра с учётом альфа-смешивания (BLENDFUNCTION)?', options: ['AlphaBlend()', 'StretchBlt()', 'CopyImage()', 'BitBlt()'], answer: 0, explain: 'Слайд 28.' }
    ],
    oral: [
      '3 вида растровых изображений: Bitmap, Icon, Cursor (+ Hot Spot)',
      'Механизм прозрачности через AND-маску (0/1) и XOR-маску (цвет/0)',
      'Сравнение DDB и DIB (глубина 1/4/8/16/24 бит, RLE)',
      'LoadBitmap/Icon/Cursor, LoadImage, CopyImage, DrawIcon/Ex',
      'Пошаговый код ShowBitmap (memory DC → BitBlt → очистка) + StretchBlt, AlphaBlend, StretchDIBits'
    ]
  },

  {
    id: 'q10',
    group: 'exam',
    module: 'm2',
    num: 10,
    code: '10',
    slides: '29 (+ справочное дополнение)',
    title: 'Библиотека работы с двумерной графикой Direct2D. Инициализация библиотеки. Фабрика графических объектов библиотеки Direct2D. Вывод графики средствами библиотеки Direct2D.',
    diagrams: ['arch_full'],
    theory: `
      <div class="callout callout-note"><div class="callout-title">📌 Важная пометка по источнику</div>На слайде 29 указан только заголовок «Библиотека Direct2D» и две ссылки на MSDN (<em>Direct2D QuickStart</em> и <em>Direct2D Application</em>) — прототипы функций в самой презентации не приведены. Ниже дано <strong>краткое справочное изложение</strong> стандартной модели Direct2D (как в конспекте к экзамену).</div>

      <h2>1. Назначение и основные сущности (справочно)</h2>
      <p><strong>Direct2D</strong> — современный COM-интерфейс Windows для аппаратно-ускоренной двумерной векторной графики, текста и растров (пришедший на смену классическому GDI в задачах высокопроизводительного рендеринга).</p>
      <ul>
        <li><strong>Фабрика (<code>ID2D1Factory</code>)</strong> — создаётся через <code>D2D1CreateFactory()</code>. Порождает аппаратно-независимые ресурсы (геометрии, стили обводки) и целевые объекты рисования, задаёт режим многопоточности.</li>
        <li><strong>Render target (<code>ID2D1HwndRenderTarget</code>)</strong> — цель рисования, привязанная к окну (<code>HWND</code>). Порождает аппаратно-зависимые ресурсы (кисти <code>ID2D1Brush</code>, растры) и управляет сеансом вывода.</li>
      </ul>

      <h2>2. Порядок инициализации и вывода графики (справочно)</h2>
      <ol class="steps-list">
        <li><div>Создать фабрику вызовом <code>D2D1CreateFactory()</code>.</div></li>
        <li><div>Создать целевой объект рисования для окна — <code>ID2D1HwndRenderTarget</code> (<code>CreateHwndRenderTarget</code>).</div></li>
        <li><div>Создать графические ресурсы: кисти (<code>ID2D1SolidColorBrush</code> / <code>ID2D1Brush</code>), геометрии и т. п.</div></li>
        <li><div>В <code>WM_PAINT</code> начать сеанс рисования вызовом <code>BeginDraw()</code>.</div></li>
        <li><div>Выполнить примитивы: <code>Clear</code>, <code>DrawLine</code>, <code>DrawRectangle</code>, <code>FillRectangle</code>, <code>DrawEllipse</code>.</div></li>
        <li><div>Завершить кадр вызовом <code>EndDraw()</code> и при потере устройства (<code>D2DERR_RECREATE_TARGET</code>) пересоздать ресурсы.</div></li>
        <li><div>Освободить COM-интерфейсы (<code>Release()</code>) при завершении работы.</div></li>
      </ol>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте справочную последовательность работы с Direct2D:',
      steps: [
        'Создать фабрику D2D1CreateFactory()',
        'Создать цель рисования ID2D1HwndRenderTarget для HWND',
        'Создать кисти (ID2D1Brush) и геометрии',
        'Открыть кадр вызовом BeginDraw()',
        'Нарисовать примитивы (DrawLine, FillRectangle, DrawEllipse)',
        'Закрыть кадр вызовом EndDraw() и проверить ошибку устройства'
      ],
      explain: 'Стандартная схема COM-интерфейса Direct2D (справочно по документации, ссылка на которую дана на слайде 29).'
    },
    quiz: [
      { type: 'tf', q: 'На слайде 29 приведены полные прототипы всех функций Direct2D.', answer: false, explain: 'Слайд 29 содержит только заголовок и две ссылки (Direct2D QuickStart, Direct2D Application).' },
      { type: 'mcq', q: 'С какой функции начинается создание фабрики Direct2D (справочно)?', options: ['D2D1CreateFactory()', 'CreateCompatibleDC()', 'BeginPaint()', 'RegisterClassEx()'], answer: 0, explain: 'Фабрика ID2D1Factory создаётся через D2D1CreateFactory().' },
      { type: 'mcq', q: 'Какой объект Direct2D связывает вывод графики с конкретным окном HWND (справочно)?', options: ['ID2D1HwndRenderTarget', 'WNDCLASSEX', 'HBITMAP', 'LOGPALETTE'], answer: 0, explain: 'Render target определяет поверхность вывода и управляет кистями.' },
      { type: 'input', q: 'Какая пара методов открывает и закрывает сеанс рисования в Render Target (укажите первый)?', answer: 'BeginDraw', synonyms: ['begindraw()'], explain: 'Аналог BeginPaint/EndPaint в Direct2D — пара BeginDraw() / EndDraw().' },
      { type: 'mcq', q: 'На каком уровне основана архитектура API Direct2D (справочно)?', options: ['COM-интерфейсы с аппаратным ускорением', 'Прямые вызовы NtDll.dll', 'Стек драйверов IRP', 'Очередь оконных таймеров'], answer: 0, explain: 'Все ресурсы Direct2D — COM-объекты, освобождаемые методом Release().' },
      { type: 'tf', q: 'В Direct2D после EndDraw() не нужно учитывать возможность потери устройства/ресурсов.', answer: false, explain: 'При D2DERR_RECREATE_TARGET необходимо пересоздать render target и зависимые кисти.' }
    ],
    oral: [
      'Оговорка: на слайде 29 только ссылки; далее — справочная модель',
      'Назначение Direct2D (двумерная аппаратно-ускоренная графика)',
      'Роль фабрики ID2D1Factory (D2D1CreateFactory) и Render Target (ID2D1HwndRenderTarget)',
      'Шаги: CreateFactory → RenderTarget → Brush → BeginDraw → примитивы → EndDraw → Release'
    ]
  }
);