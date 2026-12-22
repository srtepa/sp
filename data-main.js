/* ==========================================================================
   Главные вопросы дисциплины «Системное программирование» (Г1–Г10, на «4»)
   Источник: лекция К. А. Суркова и В. А. Савёнка (185 слайдов).
   ========================================================================== */
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
  {
    id: 'main1',
    group: 'main',
    module: 'main',
    num: 1,
    code: 'Г1',
    covers: [4, 5, 7],
    slides: '9–21',
    title: 'Минимальная программа для ОС Windows с окном на экране. Обработка сообщений Windows. Перерисовка окна по сообщению WM_PAINT.',
    diagrams: ['window_anatomy', 'event_loop', 'paint_cycle'],
    theory: `
      <h2>1. Нотация WinAPI и элементы окна</h2>
      <p>Имена функций Windows API (Win32/Win64) строятся по схеме <strong>«глагол–существительное»</strong>: <code>CreateWindow</code>, <code>ReadFile</code>, <code>SendMessage</code>. Для имён переменных используется <strong>венгерская нотация</strong> (Charles Simonyi): префикс указывает тип (<code>a</code> — array, <code>b</code> — boolean, <code>by</code> — byte, <code>c</code> — counter, <code>ch</code> — char, <code>dw</code> — double word, <code>fn</code> — function, <code>i</code>/<code>n</code> — int, <code>l</code> — long, <code>p</code> — pointer, <code>s</code> — string, <code>sz</code> — ASCIIZ-строка, <code>w</code> — word, <code>x</code>/<code>y</code> — координаты).</p>
      <p>Окно адресуется через описатель <code>HWND</code> (не указатель на внутреннюю структуру ОС). Элементы типового окна (слайд 10): <strong>кнопка системного меню</strong>, <strong>строка заголовка</strong>, кнопки <strong>минимизации</strong>, <strong>максимизации</strong> и <strong>закрытия</strong>, меню, <strong>рабочая область (client area)</strong>, вертикальная и горизонтальная <strong>полосы прокрутки</strong>. Различают <em>родительское</em> и <em>дочернее</em> окна (дочернее живёт внутри родителя).</p>

      <h2>2. Событийное управление и структура MSG</h2>
      <p>Вместо опроса устройств программа ждёт события в цикле: <em>Инициализация → Получение события → Проверка выхода → Диспетчеризация → Процедуры обработки (P<sub>1</sub>…P<sub>n</sub>) → Деинициализация</em>.</p>
      <pre><code>struct MSG {
  HWND   hwnd;    // описатель окна, в котором возникло сообщение
  UINT   message; // код: WM_&lt;сообщение&gt;, пользовательские с WM_USER
  WPARAM wParam;  // доп. информация (зависит от кода сообщения)
  LPARAM lParam;  // доп. информация (зависит от кода сообщения)
  DWORD  time;    // мс с момента запуска системы до постановки в очередь
  POINT  pt;      // экранная позиция курсора мыши
};</code></pre>
      <div class="table-wrap"><table>
        <thead><tr><th>Функция посылки</th><th>Режим</th><th>Назначение</th></tr></thead>
        <tbody>
          <tr><td><code>PostQuitMessage(int nExitCode)</code></td><td>Асинхр.</td><td>Помещает <code>WM_QUIT</code>, завершая цикл <code>GetMessage</code></td></tr>
          <tr><td><code>PostThreadMessage(idThread, Msg, wP, lP)</code></td><td>Асинхр.</td><td>Отправляет сообщение в очередь указанного потока</td></tr>
          <tr><td><code>PostMessage(hWnd, Msg, wP, lP)</code></td><td>Асинхр.</td><td>Ставит в очередь окна и сразу возвращает управление</td></tr>
          <tr><td><code>SendMessage(hWnd, Msg, wP, lP)</code></td><td>Синхр.</td><td>Вызывает <code>WndProc</code> напрямую и ждёт результата <code>LRESULT</code></td></tr>
        </tbody>
      </table></div>

      <h2>3. Минимальная программа (слайды 13–15)</h2>
      <ol class="steps-list">
        <li><div><strong>Точка входа <code>WinMain</code></strong>: получает <code>hInstance</code>, <code>hPrevInstance</code>, <code>lpCmdLine</code>, <code>nCmdShow</code>.</div></li>
        <li><div><strong>Заполнение <code>WNDCLASSEX</code> и регистрация</strong>: <code>cbSize</code>, <code>style = CS_DBLCLKS</code>, <code>lpfnWndProc = WndProc</code>, <code>cbClsExtra/cbWndExtra = 0</code>, <code>hInstance</code>, <code>LoadIcon</code>, <code>LoadCursor</code>, <code>hbrBackground = (HBRUSH)(COLOR_WINDOW + 1)</code>, <code>lpszMenuName = NULL</code>, <code>lpszClassName = "HelloWorldClass"</code>, <code>hIconSm</code> → <code>RegisterClassEx(&amp;wcex)</code>.</div></li>
        <li><div><strong>Создание и показ окна</strong>: <code>CreateWindow(...)</code> (с <code>WS_OVERLAPPEDWINDOW</code>, <code>CW_USEDEFAULT</code>) → <code>ShowWindow(hWnd, nCmdShow)</code> → <code>UpdateWindow(hWnd)</code>.</div></li>
        <li><div><strong>Цикл сообщений</strong>: <code>while (GetMessage(&amp;msg, NULL, 0, 0)) { TranslateMessage(&amp;msg); DispatchMessage(&amp;msg); }</code> → <code>return (int)msg.wParam;</code>.</div></li>
        <li><div><strong>Оконная процедура <code>WndProc</code></strong>: обрабатывает нужные сообщения (на слайде 15: <code>WM_LBUTTONDBLCLK</code> → <code>MessageBox</code>, <code>WM_DESTROY</code> → <code>PostQuitMessage(0)</code>), остальные передаёт в <code>DefWindowProc</code>.</div></li>
      </ol>

      <h2>4. Перерисовка окна и WM_PAINT (слайды 20–21)</h2>
      <p>Windows хранит <strong>область обновления (UPDATE REGION)</strong> — недействительную часть окна. Управляют ею парные функции <code>InvalidateRect</code>/<code>ValidateRect</code> и <code>InvalidateRgn</code>/<code>ValidateRgn</code>. Параметр <code>bErase</code> указывает, посылать ли <code>WM_ERASEBKGND</code> перед <code>WM_PAINT</code>. Для рамки/заголовка идёт <code>WM_NCPAINT</code>, для рабочей области — <code>WM_PAINT</code>. Вызов <code>UpdateWindow(hWnd)</code> немедленно вызывает <code>WM_NCPAINT</code> и <code>WM_PAINT</code>.</p>
      <pre><code>case WM_PAINT: {
  PAINTSTRUCT ps;
  HDC hdc = BeginPaint(hWnd, &amp;ps); // валидирует область, шлёт WM_ERASEBKGND
  Rectangle(hdc, 20, 20, 180, 100);
  EndPaint(hWnd, &amp;ps);             // освобождает контекст устройства
  break;
}</code></pre>
      <p>Для рисования <strong>вне</strong> <code>WM_PAINT</code> используют пару <code>GetDC(hWnd)</code> / <code>ReleaseDC(hWnd, hdc)</code>. Флаг класса <code>CS_OWNDC</code> закрепляет за окном собственный контекст устройства.</p>

      <div class="callout callout-trap"><div class="callout-title">⚠️ Частые ловушки</div>В исходном примере слайда 15 ветки <code>WM_PAINT</code> нет (показаны только <code>WM_LBUTTONDBLCLK</code> и <code>WM_DESTROY</code>) — на экзамене добавьте <code>BeginPaint/EndPaint</code>. Не путайте <code>PostMessage</code> (в очередь, асинхронно) и <code>SendMessage</code> (синхронно, ждёт ответа). Забыли <code>CS_DBLCLKS</code> — не придёт <code>WM_LBUTTONDBLCLK</code>.</div>
      <div class="callout callout-mnemonic"><div class="callout-title">💡 Якорь</div><strong>«Р-С-П-Ц-О»</strong>: Регистрация (<code>RegisterClassEx</code>) → Создание (<code>CreateWindow</code>) → Показ (<code>ShowWindow/UpdateWindow</code>) → Цикл (<code>Get/Translate/Dispatch</code>) → Оконная процедура (<code>WndProc</code>).</div>
    `,
    practice: {
      type: 'order',
      prompt: 'Расставьте этапы создания окна и обработки WM_PAINT в правильном порядке:',
      steps: [
        'Заполнить WNDCLASSEX и вызвать RegisterClassEx(&wcex)',
        'Создать окно функцией CreateWindow()',
        'Отобразить окно: ShowWindow() и UpdateWindow()',
        'Получить сообщение через GetMessage(&msg, NULL, 0, 0)',
        'Преобразовать и диспетчеризовать: TranslateMessage() и DispatchMessage()',
        'В WndProc обработать WM_PAINT парой BeginPaint() → рисование → EndPaint()'
      ],
      explain: 'Именно в такой последовательности Windows инициализирует класс, создаёт HWND, запускает цикл сообщений и перерисовывает клиентскую область.'
    },
    quiz: [
      { type: 'mcq', q: 'Какая функция помещает сообщение WM_QUIT в очередь для завершения цикла GetMessage?', options: ['PostQuitMessage()', 'DestroyWindow()', 'DefWindowProc()', 'EndPaint()'], answer: 0, explain: 'В ответ на WM_DESTROY обычно вызывают PostQuitMessage(0), чтобы GetMessage вернул 0.' },
      { type: 'tf', q: 'Функция SendMessage() работает асинхронно и сразу возвращает управление, не дожидаясь WndProc.', answer: false, explain: 'Асинхронно работает PostMessage(); SendMessage() синхронна и ждёт возврата LRESULT.' },
      { type: 'mcq', q: 'Какой стиль класса окна необходим, чтобы окно получало сообщение WM_LBUTTONDBLCLK?', options: ['CS_DBLCLKS', 'CS_OWNDC', 'WS_OVERLAPPEDWINDOW', 'MB_OK'], answer: 0, explain: 'На слайде 13 указано: wcex.style = CS_DBLCLKS.' },
      { type: 'mcq', q: 'Какая пара функций предназначена для получения и освобождения DC строго внутри WM_PAINT?', options: ['BeginPaint / EndPaint', 'GetDC / ReleaseDC', 'InvalidateRect / ValidateRect', 'ShowWindow / UpdateWindow'], answer: 0, explain: 'BeginPaint валидирует update region и при необходимости шлёт WM_ERASEBKGND.' },
      { type: 'input', q: 'Введите имя структуры Windows, описывающей оконное сообщение (из 3 латинских букв).', answer: 'MSG', synonyms: ['struct msg'], explain: 'struct MSG содержит hwnd, message, wParam, lParam, time и pt.' },
      { type: 'tf', q: 'Если пользовательский код не обрабатывает сообщение в switch внутри WndProc, его нужно передать в DefWindowProc().', answer: true, explain: 'DefWindowProc обеспечивает стандартное поведение окна (перемещение, закрытие и т. д.).' },
      { type: 'mcq', q: 'С какой константы по лекции начинаются пользовательские коды оконных сообщений?', options: ['WM_USER', 'WM_PAINT', 'WM_DESTROY', 'WM_TIMER'], answer: 0, explain: 'Слайд 12: «пользовательские начинаются с WM_USER».' }
    ],
    oral: [
      'Венгерская нотация и элементы окна (client area, HWND)',
      'Поля структуры struct MSG и разница PostMessage / SendMessage',
      '5 шагов минимальной программы: WinMain, WNDCLASSEX, CreateWindow, цикл, WndProc',
      'UPDATE REGION, InvalidateRect/Rgn, UpdateWindow, bErase → WM_ERASEBKGND',
      'BeginPaint/EndPaint внутри WM_PAINT и GetDC/ReleaseDC вне его'
    ]
  },

  {
    id: 'main2',
    group: 'main',
    module: 'main',
    num: 2,
    code: 'Г2',
    covers: [14, 15, 16],
    slides: '46–54',
    title: 'Понятие динамически-загружаемой библиотеки. Создание DLL-библиотеки. Использование DLL-библиотеки в программе методом загрузки на старте и методом загрузки во время работы программы.',
    diagrams: ['dll_import'],
    theory: `
      <h2>1. Понятие DLL и два вида импорта</h2>
      <p><strong>DLL (динамически-загружаемая библиотека)</strong> — двоичный модуль ОС, фактически программа со <strong>множеством точек входа</strong>, содержащая код, данные и ресурсы (слайд 46). Подключение DLL называется <strong>импортом</strong> и бывает двух видов:</p>
      <ul>
        <li><strong>Импорт на старте (load-time / статический импорт DLL)</strong>: подключается как статическая, но остаётся в отдельном файле и может быть заменена до старта.</li>
        <li><strong>Импорт во время работы (run-time / динамический импорт)</strong>: программа вручную загружает DLL и получает адреса нужных функций.</li>
      </ul>

      <h2>2. Создание DLL и импорт на старте (load-time)</h2>
      <p>В DLL функцию экспортируют: <code>__declspec(dllexport) int Min(int X, int Y);</code>. В клиенте импортируют: <code>__declspec(dllimport) int Min(int X, int Y);</code> и подключают созданную при сборке DLL <strong>библиотеку импорта <code>.lib</code></strong> (она не содержит реализации — только <em>код вызова</em> из DLL).</p>
      <h3>Соглашения о вызовах и декорирование имён (слайды 48–49)</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Соглашение</th><th>Порядок на стеке</th><th>Кто чистит стек</th><th>Примечание</th></tr></thead>
        <tbody>
          <tr><td><code>__cdecl</code></td><td>Обратный (справа налево)</td><td>Вызывающая программа</td><td>По умолчанию в C/C++</td></tr>
          <tr><td><code>__stdcall</code></td><td>Обратный (справа налево)</td><td>Вызванная подпрограмма</td><td>Стандарт системных DLL Windows</td></tr>
          <tr><td><code>__pascal</code></td><td>Прямой (слева направо)</td><td>Вызванная подпрограмма</td><td>Устаревшее</td></tr>
          <tr><td><code>__fastcall</code> / <code>__register</code></td><td>Преимущественно регистры</td><td>Зависит от компилятора</td><td>Не используется для DLL (не стандартизовано)</td></tr>
        </tbody>
      </table></div>
      <p>При <code>__stdcall</code> в Visual Studio имя декорируется как <code>_Имя@КоличествоБайтПараметров</code>, например <code>_Min@8</code> (для C++ нужен <code>extern "C"</code>). Альтернатива — текстовый <strong>DEF-файл</strong> (<code>EXPORTS Min Max</code>): компилятор возьмёт точные имена из него.</p>

      <h2>3. Импорт во время работы (run-time, слайды 50–51)</h2>
      <ul>
        <li>Загрузка: <code>LoadLibrary(lpFileName)</code>, <code>LoadLibraryEx</code>, поиск уже загруженной: <code>GetModuleHandle</code>/<code>Ex</code>, путь: <code>GetModuleFileName</code>.</li>
        <li>Освобождение: <code>FreeLibrary(hModule)</code>, <code>FreeLibraryAndExitThread</code>.</li>
        <li>Адрес функции: <code>void* GetProcAddress(HMODULE hModule, LPCSTR lpProcName)</code>.</li>
      </ul>
      <pre><code>typedef int (__stdcall TMin)(int x, int y); // обязательно указать __stdcall!
HMODULE hMod = LoadLibrary(TEXT("MyDll.dll"));
TMin* pMin = (TMin*)GetProcAddress(hMod, "_Min@8");
int a = pMin(10, 20);
FreeLibrary(hMod);</code></pre>

      <h2>4. Точка входа DllMain и дополнительные возможности (слайды 52–54)</h2>
      <p><code>bool WINAPI DllMain(HINSTANCE hinstDLL, DWORD fdwReason, LPVOID lpvReserved)</code> (имя не закреплено жёстко) обрабатывает 4 события: <code>DLL_PROCESS_ATTACH</code> (первая загрузка), <code>DLL_THREAD_ATTACH</code> (новый поток, <em>кроме первого</em>), <code>DLL_THREAD_DETACH</code> (<code>ExitThread</code>), <code>DLL_PROCESS_DETACH</code> (<code>ExitProcess</code>).</p>
      <div class="callout callout-trap"><div class="callout-title">⚠️ Ограничения DllMain</div>Внутри <code>DllMain</code> можно вызывать <strong>только функции Kernel32.dll</strong>! Нельзя вызывать <code>LoadLibrary</code>, <code>LoadLibraryEx</code> и функции других DLL. При <code>TerminateProcess</code> / <code>TerminateThread</code> функция <code>DllMain</code> <strong>не вызывается</strong>!</div>
      <ul>
        <li><strong>Разделяемые глобальные данные</strong>: <code>#pragma section("mysection", read, write, shared)</code> и <code>__declspec(allocate("mysection")) int Number = 0;</code>.</li>
        <li><strong>Переадресация экспорта</strong>: <code>#pragma comment(linker, "/export:MyProc=OtherDll.OtherProc")</code>.</li>
        <li><strong>Просмотр экспорта</strong>: <code>dumpbin -exports MyDll.dll</code> (Developer Command Prompt).</li>
        <li><strong>Конфликт версий DLL</strong>: создать пустой файл или каталог <code>myapp.exe.local</code> — загрузчик возьмёт локальную <code>mydll.dll</code>. Если задан <em>файл манифеста</em>, <code>.local</code> игнорируется.</li>
      </ul>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите элементы по способам импорта DLL:',
      groups: ['Импорт на старте (load-time)', 'Импорт во время работы (run-time)'],
      items: [
        { text: '__declspec(dllimport)', group: 0 },
        { text: 'Файл библиотеки импорта .lib', group: 0 },
        { text: 'LoadLibrary() / LoadLibraryEx()', group: 1 },
        { text: 'GetProcAddress(hModule, "_Min@8")', group: 1 },
        { text: 'FreeLibrary(hModule)', group: 1 },
        { text: 'Загрузчик связывает автоматически до main', group: 0 }
      ],
      explain: 'При load-time нужна .lib и __declspec(dllimport); при run-time всё делается вручную через LoadLibrary → GetProcAddress → FreeLibrary.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое соглашение о вызовах используется в стандартных DLL ОС Windows?', options: ['__stdcall', '__cdecl', '__pascal', '__fastcall'], answer: 0, explain: 'В __stdcall параметры идут справа налево, а стек очищает вызванная функция.' },
      { type: 'input', q: 'Какое декорированное имя получит функция int __stdcall Min(int X, int Y) в Visual Studio (с extern "C")?', answer: '_Min@8', synonyms: ['_min@8'], explain: 'Два параметра int по 4 байта дают 8 байт: _Имя@8 → _Min@8.' },
      { type: 'tf', q: 'Внутри DllMain можно безопасно вызывать LoadLibrary() для подгрузки вспомогательной DLL.', answer: false, explain: 'Слайд 52 строго запрещает LoadLibrary, LoadLibraryEx и функции любых DLL кроме Kernel32.dll.' },
      { type: 'tf', q: 'Событие DLL_THREAD_ATTACH вызывается для первого (главного) потока процесса.', answer: false, explain: 'Для первого потока срабатывает DLL_PROCESS_ATTACH, а не DLL_THREAD_ATTACH.' },
      { type: 'mcq', q: 'Какая утилита из Developer Command Prompt позволяет просмотреть раздел экспорта DLL?', options: ['dumpbin -exports', 'regedit.exe', 'bcdedit', 'winver'], answer: 0, explain: 'Слайд 53: C:\\>dumpbin -exports MyDll.dll.' },
      { type: 'mcq', q: 'Что произойдёт с файлом myapp.exe.local, если для приложения создан манифест?', options: ['Файл .local будет игнорироваться', 'Загрузятся обе DLL одновременно', 'Система удалит манифест', 'Будет вызвана DllMain с ошибкой'], answer: 0, explain: 'Слайд 54: при наличии манифеста .local файлы игнорируются.' },
      { type: 'mcq', q: 'Какая функция НЕ гарантирует вызов DllMain при завершении?', options: ['TerminateProcess / TerminateThread', 'ExitProcess', 'ExitThread', 'FreeLibrary'], answer: 0, explain: 'Аварийное снятие процесса или потока не приводит к вызову DllMain.' }
    ],
    oral: [
      'Определение DLL и отличие load-time от run-time импорта',
      '__declspec(dllexport/dllimport), роль .lib и DEF-файла',
      '4 соглашения о вызовах и декорирование _Min@8',
      'Цепочка LoadLibrary → GetProcAddress → вызов → FreeLibrary',
      'DllMain: 4 сценария, запрет LoadLibrary, TerminateProcess',
      'Shared data, переадресация экспорта, dumpbin, .local и манифест'
    ]
  },

  {
    id: 'main3',
    group: 'main',
    module: 'main',
    num: 3,
    code: 'Г3',
    covers: [20, 21],
    slides: '66–71',
    title: 'Понятия процесса и потока в ОС Windows.',
    diagrams: ['proc_thread'],
    theory: `
      <h2>1. Сравнение процесса и потока (слайд 66)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Критерий</th><th>Процесс (Process)</th><th>Поток / нить (Thread)</th></tr></thead>
        <tbody>
          <tr><td>Определение</td><td>Выполняемая программа со своим виртуальным адресным пространством, кодом, данными и ресурсами ОС</td><td>Выполняемая подпрограмма процесса, разделяющая с другими потоками общие ресурсы процесса</td></tr>
          <tr><td>Достоинства</td><td><strong>Надёжность</strong>: сбой не нарушает память других процессов и не даёт утечек ресурсов</td><td><strong>Эффективность</strong>: минимум ОЗУ (только стек), максимальная скорость обмена через общую память</td></tr>
          <tr><td>Недостатки</td><td><strong>Менее эффективен</strong>: для обмена данными нужен IPC</td><td><strong>Менее надёжен</strong>: сбой потока ведёт к утечке/падению всего процесса и порче общих данных</td></tr>
        </tbody>
      </table></div>

      <h2>2. Процессы: создание, поиск EXE, завершение (слайды 67–69)</h2>
      <p><code>bool CreateProcess(lpAppName, lpCmdLine, lpProcessAttributes, lpThreadAttributes, bInheritHandles, dwCreationFlags, lpEnvironment, lpCurrentDirectory, lpStartupInfo, lpProcessInformation)</code>. Другие функции: <code>CreateProcessAsUser</code>, <code>LogonUser</code>, <code>CreateProcessWithLogonW</code>, <code>CreateProcessWithTokenW</code>, <code>ShellExecute</code>.</p>
      <p><strong>Порядок поиска EXE (5 шагов):</strong> 1) каталог EXE вызывающего процесса → 2) текущий каталог → 3) системный каталог Windows → 4) основной каталог Windows → 5) каталоги переменной <code>PATH</code>.</p>
      <p><code>STARTUPINFO</code> задаёт окно/заголовок/размеры и <code>hStdInput/Output/Error</code>. <code>PROCESS_INFORMATION</code> возвращает <code>hProcess</code>, <code>hThread</code>, <code>dwProcessId</code>, <code>dwThreadId</code>. Вспомогательные: <code>GetCurrentProcess/Thread()</code> (псевдоописатели, <code>CloseHandle</code> ничего не делает!), <code>GetCurrentProcessId/ThreadId()</code>, <code>ExitProcess</code>, <code>TerminateProcess</code>, <code>GetExitCodeProcess</code>, <code>WaitForInputIdle</code>.</p>
      <pre><code>// Запуск процесса по цепочке (слайд 69 + уточнение таймаута)
