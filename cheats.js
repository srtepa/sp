/* ==========================================================================
   Шпаргалка: 10 главных вопросов (Г1–Г10) + все 58 вопросов экзамена (1–58)
   Самодостаточный файл: объект window.CHEATS + отрисовка window.renderAllCheats.
   ========================================================================== */
(function () {
  'use strict';

  window.CHEATS = {
    main1: {
      essence: 'Минимальное GUI-приложение регистрирует класс окна, создаёт HWND, крутит цикл сообщений и перерисовывает client area по WM_PAINT.',
      points: [
        'MSG: hwnd, message (WM_USER+), wParam, lParam, time, pt',
        'Шаги: WNDCLASSEX → RegisterClassEx → CreateWindow → ShowWindow → UpdateWindow',
        'Цикл: GetMessage (0 при WM_QUIT) → TranslateMessage → DispatchMessage → WndProc',
        'UPDATE REGION: InvalidateRect/Rgn ↔ ValidateRect/Rgn, флаг bErase → WM_ERASEBKGND',
        'WM_PAINT: BeginPaint/EndPaint; вне WM_PAINT: GetDC/ReleaseDC (CS_OWNDC)'
      ],
      trap: 'PostMessage асинхронна, SendMessage синхронна; без CS_DBLCLKS не придёт WM_LBUTTONDBLCLK; в слайде 15 ветка WM_PAINT опущена.',
      example: 'case WM_DESTROY: PostQuitMessage(0); break; default: return DefWindowProc(...);',
      mnemonic: 'Р-С-П-Ц-О: Регистрация → Создание → Показ → Цикл → Оконная процедура.'
    },
    main2: {
      essence: 'DLL — двоичный модуль со множеством точек входа, подключаемый на старте (load-time через .lib) или во время работы (run-time через LoadLibrary/GetProcAddress).',
      points: [
        'Экспорт: __declspec(dllexport) или DEF-файл (EXPORTS); просмотр: dumpbin -exports',
        'Соглашения: __cdecl (чистит вызывающий), __stdcall (вызванный, стандарт DLL), __pascal, __fastcall (не для DLL)',
        'Декорирование __stdcall в VS: _Имя@Байты (extern "C" для C++)',
        'Run-time: LoadLibrary → GetProcAddress(hMod, "_Min@8") → вызов (__stdcall!) → FreeLibrary',
        'DllMain: PROCESS_ATTACH/DETACH, THREAD_ATTACH (кроме 1-го потока)/DETACH'
      ],
      trap: 'В DllMain нельзя звать LoadLibrary/Ex и другие DLL (только Kernel32.dll)! TerminateProcess/Thread не вызывают DllMain.',
      example: 'typedef int (__stdcall TMin)(int, int);  // без __stdcall сломается стек!',
      mnemonic: '«Лёгкий старт — .lib, гибкий рантайм — LoadLibrary + GetProcAddress».'
    },
    main3: {
      essence: 'Процесс — изолированный контейнер памяти и ресурсов (надёжен); поток — единица исполнения внутри процесса со своим стеком и _CONTEXT (быстр).',
      points: [
        'CreateProcess: 5 шагов поиска EXE (папка EXE → текущий → System → Windows → PATH)',
        'STARTUPINFO (вход) и PROCESS_INFORMATION (hProcess, hThread, dwProcessId, dwThreadId)',
        'Цепочка: CreateProcess → CloseHandle(hThread) → WaitForSingleObject → GetExitCodeProcess → CloseHandle(hProcess)',
        'CreateThread (CREATE_SUSPENDED), CreateRemoteThreadEx (выбор CPU), Exit/TerminateThread',
        '_CONTEXT (x86): GPR (Eax..Ebp), Eip, Esp, EFlags, Dr0–Dr7, FloatSave, Seg*'
      ],
      trap: 'SuspendThread/ResumeThread — НЕ применять! CloseHandle(GetCurrentProcess()) ничего не делает (псевдоописатель).',
      example: 'На слайде 69 в WaitForSingleObject(pi.hProcess) пропущен 2-й параметр (INFINITE).',
      mnemonic: 'Процесс = «дом» (стены/ресурсы), поток = «жилец» (свой стек и регистры).'
    },
    main4: {
      essence: 'Выбор механизма синхронизации определяется областью: 1 процесс (user mode), локальные процессы (объекты ядра) или сеть (IPC).',
      points: [
        '1 процесс: Critical Section, Condition Variable (while!), Interlocked, Barrier',
        'Локальные (ядро): Mutex (1), Semaphore (0..N), Event (manual/auto), Waitable Timer',
        'Удалённые: Mailslot, Named/Unnamed Pipe, Windows Socket',
        'Состояния ядра: signaled (свободен) / not signaled (занят); WAIT_OBJECT_0 / TIMEOUT / ABANDONED',
        'Waitable Timer использует QueueUserAPC; оконный (SetTimer) шлёт WM_TIMER'
      ],
      trap: 'Не путай Event и Condition Variable (в CV всегда while, не if!). На слайде 81 опечатка WakeAllConditionVariableCS.',
      example: 'PulseEvent: manual-reset будит всех, auto-reset — только один поток.',
      mnemonic: '1 = CS/CV/Interlocked; N процессов = M-S-E-T; Сеть = M-P-S.'
    },
    main5: {
      essence: 'Системный вызов переводит CPU из user mode (NtDll.dll) в ядро (Ntoskrnl.exe) по номеру службы в EAX через KiArgumentTable и KiServiceTable.',
      points: [
        'Win 7/8+: App → Advapi32 → api-ms-win-core-* → Kernel32 → KernelBase → NtDll → Ntoskrnl.exe',
        'nt!KeServiceDescriptorTable хранит 3 значения: KiServiceTable, KiArgumentTable, число элементов',
        'В NtDll: EAX = номер, EDX = ESP, переход int 0x2E / sysenter / syscall, возврат ret',
        'В ядре (KiSystemService / KiFastCallEntry): копирование стека, ProbeForRead/Write (__try/__except), вызов в контексте потока',
        'Возврат: iret (int 0x2E), sysexit (Intel), sysret (AMD)'
      ],
      trap: 'Номера служб зависят от версии Windows! Внутри ядра драйверы зовут Zw* (без проверки указателей), а не Nt*.',
      example: 'На слайде 89 опечатка Ntoskrnl.dll вместо Ntoskrnl.exe.',
      mnemonic: 'EAX = «А»дрес-номер, EDX = «Д»анные-стек; I-S-S ↔ I-S-S (iret/sysexit/sysret).'
    },
    main6: {
      essence: 'Прерывания обслуживаются по IDT (256 векторов) с приоритетами IRQL: быстрый ISR (>2) → отложенный DPC (=2) → потоковый APC (0/1).',
      points: [
        'Типы: прерывание (асинхр.), исключение (синхр.), системный вызов (внутр. синхр.)',
        'PIC/APIC → IRQ → IDT → Interrupt Object (KiInterruptTemplate) → KiInterruptDispatch / KiChainedDispatch → ISR',
        'IRQL: x86 0..31 (HIGH=31, CLOCK=28, DIRQL=3..26, DPC=2, APC=1, PASSIVE=0); x64 0..15',
        'DPC (KDPC, DpcStack, произвольный поток): Low / Medium (конец), High (начало)',
        'APC (KAPC, конкретный поток): Special (Normal==NULL), Normal (IRP), User (QueueUserApc + alertable)'
      ],
      trap: 'При IRQL ≥ DISPATCH_LEVEL (2) запрещены ожидания и paged memory → IRQL_NOT_LESS_OR_EQUAL! Проверяет Driver Verifier.',
      example: 'Сеть: DMA → ISR (>2) → DPC (=2, в ОЗУ ядра) → Normal Kernel APC (=0, в процесс).',
      mnemonic: 'ISR — «скорая помощь», DPC — «фельдшер без сна», APC — «лечащий врач в палате потока».'
    },
    main7: {
      essence: 'Пулы ядра динамически выделяют память для Ntoskrnl и драйверов (Non-Paged, Paged, Session, Special, NX) и ускоряются списками предыстории Look-aside.',
      points: [
        'Пределы: Non-Paged 256 МБ (x86) / 128 ГБ (x64); Paged 2 ГБ (x86) / 128 ГБ (x64); NX Pool с Win 8',
        'API: ExAllocatePoolWithTag / ExFreePoolWithTag; тег 4 байта (Ntfs → "sftN")',
        'POOL_DESCRIPTOR: ListHeads[512] (x86: блоки 8..4088 шаг 8, полезный 0..4080)',
        'POOL_HEADER: PrevSize, PoolIndex, BlockSize=(N+0xF)>>3 (x86) / (N+0x1F)>>4 (x64), PoolType, PoolTag, ProcessBilled',
        'Look-aside в KPRCB: 32 списка на CPU (8..256 байт) + 16 спец. (объекты, IRP, MDL) + 25 сеансовых'
      ],
      trap: 'UP доступ: nt!PoolVector (оговорка: 3 paged на слайде 127 vs 5 на слайде 130); SMP/NUMA: KNODE / KeNodeBlock.',
      example: 'Ключи квот: HKLM\\...\\Memory Management\\NonPagedPoolSize и PagedPoolQuota (<128 МБ).',
      mnemonic: '512 в пуле, 32 в KPRCB, 16 спец (IRP/MDL), 25 сеансовых, 128 в user-куче.'
    },
    main8: {
      essence: 'MDL (Memory Descriptor List) — описатель виртуального буфера, отображающий его на массив физических страниц PFN без копирования данных.',
      points: [
        '4 способа получения физ. памяти: непрерывный non-paged (дорого!), прерывающийся non-paged, paged+lock, MDL',
        'Поля struct MDL: Next, Size (вкл. PFN), MdlFlags, Process, MappedSystemVa, StartVa (page aligned), ByteCount, ByteOffset',
        'За заголовком лежит массив номеров физических страниц (PFN)',
        'Жизненный цикл: IoAllocateMdl → MmProbeAndLockPages → MmGetSystemAddressForMdlSafe → Unmap → Unlock → IoFreeMdl',
        'Для уже резидентных буферов: MmBuildMdlForNonPagedPool'
      ],
      trap: 'MDL НЕ копирует содержимое буфера! Реальный старт данных = StartVa + ByteOffset.',
      example: 'Также на слайде 136: MmAllocateContiguousMemory, MmGetPhysicalAddress, MmMapIoSpace.',
      mnemonic: '«A-P-G → U-U-F»: Allocate → ProbeAndLock → GetSystemAddr → Unmap → Unlock → Free.'
    },
    main9: {
      essence: 'Драйвер — модуль доступа к устройству/подсистеме (kernel-mode WDM или user-mode WDF), инициализируемый функцией DriverEntry.',
      points: [
        '4 типа ядра: FS (NTFS/FAT/CDFS), Functional (Class+Minidriver), Filter, Bus (SCSI/PCI/i8042)',
        'DriverEntry(DRIVER_OBJECT*, UNICODE_STRING* RegistryPath) — ветка Services в реестре',
        'Регистрирует: DriverUnload, DriverStartIo (optional), DriverExtension->AddDevice, MajorFunction[IRP_MJ_*]',
        'ISR (IoConnectInterrupt) и Completion (IoSetCompletionRoutine) ставятся отдельными вызовами ядра',
        'Доп. данные: IoAllocateDriverObjectExtension; отложенный старт: IoRegister[Boot]DriverReinitialization'
      ],
      trap: 'AddDevice лежит в DriverExtension->AddDevice, а НЕ в массиве MajorFunction[].',
      example: 'RegistryPath: \\Registry\\Machine\\System\\CurrentControlSet\\Services\\DriverName.',
      mnemonic: '«Ф-Ф-Ф-Ш»: Файловый, Функциональный, Фильтрующий, Шинный.'
    },
    main10: {
      essence: 'IRP (Input-Output Request Packet) — единый пакет запроса ввода-вывода с массивом IO_STACK_LOCATION, проходящий вниз по стеку и завершающийся вверх через CompletionRoutine.',
      points: [
        'Создание/пуск/конец: IoAllocateIrp (non-paged look-aside) → IoCallDriver → IoCompleteRequest / IoFreeIrp',
        'Поля: MdlAddress, AssociatedIrp.SystemBuffer, UserBuffer, IoStatus, StackCount, OriginalFileObject, Thread',
        'Открытие (10 шагов): Object Manager (FILE_OBJECT) → Mount? → IRP → DispatchCreate → IoCopyCurrentIrpStackLocationToNext → IoCompleteRequest → IoFreeIrp',
        'Чтение/запись (8 шагов): FSD → IoMarkIrpPending → очередь DEVICE_OBJECT → ISR (IoRequestDpc) → DPC (IoStartNextPacket, IoCompleteRequest)',
        'Каждый драйвер обязан сам удалять созданные им собственные IRP (ZzzIoCompletion)'
      ],
      trap: 'I/O Manager не освобождает IRP, созданные драйвером ФС! Помни 3 указателя буфера.',
      example: 'Устройства доступны из user mode как именованные файлы \\\\.\\DeviceName.',
      mnemonic: 'Вниз — IoCallDriver, ждать — IoMarkIrpPending, будить — IoRequestDpc, вверх — IoCompleteRequest.'
    },

    q1: {
      essence: 'Windows API — процедурный интерфейс с объектным доступом через описатели (handle), венгерской нотацией и границей user/kernel внутри NtDll.dll.',
      points: ['Схема имён функций: «глагол–существительное» (CreateWindow, ReadFile)', 'Венгерская нотация (Charles Simonyi): b, by, ch, dw, fn, i, l, n, p, s, sz, w, x, y', '3 вида объектов: User, GDI, Kernel; вместо указателя — handle', 'Упрощённая архитектура: Hardware → Hal.dll → OS → NtDll.dll → Application'],
      trap: 'HANDLE — не прямой указатель на структуру ядра, а индекс в таблице описателей.',
      example: 'szTitle — ASCIIZ-строка, dwFlags — двойное слово.',
      mnemonic: 'OS API = NtDll.dll, Hardware API = Hal.dll.'
    },
    q2: {
      essence: 'ОС разделяет непривилегированный user mode и привилегированный kernel mode; в 32-битной модели 4 ГБ делятся 2 ГБ / 2 ГБ.',
      points: ['User mode (0..2 ГБ): собственная память процесса, Kernel32, Advapi32, User32, Gdi32, NtDll', 'Kernel mode (2..4 ГБ): разделяемая память ОС, Ntoskrnl.exe (Executive + Kernel), драйверы, Win32k.sys, Hal.dll', 'Win32k.sys реализует User32.dll и Gdi32.dll в ядре', 'NtDll.dll — интерфейсный модуль ядра (Native API)'],
      trap: 'Схема 2 ГБ / 2 ГБ — учебная 32-битная модель, не переносимая механически на x64.',
      example: 'Сбой в Ntfs.sys роняет всю ОС, сбой в user-приложении — только один процесс.',
      mnemonic: 'U-K-A-U-G-N (user) vs N-W-D-H (kernel).'
    },
    q3: {
      essence: 'Реестр — иерархическая БД настроек из «кустов» (hives) с 2 главными разделами (HKLM, HKU) и 3 короткими путями.',
      points: ['Главные разделы: HKEY_LOCAL_MACHINE, HKEY_USERS', 'Короткие пути: HKEY_CURRENT_CONFIG, HKEY_CLASSES_ROOT, HKEY_CURRENT_USER', 'Утилиты (слайд 8): regedit.exe (GUI), reg.exe (консоль)', 'Справочно автозапуск: Run / RunOnce (HKCU/HKLM), Services', 'Справочно API: RegOpenKeyEx, CreateKeyEx, Query/SetValueEx, Delete*, Enum*, CloseKey'],
      trap: 'Прототипы Reg* и точные ветки Run/RunOnce отсутствуют на слайде 8 — помечай как справочное!',
      example: 'HKLM\\SYSTEM\\CurrentControlSet\\Services — ветка служб и драйверов.',
      mnemonic: '2 главных (LM, U) + 3 коротких (CC, CR, CU).'
    },
    q4: {
      essence: 'Окно адресуется HWND и состоит из неклиентской рамки и рабочей области (client area); минимальная программа создаёт класс, окно и крутит цикл.',
      points: ['Элементы: системное меню, заголовок, кнопки _ □ ×, меню, client area, полосы прокрутки', 'Родительское и дочернее окно', 'Этапы: WinMain → WNDCLASSEX → RegisterClassEx → CreateWindow → ShowWindow → UpdateWindow', 'Цикл: GetMessage → TranslateMessage → DispatchMessage → WndProc'],
      trap: 'wcex.lpszClassName должно точно совпадать со строкой класса в CreateWindow().',
      example: 'wcex.hbrBackground = (HBRUSH)(COLOR_WINDOW + 1);',
      mnemonic: 'Р-С-П-Ц-О (регистрация, создание, показ, цикл, оконная процедура).'
    },
    q5: {
      essence: 'Событие Windows описывается struct MSG и доставляется в WndProc через цикл сообщений либо напрямую через SendMessage.',
      points: ['MSG: hwnd, message (WM_*, пользовательские с WM_USER), wParam, lParam, time, pt (экранные)', 'GetMessage возвращает 0 на WM_QUIT; код выхода = msg.wParam', 'Асинхронные (очередь): PostMessage, PostThreadMessage, PostQuitMessage', 'Синхронная (прямой вызов WndProc): SendMessage → LRESULT'],
      trap: 'Поле pt в MSG — в экранных координатах, а координаты мыши в lParam — в клиентских!',
      example: 'TranslateMessage превращает WM_KEYDOWN в WM_CHAR.',
      mnemonic: 'Post — «отправил письмо и ушёл», Send — «позвонил и ждёшь ответа».'
    },
    q6: {
      essence: 'Сообщения мыши кодируют X/Y в lParam, сообщения клавиатуры — VK_X в wParam и направляются окну с фокусом ввода.',
      points: ['Мышь: WM_LBUTTONDOWN/UP, WM_MOUSEMOVE, WM_LBUTTONDBLCLK (нужен CS_DBLCLKS); lParam: младшие 2Б = X, старшие = Y', 'Клавиатура: WM_KEYDOWN/UP, WM_SYSKEYDOWN/UP (Alt); lParam: повтор, расшир., Alt, прошл./тек. состояние', 'TranslateMessage → WM_CHAR, DEADCHAR, SYSCHAR, SYSDEADCHAR', 'GetKeyState / GetAsyncKeyState; TranslateAccelerators → WM_COMMAND', 'Фокус ввода (+ справочно SetFocus, WM_SETFOCUS/KILLFOCUS)'],
      trap: 'WM_SYSKEYDOWN вызывается с Alt, а не с Ctrl!',
      example: 'wParam мыши хранит состояние кнопок мыши и клавиш Ctrl & Shift.',
      mnemonic: 'Младший X, старший Y; VK_ в KEYDOWN, символ в CHAR.'
    },
    q7: {
      essence: 'Перерисовка окна выполняется лениво через UPDATE REGION и сообщение WM_PAINT; фактическое рисование идёт между BeginPaint и EndPaint.',
      points: ['UPDATE REGION: InvalidateRect/Rgn (добавить) ↔ ValidateRect/Rgn (убрать)', 'bErase определяет, посылать ли WM_ERASEBKGND перед WM_PAINT', 'WM_NCPAINT — рамка и заголовок; WM_PAINT — клиентская область', 'UpdateWindow(hWnd) немедленно вызывает WM_NCPAINT и WM_PAINT', 'Вне WM_PAINT: GetDC/ReleaseDC; постоянный DC класса: CS_OWNDC'],
      trap: 'Нельзя использовать GetDC/ReleaseDC внутри WM_PAINT — update region не валидируется и WM_PAINT зациклится!',
      example: 'InvalidateRect(hWnd, NULL, TRUE) помечает всё окно с очисткой фона.',
      mnemonic: 'В WM_PAINT — Begin/End, вне его — Get/Release.'
    },
    q8: {
      essence: 'GDI рисует через контекст устройства (DC), в котором одновременно выбрано по 1 объекту каждого из 6 типов инструментов.',
      points: ['DC = 1 Bitmap + 1 Region + 1 Pen + 1 Brush + 1 Palette + 1 Font', 'COLORREF = DWORD (0x00BBGGRR): RGB(255,0,0) = 0x000000FF, GetR/G/BValue, GetNearestColor, Set/GetBkColor', 'Палитры: LOGPALETTE, CreatePalette, Set/GetPaletteEntries, SelectPalette, RealizePalette', 'HPEN (LOGPEN), HBRUSH (LOGBRUSH), HFONT (LOGFONT), GetStockObject, SelectObject, DeleteObject'],
      trap: 'Перед DeleteObject нужно вернуть старый инструмент в DC через SelectObject!',
      example: 'Ellipse(hdc, 10, 10, 100, 80); Rectangle(hdc, 20, 20, 120, 90);',
      mnemonic: '«B-R-P-B-P-F»: Bitmap, Region, Pen, Brush, Palette, Font (по 1 шт.).'
    },
    q9: {
      essence: 'Растровые изображения бывают Bitmap (DDB/DIB), Icon и Cursor (две маски AND/XOR); Bitmap выводится только через memory DC и BitBlt.',
      points: ['Icon = AND-маска + XOR-маска; Cursor = 2 маски + Hot Spot', 'AND (монохромная): фигура=0, фон=1 («чёрная дыра»); XOR (цветная): фигура=цвет, фон=0', 'DDB — быстрый, под экран; DIB — 1/4/8/16/24 бит + таблица цветов + сжатие RLE (для диска)', 'LoadBitmap/Icon/Cursor, LoadImage, CopyImage, DrawIcon/Ex', 'ShowBitmap: CreateCompatibleDC → SelectObject → BitBlt → восстановить → DeleteDC → ReleaseDC'],
      trap: 'Нельзя вывести HBITMAP одной функцией! Доп. функции: StretchBlt, AlphaBlend, StretchDIBits.',
      example: 'BitBlt(winDC, 10, 10, 64, 64, memDC, 0, 0, SRCCOPY);',
      mnemonic: 'AND вырезает дыру, XOR вставляет цвет; Bitmap любит Memory DC.'
    },
    q10: {
      essence: 'Direct2D — COM-API аппаратно-ускоренной 2D-графики с фабрикой ресурсов (ID2D1Factory) и целью рисования (Render Target).',
      points: ['Оговорка: на слайде 29 только две ссылки MSDN — остальное справочно!', 'D2D1CreateFactory() создаёт фабрику ID2D1Factory', 'ID2D1HwndRenderTarget связывает вывод с HWND окна', 'Кисти ID2D1Brush и геометрии создаются до рисования', 'Кадр: BeginDraw() → DrawLine/FillRectangle/DrawEllipse → EndDraw() → Release()'],
      trap: 'Не выдавай конкретные методы Direct2D за цитату со слайда 29 — явно скажи, что это справочная модель.',
      example: 'При D2DERR_RECREATE_TARGET пересоздают render target и зависимые ресурсы.',
      mnemonic: 'Factory → RenderTarget → Brush → BeginDraw → Draw → EndDraw.'
    },
    q11: {
      essence: 'GDI выводит текст через TextOut/DrawText, разделяя физические (файлы) и логические (LOGFONT) шрифты с метриками ширины ABC и высоты.',
      points: ['Функции: TextOut, ExtTextOut, PolyTextOut, TabbedTextOut, DrawText, DrawTextEx', '5 семейств: Decorative, Modern (Courier), Roman (Times), Swiss (Arial), Script; 10 pt = 3.76 мм', 'Типы: растр, вектор, TrueType (сплайны 3-го пор.), OpenType (2-го/3-го пор.)', 'Физический: C:\\Windows\\Fonts + Add/RemoveFontResource + WM_FONTCHANGE (временно: *MemResourceEx)', 'Логический (LOGFONT): CreateFontIndirect, EnumFontFamilies*; ширина GetCharABCWidths*, высота Get[Outline]TextMetrics'],
      trap: 'GetCharABCWidths — горизонтальная ширина (A, B, C), GetTextMetrics — вертикальная высота!',
      example: 'tmHeight, tmInternalLeading, tmExternalLeading, otmMacAscent/Descent/LineGap.',
      mnemonic: 'ABC — вдоль строки; Metrics — поперёк строки.'
    },
    q12: {
      essence: 'GDI имеет 4 системы координат; мировая (GM_ADVANCED) использует матрицу 3×3 XFORM с поворотом и наклоном, страничная — SetMapMode.',
      points: ['4 пространства: World (2³²), Page (2³²), Device (2²⁷), Physical', 'XFORM (eM11,eM12,eM21,eM22,eDx,eDy): x′=x·eM11+y·eM21+eDx; y′=x·eM12+y·eM22+eDy', '5 матриц: перенос, масштаб, отражение (−1,−1), поворот (cos/sin), наклон (eM12/21)', 'Page: DX=(LX−XWO)·XVE/XWE+XVO; LPtoDP/DPtoLP; OrgEx/ExtEx', 'SetMapMode: MM_TEXT (1px, Y↓), LOMETRIC (10/мм), HIMETRIC (100/мм), LO/HIENGLISH (100/1000/in), TWIPS (1440/in), ISO/ANISO'],
      trap: 'SetWindowExtEx и SetViewportExtEx по отдельности смысла не имеют! В MM_TEXT ось Y вниз, в остальных — вверх.',
      example: 'SetGraphicsMode(hdc, GM_ADVANCED); SetWorldTransform(hdc, &xf);',
      mnemonic: 'TWIPS = 1440 на дюйм; поворот и наклон живут только в World.'
    },
    q13: {
      essence: 'Ресурсы — двоичные данные внутри EXE/DLL (15 стандартных видов), разделяющие чтение (Find/Load/Sizeof) и изменение (Begin/Update/EndUpdateResource).',
      points: ['Виды: Cursor, Bitmap, Icon, Menu, Dialog, String/Message/Accelerator Table, Font, Version, PnP, VXD, HTML, Manifest, RCData', 'Обновление: BeginUpdateResource → UpdateResource → EndUpdateResource(h, fDiscard)', 'Чтение: FindResourceEx/EnumResourceXxx → LoadResource/LoadImage/LoadMenu → SizeofResource', 'wLanguage позволяет хранить локализации в одном модуле'],
      trap: 'Не смешивай группы API: LoadResource не меняет файл, UpdateResource не загружает ресурс в UI.',
      example: 'Произвольные двоичные данные хранят в типе RCData.',
      mnemonic: 'Чтение = F-L-S, запись = B-U-E.'
    },
    q14: {
      essence: 'Статический (load-time) импорт DLL связывает вызовы через библиотеку импорта .lib по соглашению __stdcall и обслуживается точкой входа DllMain.',
      points: ['DLL: __declspec(dllexport); клиент: __declspec(dllimport) + файл .lib (только код вызова)', 'Соглашения: __cdecl, __stdcall (стандарт Windows), __pascal, __fastcall (не для DLL)', 'Декорирование __stdcall: _Имя@Байты (_Min@8, extern "C" в C++) или DEF-файл EXPORTS', 'DllMain: PROCESS_ATTACH/DETACH, THREAD_ATTACH (кроме 1-го)/DETACH'],
      trap: 'В DllMain допустима только Kernel32.dll (без LoadLibrary/Ex)! TerminateProcess/Thread пропускают DllMain.',
      example: 'EXPORTS\\nMin\\nMax',
      mnemonic: 'Два int = 8 байт → _Min@8.'
    },
    q15: {
      essence: 'Динамический (run-time) импорт DLL обходится без .lib: модуль грузится вручную через LoadLibrary, адрес берётся GetProcAddress.',
      points: ['Загрузка/поиск: LoadLibrary/Ex, GetModuleHandle/Ex, GetModuleFileName', 'Поиск адреса: void* GetProcAddress(hModule, LPCSTR lpProcName)', 'Выгрузка: FreeLibrary, FreeLibraryAndExitThread', 'Обязателен typedef указателя с точным __stdcall'],
      trap: 'Имя процедуры в GetProcAddress — всегда ANSI (LPCSTR) и чувствительно к декорированию (_Min@8)!',
      example: 'pMin = (TMin*)GetProcAddress(hMod, "_Min@8");',
      mnemonic: 'L → G → Call → F (Load, GetProc, Call, Free).'
    },
    q16: {
      essence: 'В DLL можно создавать разделяемые глобальные данные (shared), переадресовывать экспорт и решать конфликты версий файлом/папкой .local.',
      points: ['Shared data: #pragma section("mysection", read, write, shared) + __declspec(allocate("mysection"))', 'Переадресация: #pragma comment(linker, "/export:MyProc=OtherDll.OtherProc")', 'Просмотр таблицы экспорта: dumpbin -exports MyDll.dll', 'Конфликт версий: файл myapp.exe.local, папка myapp.exe.local или файл манифеста'],
      trap: 'Если у приложения есть манифест, файлы и каталоги .local полностью игнорируются!',
      example: 'c:\\myapp\\myapp.exe.local заставит грузить c:\\myapp\\mydll.dll.',
      mnemonic: 'Shared секция, /export=Other, dumpbin, .local уступает манифесту.'
    },
    q17: {
      essence: 'Объекты ядра (19 видов с защитой) контролируются SECURITY_ATTRIBUTES и SECURITY_DESCRIPTOR и доступны через CreateXxx/OpenXxx/DuplicateHandle/CloseHandle.',
      points: ['3 класса: User, GDI, Kernel (Process, Thread, File, Mutex, Semaphore, Event, Timer, Pipe, Token…)', 'SECURITY_ATTRIBUTES: nLength, lpSecurityDescriptor, bInheritHandle', 'SECURITY_DESCRIPTOR: Owner SID, Primary group SID, DACL (права), SACL (аудит)', 'API: InitializeSecurityDescriptor, Set/GetSecurityDescriptorXxx, Set/GetHandleInformation (INHERIT, PROTECT_FROM_CLOSE)'],
      trap: 'DACL управляет правами доступа, SACL — аудитом! OpenXxx открывает существующий по имени, а не создаёт новый.',
      example: 'HANDLE_FLAG_PROTECT_FROM_CLOSE защищает описатель от случайного CloseHandle.',
      mnemonic: 'D = Доступ (DACL), S = Слежка/аудит (SACL).'
    },
    q18: {
      essence: 'File mapping отображает файл в виртуальные адреса (pagefile.sys не затрагивается); в Windows схема двухуровневая, в UNIX/Linux — одноуровневая.',
      points: ['Windows: Файл → Проекция файла (Section) → Окно проекции (View)', 'UNIX/Linux: Файл → Окно проекции (mmap)', 'API: CreateFile → CreateFileMapping(Numa) → MapViewOfFile(Ex) → FlushViewOfFile → UnmapViewOfFile → CloseHandle', 'В таблице страниц сохраняется прямая ссылка на файл'],
      trap: 'Не путай UnmapViewOfFile (закрыть окно адресов) с CloseHandle (закрыть handle проекции/файла).',
      example: 'MapViewOfFileEx позволяет передать желаемый базовый адрес lpBaseAddress.',
      mnemonic: 'Windows = 2 уровня (C-CFM-MVOF → F-U-C).'
    },
    q19: {
      essence: 'SMP делит общую память через Bus, NUMA — через узлы и Router; перестановка операций в кэше лечится когерентностью и барьерами памяти.',
      points: ['Кэши: L1/L2 (на ядро), L3 (общий на CPU); бывают когерентные и некогерентные', 'Причины перестановки: оптимизации компилятора и кэш процессора', 'Опасность weak memory ordering: STORE lock=0 видно раньше STORE value', 'Решения: cache coherence и MEMORYBARRIER (memory fence)', 'x86 и SPARC: strong ordering — TSO (записи не «проглядят» прошлые чтения/записи)'],
      trap: 'При TSO чтения МОГУТ «проглядеть» прошлые записи, а записи — не могут ни чтения, ни записи.',
      example: 'STORE %o0, [&value]; MEMORYBARRIER; STORE 0, [&lock];',
      mnemonic: 'SMP — общая шина, NUMA — Router; TSO бережёт порядок записей.'
    },
    q20: {
      essence: 'Процесс изолирован и надёжен (но требует IPC); CreateProcess ищет EXE по 5 местам и возвращает описатели в PROCESS_INFORMATION.',
      points: ['Процесс (надёжный, свой VA) vs Поток (эффективный, общий VA, свой стек)', '5 шагов поиска EXE: каталог EXE → текущий → системный → Windows → PATH', 'STARTUPINFO (окно, StdIn/Out/Err) и PROCESS_INFORMATION (hProcess, hThread, dwProcessId, dwThreadId)', 'ExitProcess, TerminateProcess, GetExitCodeProcess, WaitForInputIdle', 'Цепочка: CreateProcess → CloseHandle(hThread) → WaitForSingleObject → GetExitCodeProcess → CloseHandle(hProcess)'],
      trap: 'PATH проверяется самым последним (5-м)! CloseHandle(GetCurrentProcess()) ничего не делает.',
      example: 'WaitForInputIdle ждёт готовности GUI-приложения.',
      mnemonic: '«Свои — тек — сис — вин — PATH».'
    },
    q21: {
      essence: 'Потоки создаются через CreateThread (или CreateRemoteThreadEx с выбором CPU); состояние переключения хранится в _CONTEXT.',
      points: ['CreateThread(SA, stack, ThreadProc, param, flags, &tid); CREATE_SUSPENDED', 'CreateRemoteThreadEx добавляет PROC_THREAD_ATTRIBUTE_LIST (выбор CPU)', 'Завершение: ExitThread / TerminateThread', 'SuspendThread / ResumeThread — НЕ применять (риск deadlock)!', '_CONTEXT (x86): Dr0–7, FloatSave, Seg*, Edi..Ebp, Eip, EFlags, Esp, ExtendedRegisters'],
      trap: 'TerminateThread не вызывает DllMain(DLL_THREAD_DETACH)!',
      example: 'DWORD WINAPI ThreadProc(void* lpParameter);',
      mnemonic: 'Поток = стек + _CONTEXT (Eip — куда, Esp — где стек).'
    },
    q22: {
      essence: 'Пул потоков переиспользует рабочие потоки на каждый процесс, чтобы не тратить время на старт потоков и не перегружать CPU.',
      points: ['2 причины: долгий старт потока и ограниченное число процессоров', 'Компоненты: worker threads, ожидающие потоки (wait handles), work queue, worker factory', 'Стандартный пул на процесс; ориентир слайда — 500 рабочих потоков', 'Оговорка: слайд 72 содержит только ссылки MSDN (справочно: QueueUserWorkItem, *ThreadpoolWork)'],
      trap: '500 — учебный ориентир слайда 72, не жёсткая константа всех версий Windows.',
      example: 'Справочно: CreateThreadpoolWork → SubmitThreadpoolWork.',
      mnemonic: 'Queue → Factory → Workers (+ Waiters).'
    },
    q23: {
      essence: 'Приоритет потока (0..31) складывается по таблице из класса процесса и относительного уровня, с динамическим повышением до 15.',
      points: ['Уровень 0 — только поток обнуления страниц; равные уровни равноправны', 'Классы: IDLE=4, BELOW_NORMAL, NORMAL=8, ABOVE_NORMAL, HIGH=13, REALTIME=24', 'Отн.: IDLE→1, LOWEST=−2, BELOW=−1, NORMAL=0, ABOVE=+1, HIGHEST=+2, TIME_CRITICAL→15', 'Динамика (1–15): +2 при событии/активизации окна → −1 → −1 по квантам', 'API: Set/GetPriorityClass, ThreadPriority, *PriorityBoost, SwitchToThread, Sleep/Ex'],
      trap: 'Приоритеты 16–31 (real-time) не корректируются и опережают даже драйверы мыши и клавиатуры!',
      example: 'Появление более приоритетного потока вытесняет текущий сразу (не ждёт кванта).',
      mnemonic: '4-8-13-24; динамика +2→−1→−1 с потолком 15.'
    },
    q24: {
      essence: '11 механизмов синхронизации Windows делятся строго на 3 уровня: 1 процесс, локальные процессы (ядро) и удалённые процессы (IPC).',
      points: ['1 процесс: Critical Section, Condition Variable, Interlocked, Synchronization Barrier', 'Локальные процессы: Mutex, Semaphore, Event, Waitable Timer', 'Удалённые процессы: Mailslot, Named/Unnamed Pipe, Windows Socket', 'Быстрее всего user-mode механизмы; межпроцессные требуют handle ядра'],
      trap: 'Не используй Mutex для простого счётчика в одном процессе — бери Interlocked.',
      example: 'Оконный таймер WM_TIMER не относится к объектам ядра.',
      mnemonic: '4 (внутри) + 4 (ядро) + 3 (сеть) = 11.'
    },
    q25: {
      essence: 'Critical Section даёт быстрый рекурсивный монопольный доступ в одном процессе; Interlocked делает неделимой простую операцию над словом.',
      points: ['CRITICAL_SECTION: LockCount, RecursionCount, OwningThread, LockSemaphore, SpinCount', 'Функции: Initialize, Enter, Leave, TryEnter, Initialize*AndSpinCount, Set*SpinCount', 'Interlocked: Increment/Decrement/And/Or/Xor, Exchange(Ptr), CompareExchange(Ptr), BitTestAnd*', 'Суффиксы: 64, NoFence, Acquire, Release'],
      trap: 'Interlocked не заменяет CS для согласованного обновления нескольких разных полей сразу!',
      example: 'TryEnterCriticalSection вернёт false вместо блокировки, если секция занята.',
      mnemonic: 'Одно слово — Interlocked; блок кода в 1 процессе — CS.'
    },
    q26: {
      essence: 'Condition Variable (монитор Хора) работает в паре с CS или SRWLock, позволяя потоку заснуть до истинности сложного предиката.',
      points: ['API: InitializeConditionVariable, SleepConditionVariableCS/SRW, Wake, WakeAll', 'SleepConditionVariableCS атомарно отпускает CS, спит и снова захватывает CS при пробуждении', 'Проверка предиката СТРОГО в цикле while (DataDoesNotSatisfyCondition())', 'WakeAll вызывается ещё внутри критической секции (слайд 81)'],
      trap: 'Замена while на if — классическая ошибка (ложные пробуждения / гонка)! Опечатка слайда 81: WakeAllConditionVariableCS.',
      example: 'WakeConditionVariable будит 1 поток, WakeAll — все.',
      mnemonic: 'Lock → while (!ok) SleepCV → Use → Unlock.'
    },
    q27: {
      essence: 'Межпроцессная синхронизация строится на объектах ядра с состояниями signaled/not signaled: Mutex (1), Semaphore (0..N), Event (manual/auto).',
      points: ['WaitForSingleObject, WaitForMultipleObjects (bWaitAll), *Ex (bAlertable)', 'Коды: WAIT_OBJECT_0, WAIT_TIMEOUT, WAIT_ABANDONED', 'Mutex: Create/Open/ReleaseMutex (бинарный, bInitialOwner)', 'Semaphore: счётчик 0 (занят)..N (1..N свободны), ReleaseSemaphore', 'Event: manual-reset (PulseEvent → все) / auto-reset (→ один), Set/Reset/PulseEvent'],
      trap: 'Освобождение мьютекса — ReleaseMutex (не ResetMutex)! WAIT_ABANDONED = владелец умер с замком.',
      example: 'CreateEvent(SA, true, false, name) — ручной сброс, изначально занят.',
      mnemonic: 'M=1, S=N, E=сигнал (manual→все, auto→1).'
    },
    q28: {
      essence: 'Waitable Timer — объект ядра (пригоден для WaitFor* и QueueUserAPC); оконный таймер — генератор сообщений WM_TIMER.',
      points: ['Waitable Timer: Create/Open/Set/CancelWaitableTimer, CloseHandle', 'pDueTime (LARGE_INTEGER*), lPeriod, TimerAPCProc через QueueUserAPC', 'Оконный таймер: SetTimer, TimerProc, KillTimer, сообщение WM_TIMER', 'Для TimerAPCProc поток должен ждать в alertable-режиме'],
      trap: 'Оконный таймер нельзя передать в WaitForSingleObject или разделить между процессами!',
      example: 'SetTimer(hWnd, 1, 1000, NULL) шлёт WM_TIMER раз в секунду.',
      mnemonic: 'Waitable = ядро + APC; SetTimer = окно + WM_TIMER.'
    },
    q29: {
      essence: 'Native API экспортируется NtDll.dll (Nt*/Zw*); номер службы индексирует KiServiceTable (SSDT) и KiArgumentTable.',
      points: ['Win 7/8+: Advapi32 → api-ms-win-core-* → Kernel32 → KernelBase → NtDll → Ntoskrnl.exe', 'В user mode Nt* и Zw* эквивалентны; в ядре драйверы зовут Zw*', 'Номера служб меняются от версии к версии Windows', 'nt!KeServiceDescriptorTable хранит 3 значения: 2 указателя + размер'],
      trap: 'На слайде 89 опечатка Ntoskrnl.dll вместо Ntoskrnl.exe!',
      example: 'NtReadFile ↔ ZwReadFile.',
      mnemonic: 'Nt — для user, Zw — для драйверов в ядре.'
    },
    q30: {
      essence: 'Алгоритм syscall: NtDll кладёт номер в EAX и ESP в EDX, переходит в ядро, где параметры копируются, проверяются и вызывается целевая Nt-функция.',
      points: ['Вход: int 0x2E (IDT → KiSystemService), sysenter / syscall (MSR → KiFastCallEntry)', '1) KiArgumentTable[EAX] → размер; 2) копирование стека user→kernel; 3) KiServiceTable[EAX] → вызов', 'Проверка: скаляры на диапазон, указатели — ProbeForRead/Write в __try/__except', 'Возврат: iret / sysexit / sysret, затем ret', 'Из ядра Zw* кладёт стек ядра в EDX и отключает проверку параметров'],
      trap: 'Функция ядра выполняется в контексте вызывающего потока, НЕ в отдельном потоке!',
      example: 'Передача указателя ядра в Nt* из драйвера вызывает ошибку.',
      mnemonic: 'EAX=номер, EDX=ESP; copy → call → probe → return.'
    },
    q31: {
      essence: 'Драйверы отлаживают с bcdedit /debug on в WinDbg/kd/VS+WDK двумя способами: посмертным анализом MEMORY.DMP или живой отладкой по 2 ПК.',
      points: ['Регистры x86 DR0–DR7: контрольные точки на память и порты I/O', 'Postmortem: Small (256 КБ) или Kernel dump → открыть C:\\Windows\\MEMORY.DMP', 'Live debugging: 2 ПК (Serial, IEEE 1394, USB 2.0), точки останова в VS', 'В обоих случаях: bcdedit /debug on, /dbgsettings, Microsoft Symbol Servers'],
      trap: 'windbg.exe — GUI, а kd.exe — командная строка (не наоборот)!',
      example: 'User-mode драйверы (с Vista) отлаживаются прямо в Visual Studio.',
      mnemonic: 'Postmortem = труп (MEMORY.DMP); Live = живой пациент (2 ПК).'
    },
    q32: {
      essence: 'Ядро хранит строки в UNICODE_STRING (длина в байтах без нуля) и связывает объекты кольцевым LIST_ENTRY без NULL.',
      points: ['UNICODE_STRING: Length (байты!), MaximumLength, PWSTR Buffer (обычно из paged pool)', 'Завершающий UNICODE_NULL в Length не входит', 'LIST_ENTRY: Flink и Blink указывают на вложенное поле LIST_ENTRY (не на начало объекта!)', 'Пустой список: Flink и Blink в ListHead указывают сами на ListHead (NULL нет)'],
      trap: '"HELLO" в UNICODE_STRING имеет Length = 10, а не 5 и не 12!',
      example: 'Для получения адреса внешней структуры по LIST_ENTRY справочно нужен CONTAINING_RECORD.',
      mnemonic: 'UNICODE = байты без \\0; LIST_ENTRY = кольцо без NULL.'
    },
    q33: {
      essence: 'Windows делит события на прерывания (асинхр.), исключения (синхр.) и системные вызовы (внутр. синхр.); все они сведены в единую IDT (256 записей).',
      points: ['IDT (Interrupt Dispatch Table): до 256 адресов, базовый адрес в регистре CPU', 'Exception Handlers: nt!KiTrap00, 01, 02 (via TSS)…0F', 'Trap Handlers: KiGetTickCount, KiDebugService, KiSystemService…', 'Interrupt Handlers: HalpApcInterrupt, HalpDispatchInterrupt, NdisMIsr, ACPIInterruptServiceRoutine…'],
      trap: 'Не три разные таблицы — на все типы событий единая IDT!',
      example: 'HalpDispatchInterrupt обслуживает программные прерывания уровня 2.',
      mnemonic: 'П = асинхр., И = синхр., С = внутр. синхр.; IDT = 256.'
    },
    q34: {
      essence: 'Контроллер PIC/APIC преобразует сигнал устройства в IRQ; CPU через IDT вызывает Interrupt Object → KiInterruptDispatch / KiChainedDispatch → Driver ISR.',
      points: ['PIC (i8259A) → современный APIC (I/O APIC → Local APIC)', 'IRQL маскирует низкие прерывания; Lazy IRQL хранится в KPCR.Prcb', 'HAL API: KeRaiseIrql, KeLowerIrql, KeGetCurrentIrql, KeRaiseIrqlToDpcLevel', 'Interrupt Object (KiInterruptTemplate): 1 объект — KiInterruptDispatch, несколько — KiChainedDispatch', 'Драйвер подключает ISR: IoConnectInterrupt / IoDisconnectInterrupt'],
      trap: 'На SMP каждый процессор может находиться на собственном уровне IRQL.',
      example: 'KiInterruptDispatch: Raise IRQL → Grab Spinlock → ISR → Drop → Lower IRQL.',
      mnemonic: 'Линия → APIC → IRQ → IDT → Interrupt Object → ISR.'
    },
    q35: {
      essence: 'IRQL (x86: 0..31, x64: 0..15) определяет маскирование прерываний; на уровне DISPATCH_LEVEL (2) и выше запрещены ожидания и paged memory.',
      points: ['x86: 31 HIGH, 30 POWER, 29 IPI, 28 CLOCK, 27 PROFILE, 3–26 DEVICE, 2 DISPATCH/DPC, 1 APC, 0 PASSIVE', 'x64: 15 High, 14 IPI/Power, 13 Clock, 12 Synch, 3–11 Device, 2 DPC/Dispatch, 1 APC, 0 Passive', 'Планировщик работает на DISPATCH_LEVEL (2); page fault — на APC_LEVEL (1)', 'Нарушение IRQL → BSOD IRQL_NOT_LESS_OR_EQUAL; ловит Driver Verifier'],
      trap: 'На слайде 101 текст «15 приоритетов x64», а таблица 103 — уровни 0..15 (16 уровней).',
      example: 'Системный вызов с PASSIVE_LEVEL не повышает IRQL.',
      mnemonic: 'Выше единицы (≥2) — не спать и не лезть в paged!'
    },
    q36: {
      essence: 'DPC (KDPC) переносит тяжёлую часть ISR на IRQL=2 (DISPATCH_LEVEL), снижая системную задержку (latency).',
      points: ['Произвольный контекст потока + отдельный стек KPCR.PrcbData.DpcStack', 'Очередь: KPCR.PrcbData.DpcListHead; Low/Medium — в конец, High — в начало', 'Правила: High всегда везде; Medium всегда на том же CPU; Low — по порогу очереди/частоты', '6 API: KeInitializeDpc, InsertQueue, RemoveQueue, SetTargetProcessor, SetImportance, FlushQueuedDpcs'],
      trap: 'DPC нельзя ждать и обращаться к user memory / paged pool (IRQL = 2)! Опечатка слайда 107: DIPATCH_LEVEL.',
      example: 'Сетевая ISR копирует минимум и ставит DPC для переноса кадра из DMA в ОЗУ ядра.',
      mnemonic: 'DPC = 2, DpcStack, чужой поток, High в голову.'
    },
    q37: {
      essence: 'APC (KAPC) выполняет отложенный код на IRQL 0/1 в контексте конкретного потока, поэтому допускает paged memory, ожидания и syscall.',
      points: ['KAPC: RundownRoutine (удаление потока), KernelRoutine (APC_LEVEL), NormalRoutine (PASSIVE_LEVEL)', '2 очереди в KTHREAD.ApcState.ApcListHead[]: Kernel и User', 'Пробуждение из ожидания только в alertable-режиме (SleepEx/WaitFor*Ex(..., true))', 'Ядро: KeInitialize/InsertQueue/RemoveQueue/FlushQueueApc, KeAreApcsDisabled, Critical/GuardedRegion; user: QueueUserApc'],
      trap: 'На рисунке слайда 113 опечатка: подписи KernelDpcRoutine/UserDpcRoutine вместо APC.',
      example: 'Если в очереди потока есть APC, при переключении CPU она опередит обычный код потока.',
      mnemonic: 'DPC — процессор, APC — конкретный поток.'
    },
    q38: {
      essence: 'Три вида APC: Special Kernel (Normal==NULL, APC_LEVEL), Normal Kernel (PASSIVE_LEVEL, завершает IRP) и User Mode (QueueUserApc, alertable).',
      points: ['Special Kernel: не берёт блокировки PASSIVE_LEVEL, блокируется guarded region (завершение процесса, передача I/O)', 'Normal Kernel: все syscall, блокируется critical и guarded region (завершение IRP)', 'User Mode: I/O Completion Routine, только alertable wait, доп. KernelRoutine', 'Сетевой сценарий (слайд 116): DMA → ISR (>2) → DPC (=2) → Normal Kernel APC (=0) → процесс'],
      trap: 'На слайде 114 напечатано *ApcDisable != 0 — в реальном ядре Windows 0 означает «разрешено»!',
      example: 'Special APC всегда вызывается перед Normal Kernel APC.',
      mnemonic: 'Special — без Normal; Normal — IRP; User — alertable.'
    },
    q39: {
      essence: 'Work Item (IO_WORKITEM) выполняет отложенные действия драйвера в системном рабочем потоке на PASSIVE_LEVEL (выгоднее PsCreateSystemThread).',
      points: ['IoAllocateWorkItem/IoFreeWorkItem; при ручном выделении — строго non-paged (IoInitialize/Uninitialize/Sizeof)', 'IoQueueWorkItem/Ex; один элемент нельзя ставить в очередь дважды!', 'DelayedWorkQueue: 7–16 обычных, приор. 12, страничный стек', 'CriticalWorkQueue: 5–16 real-time, приор. 13, резидентный стек', 'HyperCriticalWorkQueue: 1 real-time, приор. 15 (удаление завершённых потоков)'],
      trap: 'Внутри WorkItemEx элемент уже вынут из очереди — его можно поставить заново.',
      example: 'ExpWorkerThread вызывает IoProcessWorkItem() через KeRemoveQueue().',
      mnemonic: '12 (Delayed, paged) · 13 (Critical, non-paged) · 15 (Hyper, 1 поток).'
    },
    q40: {
      essence: 'Memory Manager (с MMU) даёт процессу три механизма в user mode: Virtual* (64 КБ), Heap* (8/16 Б) и File Mapping (Section Object).',
      points: ['Виртуальная память: 2 ГБ..2 ТБ, гранулярность 64 КБ (GetSystemInfo)', 'Working Set (SetProcessWorkingSetSize): мин. 50 стр. (200 КБ), макс. 345 стр. (1380 КБ)', 'VirtualAlloc/Ex/ExNuma, Free, Protect, Lock/Unlock, Query/Ex', 'HeapCreate/Destroy/Alloc/ReAlloc/Size/Free/Validate/Walk/Query/SetInfo; GetProcessHeap (1 МБ), GetProcessHeaps'],
      trap: 'Не путай гранулярность VirtualAlloc (64 КБ) с кучей Heap (8 Б x86 / 16 Б x64) и страницей (4 КБ).',
      example: 'Ключ: HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management.',
      mnemonic: 'Virtual = 64 КБ, страница = 4 КБ, Heap = 8/16 Б.'
    },
    q41: {
      essence: 'Кучу user mode ускоряют 128 Look-aside списков (LIFO) и Low Fragmentation Heap (HeapSetInformation, структур = CPU × 2).',
      points: ['Look-aside кучи: 128 списков (8 Б–1 КБ x86, 16 Б–2 КБ x64), LIFO', 'Атомарная организация: InterlockedPushEntrySList / InterlockedPopEntrySList', 'Раз в секунду глубина уменьшается: KiAdjustLookasideDepth()', 'LFH: включается HeapSetInformation(), группирует равные размеры, структур = CPU × 2'],
      trap: 'Не путай 128 списков кучи user mode с 32 списками на CPU в KPRCB ядра!',
      example: 'LFH улучшает и фрагментацию, и масштабируемость на SMP.',
      mnemonic: '128 LIFO (куча) + LFH (CPU × 2).'
    },
    q42: {
      essence: 'Виртуальная память состоит из страниц 4 КБ (или 4/2 МБ) в состояниях Free/Reserved/Committed; адрес x86 транслируется 10+10+12 с кэшем TLB.',
      points: ['Большие страницы: 4 МБ (x86) / 2 МБ (x64), флаг MEM_LARGE_PAGE (Ntoskrnl, Hal)', 'Free (сбой), Committed (в RAM), Reserved (непрерывный резерв, напр. стек 1 МБ: 1 committed + rest reserved)', 'ВА (32 бит): 10 бит PD index + 10 бит PT index + 12 бит Byte index', 'CR3 (KPROCESS) → Page directory (1024 PDE) → Page table (1024 PTE) → PFN + Byte index', 'TLB — ассоциативный кэш «виртуальная стр. → кадр»'],
      trap: 'CR3 хранит физический (а не виртуальный!) адрес Page Directory.',
      example: '10 бит = 1024 записи; 12 бит = 4096 байт (страница 4 КБ).',
      mnemonic: '10–10–12, CR3 → PDE → PTE → PFN.'
    },
    q43: {
      essence: 'Каждый пул ядра описывается POOL_DESCRIPTOR (с ListHeads[512]); доступ идёт через nt!PoolVector (UP) или KNODE / Exp*Descriptor (NUMA).',
      points: ['Выделение: ExAllocatePoolWithTag (+Quota/QuotaTag/Priority), освобождение: ExFreePoolWithTag', 'POOL_DESCRIPTOR: PoolType, PagedLock, NonPagedLock, RunningAllocs/DeAllocs, TotalBytes/Pages, PendingFrees, ListHeads[512]', 'UP: nt!PoolVector (1-й = non-paged), nt!ExpPagedPoolDescriptor, nt!ExpNumberOfPagedPools', 'NUMA/SMP: KNODE (из nt!KeNodeBlock), nt!ExpNonPagedPoolDescriptor и ExpPagedPoolDescriptor'],
      trap: 'Оговорка: слайд 127 пишет «3 paged пула на UP», а слайд 130 — «5 описателей в ExpPagedPoolDescriptor».',
      example: 'PagedLock имеет тип KGUARDED_MUTEX.',
      mnemonic: 'UP → PoolVector; NUMA → KeNodeBlock → KNODE.'
    },
    q44: {
      essence: '5 пулов ядра (Non-Paged, Paged, Session, Special, NX) хранят блоки с заголовком POOL_HEADER и свободными списками ListHeads[512].',
      points: ['Пределы: Non-Paged 256 МБ (x86) / 128 ГБ (x64); Paged 2 ГБ / 128 ГБ; NX обязателен с Win 8', 'Тег 4 байта (Ntfs → "sftN"); ключи реестра *PoolSize / *PoolQuota (<128 МБ)', 'ListHeads[512] (x86): 8..4088 байт шаг 8 (полезный размер 0..4080)', 'POOL_HEADER: PreviousSize, PoolIndex, BlockSize, PoolType, PoolTag, ProcessBilled (x64)'],
      trap: 'Формула BlockSize: (NumberOfBytes + 0xF) >> 3 на x86, (NumberOfBytes + 0x1F) >> 4 на x64!',
      example: 'В свободном блоке указатели Flink/Blink лежат прямо в области данных.',
      mnemonic: '8..4088 шаг 8; Ntfs переворачивается в "sftN".'
    },
    q45: {
      essence: 'В KPRCB каждого CPU лежат 32 Look-aside списка (8..256 Б), 16 спец. списков (объекты, IRP, MDL) и 25 сеансовых в MM_SESSION_SPACE.',
      points: ['PPNPagedLookasideList[32] и PPPagedLookasideList[32] (запись GENERAL_LOOKASIDE_POOL = 0x48 байт)', 'Блоки x86: строго от 8 до 256 байт с гранулярностью 8', 'API: ExInitialize/AllocateFrom/FreeTo/Delete[N]PagedLookasideList (8 функций)', '16 специальных списков: создание объектов, IRP, MDL; 25 сеансовых: MM_SESSION_SPACE'],
      trap: 'Не перепутай диапазон 8..256 (KPRCB Look-aside) с 8..4088 (ListHeads[512]).',
      example: 'IRP выделяется как раз из специального non-paged look-aside списка.',
      mnemonic: '32 (CPU) · 16 (IRP/MDL/obj) · 25 (сеанс).'
    },
    q46: {
      essence: 'Object Manager хранит таблицу описателей (HANDLE_TABLE_ENTRY) и дескриптор защиты в Paged Pool, а сам объект ядра — в Non-Paged Pool.',
      points: ['HANDLE_TABLE_ENTRY (Paged Pool): Granted Access + Object Pointer', 'Non-Paged Pool: POOL_HEADER (тег, напр. "File") → Optional Headers → OBJECT_HEADER → Object', 'OBJECT_HEADER хранит указатель на дескриптор защиты (в Paged Pool)', 'Теги помогают отладчику определить тип объекта'],
      trap: 'Не клади всё в один пул: таблица описателей и SD — Paged, тело объекта — Non-Paged!',
      example: 'Файловые объекты помечены тегом "File".',
      mnemonic: 'Ссылка (Paged) → Защита (Paged), Тело объекта (Non-Paged).'
    },
    q47: {
      essence: 'MDL описывает непрерывный виртуальный буфер через массив физических страниц (PFN), позволяя безопасно работать на высоком IRQL и с DMA.',
      points: ['4 способа фиксации: непрерывный non-paged (дорого!), прерыв. non-paged, paged+lock, MDL', 'struct MDL: Next, Size (с PFN), MdlFlags, Process, MappedSystemVa, StartVa, ByteCount, ByteOffset', 'IoAllocateMdl → MmProbeAndLockPages → MmGetSystemAddressForMdlSafe → Unmap → Unlock → IoFreeMdl', 'Для резидентной памяти: MmBuildMdlForNonPagedPool; доп.: IoBuildPartialMdl, MmSizeOfMdl'],
      trap: 'StartVa выровнен на границу страницы; данные начинаются со StartVa + ByteOffset.',
      example: 'MmLockPageableCodeSection / MmUnlockPageableImageSection — фиксация кода/данных драйвера.',
      mnemonic: 'MDL = карта страниц (PFN), НЕ копия данных!'
    },
    q48: {
      essence: 'Драйверы делятся на kernel-mode (WDM: FS, Functional, Filter, Bus) и user-mode (WDF с Vista); старт всегда с DriverEntry.',
      points: ['4 типа ядра: FS (NTFS/FAT/CDFS), Functional (Class+Minidriver), Filter, Bus (SCSI/PCI/i8042)', 'DriverEntry(DRIVER_OBJECT*, UNICODE_STRING* RegistryPath)', 'Регистрирует Unload, StartIo (opt.), DriverExtension->AddDevice, MajorFunction[IRP_MJ_*]', 'ISR и Completion ставятся спец. вызовами; доп.: IoAllocateDriverObjectExtension, IoRegister[Boot]DriverReinitialization'],
      trap: 'User-mode драйверы появились только с Windows Vista (на базе WDF).',
      example: 'RegistryPath: \\Registry\\Machine\\System\\CurrentControlSet\\Services\\DriverName.',
      mnemonic: 'WDM в ядре, WDF в user mode; вход — DriverEntry.'
    },
    q49: {
      essence: 'DRIVER_OBJECT (1 на модуль) владеет списком DEVICE_OBJECT (NextDevice), а открытый FILE_OBJECT указывает на целевое устройство.',
      points: ['DRIVER_OBJECT: DriverName, DriverStart/Size, DriverInit/Unload, MajorFunction[], DriverExtension (AddDevice)', 'DEVICE_OBJECT (IoCreate/DeleteDevice): 2 расширения (DeviceExtension + DEVOBJ_EXTENSION), AttachedDevice (стек!), NextDevice, DeviceQueue, CurrentIrp', 'FILE_OBJECT (CreateFile/ZwClose): DeviceObject, FileName, FsContext/2, Vpb, Event (синхр. запросы поверх асинхр.)', 'Безымянное устройство: FILE_AUTOGENERATED_DEVICE_NAME'],
      trap: 'AttachedDevice строит стек вверх к верхнему драйверу, а NextDevice — список устройств одного драйвера!',
      example: 'serial.sys: \\Driver\\Serial → Serial0 → Serial1 → Serial2 ← \\??\\COM2.',
      mnemonic: 'DRIVER (модуль) → DEVICE (железка) ← FILE (открытый сеанс).'
    },
    q50: {
      essence: 'IRP (пакет I/O) имеет фиксированную часть и массив IO_STACK_LOCATION; при открытии файла проходит 10 шагов от Object Manager до IoFreeIrp.',
      points: ['Создание: IoAllocateIrp/MakeAssociatedIrp/BuildXxxRequest; передача: IoCallDriver; конец: IoCompleteRequest/IoFreeIrp', 'Буферы: UserBuffer, AssociatedIrp.SystemBuffer, MdlAddress; ссылка на файл: OriginalFileObject', 'IO_STACK_LOCATION: Major/MinorFunction, Flags, Control, Parameters, Device/FileObject, CompletionRoutine, Context', 'Открытие: FILE_OBJECT + Security → Mount? → IoAllocateIrp → CopyStackToNext + Completion + IoCallDriver → IoCompleteRequest → IoFreeIrp → handle'],
      trap: 'FILE_OBJECT создаётся Object Manager-ом (шаг 2) ещё ДО выделения IRP (шаг 4)!',
      example: 'StackCount равен числу записей IO_STACK_LOCATION в пакете.',
      mnemonic: 'Открытие = Object → Mount → IRP → Стек вниз → Completion вверх → Free → Handle.'
    },
    q51: {
      essence: 'При асинхронном чтении/записи драйвер устройства помечает IRP через IoMarkIrpPending, а завершает его цепочка ISR → IoRequestDpc → DPC → IoCompleteRequest.',
      points: ['FSD: либо свои IRP (ZzzIoCompletion удаляет сам!), либо IoGetNextIrpStackLocation', 'Устройство (YyyDispatchRead/Write): IoMarkIrpPending() → очередь DEVICE_OBJECT', 'ISR: находит IRP в очереди и вызывает IoRequestDpc()', 'DPC: IoStartNextPacket() → IoStatus → IoCompleteRequest()', 'XxxIoCompletion в ФС: повтор при сбое или завершение/удаление своих IRP → NTSTATUS'],
      trap: 'Золотое правило: каждый драйвер сам освобождает созданные им IRP!',
      example: 'I/O Manager удаляет только свой исходный IRP.',
      mnemonic: 'Pending → очередь → ISR (RequestDpc) → DPC (StartNext + Complete).'
    },
    q52: {
      essence: 'Из-за изоляции адресных пространств перехват чужого окна требует DLL injection: через реестр (AppInit_DLLs), Windows Hooks или CreateRemoteThread.',
      points: ['FindWindow + SetClassLongPtr(GWLP_WNDPROC) не сработает в чужом процессе', 'Реестр: AppInit_DLLs (без пробелов, только Kernel32 в DllMain, не работает в Win 8+ с Secure Boot)', 'Hooks: SetWindowsHookEx / Unhook (15 типов WH_*); HC_ACTION — обработать, code<0 — CallNextHookEx', 'Remote thread: VirtualAllocEx + WriteProcessMemory + CreateRemoteThread(LoadLibraryW) + ReadProcessMemory/VirtualFreeEx'],
      trap: 'На слайде 165 опечатка Windows_NT (верно: Windows NT), на 167 — THREAD_START_ROUTTNE.',
      example: 'Адрес LoadLibraryW берётся из Kernel32.dll через GetProcAddress.',
      mnemonic: '3 входа в чужой процесс: Реестр — Ловушка — Дистанционный поток.'
    },
    q53: {
      essence: 'После внедрения DLL вызов API перенаправляют либо правкой таблицы импорта (IAT), либо перезаписью пролога самой функции (Microsoft Detours).',
      points: ['IAT Hooking: ImageDirectoryEntryToDataEx(hModule, …, IMAGE_DIRECTORY_ENTRY_IMPORT, …) — см. Рихтера, гл. 22', 'IAT действует только на конкретный модуль (не ловит динамический GetProcAddress)', 'Inline Hooking: подмена первых инструкций (jmp), библиотека Microsoft Detours', 'Справочно: Detours сохраняет пролог в трамплин (trampoline) для вызова оригинала'],
      trap: 'Оба метода требуют учёта защиты страниц памяти (чтение/запись/исполнение).',
      example: 'Статья лекции: «Detours: Binary Interception of Win32 Functions».',
      mnemonic: 'IAT — поменять номер в телефонной книге; Detours — переадресация на самой линии.'
    },
    q54: {
      essence: 'SSDT содержит функции ядра (экспортируется), Shadow SSDT — ещё и Win32k.sys (нет); на x64 патч обеих блокирует Kernel Patch Protection.',
      points: ['KeServiceDescriptorTable (SSDT): защита от записи → сброс бита или writable KVA mapping', 'KeServiceDescriptorTableShadow: у UI-потоков в ETHREAD.Tcb.ServiceTable (смещение зависит от ОС)', 'KPP (x64) защищает: GDT, IDT, MSRs, Kernel Service Table → CRITICAL_STRUCTURE_CORRUPTION (стек чистится)', '6 легальных callbacks требуют /integritycheck + подпись (тест: bcdedit -set TESTSIGNING ON)'],
      trap: 'Для Win32k.sys официального callback-механизма НЕТ! Уровни Altitude не действуют на Process/Thread/Module Load.',
      example: 'UI-поток работает с окнами и графикой через User32/Gdi32 → Win32k.sys.',
      mnemonic: 'KPP бережёт G-I-M-S (GDT, IDT, MSR, SSDT).'
    },
    q55: {
      essence: 'Object Manager Callbacks (ObRegisterCallbacks) легально перехватывают открытие/дублирование описателей процессов и потоков на PASSIVE_LEVEL.',
      points: ['Заменяют перехват NtOpenProcess, NtOpenThread, NtDuplicateObject', 'OB_CALLBACK_REGISTRATION (Altitude, Count, Context) + OB_OPERATION_REGISTRATION (PsProcessType / PsThreadType)', 'ObjectPreCallback: видит OriginalDesiredAccess, может урезать DesiredAccess', 'ObjectPostCallback: видит фактически выданный GrantedAccess', 'Снятие: ObUnRegisterCallbacks(RegistrationHandle)'],
      trap: 'Изменять права доступа можно ТОЛЬКО в PreCallback; в PostCallback они уже выданы!',
      example: 'Различия между созданием объекта и созданием handle в callbacks нет.',
      mnemonic: 'Pre меняет DesiredAccess; Post смотрит GrantedAccess.'
    },
    q56: {
      essence: 'Process Callbacks (Ex, макс. 12) позволяют запретить запуск процесса через CreationStatus; Thread Callbacks (макс. 8) — только уведомляют.',
      points: ['PsSetCreateProcessNotifyRoutineEx(fn, Remove) → ProcessNotifyEx(EPROCESS*, pid, PS_CREATE_NOTIFY_INFO*)', 'Запрет запуска: ненулевой код ошибки в CreateInfo->CreationStatus; лимит 12', 'Старая PsSetCreateProcessNotifyRoutine — только уведомление (до Vista)', 'PsSet/RemoveCreateThreadNotifyRoutine → ThreadNotify(pid, tid, Create); отменить нельзя, лимит 8', 'Бонус (слайд 176): PsSetLoadImageNotifyRoutine (макс. 8, ProcessId==NULL для драйверов, IMAGE_INFO)'],
      trap: 'Thread Callbacks и Module Load Callbacks нельзя отменить — только мониторинг и очистка ресурсов!',
      example: 'В PS_CREATE_NOTIFY_INFO доступны ImageFileName, CommandLine, FileObject.',
      mnemonic: 'Лимиты: Process = 12 (можно стоп), Thread = 8, Image = 8 (только смотреть).'
    },
    q57: {
      essence: 'Registry Callbacks (CmRegisterCallbackEx) позволяют мониторить, блокировать (XP+) и модифицировать (Vista+) операции с реестром по Altitude.',
      points: ['CmRegisterCallbackEx(fn, Altitude, Driver, Context, &Cookie, Reserved) / CmUnRegisterCallback(Cookie)', 'RegistryCallback(Context, REG_NOTIFY_CLASS Arg1, REG_XXX_INFORMATION* Arg2)', 'STATUS_CALLBACK_BYPASS отменяет операцию, возвращая потоку STATUS_SUCCESS', 'Код ошибки отменяет операцию и отдаёт этот код ошибки потоку', 'CmSetCallbackObjectContext привязывает контекст к ключу (гарантирует уведомление об удалении)'],
      trap: 'Старая CmRegisterCallback() (без Ex) устарела! Не путай Bypass (STATUS_SUCCESS) с кодом ошибки.',
      example: 'Context при ключе удобно освобождать при уведомлении об уничтожении ключа.',
      mnemonic: 'XP — стоп, Vista — правка, Bypass = «тихая отмена».'
    },
    q58: {
      essence: 'Мини-фильтры ФС работают под управлением fltmgr.sys, выгружаются без перезагрузки, упорядочиваются по Altitude и получают разобранные параметры.',
      points: ['Legacy Filter (до Win 2000) vs Mini-Filter (Filter Manager fltmgr.sys, несколько фреймов)', 'Высоты (слайд 179): 365000 Activity → 325000 AV → 305000 Repl → [Legacy] → 165000 Compr → 145000 Encr', 'API: FltLoad/Unload (ядро), FilterLoad/Unload (user); FltRegisterFilter → FltStartFiltering → FltUnregisterFilter', 'Объект Instance (на каждый том + фильтр); 7 контекстов FLT_CONTEXT_REGISTRATION', 'FLT_OPERATION_REGISTRATION (обяз. MajorFunction) + Pre/PostOperationCallback (FLT_CALLBACK_DATA, FLT_RELATED_OBJECTS)'],
      trap: 'Поле ContextType обязательно в FLT_CONTEXT_REGISTRATION, а MajorFunction — в FLT_OPERATION_REGISTRATION.',
      example: '7 контекстов: volume, instance, stream, stream handle, section, transaction, file.',
      mnemonic: 'fltmgr: выше Altitude — ближе к I/O Manager.'
    }
  };

  /* ---------- Отрисовка страницы «Шпаргалка» ---------- */
  const cheatUi = {
    search: '',
    mod: 'all',
    hideAnswers: false,
    compact: false,
    revealed: {}
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[«»"'`()\[\]{},.;:!?—–]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  window.renderAllCheats = function renderAllCheats(root) {
    if (!root) return;
    const cheats = window.CHEATS || {};
    const questions = Array.isArray(window.QUESTIONS) ? window.QUESTIONS.slice() : [];
    const modules = Array.isArray(window.MODULES) ? window.MODULES : [];

    questions.sort((a, b) => {
      if (a.group !== b.group) return a.group === 'main' ? -1 : 1;
      return (a.num || 0) - (b.num || 0);
    });

    const qStr = norm(cheatUi.search);
    const filtered = questions.filter(q => {
      if (cheatUi.mod !== 'all' && q.module !== cheatUi.mod) return false;
      if (!qStr) return true;
      const c = cheats[q.id] || {};
      const hay = norm(`${q.code} ${q.title} ${c.essence || ''} ${(c.points || []).join(' ')} ${c.trap || ''} ${c.example || ''} ${c.mnemonic || ''}`);
      return hay.includes(qStr);
    });

    function cardHtml(q) {
      const c = cheats[q.id];
      const isRev = !!cheatUi.revealed[q.id];
      const pts = c && Array.isArray(c.points) ? c.points : [];
      return `<article class="cheat-card ${q.group === 'main' ? 'is-main' : ''} ${isRev ? 'revealed' : ''}" data-cheat-id="${esc(q.id)}">
        <div class="cheat-head">
          <div style="min-width:0">
            <span class="badge ${q.group === 'main' ? 'badge-accent' : 'badge-primary'}" style="margin-bottom:4px">${esc(q.group === 'main' ? 'Главный ' + q.code : 'Билет ' + q.code)}</span>
            <h3 class="cheat-title">${esc(q.title)}</h3>
          </div>
          <button type="button" class="btn btn-sm" data-cheat-open="${esc(q.id)}" title="Открыть полный вопрос">Билет →</button>
        </div>
        <div class="cheat-reveal-tip">🙈 Нажмите на карточку, чтобы раскрыть ответ</div>
        <div class="cheat-body">
          ${c ? `
            <div class="cheat-essence">${esc(c.essence)}</div>
            <ul class="cheat-points">${pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
            ${c.trap ? `<div class="cheat-mini cheat-trap"><strong>⚠️ Не перепутай:</strong> ${esc(c.trap)}</div>` : ''}
            ${c.example ? `<div class="cheat-mini cheat-example"><strong>📌 Пример:</strong> ${esc(c.example)}</div>` : ''}
            ${c.mnemonic ? `<div class="cheat-mini cheat-mnemonic"><strong>💡 Якорь:</strong> ${esc(c.mnemonic)}</div>` : ''}
          ` : `<div class="stat-sub">Краткая карточка для ${esc(q.code)} пока отсутствует.</div>`}
        </div>
      </article>`;
    }

    const mains = filtered.filter(q => q.group === 'main');
    const exams = filtered.filter(q => q.group === 'exam');
    const gridCls = `cheats-grid ${cheatUi.compact ? 'compact' : ''} ${cheatUi.hideAnswers ? 'hide-answers' : ''}`;

    const modChips = `<button type="button" class="chip ${cheatUi.mod === 'all' ? 'active' : ''}" data-cmod="all">Все (${questions.length})</button>` +
      modules.map(m => {
        const cnt = questions.filter(q => q.module === m.id).length;
        if (!cnt) return '';
        const lbl = m.id === 'main' ? `★ Главные (${cnt})` : `${m.range}: ${m.title.split(',')[0]} (${cnt})`;
        return `<button type="button" class="chip ${m.id === 'main' ? 'chip-main' : ''} ${cheatUi.mod === m.id ? 'active' : ''}" data-cmod="${esc(m.id)}">${esc(lbl)}</button>`;
      }).join('');

    let bodyHtml = '';
    if (!filtered.length) {
      bodyHtml = `<div class="card"><p>По вашему запросу карточки не найдены.</p></div>`;
    } else if (cheatUi.mod === 'all') {
      if (mains.length) {
        bodyHtml += `<section><h2 class="section-title"><span>★ Главные вопросы (Г1–Г10)</span><span class="badge badge-accent">${mains.length}</span></h2><div class="${gridCls}">${mains.map(cardHtml).join('')}</div></section>`;
      }
      if (exams.length) {
        bodyHtml += `<section><h2 class="section-title"><span>Все вопросы экзамена (1–58)</span><span class="badge badge-primary">${exams.length}</span></h2><div class="${gridCls}">${exams.map(cardHtml).join('')}</div></section>`;
      }
    } else {
      bodyHtml = `<div class="${gridCls}">${filtered.map(cardHtml).join('')}</div>`;
    }

    root.innerHTML = `
      <section class="card cheats-toolbar">
        <div class="quiz-head" style="padding-bottom:8px">
          <div>
            <h1 style="margin:0;font-size:21px">Шпаргалка ко всем вопросам (${filtered.length} / ${questions.length})</h1>
            <div class="stat-sub">Суть, ключевые пункты, ловушка, пример и якорь по каждому билету.</div>
          </div>
          <div class="btn-row">
            <button type="button" id="chHideBtn" class="btn btn-sm ${cheatUi.hideAnswers ? 'active' : ''}">🙈 Скрыть ответы</button>
            <button type="button" id="chCompactBtn" class="btn btn-sm ${cheatUi.compact ? 'active' : ''}">⊞ Компактно</button>
            <button type="button" id="chPrintBtn" class="btn btn-sm">🖨 Печать</button>
          </div>
        </div>
        <div class="cheats-row">
          <input type="search" id="chSearch" class="input" value="${esc(cheatUi.search)}" placeholder="Поиск по номеру, названию или терминам (например: MDL, IRQL, __stdcall, fltmgr)…" aria-label="Поиск по шпаргалке">
        </div>
        <div class="cheats-chips">${modChips}</div>
      </section>
      ${bodyHtml}
    `;

    const sEl = root.querySelector('#chSearch');
    if (sEl) {
      sEl.addEventListener('input', () => {
        cheatUi.search = sEl.value;
        const pos = sEl.selectionStart;
        window.renderAllCheats(root);
        const s2 = root.querySelector('#chSearch');
        if (s2) {
          s2.focus();
          try { s2.setSelectionRange(pos, pos); } catch (e) {}
        }
      });
    }

    root.querySelector('#chHideBtn').addEventListener('click', () => {
      cheatUi.hideAnswers = !cheatUi.hideAnswers;
      if (!cheatUi.hideAnswers) cheatUi.revealed = {};
      window.renderAllCheats(root);
    });

    root.querySelector('#chCompactBtn').addEventListener('click', () => {
      cheatUi.compact = !cheatUi.compact;
      window.renderAllCheats(root);
    });

    root.querySelector('#chPrintBtn').addEventListener('click', () => window.print());

    root.querySelectorAll('[data-cmod]').forEach(btn => {
      btn.addEventListener('click', () => {
        cheatUi.mod = btn.dataset.cmod;
        window.renderAllCheats(root);
      });
    });

    root.querySelectorAll('[data-cheat-open]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        if (window.APP && typeof window.APP.openQuestion === 'function') {
          window.APP.openQuestion(btn.dataset.cheatOpen, 'theory');
        }
      });
    });

    root.querySelectorAll('.cheat-card').forEach(card => {
      card.addEventListener('click', () => {
        if (!cheatUi.hideAnswers) return;
        const id = card.dataset.cheatId;
        cheatUi.revealed[id] = !cheatUi.revealed[id];
        card.classList.toggle('revealed', !!cheatUi.revealed[id]);
      });
    });
  };
})();