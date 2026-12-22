/* ==========================================================================
   Экзаменационные вопросы 51–58 (модули m9 и m10)
   Источник: слайды К. А. Суркова и В. А. Савёнка (185 слайдов).
   ========================================================================== */
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
  {
    id: 'q51',
    group: 'exam',
    module: 'm9',
    num: 51,
    code: '51',
    coveredBy: 'main10',
    slides: '152–153, 160–164',
    title: 'Понятие пакета ввода-вывода (IRP). Структура пакета ввода-вывода. Схема обработки пакета ввода-вывода при выполнении чтения-записи файла.',
    diagrams: ['irp_stack', 'irp_async_rw'],
    theory: `
      <h2>1. Кратко об IRP (слайды 152–153)</h2>
      <p><strong>IRP (Input-Output Request Packet)</strong> — единый запрос ввода-вывода (память из look-aside в non-paged пуле). Состоит из фиксированной части (<code>MdlAddress</code>, <code>AssociatedIrp.SystemBuffer</code>, <code>UserBuffer</code>, <code>IoStatus</code>, <code>StackCount</code>, <code>CancelRoutine</code>, <code>Tail.Overlay.OriginalFileObject</code>, <code>Tail.Overlay.Thread</code>) и массива <code>IO_STACK_LOCATION</code>.</p>

      <h2>2. Алгоритм обработки IRP при чтении-записи файла (8 шагов, слайды 160–164)</h2>
      <ol class="steps-list">
        <li><div>I/O Manager передаёт драйверу ФС пакет IRP на чтение/запись. Драйвер смотрит свою запись <code>IO_STACK_LOCATION</code> и определяет операцию.</div></li>
        <li><div>Драйвер ФС либо создаёт <strong>собственные IRP</strong> через <code>IoAllocateIrp()</code>, либо формирует <code>IO_STACK_LOCATION</code> для нижнего драйвера через <code>IoGetNextIrpStackLocation()</code>.</div></li>
        <li><div>Для собственных IRP драйвер регистрирует <code>ZzzIoCompletion()</code>, которая <strong>удалит их сама</strong> (золотое правило: <em>каждый драйвер удаляет свои IRP сам</em>, I/O Manager удаляет только свой!). Затем ФС ставит <code>CompletionRoutine</code> (<code>XxxIoCompletion</code>), заполняет следующий слот стека и вызывает <code>IoCallDriver()</code>.</div></li>
        <li><div>Управление получает <code>YyyDispatchRead/Write()</code> драйвера устройства. Не имея возможности завершить операцию синхронно, драйвер вызывает <strong><code>IoMarkIrpPending()</code></strong>.</div></li>
        <li><div>I/O Manager узнаёт, что драйвер занят, и ставит IRP в <strong>очередь к объекту <code>DEVICE_OBJECT</code></strong> драйвера.</div></li>
        <li><div>Когда устройство освобождается, срабатывает <strong>ISR</strong>. Она находит IRP в очереди и вызовом <strong><code>IoRequestDpc()</code></strong> ставит DPC на более низкий IRQL (<code>2</code>).</div></li>
        <li><div><strong>DPC</strong> вызывает <strong><code>IoStartNextPacket()</code></strong>, извлекает IRP, завершает ввод-вывод, записывает статус в <code>IRP.IoStatus</code> и вызывает <strong><code>IoCompleteRequest()</code></strong>.</div></li>
        <li><div>В каждом драйвере стека вверх вызывается <code>XxxIoCompletion()</code> (ФС проверяет статус: повторяет запрос при сбое либо удаляет свои IRP). В конце I/O Manager возвращает вызывающему потоку <strong><code>NTSTATUS</code></strong>.</div></li>
      </ol>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте асинхронную обработку чтения-записи файла (слайды 160–164):',
      steps: [
        'Драйвер ФС вызывает IoGetNextIrpStackLocation(), IoSetCompletionRoutine() и IoCallDriver()',
        'Драйвер устройства помечает IRP функцией IoMarkIrpPending()',
        'IRP ставится в очередь к объекту DEVICE_OBJECT драйвера устройства',
        'При готовности устройства ISR вызывает IoRequestDpc()',
        'DPC вызывает IoStartNextPacket(), ставит IoStatus и вызывает IoCompleteRequest()',
        'XxxIoCompletion в ФС проверяет статус и I/O Manager возвращает NTSTATUS'
      ],
      explain: 'Полный цикл слайдов 160–164.'
    },
    quiz: [
      { type: 'mcq', q: 'Какая функция вызывается драйвером устройства, если чтение/запись нельзя выполнить синхронно?', options: ['IoMarkIrpPending()', 'IoFreeIrp()', 'IoAllocateMdl()', 'IoConnectInterrupt()'], answer: 0, explain: 'Слайд 162.' },
      { type: 'mcq', q: 'Какую функцию вызывает ISR драйвера устройства для переноса обработки IRP на IRQL = 2?', options: ['IoRequestDpc()', 'IoStartNextPacket()', 'IoCompleteRequest()', 'IoCallDriver()'], answer: 0, explain: 'Слайд 162.' },
      { type: 'tf', q: 'За освобождение собственных IRP, созданных драйвером ФС через IoAllocateIrp(), отвечает драйвер ФС.', answer: true, explain: 'Слайд 161: для этого он регистрирует ZzzIoCompletion().' },
      { type: 'input', q: 'Какую функцию вызывает DPC, чтобы извлечь следующий IRP из очереди устройства (слайд 163)?', answer: 'IoStartNextPacket', synonyms: ['iostartnextpacket()'], explain: 'Слайд 163.' },
      { type: 'mcq', q: 'В каком виде I/O Manager возвращает итоговый результат операции чтения-записи вызывающему потоку?', options: ['NTSTATUS', 'COLORREF', 'HMODULE', 'WNDCLASSEX'], answer: 0, explain: 'Слайд 163–164.' },
      { type: 'tf', q: 'В процедуре завершения XxxIoCompletion драйвер ФС может повторить запрос при сбое.', answer: true, explain: 'Слайд 163: «либо повторяет запрос (в случае сбоя), либо завершает его».' }
    ],
    oral: [
      'Кратко: назначение и поля IRP',
      'Драйвер ФС: свои IRP (ZzzIoCompletion) vs переиспользование (IoGetNextIrpStackLocation)',
      'Асинхронный драйвер устройства: IoMarkIrpPending → очередь DEVICE_OBJECT',
      'Завершение: ISR (IoRequestDpc) → DPC (IoStartNextPacket, IoCompleteRequest) → XxxIoCompletion → NTSTATUS'
    ]
  },

  {
    id: 'q52',
    group: 'exam',
    module: 'm10',
    num: 52,
    code: '52',
    slides: '165–167',
    title: 'Перехват API-вызовов ОС Windows в пользовательском режиме. Внедрение DLL с помощью реестра. Внедрение DLL с помощью ловушек. Внедрение DLL с помощью дистанционного потока.',
    diagrams: ['hook_user'],
    theory: `
      <h2>1. Зачем нужно внедрение DLL (слайд 165)</h2>
      <p>Попытка сменить оконную процедуру чужого окна: <code>HWND hwnd = FindWindow(Class, Name); SetClassLongPtr(hwnd, GWLP_WNDPROC, MyWindowProc);</code> не сработает, так как адрес <code>MyWindowProc</code> <strong>не валиден</strong> в адресном пространстве другого процесса! Код нужно внедрить внутрь целевого процесса (DLL injection).</p>

      <h2>2. Три способа внедрения DLL (слайды 165–167)</h2>
      <ul>
        <li><strong>Через реестр (<code>AppInit_DLLs</code>):</strong> записать путь к DLL (<em>без пробелов</em>) в <code>HKLM\\Software\\Microsoft\\Windows NT\\CurrentVersion\\Windows\\AppInit_DLLs</code> (<em>примечание: на слайде 165 опечатка с подчёркиванием <code>Windows_NT</code></em>). Перехват ставится в <code>DllMain</code> при <code>DLL_PROCESS_ATTACH</code> (безопасно звать только <code>Kernel32.dll</code>!). <strong>Не работает в Windows 8+ при включённом Secure Boot.</strong></li>
        <li><strong>Через ловушки (Windows Hooks):</strong> <code>HHOOK SetWindowsHookEx(int idHook, HOOKPROC lpfn, HINSTANCE hMod, DWORD dwThreadId)</code> и <code>UnhookWindowsHookEx()</code>. Примеры <code>idHook</code> (15 шт.): <code>WH_CALLWNDPROC</code>, <code>WH_CALLWNDPROCRET</code>, <code>WH_CBT</code>, <code>WH_DEBUG</code>, <code>WH_FOREGROUNDIDLE</code>, <code>WH_GETMESSAGE</code>, <code>WH_JOURNALPLAYBACK/RECORD</code>, <code>WH_KEYBOARD(_LL)</code>, <code>WH_MOUSE(_LL)</code>, <code>WH_MSGFILTER</code>, <code>WH_SHELL</code>, <code>WH_SYSMSGFILTER</code>. В <code>MyHookProc(code, wParam, lParam)</code>: при <code>code == HC_ACTION</code> — обработать; при <code>code &lt; 0</code> — вызвать и вернуть <strong><code>CallNextHookEx(hhook, code, wParam, lParam)</code></strong>.</li>
        <li><strong>Через дистанционный поток:</strong> получить адрес <code>p = GetProcAddress(GetModuleHandle("Kernel32"), "LoadLibraryW")</code>; выделить память в чужом процессе <strong><code>VirtualAllocEx()</code></strong>, записать туда имя DLL через <strong><code>WriteProcessMemory()</code></strong> (чтение — <code>ReadProcessMemory()</code>, освобождение — <code>VirtualFreeEx()</code>), запустить <strong><code>CreateRemoteThread(hProcess, …, p, remoteStr, …)</code></strong>. <em>(На слайде 167 опечатка <code>THREAD_START_ROUTTNE</code> вместо <code>THREAD_START_ROUTINE</code>.)</em></li>
      </ul>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте метод внедрения DLL с ключевой функцией или ограничением:',
      pairs: [
        { left: 'Реестр (AppInit_DLLs)', right: 'Без пробелов в пути; не работает в Win 8+ при Secure Boot' },
        { left: 'Windows Hooks', right: 'SetWindowsHookEx() и обязательный CallNextHookEx()' },
        { left: 'code == HC_ACTION', right: 'Признак того, что событие в HOOKPROC нужно обработать' },
        { left: 'VirtualAllocEx + WriteProcessMemory', right: 'Передача строки с путём к DLL в чужой процесс' },
        { left: 'CreateRemoteThread(..., LoadLibraryW)', right: 'Загрузка DLL прямо внутри целевого процесса' }
      ],
      explain: 'Слайды 165–167.'
    },
    quiz: [
      { type: 'mcq', q: 'Почему вызов SetClassLongPtr(hwnd, GWLP_WNDPROC, MyWindowProc) не работает для окна чужого процесса?', options: ['Адрес MyWindowProc не валиден в адресном пространстве чужого процесса', 'Функция удалена из Win32', 'Окна не имеют процедур WndProc', 'GWLP_WNDPROC работает только в kernel mode'], answer: 0, explain: 'Слайд 165.' },
      { type: 'tf', q: 'Внедрение через AppInit_DLLs продолжает работать в Windows 8+ даже при включённом Secure Boot.', answer: false, explain: 'Слайд 165 прямо указывает ограничение: «Не работает в ОС Windows 8+ при включенном Secure Boot».' },
      { type: 'mcq', q: 'Что должна сделать процедура HOOKPROC, если параметр code < 0?', options: ['Вызвать CallNextHookEx() и вернуть её результат', 'Немедленно выгрузить DLL', 'Вернуть 0, не вызывая цепочку', 'Вызвать TerminateProcess()'], answer: 0, explain: 'Слайд 166.' },
      { type: 'input', q: 'Адрес какой функции Kernel32.dll передаётся в CreateRemoteThread() для загрузки DLL?', answer: 'LoadLibraryW', synonyms: ['loadlibrary', 'loadlibrarya'], explain: 'Слайд 167: GetProcAddress(GetModuleHandle("Kernel32"), "LoadLibraryW").' },
      { type: 'mcq', q: 'Какая функция записывает имя DLL в выделенную память удалённого процесса?', options: ['WriteProcessMemory()', 'VirtualAllocEx()', 'ReadProcessMemory()', 'FlushViewOfFile()'], answer: 0, explain: 'Слайд 167.' },
      { type: 'tf', q: 'В имени DLL, регистрируемой в AppInit_DLLs, не должно быть пробелов.', answer: true, explain: 'Слайд 165.' }
    ],
    oral: [
      'Почему нужен DLL injection (пример FindWindow + SetClassLongPtr)',
      'Реестр AppInit_DLLs (без пробелов, DllMain Kernel32, Secure Boot)',
      'Windows Hooks: SetWindowsHookEx/Unhook, типы idHook, HC_ACTION, code < 0 → CallNextHookEx',
      'CreateRemoteThread + LoadLibraryW + VirtualAllocEx/WriteProcessMemory/ReadProcessMemory/VirtualFreeEx'
    ]
  },

  {
    id: 'q53',
    group: 'exam',
    module: 'm10',
    num: 53,
    code: '53',
    slides: '168 (+ справочное уточнение)',
    title: 'Перехват API-вызовов ОС Windows в пользовательском режиме. Замена адреса в таблице импорта. Перехват в точке входа в процедуру с помощью подмены начальных инструкций (Microsoft Detours).',
    diagrams: ['hook_user'],
    theory: `
      <h2>1. Замена адреса в таблице импорта — IAT Hooking (слайд 168)</h2>
      <p>Внедрив DLL в целевой процесс, можно перенаправить вызов API, подменив адрес нужной функции в таблице импорта (<strong>IAT — Import Address Table</strong>) исполняемого модуля. Для поиска раздела импорта на слайде 168 указана функция:</p>
      <pre><code>void* ImageDirectoryEntryToDataEx(
  void* Base,                   // HMODULE нужного модуля
  bool  MappedAsImage,
  USHORT DirectoryEntry,        // IMAGE_DIRECTORY_ENTRY_IMPORT
  ULONG* Size,
  IMAGE_SECTION_HEADER** FoundHeader
);</code></pre>
      <p>Ссылка на источник из лекции: книга <strong>Джеффри Рихтера, глава 22</strong>. <em>Особенности:</em> требуется снять/вернуть защиту страницы записи, сохранить исходный адрес функции, и перехват действует только на таблицу импорта <strong>конкретного модуля</strong> (а не на динамический <code>GetProcAddress</code> или другие модули).</p>

      <h2>2. Подмена начальных инструкций — Inline Hooking / Microsoft Detours (слайд 168)</h2>
      <p>Второй способ — перехватить саму точку входа функции, перезаписав её первые машинные инструкции переходом (<code>jmp</code>) на собственный обработчик. Ссылки слайда 168: <strong>библиотека Microsoft Detours</strong> и статья <em>«Detours: Binary Interception of Win32 Functions»</em>.</p>
      <div class="callout callout-note"><div class="callout-title">📌 Справочное уточнение механизма Detours</div>Библиотека Microsoft Detours копирует перезаписанные исходные инструкции (пролог) в отдельный участок кода — <strong>трамплин (trampoline)</strong> — с переходом обратно в тело оригинальной функции, чтобы перехватчик мог безопасно вызывать оригинал.</div>
      <div class="table-wrap"><table>
        <thead><tr><th>Критерий</th><th>IAT Hooking</th><th>Inline Hooking (Detours)</th></tr></thead>
        <tbody>
          <tr><td>Что меняется</td><td>Ячейка адреса в таблице импорта модуля</td><td>Первые машинные инструкции целевой функции</td></tr>
          <tr><td>Область действия</td><td>Только вызовы через IAT данного модуля</td><td>Все вызовы по адресу функции (включая <code>GetProcAddress</code>)</td></tr>
          <tr><td>Сложность</td><td>Проще (смена указателя)</td><td>Сложнее (дизассемблирование инструкций, трамплин, x86/x64)</td></tr>
        </tbody>
      </table></div>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите характеристики между IAT Hooking и Inline Hooking (Microsoft Detours):',
      groups: ['IAT Hooking (таблица импорта)', 'Inline Hooking (Microsoft Detours)'],
      items: [
        { text: 'Поиск таблицы через ImageDirectoryEntryToDataEx()', group: 0 },
        { text: 'Использует IMAGE_DIRECTORY_ENTRY_IMPORT', group: 0 },
        { text: 'Действует только на вызовы конкретного модуля', group: 0 },
        { text: 'Подменяет начальные машинные инструкции функции', group: 1 },
        { text: 'Формирует trampoline для вызова оригинала', group: 1 },
        { text: 'Перехватывает даже вызовы, найденные через GetProcAddress', group: 1 }
      ],
      explain: 'Слайд 168 и справочное пояснение по Detours.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое значение DirectoryEntry передаётся в ImageDirectoryEntryToDataEx() для поиска таблицы импорта?', options: ['IMAGE_DIRECTORY_ENTRY_IMPORT', 'IMAGE_DIRECTORY_ENTRY_EXPORT', 'WM_USER', 'IRP_MJ_CREATE'], answer: 0, explain: 'Слайд 168.' },
      { type: 'mcq', q: 'Какой параметр Base принимает функция ImageDirectoryEntryToDataEx()?', options: ['hModule модуля', 'HWND окна', 'HANDLE файла', 'EPROCESS*'], answer: 0, explain: 'Комментарий слайда 168: // hModule.' },
      { type: 'input', q: 'Как называется библиотека Microsoft для бинарного перехвата Win32-функций подменой пролога?', answer: 'Detours', synonyms: ['microsoft detours'], explain: 'Слайд 168.' },
      { type: 'tf', q: 'IAT Hooking автоматически перехватывает функции, адрес которых получен вручную через GetProcAddress().', answer: false, explain: 'IAT меняет только таблицу импорта конкретного модуля; для всех путей нужен Inline Hooking.' },
      { type: 'mcq', q: 'Для чего в Inline Hooking (Detours) используется «трамплин» (trampoline)?', options: ['Чтобы сохранить и выполнить оригинальные инструкции перед возвратом в тело функции', 'Чтобы отключить PatchGuard', 'Чтобы записать ключ в реестр', 'Чтобы создать окно'], answer: 0, explain: 'Без трамплина невозможно вызвать исходную функцию.' },
      { type: 'tf', q: 'На слайде 168 для подробностей замены адреса в таблице импорта дана ссылка на главу 22 книги Джеффри Рихтера.', answer: true, explain: 'Слайд 168.' }
    ],
    oral: [
      'IAT Hooking: ImageDirectoryEntryToDataEx(hModule, …, IMAGE_DIRECTORY_ENTRY_IMPORT)',
      'Ограничения IAT (защита страниц, локальность по модулю)',
      'Inline Hooking: подмена первых инструкций, библиотека Microsoft Detours, трамплин',
      'Сравнение IAT и Inline Hooking'
    ]
  },

  {
    id: 'q54',
    group: 'exam',
    module: 'm10',
    num: 54,
    code: '54',
    slides: '169–171',
    title: 'Перехват API-вызовов ОС Windows в режиме ядра. Таблица системных функций KeServiceDescriptorTable. Таблица системных функций KeServiceDescriptorTableShadow. Понятие UI-потока. Защита от перехвата (Kernel Patch Protection) в 64-разрядной ОС Windows.',
    diagrams: ['hook_kernel'],
    theory: `
      <h2>1. SSDT и Shadow SSDT (слайд 169)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Таблица</th><th>Содержимое</th><th>Видимость и особенности перехвата</th></tr></thead>
        <tbody>
          <tr><td><strong><code>KeServiceDescriptorTable</code> (SSDT)</strong></td><td>API-функции ядра (<code>Ntoskrnl.exe</code>)</td><td><strong>Экспортируется ядром</strong> и видна драйверам. Номера зависят от ОС. Защищена от записи → отключают бит защиты страницы либо создают доступное для записи отображение таблицы (<em>writable KVA mapping</em>).</td></tr>
          <tr><td><strong><code>KeServiceDescriptorTableShadow</code></strong></td><td>Таблицы ядра <strong>и <code>Win32k.sys</code></strong> (окна и графика)</td><td><strong>НЕ экспортируется ядром</strong> и не видна драйверам! <strong>UI-потоки</strong> хранят указатель на неё в <code>ETHREAD.Tcb.ServiceTable</code> (смещение зависит от версии ОС). UI-поток должен обращаться к драйверу; перехват при загрузке ОС проблематичен.</td></tr>
        </tbody>
      </table></div>
      <p><strong>UI-поток</strong> — поток, взаимодействующий с оконной/графической подсистемой (<code>User32/Gdi32 → Win32k.sys</code>), поэтому его таблица служб указывает на Shadow SSDT.</p>

      <h2>2. Защита Kernel Patch Protection — KPP / PatchGuard (слайд 170)</h2>
      <p>Реализована в <strong>64-разрядной Windows</strong>. Не позволяет модифицировать 4 структуры:</p>
      <ul>
        <li><strong><code>GDT</code></strong> (Global Descriptor Table);</li>
        <li><strong><code>IDT</code></strong> (Interrupt Descriptor Table);</li>
        <li><strong><code>MSRs</code></strong> (Model-Specific Registers);</li>
        <li><strong><code>Kernel Service Table</code></strong> (SSDT).</li>
      </ul>
      <p>При модификации вызывается <code>KeBugCheckEx()</code> с кодом <strong><code>CRITICAL_STRUCTURE_CORRUPTION</code></strong> (стек зачищается для усложнения реверс-инжиниринга). Обход KPP не окупается: Microsoft меняет механизм в обновлениях.</p>

      <h2>3. Легальные callback-механизмы и требования (слайд 171)</h2>
      <p>Вместо патча SSDT ОС предоставляет 6 механизмов: <em>Object Manager, Process, Thread, Module Load, Registry Callbacks, File System Mini-Filters</em> (<strong><code>Win32k.sys</code> такого механизма не имеет!</strong>). Требования к драйверам: 1) компоновка с ключом <strong><code>/integritycheck</code></strong>; 2) <strong>подпись</strong> сертификатом производителя ПО (при разработке — <code>bcdedit.exe -set TESTSIGNING ON</code>). Для конкурентных драйверов применяются уровни перехвата (Altitude), кроме Process, Thread и Module Load.</p>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите утверждения между SSDT, Shadow SSDT и Kernel Patch Protection:',
      groups: ['KeServiceDescriptorTable', 'KeServiceDescriptorTableShadow', 'Kernel Patch Protection (x64)'],
      items: [
        { text: 'Экспортируется ядром и видна драйверам', group: 0 },
        { text: 'Для записи нужен writable KVA mapping', group: 0 },
        { text: 'Содержит функции Win32k.sys; не экспортируется', group: 1 },
        { text: 'Указатель у UI-потоков в ETHREAD.Tcb.ServiceTable', group: 1 },
        { text: 'Защищает GDT, IDT, MSRs, Kernel Service Table', group: 2 },
        { text: 'BSOD CRITICAL_STRUCTURE_CORRUPTION с зачисткой стека', group: 2 }
      ],
      explain: 'Слайды 169–170.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое поле хранит указатель на KeServiceDescriptorTableShadow у UI-потоков (слайд 169)?', options: ['ETHREAD.Tcb.ServiceTable', 'KPCR.PrcbData.DpcListHead', 'DRIVER_OBJECT.MajorFunction', 'POOL_HEADER.PoolTag'], answer: 0, explain: 'Смещение до ServiceTable отличается в каждой версии ОС.' },
      { type: 'input', q: 'Какой код ошибки передаётся в KeBugCheckEx() при нарушении Kernel Patch Protection?', answer: 'CRITICAL_STRUCTURE_CORRUPTION', synonyms: ['critical structure corruption'], explain: 'Слайд 170.' },
      { type: 'tf', q: 'Для подсистемы Win32k.sys предусмотрен официальный механизм легальных callback-процедур.', answer: false, explain: 'Слайд 171 курсивом выделяет: «Win32k.sys такого механизма не имеет».' },
      { type: 'mcq', q: 'Какой ключ компоновщика обязателен для драйвера, регистрирующего официальные callbacks (слайд 171)?', options: ['/integritycheck', '/export', '/debug', '/shared'], answer: 0, explain: 'Плюс цифровая подпись (в разработке: bcdedit.exe -set TESTSIGNING ON).' },
      { type: 'tf', q: 'Для Process, Thread и Module Load Callbacks применяются уровни перехвата (Altitude).', answer: false, explain: 'Слайд 171: «применяет уровни перехвата, за исключением Process, Thread и Module Load Callbacks».' },
      { type: 'mcq', q: 'Зачем KPP зачищает стек перед вызовом KeBugCheckEx()?', options: ['Чтобы усложнить реверс-инжиниринг механизма защиты', 'Чтобы освободить место для дампа 256 КБ', 'Чтобы вернуть управление в user mode', 'Чтобы не повредить реестр'], answer: 0, explain: 'Слайд 170.' }
    ],
    oral: [
      'KeServiceDescriptorTable (SSDT) и обход защиты записи (бит/KVA mapping)',
      'KeServiceDescriptorTableShadow (Win32k.sys, не экспортируется, UI-поток и ETHREAD.Tcb.ServiceTable)',
      'Kernel Patch Protection (4 защищаемых объекта, CRITICAL_STRUCTURE_CORRUPTION, зачистка стека)',
      '6 легальных механизмов и требования (/integritycheck, подпись, TESTSIGNING ON)'
    ]
  },

  {
    id: 'q55',
    group: 'exam',
    module: 'm10',
    num: 55,
    code: '55',
    slides: '171–173',
    title: 'Перехват API-вызовов менеджера объектов ОС Windows в режиме ядра.',
    diagrams: ['hook_kernel'],
    theory: `
      <h2>1. Назначение Object Manager Callbacks (слайд 172)</h2>
      <p>Легальный механизм (требует <code>/integritycheck</code> и подпись драйвера), заменяющий перехват функций Native API: <strong><code>NtOpenProcess()</code></strong>, <strong><code>NtOpenThread()</code></strong> и <strong><code>NtDuplicateObject()</code></strong> для описателей процессов и потоков.</p>

      <h2>2. Регистрация и структуры (слайд 172)</h2>
      <ul>
        <li><code>NTSTATUS ObRegisterCallbacks(OB_CALLBACK_REGISTRATION* CallbackReg, PVOID* RegHandle);</code></li>
        <li><code>void ObUnRegisterCallbacks(PVOID RegHandle);</code></li>
        <li><code>struct OB_CALLBACK_REGISTRATION</code>: <code>Version</code>, <code>OperationRegistrationCount</code>, <code>UNICODE_STRING Altitude</code> (уровень перехвата!), <code>RegistrationContext</code>, <code>OperationRegistration</code>.</li>
        <li><code>struct OB_OPERATION_REGISTRATION</code>: <code>ObjectType</code> (<strong><code>PsProcessType</code></strong> или <strong><code>PsThreadType</code></strong>), <code>Operations</code>, <code>PreOperation</code>, <code>PostOperation</code>.</li>
      </ul>

      <h2>3. Pre- и Post-callback процедуры (слайд 173)</h2>
      <ul>
        <li>Не делается различия между созданием объекта и созданием описателя — трактуется как <strong>создание описателя</strong>.</li>
        <li>Вызываются на уровне <strong><code>PASSIVE_LEVEL (0)</code></strong> в контексте потока, вызывающего создание описателя.</li>
        <li><strong><code>ObjectPreCallback(RegistrationContext, OB_PRE_OPERATION_INFORMATION*)</code></strong> — вызывается <em>до</em> создания описателя; читает <code>…CreateHandleInformation-&gt;OriginalDesiredAccess</code> и может <strong>скорректировать</strong> <code>…CreateHandleInformation-&gt;DesiredAccess</code> (например, урезать права доступа!).</li>
        <li><strong><code>ObjectPostCallback(RegistrationContext, OB_POST_OPERATION_INFORMATION*)</code></strong> — вызывается <em>после</em> создания описателя; видит фактически выданные права в <code>…CreateHandleInformation-&gt;GrantedAccess</code>.</li>
      </ul>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте элемент Object Manager Callbacks с его описанием (слайды 172–173):',
      pairs: [
        { left: 'ObRegisterCallbacks()', right: 'Регистрирует перехватчики для PsProcessType / PsThreadType' },
        { left: 'Altitude', right: 'Высота / уровень перехвата в OB_CALLBACK_REGISTRATION' },
        { left: 'OriginalDesiredAccess', right: 'Исходно запрошенная пользователем маска прав (PreCallback)' },
        { left: 'DesiredAccess', right: 'Корректируемая маска прав перед созданием описателя' },
        { left: 'GrantedAccess', right: 'Фактически выданная маска прав (PostCallback)' }
      ],
      explain: 'Слайды 172–173.'
    },
    quiz: [
      { type: 'mcq', q: 'Перехват каких трёх функций Native API заменяют Object Manager Callbacks?', options: ['NtOpenProcess, NtOpenThread, NtDuplicateObject', 'NtReadFile, NtWriteFile, NtCreateFile', 'CreateWindow, ShowWindow, UpdateWindow', 'LoadLibrary, GetProcAddress, FreeLibrary'], answer: 0, explain: 'Слайд 172.' },
      { type: 'mcq', q: 'На каком уровне IRQL выполняются ObjectPreCallback и ObjectPostCallback?', options: ['PASSIVE_LEVEL (0)', 'APC_LEVEL (1)', 'DISPATCH_LEVEL (2)', 'HIGH_LEVEL (31)'], answer: 0, explain: 'Слайд 173: в контексте потока, создающего описатель.' },
      { type: 'input', q: 'Какая функция снимает регистрацию Object Manager Callbacks?', answer: 'ObUnRegisterCallbacks', synonyms: ['obunregistercallbacks()'], explain: 'Слайд 172: принимает PVOID RegistrationHandle.' },
      { type: 'tf', q: 'ObjectPostCallback() может изменять исходно запрошенные права OriginalDesiredAccess до создания описателя.', answer: false, explain: 'Корректировать DesiredAccess можно только в ObjectPreCallback(); PostCallback вызывается уже после.' },
      { type: 'mcq', q: 'Какие значения ObjectType указаны в комментарии слайда 172?', options: ['PsProcessType или PsThreadType', 'IoFileType или IoDeviceType', 'KeyObjectType', 'GdiObjectType'], answer: 0, explain: 'Слайд 172.' },
      { type: 'tf', q: 'Для вызова ObRegisterCallbacks драйвер должен быть скомпонован с /integritycheck и подписан.', answer: true, explain: 'Общее требование слайда 171.' }
    ],
    oral: [
      'Какие 3 функции Native API заменяет механизм',
      'ObRegisterCallbacks / ObUnRegisterCallbacks, поля OB_CALLBACK_REGISTRATION и OB_OPERATION_REGISTRATION',
      'PASSIVE_LEVEL, контекст вызывающего потока',
      'ObjectPreCallback (OriginalDesiredAccess → DesiredAccess) и ObjectPostCallback (GrantedAccess)'
    ]
  },

  {
    id: 'q56',
    group: 'exam',
    module: 'm10',
    num: 56,
    code: '56',
    slides: '174–176',
    title: 'Перехват API-вызовов создания и уничтожения процессов и потоков ОС Windows в режиме ядра.',
    diagrams: ['hook_kernel'],
    theory: `
      <h2>1. Process Callbacks (слайд 174)</h2>
      <ul>
        <li><strong>Новый механизм (Vista+):</strong> <code>NTSTATUS PsSetCreateProcessNotifyRoutineEx(NotifyRoutine, bool Remove)</code> — параметр <code>Remove</code> выбирает регистрацию или удаление.</li>
        <li>Формат callback: <code>void ProcessNotifyEx(EPROCESS* Process, HANDLE ProcessId, PS_CREATE_NOTIFY_INFO* CreateInfo)</code>. Вызывается на <code>PASSIVE_LEVEL</code> в контексте вызывающего потока.</li>
        <li>Поля <code>PS_CREATE_NOTIFY_INFO</code>: <code>Size</code>, <code>Flags</code> (<code>FileOpenNameAvailable</code>), <code>ParentProcessId</code>, <code>CreatingThreadId</code>, <code>FileObject</code>, <code>ImageFileName</code>, <code>CommandLine</code>, <strong><code>CreationStatus</code></strong>.</li>
        <li><strong>Блокировка создания процесса:</strong> записать в <code>CreateInfo-&gt;CreationStatus</code> ненулевой код ошибки!</li>
        <li>Лимит ОС: не более <strong>12</strong> таких процедур перехвата.</li>
        <li><strong>Устаревший (до Vista):</strong> <code>PsSetCreateProcessNotifyRoutine()</code> / <code>ProcessNotify(ParentId, ProcessId, bool Create)</code> — только уведомление, без возможности запретить.</li>
      </ul>

      <h2>2. Thread Callbacks (слайд 175)</h2>
      <ul>
        <li>Регистрация/снятие: <code>PsSetCreateThreadNotifyRoutine()</code> / <code>PsRemoveCreateThreadNotifyRoutine()</code>.</li>
        <li>Callback: <code>void ThreadNotify(HANDLE ProcessId, HANDLE ThreadId, bool Create)</code>.</li>
        <li>Создание и удаление потока <strong>отменить нельзя!</strong> Обычно применяется для очистки ресурсов, созданных для потоков. Лимит ОС: не более <strong>8</strong> процедур.</li>
      </ul>

      <div class="callout callout-source"><div class="callout-title">Дополнительно со слайда 176 — Module Load Callbacks</div><code>PsSetLoadImageNotifyRoutine</code> / <code>PsRemoveLoadImageNotifyRoutine</code> (лимит <strong>8</strong>, нельзя отменить, <code>ProcessId == NULL</code> при загрузке драйвера, структура <code>IMAGE_INFO</code>; не вызывается для <code>SEC_IMAGE_NO_EXECUTE</code>; используется для правки таблицы импорта загружаемого модуля).</div>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите свойства между Process Callbacks (Ex) и Thread Callbacks:',
      groups: ['Process Callbacks (Ex)', 'Thread Callbacks'],
      items: [
        { text: 'Лимит ОС — не более 12 процедур', group: 0 },
        { text: 'Можно запретить создание через CreateInfo->CreationStatus', group: 0 },
        { text: 'Регистрация и снятие одной функцией с флагом Remove', group: 0 },
        { text: 'Лимит ОС — не более 8 процедур', group: 1 },
        { text: 'Создание и удаление отменить нельзя', group: 1 },
        { text: 'Снятие отдельной функцией PsRemoveCreateThreadNotifyRoutine', group: 1 }
      ],
      explain: 'Слайды 174–175.'
    },
    quiz: [
      { type: 'mcq', q: 'Сколько максимум процедур ProcessNotifyEx разрешает зарегистрировать ОС (слайд 174)?', options: ['12', '8', '32', '256'], answer: 0, explain: 'Process — не более 12; Thread и Module Load — не более 8.' },
      { type: 'mcq', q: 'Сколько максимум процедур ThreadNotify разрешает зарегистрировать ОС (слайд 175)?', options: ['8', '12', '16', '64'], answer: 0, explain: 'Слайд 175.' },
      { type: 'input', q: 'В какое поле структуры PS_CREATE_NOTIFY_INFO нужно записать ненулевой код ошибки, чтобы запретить запуск процесса?', answer: 'CreationStatus', synonyms: ['createinfo->creationstatus'], explain: 'Слайд 174.' },
      { type: 'tf', q: 'Устаревшая функция PsSetCreateProcessNotifyRoutine() позволяет запрещать создание процесса.', answer: false, explain: 'Она даёт только уведомление без возможности запрета (слайд 174).' },
      { type: 'tf', q: 'В ThreadNotify(ProcessId, ThreadId, Create) можно отменить создание нежелательного потока.', answer: false, explain: 'Слайд 175: «Создание и удаление потока отменить нельзя».' },
      { type: 'mcq', q: 'Чему равен ProcessId в ModuleLoadNotify() при загрузке модуля драйвера (слайд 176)?', options: ['NULL', '4', '0xFFFFFFFF', '1'], answer: 0, explain: 'Слайд 176: «При загрузке модуля драйвера ProcessId равен NULL».' }
    ],
    oral: [
      'PsSetCreateProcessNotifyRoutineEx (флаг Remove, PS_CREATE_NOTIFY_INFO, CreationStatus, лимит 12)',
      'Отличие от устаревшей PsSetCreateProcessNotifyRoutine',
      'Thread Callbacks (Set/Remove, нельзя отменить, очистка ресурсов, лимит 8)',
      'Дополнительно: Module Load Callbacks (слайд 176, лимит 8, ProcessId == NULL для драйверов)'
    ]
  },

  {
    id: 'q57',
    group: 'exam',
    module: 'm10',
    num: 57,
    code: '57',
    slides: '177',
    title: 'Перехват операций с реестром в ОС Windows в режиме ядра.',
    diagrams: ['hook_kernel'],
    theory: `
      <h2>Registry Callbacks (слайд 177)</h2>
      <ul>
        <li><strong>Регистрация:</strong> <code>NTSTATUS CmRegisterCallbackEx(EX_CALLBACK_FUNCTION* Function, const UNICODE_STRING* Altitude, void* Driver, void* Context, LARGE_INTEGER* Cookie, void* Reserved);</code> (старая <code>CmRegisterCallback()</code> устарела).</li>
        <li><strong>Снятие регистрации:</strong> <code>NTSTATUS CmUnRegisterCallback(LARGE_INTEGER Cookie);</code></li>
        <li><strong>Формат обработчика:</strong> <code>NTSTATUS RegistryCallback(void* Context, REG_NOTIFY_CLASS Argument1, void* Argument2);</code> где <code>Argument1</code> — тип операции, <code>Argument2</code> — указатель на структуру <code>REG_XXX_INFORMATION</code>.</li>
      </ul>

      <h2>Возможности и коды возврата</h2>
      <ul>
        <li><strong>Мониторинг</strong> операций с реестром;</li>
        <li><strong>Блокировка</strong> (начиная с Windows XP);</li>
        <li><strong>Модификация</strong> параметров/данных (начиная с Windows Vista).</li>
        <li>Если операция предотвращена возвратом <strong><code>STATUS_CALLBACK_BYPASS</code></strong>, вызывающий поток получает <strong><code>STATUS_SUCCESS</code></strong> (будто всё прошло успешно).</li>
        <li>Если операция предотвращена возвратом <strong>кода ошибки</strong>, вызывающий поток получает этот код ошибки.</li>
      </ul>

      <h2>Контекст ключа реестра</h2>
      <p>При создании ключа ему можно назначить отдельный контекст функцией <strong><code>CmSetCallbackObjectContext(void* Object, LARGE_INTEGER* Cookie, void* NewContext, void** OldContext)</code></strong> — он будет передаваться в уведомлениях <code>REG_XXX_KEY_INFORMATION</code>, и процедура перехвата гарантированно получит уведомление об <strong>уничтожении ключа</strong> (для очистки контекста).</p>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте функцию или статус Registry Callbacks с её действием (слайд 177):',
      pairs: [
        { left: 'CmRegisterCallbackEx()', right: 'Регистрирует callback с Altitude и возвращает Cookie' },
        { left: 'CmUnRegisterCallback(Cookie)', right: 'Отменяет регистрацию обработчика реестра' },
        { left: 'STATUS_CALLBACK_BYPASS', right: 'Предотвращает операцию, но поток получает STATUS_SUCCESS' },
        { left: 'Код ошибки из callback', right: 'Предотвращает операцию; поток получает этот код ошибки' },
        { left: 'CmSetCallbackObjectContext()', right: 'Привязывает контекст к ключу и даёт уведомление об его удалении' }
      ],
      explain: 'Слайд 177.'
    },
    quiz: [
      { type: 'mcq', q: 'Что получит вызывающий поток, если RegistryCallback вернёт STATUS_CALLBACK_BYPASS?', options: ['STATUS_SUCCESS (операция при этом не выполняется)', 'CRITICAL_STRUCTURE_CORRUPTION', 'ACCESS_DENIED', 'WAIT_TIMEOUT'], answer: 0, explain: 'Слайд 177.' },
      { type: 'mcq', q: 'Какой параметр идентифицирует регистрацию для CmUnRegisterCallback()?', options: ['LARGE_INTEGER Cookie', 'PVOID RegistrationHandle', 'HHOOK', 'HANDLE hKey'], answer: 0, explain: 'Слайд 177.' },
      { type: 'input', q: 'На что указывает Argument2 в функции RegistryCallback (маска имени структуры со слайда 177)?', answer: 'REG_XXX_INFORMATION', synonyms: ['reg xxx information'], explain: 'Слайд 177.' },
      { type: 'tf', q: 'Модификация операций с реестром в RegistryCallback поддерживается начиная с Windows Vista.', answer: true, explain: 'Блокировка — с XP и выше, модификация — с Vista и выше.' },
      { type: 'tf', q: 'Функция CmRegisterCallback() (без Ex) является актуальной и рекомендуемой заменой CmRegisterCallbackEx().', answer: false, explain: 'Наоборот: CmRegisterCallback() устарела.' },
      { type: 'mcq', q: 'Какое дополнительное уведомление гарантируется при вызове CmSetCallbackObjectContext() для ключа?', options: ['Уведомление об уничтожении ключа', 'Уведомление о перезагрузке ПК', 'Уведомление о создании потока', 'Событие WM_FONTCHANGE'], answer: 0, explain: 'Слайд 177: нужно для безопасной очистки выделенного контекста.' }
    ],
    oral: [
      'CmRegisterCallbackEx (Altitude, Cookie) / CmUnRegisterCallback, устаревание CmRegisterCallback',
      'RegistryCallback(Context, REG_NOTIFY_CLASS, REG_XXX_INFORMATION)',
      'Мониторинг, блокировка (XP+), модификация (Vista+)',
      'STATUS_CALLBACK_BYPASS vs возврат кода ошибки',
      'CmSetCallbackObjectContext и уведомление об уничтожении ключа'
    ]
  },

  {
    id: 'q58',
    group: 'exam',
    module: 'm10',
    num: 58,
    code: '58',
    slides: '178–183',
    title: 'Перехват операций с файлами в ОС Windows в режиме ядра. Мини-фильтры файловой системы.',
    diagrams: ['minifilter_stack', 'hook_kernel'],
    theory: `
      <h2>1. Legacy-фильтры и Filter Manager (слайды 178–179)</h2>
      <p>Два варианта перехвата файловой системы: 1) устаревший <strong>File System Filter Driver</strong> (до Win 2000); 2) современный <strong>File System Mini-Filter</strong> под управлением <strong>Filter Manager (<code>fltmgr.sys</code>)</strong>.</p>
      <ul>
        <li>Активизируется при загрузке первого же мини-фильтра; может <strong>загружать и выгружать мини-фильтры без перезагрузки ОС</strong>.</li>
        <li>Встаёт между I/O Manager и драйверами ФС (NTFS, FAT…); умеет обхватывать legacy-фильтры несколькими фреймами (<em>Frame 1</em>, <em>Frame 0</em>).</li>
        <li>Упорядочивает фильтры по высоте установки <strong><code>Altitude</code></strong> (пример слайда 179: <em>Activity Monitor 365000 → Anti-Virus 325000 → Replication 305000 → [Legacy] → Compression 165000 → Encryption 145000</em>).</li>
        <li>Скрывает сложность IRP-модели: параметры приходят уже разобранными. API есть и для ядра (<code>FltXxxYyy()</code>), и для user mode (<code>FilterXxx()</code>).</li>
      </ul>

      <h2>2. Жизненный цикл, Instance и регистрация (слайды 180–181)</h2>
      <p>Для каждой пары «том ФС + мини-фильтр» создаётся объект <strong><code>Instance</code></strong>. Загрузка/выгрузка: <code>FltLoadFilter</code>/<code>FltUnloadFilter</code> (ядро), <code>FilterLoad</code>/<code>FilterUnload</code> (user mode). Регистрация: <strong><code>FltRegisterFilter(Driver, &amp;FLT_REGISTRATION, &amp;RetFilter)</code></strong> → <strong><code>FltStartFiltering(Filter)</code></strong> → <strong><code>FltUnregisterFilter(Filter)</code></strong>. Структура <code>FLT_REGISTRATION</code> хранит <code>Size</code>, <code>Version</code>, <code>Flags</code>, <code>ContextRegistration</code>, <code>OperationRegistration</code>, <code>FilterUnloadCallback</code>, callback-и <code>InstanceSetup/QueryTeardown/TeardownStart/TeardownComplete</code>, <code>GenerateFileNameCallback</code>, <code>NormalizeNameComponent*</code>, <code>TransactionNotificationCallback</code>, <code>SectionNotificationCallback</code>.</p>

      <h2>3. Контексты и перехват операций (слайды 182–183)</h2>
      <p><strong>Контексты Filter Manager (<code>FLT_CONTEXT_REGISTRATION</code>):</strong> <code>volume</code>, <code>instance</code>, <code>stream</code>, <code>stream handle</code>, <code>section</code>, <code>transaction</code>, <code>file</code> (поля: обязательный <code>ContextType</code>, <code>Flags</code>, <code>ContextCleanupCallback</code>, <code>Size</code>, <code>PoolTag</code>, <code>ContextAllocateCallback</code>, <code>ContextFreeCallback</code>).</p>
      <p><strong>Перехват операций (<code>FLT_OPERATION_REGISTRATION</code>):</strong> обязательный <code>MajorFunction</code>, <code>Flags</code>, <strong><code>PreOperation</code></strong> и <strong><code>PostOperation</code></strong>. Обе получают <code>FLT_CALLBACK_DATA* Data</code>, <code>const FLT_RELATED_OBJECTS* FltObjects</code> (<code>Size</code>, <code>TransactionContext</code>, <code>Filter</code>, <code>Volume</code>, <code>Instance</code>, <code>FileObject</code>, <code>Transaction</code>) и <code>CompletionContext</code> (+ <code>Flags</code> в Post).</p>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте порядок прохождения запроса в стеке Filter Manager (слайд 179, сверху вниз по Altitude):',
      steps: [
        'I/O Manager (запрос к файлу из user mode)',
        'Minifilter A — FSFilter Activity Monitor (Altitude 365000)',
        'Minifilter B — FSFilter Anti-Virus (Altitude 325000)',
        'Minifilter C — FSFilter Replication (Altitude 305000)',
        'Legacy Filter Driver — Continuous Backup (без altitude)',
        'Minifilter D (Compression, 165000) → Minifilter E (Encryption, 145000) → File System Driver'
      ],
      explain: 'Filter Manager вызывает мини-фильтры строго в порядке убывания Altitude (слайд 179).'
    },
    quiz: [
      { type: 'input', q: 'Как называется файл системного компонента Filter Manager (слайд 178)?', answer: 'fltmgr.sys', synonyms: ['fltmgr'], explain: 'Слайд 178: Filter Manager (fltmgr.sys).' },
      { type: 'mcq', q: 'Каким параметром определяется порядок вызова мини-фильтров в Filter Manager?', options: ['Altitude (высота установки)', 'PoolIndex', 'SpinCount', 'MajorFunction'], answer: 0, explain: 'Чем выше Altitude, тем ближе фильтр к I/O Manager.' },
      { type: 'mcq', q: 'Какими префиксами различаются функции Filter Manager в kernel mode и user mode (слайд 180)?', options: ['FltXxxYyy() в ядре и FilterXxx() в user mode', 'Nt* в ядре и Zw* в user mode', 'Cm* в ядре и Reg* в user mode', 'Ob* в ядре и Io* в user mode'], answer: 0, explain: 'Например, FltLoadFilter() vs FilterLoad().' },
      { type: 'tf', q: 'Мини-фильтры можно загружать и выгружать без перезагрузки ОС.', answer: true, explain: 'Главное преимущество перед legacy-фильтрами (слайд 178).' },
      { type: 'mcq', q: 'Какое поле структуры FLT_OPERATION_REGISTRATION помечено на слайде 183 как обязательное?', options: ['MajorFunction', 'Flags', 'PreOperation', 'Reserved1'], answer: 0, explain: 'Указывает, какую операцию I/O перехватывать.' },
      { type: 'tf', q: 'Объект Instance создаётся Filter Manager-ом один раз на всю ОС независимо от числа томов.', answer: false, explain: 'Слайд 180: «Для каждого тома файловой системы и присоединённого к нему мини-фильтра».' }
    ],
    oral: [
      'Legacy Filter Driver vs File System Mini-Filter (fltmgr.sys)',
      'Преимущества fltmgr.sys (выгрузка без ребута, Altitude, разбор IRP, фреймы вокруг legacy)',
      'Схема высот Altitude (365000 → 325000 → 305000 → legacy → 165000 → 145000)',
      'API: FltLoad/Unload vs FilterLoad/Unload, FltRegisterFilter → FltStartFiltering → FltUnregisterFilter',
      'FLT_REGISTRATION, 7 контекстов FLT_CONTEXT_REGISTRATION, FLT_OPERATION_REGISTRATION (Pre/Post, FLT_RELATED_OBJECTS)'
    ]
  }
);