CreateProcess(..., &amp;pi);
CloseHandle(pi.hThread);
WaitForSingleObject(pi.hProcess, INFINITE); // на слайде 69 2-й аргумент опущен
DWORD exitCode;
GetExitCodeProcess(pi.hProcess, &amp;exitCode);
CloseHandle(pi.hProcess);</code></pre>

      <h2>3. Потоки и контекст _CONTEXT (слайды 70–71)</h2>
      <ul>
        <li><code>CreateThread(lpThreadAttributes, dwStackSize, lpStartAddress, lpParameter, dwCreationFlags, lpThreadId)</code> — флаг <code>CREATE_SUSPENDED</code> создаёт приостановленный поток. Точка входа: <code>DWORD WINAPI ThreadProc(void* lpParameter)</code>.</li>
        <li><code>CreateRemoteThread</code> и <code>CreateRemoteThreadEx</code> (с <code>PROC_THREAD_ATTRIBUTE_LIST</code> — можно задать процессор запуска).</li>
        <li>Завершение: <code>ExitThread</code> (штатно) и <code>TerminateThread</code> (аварийно).</li>
        <li><code>SuspendThread</code> / <code>ResumeThread</code> — <strong>на слайде 71 прямо указано: «не применять»</strong> (риск взаимной блокировки, если поток держал замок кучи/критическую секцию).</li>
      </ul>
      <p><strong>Контекст потока</strong> — структура <code>_CONTEXT</code> (для x86): <code>ContextFlags</code>, отладочные <code>Dr0–Dr3, Dr6–Dr7</code>, <code>FloatSave</code>, сегментные <code>SegGs/Fs/Es/Ds/Cs/Ss</code>, регистры общего назначения <code>Edi, Esi, Ebx, Edx, Ecx, Eax, Ebp</code>, указатель команд <code>Eip</code>, флаги <code>EFlags</code>, стек <code>Esp</code>, расширенные регистры <code>ExtendedRegisters[]</code>.</p>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте в правильном порядке шаги поиска исполняемого файла функцией CreateProcess:',
      steps: [
        'Каталог EXE-файла вызывающего процесса',
        'Текущий каталог вызываемого процесса',
        'Системный каталог Windows',
        'Основной каталог Windows',
        'Каталоги, перечисленные в переменной окружения PATH'
      ],
      explain: 'Такой порядок из 5 шагов приведён на слайде 67.'
    },
    quiz: [
      { type: 'tf', q: 'CloseHandle(GetCurrentProcess()) закрывает текущий процесс.', answer: false, explain: 'Слайд 69: GetCurrentProcess() и GetCurrentThread() возвращают псевдоописатель; CloseHandle ничего не делает.' },
      { type: 'mcq', q: 'Какой флаг dwCreationFlags создаёт поток сразу в приостановленном состоянии?', options: ['CREATE_SUSPENDED', 'CS_DBLCLKS', 'WAIT_ABANDONED', 'MEM_LARGE_PAGE'], answer: 0, explain: 'Флаг CREATE_SUSPENDED указан на слайде 70.' },
      { type: 'mcq', q: 'Какой регистр в структуре _CONTEXT (x86) хранит адрес следующей исполняемой инструкции?', options: ['Eip', 'Esp', 'EFlags', 'Dr0'], answer: 0, explain: 'Eip — Instruction Pointer, Esp — вершина стека, Dr0–Dr7 — отладочные регистры.' },
      { type: 'tf', q: 'Слайд 71 рекомендует активно использовать SuspendThread() и ResumeThread() для синхронизации потоков.', answer: false, explain: 'Заголовок слайда 71 прямо предупреждает: «Приостановка и возобновление потока (не применять)».' },
      { type: 'input', q: 'Как называется структура, которую CreateProcess заполняет описателями и ID процесса и первичного потока?', answer: 'PROCESS_INFORMATION', synonyms: ['process information'], explain: 'PROCESS_INFORMATION содержит hProcess, hThread, dwProcessId и dwThreadId.' },
      { type: 'mcq', q: 'Чем CreateRemoteThreadEx отличается от CreateRemoteThread по слайду 70?', options: ['Позволяет через lpAttributeList задать процессор запуска', 'Работает только в режиме ядра', 'Создаёт отдельный процесс', 'Не требует описателя процесса'], answer: 0, explain: 'Дополнительный параметр PROC_THREAD_ATTRIBUTE_LIST позволяет выбрать процессор.' },
      { type: 'mcq', q: 'Что является главным расходом памяти при добавлении нового потока?', options: ['Организация собственного стека потока', 'Полная копия кучи процесса', 'Вторая копия всех загруженных DLL', 'Второй файл подкачки'], answer: 0, explain: 'Потоки разделяют адресное пространство и ресурсы процесса, но каждому нужен собственный стек.' }
    ],
    oral: [
      'Определение, плюсы и минусы процесса vs потока',
      'CreateProcess, STARTUPINFO, PROCESS_INFORMATION, 5 шагов поиска EXE',
      'Запуск по цепочке (CloseHandle, WaitForSingleObject, GetExitCodeProcess)',
      'CreateThread, CREATE_SUSPENDED, CreateRemoteThreadEx, Exit/Terminate',
      'Почему не применяют SuspendThread/ResumeThread',
      'Состав структуры _CONTEXT (x86)'
    ]
  },

  {
    id: 'main4',
    group: 'main',
    module: 'main',
    num: 4,
    code: 'Г4',
    covers: [24, 25, 26, 27, 28],
    slides: '17, 77–87',
    title: 'Средства синхронизации потоков в ОС Windows: критическая секция, мьютекс, семафор и другие.',
    diagrams: ['sync_map'],
    theory: `
      <h2>1. Общая классификация (слайд 77)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Область действия</th><th>Механизмы</th></tr></thead>
        <tbody>
          <tr><td><strong>Один процесс</strong> (быстрые)</td><td>Critical Section, Condition Variable, Interlocked (атомарные), Synchronization Barrier</td></tr>
          <tr><td><strong>Локальные процессы</strong> (объекты ядра)</td><td>Mutex, Semaphore, Event, Waitable Timer</td></tr>
          <tr><td><strong>Удалённые процессы</strong> (IPC)</td><td>Mailslot, Named/Unnamed Pipe, Windows Socket</td></tr>
        </tbody>
      </table></div>

      <h2>2. Механизмы внутри одного процесса (слайды 78–82)</h2>
      <ul>
        <li><strong>Критическая секция (<code>CRITICAL_SECTION</code>)</strong>: участок кода с монопольным доступом. Поля: <code>LockCount</code>, <code>RecursionCount</code>, <code>OwningThread</code>, <code>LockSemaphore</code>, <code>SpinCount</code>. Операции: <code>InitializeCriticalSection</code>, <code>EnterCriticalSection</code>, <code>LeaveCriticalSection</code>, <code>TryEnterCriticalSection</code>, <code>InitializeCriticalSectionAndSpinCount</code>, <code>SetCriticalSectionSpinCount</code>.</li>
        <li><strong>Ожидаемое условие (<code>CONDITION_VARIABLE</code>, монитор Хора)</strong>: критическая секция + переменная условия для ожидания сложного предиката. Функции: <code>InitializeConditionVariable</code>, <code>SleepConditionVariableCS</code> / <code>SRW</code>, <code>WakeConditionVariable</code>, <code>WakeAllConditionVariable</code>. Проверка условия всегда пишется в цикле <code>while (DataDoesNotSatisfyCondition())</code>, а не <code>if</code> — при пробуждении условие нужно перепроверить!</li>
        <li><strong>Атомарные операции (<code>Interlocked</code>)</strong>: неделимая операция над машинным словом: <code>InterlockedIncrement</code>, <code>Decrement</code>, <code>And</code>, <code>Or</code>, <code>Xor</code>, <code>Exchange(Pointer)</code>, <code>CompareExchange(Pointer)</code>, <code>BitTestAnd(Set/Reset/Complement)</code>, варианты <code>64</code>, <code>NoFence</code>, <code>Acquire</code>, <code>Release</code>.</li>
      </ul>

      <h2>3. Объекты ядра и ожидание (слайды 83–87)</h2>
      <p>Объекты ядра бывают в состоянии <strong>свободен (<code>signaled</code>)</strong> или <strong>занят (<code>not signaled</code>)</strong>. Функции ожидания: <code>WaitForSingleObject(h, ms)</code>, <code>WaitForMultipleObjects(n, arr, bWaitAll, ms)</code> и alertable-версии <code>…Ex(…, bAlertable)</code>. Результаты: <code>WAIT_OBJECT_0</code>, <code>WAIT_TIMEOUT</code>, <code>WAIT_ABANDONED</code>.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Объект</th><th>Суть</th><th>Ключевые API</th></tr></thead>
        <tbody>
          <tr><td><strong>Mutex</strong></td><td>Бинарный семафор (эксклюзивный доступ, 1 владелец)</td><td><code>CreateMutex</code>, <code>OpenMutex</code>, <code>ReleaseMutex</code></td></tr>
          <tr><td><strong>Semaphore</strong></td><td>Счётчик ресурсов <code>0..N</code> (<code>0</code> занят, <code>1..N</code> свободен)</td><td><code>CreateSemaphore</code>, <code>OpenSemaphore</code>, <code>ReleaseSemaphore</code></td></tr>
          <tr><td><strong>Event</strong></td><td>Уведомление: <code>manual-reset</code> (все) и <code>auto-reset</code> (один)</td><td><code>CreateEvent</code>, <code>OpenEvent</code>, <code>SetEvent</code>, <code>ResetEvent</code>, <code>PulseEvent</code></td></tr>
          <tr><td><strong>Waitable Timer</strong></td><td>Сам переходит в signaled в заданное время/периодически; APC через <code>QueueUserAPC</code></td><td><code>CreateWaitableTimer</code>, <code>Open…</code>, <code>SetWaitableTimer</code>, <code>TimerAPCProc</code>, <code>CancelWaitableTimer</code></td></tr>
          <tr><td><strong>Оконный таймер</strong></td><td>Не объект ядра! Шлёт <code>WM_TIMER</code> в очередь окна</td><td><code>SetTimer</code>, <code>TimerProc</code>, <code>KillTimer</code> (слайд 17)</td></tr>
        </tbody>
      </table></div>
      <div class="callout callout-note"><div class="callout-title">📌 Пометка по слайду 81</div>В коде примера на слайде 81 написано <code>WakeAllConditionVariableCS</code> — это опечатка на слайде; фактическая функция WinAPI (как и на слайде 79) называется <code>WakeAllConditionVariable(&amp;conditionVariable)</code>.</div>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите механизмы синхронизации по области применения (по слайду 77):',
      groups: ['Один процесс', 'Локальные процессы (ядро)', 'Удалённые процессы (IPC)'],
      items: [
        { text: 'Critical Section', group: 0 },
        { text: 'Condition Variable', group: 0 },
        { text: 'InterlockedCompareExchange', group: 0 },
        { text: 'Mutex', group: 1 },
        { text: 'Semaphore', group: 1 },
        { text: 'Waitable Timer', group: 1 },
        { text: 'Mailslot', group: 2 },
        { text: 'Windows Socket', group: 2 }
      ],
      explain: 'Внутри процесса — быстрые механизмы user mode; между локальными процессами — объекты ядра; по сети — Mailslot, Pipe, Socket.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое состояние объекта ядра позволяет ожидающему потоку продолжить работу?', options: ['signaled (свободен)', 'not signaled (занят)', 'reserved', 'committed'], answer: 0, explain: 'Слайд 83: свободное состояние называется signaled.' },
      { type: 'mcq', q: 'Какой объект лучше всего подходит для учёта N одинаковых ресурсов между двумя процессами?', options: ['Semaphore', 'Mutex', 'Critical Section', 'Оконный таймер'], answer: 0, explain: 'Семафор хранит счётчик от 0 до N и является объектом ядра.' },
      { type: 'tf', q: 'При вызове PulseEvent() для manual-reset события просыпается только один ожидающий поток.', answer: false, explain: 'Manual-reset будит все ожидающие потоки; один поток будит auto-reset событие (слайд 86).' },
      { type: 'mcq', q: 'Почему предикат при SleepConditionVariableCS проверяется в цикле while, а не через if?', options: ['После пробуждения условие может снова оказаться ложным', 'if не компилируется внутри try/catch', 'while отменяет критическую секцию', 'SleepConditionVariableCS не возвращает bool'], answer: 0, explain: 'Между сигналом и повторным захватом блокировки другой поток мог изменить данные.' },
      { type: 'input', q: 'Как называется семейство функций для атомарных операций над машинным словом в Windows?', answer: 'Interlocked', synonyms: ['interlocked functions', 'атомарные операции'], explain: 'InterlockedIncrement, InterlockedExchange, InterlockedCompareExchange и др.' },
      { type: 'mcq', q: 'Каким механизмом вызывается callback TimerAPCProc() для ожидаемого таймера?', options: ['QueueUserAPC', 'SendMessage', 'IoCallDriver', 'PostQuitMessage'], answer: 0, explain: 'Слайд 87: вызывается системой с помощью QueueUserAPC.' },
      { type: 'tf', q: 'Оконный таймер SetTimer можно передать в WaitForSingleObject().', answer: false, explain: 'Оконный таймер шлёт сообщение WM_TIMER и не является объектом ядра; для ожидания нужен Waitable Timer.' }
    ],
    oral: [
      'Классификация на 3 группы (1 процесс / локальные / удалённые)',
      'CRITICAL_SECTION (поля и функции) и Interlocked',
      'Condition Variable: схема с while и Wake/WakeAll',
      'signaled / not signaled, WaitForSingleObject/MultipleObjects/Ex',
      'Mutex vs Semaphore vs Event (manual/auto, PulseEvent)',
      'Waitable Timer vs оконный таймер (SetTimer / WM_TIMER)'
    ]
  },

  {
    id: 'main5',
    group: 'main',
    module: 'main',
    num: 5,
    code: 'Г5',
    covers: [29, 30],
    slides: '89–93',
    title: 'Алгоритм системного вызова в ОС Windows.',
    diagrams: ['native_api_stack', 'syscall_flow'],
    theory: `
      <h2>1. Native API и системные таблицы (слайды 89–90)</h2>
      <p>В Windows 7/8+ цепочка вызова идёт: <code>Application → Advapi32.dll → api-ms-win-core-*.dll → Kernel32.dll → KernelBase.dll → NtDll.dll → Ntoskrnl.exe</code> (переходники делают <code>jmp</code>). <em>Примечание:</em> на слайде 89 модуль ядра ошибочно подписан <code>Ntoskrnl.dll</code> вместо <code>Ntoskrnl.exe</code> (как на слайде 7).</p>
      <p>Все функции ядра, доступные приложениям, экспортирует <strong>NtDll.dll</strong> (это <strong>Native API</strong>, префикс <code>Nt</code>, например <code>NtReadFile</code>). В ядре есть парные <code>Zw</code>-функции (в user mode они эквивалентны <code>Nt</code>). Каждой функции соответствует <strong>номер</strong> (меняется от версии к версии Windows — полагаться нельзя!), служащий индексом в двух таблицах:</p>
      <ul>
        <li><code>nt!KiServiceTable</code> (<strong>SSDT</strong> — System Service Descriptor Table) — адреса <code>Nt</code>-функций.</li>
        <li><code>nt!KiArgumentTable</code> — объём параметров в байтах.</li>
      </ul>
      <p>Глобальная переменная <code>nt!KeServiceDescriptorTable</code> хранит 3 значения: указатель на <code>KiServiceTable</code>, указатель на <code>KiArgumentTable</code> и число элементов в таблицах.</p>

      <h2>2. Шаги в NtDll.dll (слайд 91)</h2>
      <ol class="steps-list">
        <li><div>Загрузить в регистр <code>EAX</code> номер <code>Nt</code>-функции.</div></li>
        <li><div>Загрузить в регистр <code>EDX</code> указатель на вершину стека параметров (<code>ESP</code>).</div></li>
        <li><div>Вызвать переход в режим ядра: <code>int 0x2E</code> (старые CPU → ISR в IDT вызывает <code>KiSystemService()</code>), <code>sysenter</code> (Intel) или <code>syscall</code> (AMD → адрес из MSR указывает на <code>KiFastCallEntry()</code>). Параметры пока остаются на стеке user mode.</div></li>
        <li><div>Вернуться из функции в <code>NtDll.dll</code> инструкцией <code>ret</code>.</div></li>
      </ol>

      <h2>3. Обработка в ядре (слайд 92)</h2>
      <ol class="steps-list">
        <li><div>По номеру в <code>EAX</code> найти в <code>nt!KiArgumentTable</code> число байт параметров на стеке.</div></li>
        <li><div>Скопировать параметры со стека user mode на переключённый стек ядра.</div></li>
        <li><div>По номеру в <code>EAX</code> найти в <code>nt!KiServiceTable</code> адрес целевой функции.</div></li>
        <li><div>Вызвать функцию в контексте вызывающего процесса и потока. Если вызов пришёл из user mode — <strong>проверить параметры</strong>: скалярные — на диапазоны, указатели — через <code>ProbeForRead()</code> и <code>ProbeForWrite()</code> внутри <code>__try { } __except { }</code>.</div></li>
        <li><div>Вернуться в user mode: <code>iret</code> (старые CPU), <code>sysexit</code> (Intel) или <code>sysret</code> (AMD).</div></li>
      </ol>

      <h2>4. Системный вызов внутри ядра: Nt vs Zw (слайд 93)</h2>
      <p>Если вызвать <code>Nt</code>-функцию из ядра, передав указатель на память ядра, вызов <strong>завершится ошибкой</strong> (и часть <code>Nt</code>-функций не экспортируется <code>Ntoskrnl.exe</code>). Поэтому драйверы вызывают <strong><code>Zw</code>-функции</strong>: они кладут в <code>EAX</code> номер, в <code>EDX</code> — указатель на параметры в стеке ядра и вызывают соответствующую <code>Nt</code>-функцию <strong>без проверки параметров</strong>.</p>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте шаги системного вызова от NtDll.dll до возврата в user mode:',
      steps: [
        'В NtDll.dll записать номер службы в EAX и указатель ESP в EDX',
        'Перейти в режим ядра (int 0x2E / sysenter / syscall)',
        'В KiSystemService / KiFastCallEntry найти размер параметров в KiArgumentTable',
        'Скопировать параметры со стека пользователя на стек ядра',
        'Найти адрес функции в KiServiceTable и вызвать её (проверив указатели ProbeForRead/Write)',
        'Вернуться в user mode (iret / sysexit / sysret) и выполнить ret'
      ],
      explain: 'Последовательность точно соответствует слайдам 91–92.'
    },
    quiz: [
      { type: 'mcq', q: 'В какой регистр NtDll.dll загружает номер вызываемой Nt-функции (x86)?', options: ['EAX', 'EDX', 'CR3', 'DR0'], answer: 0, explain: 'EAX — номер службы, EDX — указатель на параметры (ESP).' },
      { type: 'mcq', q: 'Какой обработчик вызывается при использовании быстрых инструкций sysenter/syscall?', options: ['KiFastCallEntry()', 'KiSystemService()', 'KiInterruptDispatch()', 'DefWindowProc()'], answer: 0, explain: 'Адрес KiFastCallEntry хранится в MSR; KiSystemService вызывается через IDT 0x2E.' },
      { type: 'tf', q: 'Номера системных функций Native API жёстко фиксированы и не меняются между версиями Windows.', answer: false, explain: 'Слайд 90: «Номера зависят от версии Windows, полагаться на них не следует».' },
      { type: 'input', q: 'Как называется таблица адресов системных функций ядра (аббревиатура из 4 букв)?', answer: 'SSDT', synonyms: ['nt!kiservicetable', 'kiservicetable'], explain: 'System Service Descriptor Table — nt!KiServiceTable.' },
      { type: 'mcq', q: 'Какие функции применяются для проверки пользовательских указателей внутри __try/__except?', options: ['ProbeForRead / ProbeForWrite', 'LoadLibrary / GetProcAddress', 'BeginPaint / EndPaint', 'KeRaiseIrql / KeLowerIrql'], answer: 0, explain: 'Слайд 92: указатели проверяются через ProbeForRead() и ProbeForWrite().' },
      { type: 'tf', q: 'Внутри драйвера режима ядра вместо Nt-функций следует вызывать Zw-функции.', answer: true, explain: 'Zw-функции отключают проверку указателей как пользовательских (слайд 93).' },
      { type: 'mcq', q: 'Сколько значений хранит глобальная переменная nt!KeServiceDescriptorTable по слайду 90?', options: ['3 (два указателя и число элементов)', '1 (только адрес KiServiceTable)', '256 (по числу IDT)', '512 (по числу ListHeads)'], answer: 0, explain: 'Указатель на KiServiceTable, указатель на KiArgumentTable и количество элементов.' }
    ],
    oral: [
      'Цепочка вызовов Win 7/8+ и роль NtDll.dll',
      'Nt vs Zw в user mode и kernel mode',
      'KiServiceTable, KiArgumentTable, KeServiceDescriptorTable (3 поля)',
      'Шаги в NtDll (EAX, EDX, int 0x2E/sysenter/syscall, ret)',
      'Шаги в ядре (KiSystemService/KiFastCallEntry, копирование стека, ProbeForRead/Write, iret/sysexit/sysret)'
    ]
  },

  {
    id: 'main6',
    group: 'main',
    module: 'main',
    num: 6,
    code: 'Г6',
    covers: [33, 34, 35, 36, 37, 38],
    slides: '98–116',
    title: 'Механизм прерываний в ОС Windows. Уровни прерываний.',
    diagrams: ['interrupt_hw', 'irql_table', 'isr_dpc_apc'],
    theory: `
      <h2>1. Типы событий, IDT и аппаратные прерывания (слайды 98–100)</h2>
      <ul>
        <li><strong>Прерывание</strong> — внешнее или внутреннее <em>асинхронное</em> событие.</li>
        <li><strong>Исключение</strong> — внешнее или внутреннее <em>синхронное</em> событие.</li>
        <li><strong>Системный вызов</strong> — внутреннее <em>синхронное</em> событие.</li>
      </ul>
      <p>Единая таблица <strong>IDT (Interrupt Dispatch Table)</strong> содержит до <strong>256</strong> адресов «ловушек» (Exception Handlers <code>KiTrap00..0F</code>, Trap Handlers <code>KiSystemService</code>, Interrupt Handlers); адрес IDT хранится в регистре CPU. Внешние линии идут на <strong>PIC (i8259A)</strong> или <strong>APIC (I/O APIC → Local APIC)</strong>, выставляющий <strong>IRQ</strong> процессору.</p>

      <h2>2. Уровни IRQL и ограничения (слайды 101–105)</h2>
      <p><strong>IRQL (Interrupt Request Level)</strong> задаёт приоритет прерываний каждого процессора (хранится в <code>KPCR.Prcb</code>, Lazy IRQL). Прерывание с более высоким IRQL вытесняет обработчик более низкого; низкие маскируются контроллером. Функции: <code>KeRaiseIrql</code>, <code>KeLowerIrql</code>, <code>KeGetCurrentIrql</code>, <code>KeRaiseIrqlToDpcLevel</code>.</p>
      <ul>
        <li><strong>x86 (0..31)</strong>: <code>31 HIGH</code>, <code>30 POWER</code>, <code>29 IPI</code>, <code>28 CLOCK</code>, <code>27 PROFILE</code>, <code>3–26 DEVICE (DIRQLx)</code>, <code>2 DISPATCH/DPC</code>, <code>1 APC</code>, <code>0 PASSIVE/LOW</code>.</li>
        <li><strong>x64 (0..15)</strong>: <code>15 High</code>, <code>14 IPI/Power</code>, <code>13 Clock</code>, <code>12 Synch</code>, <code>3–11 Device</code>, <code>2 DPC/Dispatch</code>, <code>1 APC</code>, <code>0 Passive/Low</code>. <em>(На слайде 101 в тексте «15 приоритетов», в таблице слайда 103 — 16 значений 0..15.)</em></li>
      </ul>
      <div class="callout callout-trap"><div class="callout-title">⚠️ Правило IRQL ≥ DISPATCH_LEVEL (слайд 105)</div>Запрещено <strong>ожидать объекты с переключением потока</strong> (планировщик сам работает на <code>DISPATCH_LEVEL</code>!) и обращаться к <strong>подкачиваемой (paged) памяти</strong> (page fault потребует ожидания диска). Нарушение → сбой <code>IRQL_NOT_LESS_OR_EQUAL</code>. Выявляется утилитой <strong>Driver Verifier</strong>.</div>

      <h2>3. ISR, DPC и APC (слайды 104–116)</h2>
      <ul>
        <li><strong>ISR</strong>: регистрируется через <code>IoConnectInterrupt</code>/<code>IoDisconnectInterrupt</code> в объекте <em>Interrupt Object</em> (код из <code>KiInterruptTemplate</code> вызывает <code>KiInterruptDispatch</code> или цепочку <code>KiChainedDispatch</code>). Делает абсолютный минимум и ставит DPC.</li>
        <li><strong>DPC (Deferred Procedure Call, <code>KDPC</code>)</strong>: работает на <code>IRQL = 2</code> (<code>DISPATCH_LEVEL/DPC_LEVEL</code>) в контексте <em>произвольного потока</em> на отдельном <code>DpcStack</code>. Список — <code>KPCR.PrcbData.DpcListHead</code>. Приоритеты: <code>Low</code>, <code>Medium</code> (в конец, High — на другом CPU не всегда сразу), <code>High</code> (в начало, всегда). Функции: <code>KeInitializeDpc</code>, <code>KeInsertQueueDpc</code>, <code>KeRemoveQueueDpc</code>, <code>KeSetTargetProcessorDpc</code>, <code>KeSetImportanceDpc</code>, <code>KeFlushQueuedDpcs</code>.</li>
        <li><strong>APC (Asynchronous Procedure Call, <code>KAPC</code>)</strong>: ставится в очередь <em>конкретного потока</em> (<code>KTHREAD.ApcState.ApcListHead[]</code>) и видит его адресное пространство, может ждать и обращаться к paged memory. Поля: <code>RundownRoutine</code>, <code>KernelRoutine</code> (<code>APC_LEVEL</code>), <code>NormalRoutine</code> (<code>PASSIVE_LEVEL</code>). Типы: <strong>Special Kernel APC</strong> (<code>NormalRoutine == NULL</code>), <strong>Normal Kernel APC</strong> (завершение IRP), <strong>User Mode APC</strong> (<code>QueueUserApc</code>, только в <em>alertable</em>-ожидании: <code>SleepEx(…, true)</code>).</li>
      </ul>
      <div class="callout callout-example"><div class="callout-title">📌 Типовой сценарий (слайд 116): получение кадра по сети</div>1) Сетевая карта пишет кадр по DMA и шлёт IRQ → 2) <strong>ISR (IRQL &gt; 2)</strong> переключает DMA-буфер, подтверждает APIC, ставит DPC → 3) <strong>DPC (IRQL = 2)</strong> копирует данные в память ядра и ставит Normal Kernel APC конкретному потоку → 4) <strong>APC (IRQL = 0)</strong> копирует данные в память процесса.</div>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите характеристики между ISR, DPC и APC:',
      groups: ['ISR', 'DPC (KDPC)', 'APC (KAPC)'],
      items: [
        { text: 'IRQL > 2 (DIRQL устройства)', group: 0 },
        { text: 'Подключается через IoConnectInterrupt', group: 0 },
        { text: 'IRQL = 2 (DISPATCH_LEVEL)', group: 1 },
        { text: 'Контекст произвольного потока и DpcStack', group: 1 },
        { text: 'IRQL = 0 или 1', group: 2 },
        { text: 'Контекст конкретного потока, доступ к paged memory', group: 2 }
      ],
      explain: 'Последовательность снижения IRQL: ISR (>2) → DPC (=2, без ожиданий) → APC (0/1, контекст нужного потока).'
    },
    quiz: [
      { type: 'mcq', q: 'Максимальное количество элементов в таблице векторов прерываний IDT по слайду 98?', options: ['256', '32', '128', '512'], answer: 0, explain: 'IDT ограничена 256 элементами (векторами).' },
      { type: 'input', q: 'Какой код ошибки возникает при обращении к страничной памяти на уровне DISPATCH_LEVEL и выше?', answer: 'IRQL_NOT_LESS_OR_EQUAL', synonyms: ['irql not less or equal'], explain: 'Слайд 105: нарушение правила IRQL приводит к IRQL_NOT_LESS_OR_EQUAL.' },
      { type: 'mcq', q: 'На каком уровне IRQL выполняется NormalRoutine у Normal Kernel APC?', options: ['PASSIVE_LEVEL (0)', 'APC_LEVEL (1)', 'DISPATCH_LEVEL (2)', 'CLOCK_LEVEL (28)'], answer: 0, explain: 'KernelRoutine работает на APC_LEVEL, а NormalRoutine — на PASSIVE_LEVEL.' },
      { type: 'tf', q: 'DPC-процедура всегда выполняется в контексте того потока, который запросил операцию ввода-вывода.', answer: false, explain: 'DPC выполняется в контексте произвольного потока и поэтому не имеет прямого доступа к памяти запрашивающего потока.' },
      { type: 'mcq', q: 'Какая утилита из WDK помогает выявлять нарушения уровней IRQL в драйвере?', options: ['Driver Verifier', 'Dependency Walker', 'reg.exe', 'dumpbin'], answer: 0, explain: 'Слайд 105: Driver Verifier проверяет допустимый IRQL для каждой функции API ядра.' },
      { type: 'tf', q: 'У Special Kernel Mode APC поле KAPC.NormalRoutine равно NULL.', answer: true, explain: 'Слайд 114: Special Kernel APC имеет только KernelRoutine (APC_LEVEL), а NormalRoutine == NULL.' },
      { type: 'mcq', q: 'Какая процедура вызывается, если для прерывания зарегистрировано несколько Interrupt Objects?', options: ['KiChainedDispatch', 'KiInterruptDispatch', 'KiFastCallEntry', 'KiAdjustLookasideDepth'], answer: 0, explain: 'Слайд 104: один объект — KiInterruptDispatch, цепочка объектов — KiChainedDispatch.' }
    ],
    oral: [
      'Прерывание vs исключение vs системный вызов, IDT (256), PIC/APIC',
      'IRQL на x86 (0..31) и x64 (0..15), функции HAL',
      'Запреты на DISPATCH_LEVEL+, IRQL_NOT_LESS_OR_EQUAL, Driver Verifier',
      'ISR (Interrupt Object, KiInterruptDispatch/ChainedDispatch)',
      'DPC (KDPC, DpcStack, произвольный поток, Low/Medium/High)',
      'APC (KAPC, Special/Normal Kernel и User Mode), сетевой сценарий'
    ]
  },

  {
    id: 'main7',
    group: 'main',
    module: 'main',
    num: 7,
    code: 'Г7',
    covers: [43, 44, 45],
    slides: '126–134',
    title: 'Пулы памяти в ОС Windows.',
    diagrams: ['pool_layout'],
    theory: `
      <h2>1. Виды пулов памяти ядра (слайд 127)</h2>
      <p><strong>Пул памяти (Memory Pool)</strong> — динамически расширяемая область виртуальной памяти режима ядра для выделения блоков ядром и драйверами:</p>
      <ul>
        <li><strong>Non-Paged Pool (резидентный)</strong> — один на ядро (или по одному на NUMA-узел). Не выгружается на диск; предел <strong>256 МБ (x86)</strong> / <strong>128 ГБ (x64)</strong>.</li>
        <li><strong>Paged Pool (страничный)</strong> — выгружается на диск (на слайде 127: 5 на SMP и 3 на UP; на слайде 130 описано 5 в <code>ExpPagedPoolDescriptor</code>). Предел <strong>2 ГБ (x86)</strong> / <strong>128 ГБ (x64)</strong>.</li>
        <li><strong>Session Pool</strong> — страничный пул сеансовой памяти.</li>
        <li><strong>Special Pool</strong> — отладочный пул (из резидентной и страничной памяти).</li>
        <li><strong>NX Non-Paged Pool</strong> — резидентный пул с запретом исполнения кода (с Windows 8 все драйверы должны хранить резидентные данные в нём).</li>
      </ul>

      <h2>2. Выделение, тегирование и реестр (слайд 128)</h2>
      <p>Выделение: <code>ExAllocatePoolWithTag(PoolType, NumberOfBytes, Tag)</code> (а также <code>…WithQuota</code>, <code>…WithQuotaTag</code>, <code>ExAllocatePool</code>, <code>…WithTagPriority</code>). Освобождение: <code>ExFreePoolWithTag(P, Tag)</code>, <code>ExFreePool</code>. <strong>Тег</strong> — 4 байта (например, тег <code>Ntfs</code> хранится в памяти как <code>"sftN"</code>). Пределы задаются в <code>HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management</code> (<code>NonPagedPoolQuota</code>, <code>NonPagedPoolSize</code>, <code>PagedPoolQuota</code>, <code>PagedPoolSize</code>, <code>SessionPoolSize</code>).</p>

      <h2>3. POOL_DESCRIPTOR, ListHeads и POOL_HEADER (слайды 129–132)</h2>
      <p><code>struct POOL_DESCRIPTOR</code> содержит <code>PoolType</code>, <code>PagedLock</code>, <code>NonPagedLock</code>, <code>RunningAllocs/DeAllocs</code>, <code>TotalBigPages</code>, <code>TotalBytes</code>, <code>PoolIndex</code>, <code>TotalPages</code>, <code>PendingFrees</code>, <code>PendingFreeDepth</code> и <code>LIST_ENTRY ListHeads[512]</code>. Доступ: на UP — <code>nt!PoolVector</code> (первый — non-paged, далее paged), <code>nt!ExpPagedPoolDescriptor</code>, <code>nt!ExpNumberOfPagedPools</code>; на SMP/NUMA — структура <code>KNODE</code> из <code>nt!KeNodeBlock</code>, массивы <code>nt!ExpNonPagedPoolDescriptor</code> и <code>nt!ExpPagedPoolDescriptor</code> (+ счётчики <code>ExpNumberOf…</code>).</p>
      <p><strong>ListHeads[512] (x86):</strong> 512 двусвязных списков свободных блоков размером <strong>от 8 до 4088 байт с шагом 8 байт</strong> (полезный размер 0..4080 из-за заголовка <code>POOL_HEADER</code>).</p>
      <p><strong>Поля <code>POOL_HEADER</code>:</strong> <code>PreviousSize</code>, <code>PoolIndex</code>, <code>BlockSize</code>, <code>PoolType</code>, <code>PoolTag</code>, <code>ProcessBilled</code> (указатель на <code>EPROCESS</code>; на слайде 132 отмечено «только на x64»).</p>
      <div class="math-block">
        <span>x86: BlockSize = (NumberOfBytes + 0xF) &gt;&gt; 3</span>
        <span>|</span>
        <span>x64: BlockSize = (NumberOfBytes + 0x1F) &gt;&gt; 4</span>
      </div>

      <h2>4. Оптимизация: Look-aside Lists (слайды 133–134)</h2>
      <p>В <code>KPRCB</code> на каждый процессор создаётся по <strong>32 списка предыстории</strong> (<code>PPNPagedLookasideList[32]</code> и <code>PPPagedLookasideList[32]</code>) для блоков <strong>8..256 байт с шагом 8 (x86)</strong>. Функции: <code>ExInitialize/AllocateFrom/FreeTo/Delete[N]PagedLookasideList</code>. Дополнительно в <code>KPRCB</code> есть <strong>16 специальных списков</strong> (для информации создания объектов, <strong>IRP</strong> и <strong>MDL</strong>), а в <code>MM_SESSION_SPACE</code> — <strong>25 сеансовых списков</strong>.</p>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте понятие пулов памяти ядра с его описанием:',
      pairs: [
        { left: 'Non-Paged Pool', right: 'Всегда резидентен в RAM; доступен при IRQL ≥ DISPATCH_LEVEL' },
        { left: 'NX Pool', right: 'Резидентный пул с запретом исполнения кода (с Win 8)' },
        { left: 'ListHeads[512]', right: '512 двусвязных списков свободных блоков (x86: 8..4088 байт)' },
        { left: 'PoolTag', right: '4-байтовый тег драйвера (Ntfs → "sftN")' },
        { left: 'Look-aside Lists (KPRCB)', right: '32 списка на CPU для блоков 8..256 байт (LIFO)' }
      ],
      explain: 'Каждое понятие относится к внутренней организации пулов ядра (слайды 127–134).'
    },
    quiz: [
      { type: 'mcq', q: 'Какой максимальный размер Non-Paged Pool указан на слайде 127 для x86 и x64?', options: ['256 МБ (x86) и 128 ГБ (x64)', '2 ГБ (x86) и 128 ГБ (x64)', '64 КБ и 1 МБ', '4 ГБ и 16 ТБ'], answer: 0, explain: 'Non-Paged: 256 МБ на x86, 128 ГБ на x64; Paged: 2 ГБ на x86, 128 ГБ на x64.' },
      { type: 'input', q: 'В каком виде в памяти хранится 4-байтовый тег драйвера Ntfs (слайд 128)?', answer: 'sftN', synonyms: ['"sftn"'], explain: 'Из-за порядка байт little-endian тег Ntfs хранится как строка "sftN".' },
      { type: 'mcq', q: 'Сколько списков свободных блоков содержит массив ListHeads внутри POOL_DESCRIPTOR?', options: ['512', '32', '128', '16'], answer: 0, explain: 'Слайд 129 и 131: LIST_ENTRY ListHeads[512].' },
      { type: 'mcq', q: 'Сколько обычных Look-aside списков создаётся на каждый процессор в KPRCB (слайд 133)?', options: ['32', '16', '25', '512'], answer: 0, explain: '32 списка на CPU (8..256 байт), плюс 16 специальных (IRP/MDL/объекты) и 25 сеансовых.' },
      { type: 'tf', q: 'Начиная с Windows 8 драйверы должны хранить резидентные данные в NX Non-Paged Pool.', answer: true, explain: 'Слайд 127: No-Execute Non-Paged Pool защищает данные от исполнения кода.' },
      { type: 'mcq', q: 'Какой формулой вычисляется BlockSize в POOL_HEADER на x86?', options: ['(NumberOfBytes + 0xF) >> 3', '(NumberOfBytes + 0x1F) >> 4', 'NumberOfBytes / 512', 'NumberOfBytes * 8'], answer: 0, explain: 'Слайд 132: прибавляется заголовок и выравнивание (0xF на x86, 0x1F на x64).' },
      { type: 'tf', q: 'Поле ProcessBilled указывает на структуру EPROCESS, из квоты которого выделен блок.', answer: true, explain: 'Слайд 132 отмечает ProcessBilled (с пометкой «только на x64»).' }
    ],
    oral: [
      '5 типов пулов (Non-Paged, Paged, Session, Special, NX) и пределы x86/x64',
      'ExAllocatePoolWithTag / ExFreePoolWithTag, тег "sftN", ключи реестра',
      'POOL_DESCRIPTOR и доступ через PoolVector / Exp*Descriptor / KNODE',
      'ListHeads[512] (8..4088 шаг 8) и поля POOL_HEADER (+ формула BlockSize)',
      'Look-aside Lists в KPRCB (32 списка, 16 спец. для IRP/MDL, 25 сеансовых)'
    ]
  },

  {
    id: 'main8',
    group: 'main',
    module: 'main',
    num: 8,
    code: 'Г8',
    covers: [47],
    slides: '136–138',
    title: 'Таблица описания памяти MDL.',
    diagrams: ['mdl_map'],
    theory: `
      <h2>1. Зачем нужна фиксация физической памяти (слайд 136)</h2>
      <p>Драйверы на высоких уровнях IRQL и аппаратные устройства (DMA) не могут ждать подкачки страниц с диска. Четыре способа получения физической памяти:</p>
      <ol>
        <li>Выделить физически <strong>непрерывный</strong> блок в non-paged пуле (<em>дорого!</em> — <code>MmAllocateContiguousMemory</code>).</li>
        <li>Выделить физически <strong>прерывающийся</strong> блок в non-paged пуле.</li>
        <li>Выделить блок в paged пуле и <strong>зафиксировать</strong> страницы в RAM (<code>MmLockPageableCodeSection</code> / <code>DataSection</code> / <code>SectionByHandle</code>, снятие — <code>MmUnlockPageableImageSection</code>).</li>
        <li>Создать <strong>MDL (Memory Descriptor List)</strong>, отображающую непрерывный виртуальный буфер в набор разрозненных физических страниц.</li>
      </ol>
      <p>Также на слайде 136 упомянуты: <code>MmGetPhysicalAddress</code>, <code>MmPageEntireDriver</code>, <code>MmResetDriverPaging</code>, <code>MmMapIoSpace</code>.</p>

      <h2>2. Структура MDL (слайды 137–138)</h2>
      <p><strong>MDL</strong> — не сам буфер, а его описатель: за заголовком следует <strong>массив номеров физических страниц (PFN)</strong>.</p>
      <pre><code>struct MDL {
  PMDL     Next;           // цепочка буферов (можно обращаться напрямую)
  SHORT    Size;           // размер MDL вместе с массивом номеров страниц
  SHORT    MdlFlags;       // флаги состояния (можно обращаться напрямую)
  PEPROCESS Process;       // процесс, из квоты которого выделили память
  PVOID    MappedSystemVa; // виртуальный адрес в системной памяти
  PVOID    StartVa;        // виртуальный адрес буфера (выровнен по странице!)
  ULONG    ByteCount;      // размер буфера в байтах
  ULONG    ByteOffset;     // смещение начала данных относительно StartVa
}; // следом идёт массив PFN (Page 0, Page 1, ...)</code></pre>

      <h2>3. Функции работы с MDL (слайд 138)</h2>
      <ol class="steps-list">
        <li><div><strong>Создание</strong>: <code>IoAllocateMdl(VirtualAddress, Length, SecondaryBuffer, ChargeQuota, Irp)</code> (или <code>MmInitializeMdl</code> + <code>MmSizeOfMdl</code>, либо <code>IoBuildPartialMdl</code>).</div></li>
        <li><div><strong>Фиксация страниц</strong>: <code>MmProbeAndLockPages()</code> — для пользовательских/paged буферов; либо <code>MmBuildMdlForNonPagedPool()</code> — если буфер уже резидентен.</div></li>
        <li><div><strong>Отображение в системные адреса</strong>: <code>MmGetSystemAddressForMdlSafe()</code> (или <code>MmMapLockedPages</code> / <code>MmMapLockedPagesSpecifyCache</code>).</div></li>
        <li><div><strong>Чтение метаданных</strong>: <code>MmGetMdlVirtualAddress()</code>, <code>MmGetMdlByteCount()</code>, <code>MmGetMdlByteOffset()</code>.</div></li>
        <li><div><strong>Освобождение</strong>: <code>MmUnmapLockedPages()</code> → <code>MmUnlockPages()</code> → <code>IoFreeMdl()</code>.</div></li>
      </ol>
      <div class="callout callout-trap"><div class="callout-title">⚠️ Ловушка</div>Нельзя говорить, что «MDL копирует данные из user mode в ядро»! MDL описывает <strong>те же самые</strong> физические страницы буфера. Поле <code>StartVa</code> выровнено на границу страницы (4 КБ), поэтому реальное начало данных = <code>StartVa + ByteOffset</code>.</div>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте жизненный цикл MDL при работе с пользовательским буфером:',
      steps: [
        'Выделить структуру MDL: IoAllocateMdl()',
        'Проверить и зафиксировать физические страницы: MmProbeAndLockPages()',
        'Получить безопасный системный адрес: MmGetSystemAddressForMdlSafe()',
        'Снять системное отображение (если создавалось явно): MmUnmapLockedPages()',
        'Разблокировать страницы: MmUnlockPages()',
        'Освободить структуру MDL: IoFreeMdl()'
      ],
      explain: 'Именно в обратном порядке (unmap → unlock → free) нужно освобождать ресурсы MDL, чтобы избежать утечек и синих экранов.'
    },
    quiz: [
      { type: 'tf', q: 'MDL создаёт полную копию содержимого буфера пользователя в неподкачиваемом пуле ядра.', answer: false, explain: 'MDL — только описатель виртуального диапазона и массив PFN; копирования данных нет.' },
      { type: 'mcq', q: 'Какое поле структуры MDL содержит смещение начала буфера относительно StartVa?', options: ['ByteOffset', 'ByteCount', 'MdlFlags', 'Size'], answer: 0, explain: 'StartVa выровнен по границе страницы, а ByteOffset задаёт смещение внутри первой страницы.' },
      { type: 'mcq', q: 'Какая функция строит MDL для уже резидентного буфера из Non-Paged Pool?', options: ['MmBuildMdlForNonPagedPool()', 'IoFreeMdl()', 'MmUnlockPages()', 'MmMapIoSpace()'], answer: 0, explain: 'Для non-paged буфера фиксация не нужна — достаточно MmBuildMdlForNonPagedPool().' },
      { type: 'input', q: 'Что хранится сразу за заголовком struct MDL в памяти (аббревиатура или слово)?', answer: 'PFN', synonyms: ['массив номеров страниц', 'номера страниц', 'page frame number'], explain: 'За заголовком следует массив номеров физических страниц (PFN).' },
      { type: 'mcq', q: 'Почему первый способ получения физической памяти (MmAllocateContiguousMemory) помечен на слайде как «Дорого!»?', options: ['Трудно найти большой физически непрерывный блок RAM', 'Он работает только на x64', 'Он требует перезагрузки ОС', 'Он доступен только в user mode'], answer: 0, explain: 'Физическая память фрагментирована; искать непрерывный диапазон тяжело и расточительно.' },
      { type: 'tf', q: 'Поле Size структуры MDL включает размер самого заголовка вместе с массивом номеров страниц.', answer: true, explain: 'Комментарий слайда 138: «Размер структуры, включает массив номеров страниц».' },
      { type: 'mcq', q: 'Какая функция снимает фиксацию страниц, ранее выполненную через MmProbeAndLockPages?', options: ['MmUnlockPages()', 'IoFreeMdl()', 'MmGetMdlByteCount()', 'MmResetDriverPaging()'], answer: 0, explain: 'Пара: MmProbeAndLockPages ↔ MmUnlockPages.' }
    ],
    oral: [
      'Зачем фиксировать память и 4 способа со слайда 136',
      'Что такое MDL (описатель, не копия данных) и схема VAS → MDL → PAS',
      'Ключевые поля struct MDL (Next, Size, StartVa, ByteCount, ByteOffset, MappedSystemVa, PFN)',
      'Жизненный цикл: IoAllocateMdl → MmProbeAndLockPages → MmGetSystemAddressForMdlSafe → Unmap/Unlock/Free',
      'MmBuildMdlForNonPagedPool для уже резидентных буферов'
    ]
  },

  {
    id: 'main9',
    group: 'main',
    module: 'main',
    num: 9,
    code: 'Г9',
    covers: [48],
    slides: '139–142',
    title: 'Понятие драйвера ОС Windows. Точки входа в драйвер.',
    diagrams: ['driver_objects', 'arch_full'],
    theory: `
      <h2>1. Два вида драйверов и 4 типа в режиме ядра (слайд 139)</h2>
      <ul>
        <li><strong>Драйвер режима ядра (kernel-mode / WDM-драйвер)</strong> — есть во всех версиях Windows, подчиняется Windows Driver Model.</li>
        <li><strong>Драйвер пользовательского режима (user-mode driver)</strong> — с Windows Vista, строится на библиотеке <strong>WDF (Windows Driver Framework)</strong>.</li>
      </ul>
      <div class="table-wrap"><table>
        <thead><tr><th>Тип драйвера ядра</th><th>Роль и примеры со слайда 139</th></tr></thead>
        <tbody>
          <tr><td><strong>Драйвер файловой системы</strong></td><td>Обслуживает ФС: <code>NTFS</code>, <code>FAT</code>, <code>CDFS</code></td></tr>
          <tr><td><strong>Функциональный (Functional)</strong></td><td>Реализует функции устройства. Часто пара <em>Class Driver + Miniclass Driver (Minidriver)</em></td></tr>
          <tr><td><strong>Фильтрующий (Filter)</strong></td><td>Фильтрует I/O-запросы между шинным, функциональным и драйвером ФС (upper/lower, class/device/bus filter)</td></tr>
          <tr><td><strong>Шинный (Bus)</strong></td><td>Обслуживает шину: <code>SCSI</code>, <code>PCI</code>, <code>parallel ports</code>, <code>serial ports</code>, <code>i8042 ports</code></td></tr>
        </tbody>
      </table></div>

      <h2>2. Главная точка входа — DriverEntry (слайд 142)</h2>
      <p><code>NTSTATUS DriverEntry(DRIVER_OBJECT* DriverObject, UNICODE_STRING* RegistryPath);</code><br>Путь в реестре имеет вид: <code>\\Registry\\Machine\\System\\CurrentControlSet\\Services\\DriverName</code>.</p>
      <p><code>DriverEntry</code> регистрирует остальные точки входа в драйвер (схема на слайде 141):</p>
      <pre><code>DriverObject-&gt;DriverUnload = XxxUnload;                // выгрузка
DriverObject-&gt;DriverStartIo = XxxStartIo;              // optional (очередь)
DriverObject-&gt;DriverExtension-&gt;AddDevice = XxxAddDevice; // PnP создание DEVICE_OBJECT
DriverObject-&gt;MajorFunction[IRP_MJ_PNP] = XxxDispatchPnp;
DriverObject-&gt;MajorFunction[IRP_MJ_POWER] = XxxDispatchPower;
// а также IRP_MJ_CREATE, CLOSE, CLEANUP, READ, WRITE, DEVICE_CONTROL, SYSTEM_CONTROL...</code></pre>
      <p>Дополнительно: <strong>ISR</strong> (<code>IoConnectInterrupt</code>), <strong>DPC</strong>, <strong>Cancel Routines</strong> и <strong>I/O Completion Routines</strong> (<code>IoSetCompletionRoutine</code>) регистрируются отдельными функциями ядра (не в <code>MajorFunction</code>).</p>
      <p>Если нужно хранить дополнительные данные драйвера — вызывается <code>IoAllocateDriverObjectExtension</code>. Если нужно продолжить инициализацию после запуска всех драйверов — <code>IoRegisterDriverReinitialization</code> или <code>IoRegisterBootDriverReinitialization</code>.</p>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте тип или точку входа драйвера с его назначением:',
      pairs: [
        { left: 'Bus Driver', right: 'Обслуживает шину (PCI, SCSI, i8042)' },
        { left: 'Class + Minidriver', right: 'Эквивалент полноценного Functional Driver' },
        { left: 'DriverEntry', right: 'Главная точка входа, регистрирует остальные обработчики' },
        { left: 'AddDevice', right: 'Создаёт DEVICE_OBJECT; хранится в DriverExtension' },
        { left: 'DriverStartIo', right: 'Необязательная точка входа для последовательного старта I/O' },
        { left: 'IRP_MJ_SYSTEM_CONTROL', right: 'Запросы WMI (Windows Management and Instrumentation)' }
      ],
      explain: 'Все соответствия взяты напрямую со слайдов 139, 141 и 142.'
    },
    quiz: [
      { type: 'mcq', q: 'С помощью какой библиотеки начиная с Windows Vista разрабатываются user-mode драйверы?', options: ['WDF (Windows Driver Framework)', 'GDI32', 'Direct2D', 'Microsoft Detours'], answer: 0, explain: 'Слайд 139: user-mode driver строится на WDF.' },
      { type: 'mcq', q: 'Какая пара параметров передаётся в DriverEntry?', options: ['DRIVER_OBJECT* и UNICODE_STRING* RegistryPath', 'HWND и UINT message', 'HINSTANCE и DWORD fdwReason', 'DEVICE_OBJECT* и PIRP'], answer: 0, explain: 'DriverEntry получает указатель на свой DRIVER_OBJECT и путь к ветке Services в реестре.' },
      { type: 'tf', q: 'Указатель на процедуру AddDevice хранится непосредственно в поле DriverObject->MajorFunction[].', answer: false, explain: 'Он хранится в DriverObject->DriverExtension->AddDevice (слайд 142).' },
      { type: 'input', q: 'Какой обязательной или опциональной точкой входа является выгрузка драйвера из памяти?', answer: 'DriverUnload', synonyms: ['driverobject->driverunload', 'unload'], explain: 'DriverObject->DriverUnload = XxxUnload.' },
      { type: 'mcq', q: 'Какая функция регистрирует продолжение инициализации драйвера после вызова DriverEntry всех драйверов?', options: ['IoRegisterDriverReinitialization', 'IoConnectInterrupt', 'IoCompleteRequest', 'IoAllocateMdl'], answer: 0, explain: 'Также на слайде 142 указана IoRegisterBootDriverReinitialization.' },
      { type: 'tf', q: 'ISR и CompletionRoutine регистрируются через специальные функции ядра, а не в таблице MajorFunction.', answer: true, explain: 'Например, ISR — IoConnectInterrupt(), Completion — IoSetCompletionRoutine().' },
      { type: 'mcq', q: 'К какому типу драйверов относятся NTFS, FAT и CDFS?', options: ['Драйвер файловой системы', 'Шинный драйвер', 'Фильтрующий драйвер', 'User-mode драйвер'], answer: 0, explain: 'Слайд 139 относит их к драйверам файловой системы.' }
    ],
    oral: [
      'Два вида драйверов: kernel-mode (WDM) и user-mode (WDF с Vista)',
      '4 типа драйверов ядра: FS, Functional (Class+Minidriver), Filter, Bus',
      'Сигнатура DriverEntry и путь RegistryPath',
      'Регистрация Unload, StartIo, AddDevice, MajorFunction[IRP_MJ_*], ISR/Completion',
      'IoAllocateDriverObjectExtension и IoRegister[Boot]DriverReinitialization'
    ]
  },

  {
    id: 'main10',
    group: 'main',
    module: 'main',
    num: 10,
    code: 'Г10',
    covers: [50, 51],
    slides: '151–164',
    title: 'Понятие IRP-пакета. Схема обработка IRP стеком драйверов.',
    diagrams: ['irp_stack', 'irp_async_rw'],
    theory: `
      <h2>1. Модель I/O и понятие IRP (слайды 151–153)</h2>
      <p>В Windows действует многоуровневая асинхронная модель: <em>Подсистема (Win32, POSIX) → I/O Manager → Драйверы → Устройства</em>. Устройства доступны как именованные файлы <code>\\\\.\\DeviceName</code>. Единый интерфейс к драйверам ядра — <strong>IRP (Input-Output Request Packet)</strong>.</p>
      <ul>
        <li>Создание: <code>IoAllocateIrp()</code>, <code>IoMakeAssociatedIrp()</code>, <code>IoBuildXxxRequest()</code> (память из look-aside списка в non-paged пуле).</li>
        <li>Передача драйверу: <code>IoCallDriver()</code>. Завершение / удаление: <code>IoCompleteRequest()</code> / <code>IoFreeIrp()</code>.</li>
      </ul>
      <p><strong>Структура IRP:</strong> фиксированная часть + массив записей <strong><code>IO_STACK_LOCATION</code></strong> (число = <code>StackCount</code>, по одной на каждый драйвер в стеке). Ключевые поля: <code>MdlAddress</code>, <code>AssociatedIrp.SystemBuffer</code> (системный буфер), <code>UserBuffer</code> (пользовательский), <code>IoStatus</code>, <code>RequestorMode</code>, <code>PendingReturned</code>, <code>Cancel</code>/<code>CancelRoutine</code>, <code>Tail.Overlay.OriginalFileObject</code> (<code>FILE_OBJECT</code>), <code>Tail.Overlay.Thread</code> (<code>ETHREAD</code>, список в <code>ETHREAD.IrpList</code>).</p>

      <h2>2. Схема обработки IRP при открытии файла (слайды 155–158)</h2>
      <ol class="steps-list">
        <li><div>Подсистема вызывает функцию открытия файла в ядре (в I/O Manager).</div></li>
        <li><div>I/O Manager через Object Manager создаёт <code>FILE_OBJECT</code> с проверкой прав доступа (Security).</div></li>
        <li><div>Если том ещё не смонтирован — открытие приостанавливается, выполняется монтирование.</div></li>
        <li><div>I/O Manager вызывает <code>IoAllocateIrp()</code> и заполняет <code>IO_STACK_LOCATION</code> верхнего драйвера.</div></li>
        <li><div>Вызывается <code>XxxDispatchCreate()</code>: <code>IoGetCurrentIrpStackLocation()</code> → проверка кэша → <code>IoCopyCurrentIrpStackLocationToNext()</code> → <code>IoSetCompletionRoutine()</code> → <code>IoCallDriver()</code>.</div></li>
        <li><div>Каждый драйвер в стеке выполняет свою часть обработки.</div></li>
        <li><div>Последний драйвер заполняет <code>IRP.IoStatus</code> и вызывает <code>IoCompleteRequest()</code> → вверх вызываются все <code>CompletionRoutine</code>.</div></li>
        <li><div>I/O Manager копирует статус из <code>IRP.IoStatus</code> в адресное пространство подсистемы.</div></li>
        <li><div>I/O Manager освобождает пакет вызовом <code>IoFreeIrp()</code>.</div></li>
        <li><div>В процессе создаётся описатель (<code>HANDLE</code>) для <code>FILE_OBJECT</code> (или возвращается код ошибки).</div></li>
      </ol>

      <h2>3. Схема при чтении/записи файла (слайды 160–164)</h2>
      <p>Драйвер ФС получает IRP и либо формирует следующий <code>IO_STACK_LOCATION</code> (<code>IoGetNextIrpStackLocation</code>), либо создаёт <strong>собственные IRP</strong> (тогда он сам обязан в <code>ZzzIoCompletion</code> удалить их!). Затем через <code>IoCallDriver()</code> управление идёт в <code>YyyDispatchRead/Write</code> драйвера устройства. Если операция не может выполниться синхронно, драйвер вызывает <strong><code>IoMarkIrpPending()</code></strong> и ставит IRP в очередь <code>DEVICE_OBJECT</code>. Когда устройство освобождается, <strong>ISR</strong> вызывает <strong><code>IoRequestDpc()</code></strong>. <strong>DPC</strong> вызывает <strong><code>IoStartNextPacket()</code></strong>, завершает операцию, записывает <code>IoStatus</code> и вызывает <strong><code>IoCompleteRequest()</code></strong>. На обратном проходе <code>XxxIoCompletion</code> проверяет статус (повтор при сбое или удаление своих IRP), и I/O Manager возвращает <code>NTSTATUS</code>.</p>
      <div class="callout callout-trap"><div class="callout-title">⚠️ Кто удаляет IRP?</div>Золотое правило со слайда 161: <strong>за удаление IRP отвечает тот, кто его создал</strong> (I/O Manager удаляет свой; драйвер ФС — созданные им самим в <code>ZzzIoCompletion</code>).</div>
    `,
    practice: {
      type: 'order',
      prompt: 'Расставьте ключевые вызовы при асинхронном чтении/записи файла через стек драйверов:',
      steps: [
        'Драйвер ФС регистрирует CompletionRoutine (IoSetCompletionRoutine) и вызывает IoCallDriver()',
        'Драйвер устройства вызывает IoMarkIrpPending() и ставит IRP в очередь DEVICE_OBJECT',
        'По готовности устройства ISR вызывает IoRequestDpc()',
        'DPC вызывает IoStartNextPacket(), заполняет IoStatus и вызывает IoCompleteRequest()',
        'На обратном проходе I/O Manager вызывает CompletionRoutine каждого верхнего драйвера'
      ],
      explain: 'Такова асинхронная связка IRP ↔ очередь ↔ ISR ↔ DPC ↔ CompletionRoutine (слайды 160–164).'
    },
    quiz: [
      { type: 'mcq', q: 'Откуда выделяется память для IRP-пакета по слайду 152?', options: ['Из списка предыстории (look-aside) в резидентном пуле', 'Из Paged Pool', 'Из пользовательской кучи Heap', 'Из файла подкачки pagefile.sys'], answer: 0, explain: 'IRP должен быть доступен на высоких IRQL (DPC/отмена), поэтому он выделяется в non-paged look-aside.' },
      { type: 'mcq', q: 'Какое поле IRP хранит количество элементов массива IO_STACK_LOCATION?', options: ['StackCount', 'ByteCount', 'RecursionCount', 'PoolIndex'], answer: 0, explain: 'Слайд 152: количество записей массива задаёт поле StackCount.' },
      { type: 'input', q: 'Какая функция помечает IRP как требующий отложенной асинхронной обработки?', answer: 'IoMarkIrpPending', synonyms: ['iomarkirppending()'], explain: 'Используется драйвером устройства перед постановкой IRP в очередь.' },
      { type: 'tf', q: 'Если драйвер ФС сам создал дочерний IRP, за его освобождение отвечает I/O Manager.', answer: false, explain: 'Слайд 161: за удаление своих IRP каждый драйвер отвечает сам (в ZzzIoCompletion).' },
      { type: 'mcq', q: 'Какое поле IRP ссылается на объект FILE_OBJECT?', options: ['Tail.Overlay.OriginalFileObject', 'MdlAddress', 'AssociatedIrp.SystemBuffer', 'UserBuffer'], answer: 0, explain: 'Слайд 152 и 153.' },
      { type: 'mcq', q: 'Какую функцию вызывает самый нижний драйвер стека для завершения обработки IRP?', options: ['IoCompleteRequest()', 'IoCallDriver()', 'IoAllocateIrp()', 'IoRequestDpc()'], answer: 0, explain: 'IoCompleteRequest() запускает обратный проход с вызовом всех CompletionRoutine.' },
      { type: 'tf', q: 'Функция IoCopyCurrentIrpStackLocationToNext() копирует текущую запись IO_STACK_LOCATION в слот следующего драйвера.', answer: true, explain: 'Применяется, когда верхний драйвер передаёт запрос ниже без изменения параметров.' }
    ],
    oral: [
      '4 уровня асинхронной модели I/O, именованные файлы \\\\.\\DeviceName',
      'Создание/передача/завершение IRP (IoAllocateIrp, IoCallDriver, IoCompleteRequest, IoFreeIrp)',
      'Фиксированная часть IRP и массив IO_STACK_LOCATION (StackCount)',
      '3 способа ссылки на буфер: UserBuffer, AssociatedIrp.SystemBuffer, MdlAddress',
      'Алгоритм открытия файла (10 шагов) и чтения/записи (IoMarkIrpPending, ISR→IoRequestDpc→DPC→IoCompleteRequest)'
    ]
  }
);