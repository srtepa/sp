/* ==========================================================================
   Экзаменационные вопросы 31–40 (модули m6, m7, m8)
   Источник: слайды К. А. Суркова и В. А. Савёнка (185 слайдов).
   ========================================================================== */
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
  {
    id: 'q31',
    group: 'exam',
    module: 'm6',
    num: 31,
    code: '31',
    slides: '94–95',
    title: 'Отладка драйверов ОС Windows. Средства отладки драйверов. Посмертный анализ. Живая отладка.',
    diagrams: ['arch_full'],
    theory: `
      <h2>1. Средства отладки драйверов (слайд 94)</h2>
      <ul>
        <li>Встроенная поддержка отладки ядра в Windows: включается командой <strong><code>bcdedit /debug on</code></strong>.</li>
        <li>Аппаратные <strong>отладочные регистры x86 <code>DR0–DR7</code></strong> — контрольные точки на чтение/запись памяти и на порты ввода-вывода.</li>
        <li><strong><code>windbg.exe</code></strong> — традиционный отладчик с графическим интерфейсом.</li>
        <li><strong><code>kd.exe</code></strong> — отладчик командной строки.</li>
        <li><strong><code>Visual Studio + WDK</code></strong> — современное средство (с Windows Vista ряд драйверов работает в user mode и отлаживается прямо в Visual Studio).</li>
      </ul>

      <h2>2. Посмертный анализ vs Живая отладка (слайд 95)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Этап</th><th>Посмертный анализ (Postmortem)</th><th>Живая отладка (Live debugging)</th></tr></thead>
        <tbody>
          <tr><td>Среда</td><td>Один ПК после сбоя (BSOD)</td><td><strong>Два ПК</strong>, соединённых через <strong>Serial, IEEE 1394 или USB 2.0</strong></td></tr>
          <tr><td>Дамп</td><td>Включить <em>Small memory dump</em> (256 КБ) или <em>Kernel memory dump</em> (<code>Startup and Recovery</code>)</td><td>Не требуется — наблюдение в реальном времени</td></tr>
          <tr><td>Команды</td><td><code>bcdedit /debug on</code> и <code>bcdedit /dbgsettings</code></td><td><code>bcdedit /debug on</code> и <code>bcdedit /dbgsettings</code></td></tr>
          <tr><td>Символы</td><td>Включить <em>Microsoft Symbol Servers</em> (Tools→Options→Debugging→Symbols)</td><td>Включить <em>Microsoft Symbol Servers</em></td></tr>
          <tr><td>Финал</td><td>Открыть <code>C:\\Windows\\MEMORY.DMP</code> в отладчике</td><td>Собрать драйвер в VS, поставить точку останова и установить драйвер</td></tr>
        </tbody>
      </table></div>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите действия и средства между посмертным анализом и живой отладкой:',
      groups: ['Посмертный анализ (Postmortem)', 'Живая отладка (Live debugging)'],
      items: [
        { text: 'Открыть C:\\Windows\\MEMORY.DMP', group: 0 },
        { text: 'Настроить Small memory dump (256 КБ) или Kernel dump', group: 0 },
        { text: 'Соединить два ПК по Serial / IEEE 1394 / USB 2.0', group: 1 },
        { text: 'Поставить точку останова и наблюдать работу в реальном времени', group: 1 }
      ],
      explain: 'Команды bcdedit /debug on, /dbgsettings и загрузка символов Microsoft Symbol Servers нужны в обоих подходах.'
    },
    quiz: [
      { type: 'input', q: 'Какой командой включается поддержка отладки в ядре Windows (слайд 94)?', answer: 'bcdedit /debug on', synonyms: ['bcdedit'], explain: 'Настройка канала связи — bcdedit /dbgsettings.' },
      { type: 'mcq', q: 'Для чего служат отладочные регистры DR0–DR7 процессоров x86?', options: ['Контрольные точки на чтение/запись памяти и порты I/O', 'Хранение адреса IDT', 'Кэш трансляции TLB', 'Номера служб SSDT'], answer: 0, explain: 'Слайд 94.' },
      { type: 'mcq', q: 'Какой размер имеет Small memory dump, указанный на слайде 95?', options: ['256 КБ', '64 КБ', '4 МБ', '128 ГБ'], answer: 0, explain: 'Либо Kernel memory dump.' },
      { type: 'tf', q: 'Консольный отладчик ядра Windows называется windbg.exe, а графический — kd.exe.', answer: false, explain: 'Наоборот: windbg.exe — GUI, kd.exe — командная строка (слайд 94).' },
      { type: 'mcq', q: 'Какие интерфейсы соединения двух ПК для живой отладки перечислены на слайде 95?', options: ['Serial, IEEE 1394, USB 2.0', 'Bluetooth, NFC, HDMI', 'PCI, SATA, IDE', 'Только Wi-Fi'], answer: 0, explain: 'Слайд 95.' },
      { type: 'tf', q: 'Символьная информация загружается с Microsoft Symbol Servers для сопоставления адресов именам функций и структур.', answer: true, explain: 'Слайд 95.' }
    ],
    oral: [
      'Средства: bcdedit /debug on, DR0–DR7, windbg.exe, kd.exe, Visual Studio + WDK',
      'Пошаговый сценарий посмертного анализа (MEMORY.DMP, 256 КБ / Kernel dump)',
      'Пошаговый сценарий живой отладки (2 ПК, Serial/IEEE 1394/USB 2.0, точки останова)'
    ]
  },

  {
    id: 'q32',
    group: 'exam',
    module: 'm6',
    num: 32,
    code: '32',
    slides: '96–97',
    title: 'Структуры данных общего назначения в режиме ядра ОС Windows. Представление строк стандарта Unicode. Представление двусвязных списков.',
    diagrams: ['unicode_list'],
    theory: `
      <h2>1. Строки Unicode: UNICODE_STRING (слайд 96)</h2>
      <p>Ядро Windows хранит строки и почти всегда принимает их в формате <strong>Unicode</strong>:</p>
      <pre><code>struct UNICODE_STRING {
  USHORT Length;        // длина в БАЙТАХ (НЕ в WCHAR!), без завершающего UNICODE_NULL
  USHORT MaximumLength; // полная ёмкость буфера в байтах
  PWSTR  Buffer;        // обычно выделяется из пула подкачиваемой (paged) памяти
};</code></pre>
      <p>Пример со слайда 96: строка <code>"HELLO"</code> (5 символов UTF-16 × 2 байта) имеет <code>Length = 10</code> байт, хотя в буфере следом могут быть <code>\\0\\0</code> и свободный хвост до <code>MaximumLength</code>.</p>

      <h2>2. Двусвязные списки: LIST_ENTRY (слайд 97)</h2>
      <pre><code>struct LIST_ENTRY {
  LIST_ENTRY* Flink; // forward link — следующий элемент
  LIST_ENTRY* Blink; // backward link — предыдущий элемент
};</code></pre>
      <ul>
        <li>Поля <code>Flink</code> и <code>Blink</code> указывают на <strong>вложенную структуру <code>LIST_ENTRY</code></strong>, а <strong>НЕ на начало всего элемента списка!</strong> (Справочно: для перехода к внешней структуре применяют макрос <code>CONTAINING_RECORD</code>.)</li>
        <li>Структуры <code>LIST_ENTRY</code> <strong>никогда не содержат нулевых указателей (<code>NULL</code>)</strong>: список кольцевой — когда он пуст, <code>Flink</code> и <code>Blink</code> головы <code>ListHead</code> указывают сами на <code>ListHead</code>.</li>
      </ul>
    `,
    practice: {
      type: 'case',
      prompt: 'Кейс: вычисление Length и обход LIST_ENTRY',
      scenario: 'Драйвер создаёт UNICODE_STRING для строки L"SYSPROG" (7 латинских символов в UTF-16) и проверяет, пуст ли список ListHead. Чему должно равняться поле Length и как проверить пустоту LIST_ENTRY?',
      hint: 'Один символ WCHAR занимает 2 байта; завершающий ноль не считается; NULL в LIST_ENTRY не бывает.',
      solution: '<p><strong>1) Length:</strong> 7 символов × 2 байта = <strong>14 байт</strong> (без завершающего <code>UNICODE_NULL</code>; <code>MaximumLength ≥ 14</code> или 16 если с нулём).</p><p><strong>2) Пустота списка:</strong> проверить <code>ListHead.Flink == &amp;ListHead</code> (и/или <code>Blink == &amp;ListHead</code>), а НЕ <code>Flink == NULL</code>.</p>'
    },
    quiz: [
      { type: 'mcq', q: 'В каких единицах измеряется поле Length структуры UNICODE_STRING?', options: ['В байтах (без завершающего UNICODE_NULL)', 'В символах WCHAR', 'В битах', 'В страницах по 4 КБ'], answer: 0, explain: 'Слайд 96 специально подчёркивает: «число байтов (не WCHARS)».' },
      { type: 'input', q: 'Чему равно поле Length для строки "HELLO" в UNICODE_STRING (в байтах)?', answer: '10', synonyms: ['10 байт'], explain: '5 символов UTF-16 × 2 байта = 10 байт (слайд 96).' },
      { type: 'tf', q: 'В пустом двусвязном списке ядра поля ListHead.Flink и ListHead.Blink равны NULL.', answer: false, explain: 'Слайд 97: «никогда не содержат нулевых указателей» — они указывают непосредственно на ListHead.' },
      { type: 'mcq', q: 'Куда указывают поля Flink и Blink в LIST_ENTRY?', options: ['На вложенную структуру LIST_ENTRY соседнего элемента', 'На начало содержащей структуры', 'На заголовок POOL_HEADER', 'На глобальный ListHead всегда'], answer: 0, explain: 'Поэтому для получения адреса внешнего объекта используют CONTAINING_RECORD (справочно).' },
      { type: 'mcq', q: 'Из какого пула обычно выделяется буфер Buffer у UNICODE_STRING по слайду 96?', options: ['Из пула подкачиваемой страничной памяти (Paged Pool)', 'Всегда из стека DPC', 'Из реестра', 'Из буфера DMA'], answer: 0, explain: 'Слайд 96: «обычно выделяется из пула подкачиваемой страничной памяти».' },
      { type: 'tf', q: 'Завершающий символ UNICODE_NULL включается в значение поля Length.', answer: false, explain: 'Не включён (слайд 96).' }
    ],
    oral: [
      'struct UNICODE_STRING (Length, MaximumLength, Buffer)',
      'Почему Length — в байтах без UNICODE_NULL (пример "HELLO" = 10)',
      'struct LIST_ENTRY (Flink, Blink), указатель на вложенное поле (+ CONTAINING_RECORD)',
      'Кольцевая структура и отсутствие NULL в пустом списке'
    ]
  },

  {
    id: 'q33',
    group: 'exam',
    module: 'm7',
    num: 33,
    code: '33',
    coveredBy: 'main6',
    slides: '98–99',
    title: 'Механизм прерываний ОС Windows. Аппаратные и программные прерывания. Понятие прерывания, исключения и системного вызова. Таблица векторов прерываний (IDT).',
    diagrams: ['interrupt_hw'],
    theory: `
      <h2>1. Классификация событий (слайд 98)</h2>
      <p>Прерывания приостанавливают нормальный код потока и заставляют ОС выполнить внеплановые действия. По способу возникновения события бывают <em>внешние/внутренние</em> и <em>синхронные/асинхронные</em>. В классификации Windows:</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Тип события</th><th>Характеристика по слайду 98</th><th>Примеры</th></tr></thead>
        <tbody>
          <tr><td><strong>Прерывание</strong></td><td>Внешнее или внутреннее <strong>асинхронное</strong> событие</td><td>IRQ от устройства, таймер (аппаратные); DPC/APC (программные)</td></tr>
          <tr><td><strong>Исключение</strong></td><td>Внешнее или внутреннее <strong>синхронное</strong> событие</td><td>Деление на ноль, page fault (<code>KiTrap00..0F</code>)</td></tr>
          <tr><td><strong>Системный вызов</strong></td><td>Внутреннее <strong>синхронное</strong> событие</td><td><code>int 0x2E</code> / <code>sysenter</code> / <code>syscall</code> → <code>KiSystemService</code></td></tr>
        </tbody>
      </table></div>

      <h2>2. Таблица векторов прерываний (IDT) (слайды 98–99)</h2>
      <p><strong>IDT (Interrupt Dispatch Table)</strong> — единая таблица адресов «ловушек» (Trap Handlers) для всех типов событий:</p>
      <ul>
        <li>Размер таблицы ограничен <strong>256 элементами</strong>.</li>
        <li>Адрес таблицы хранится во внутреннем регистре процессора (инициализируется при загрузке ОС).</li>
        <li>Содержимое (слайд 99): <strong>Exception Handlers</strong> (<code>nt!KiTrap00</code>, <code>KiTrap01</code>, <code>KiTrap02 (via TSS)</code> … <code>KiTrap0F</code>), <strong>Trap Handlers</strong> (<code>KiGetTickCount</code>, <code>KiCallbackReturn</code>, <code>KiSetLowWaitHighThread</code>, <code>KiDebugService</code>, <code>KiSystemService</code>), <strong>Interrupt Handlers</strong> (<code>HalpApcInterrupt</code>, <code>HalpDispatchInterrupt</code>, <code>IdePortInterrupt/NdisMIsr</code>, <code>USBPORT_InterruptService</code>, <code>SerialCIsrSw</code>, <code>ACPIInterruptServiceRoutine</code>, <code>HalpIpiInterrupt</code>, <code>HalpProfileInterrupt</code>).</li>
      </ul>
    `,
    practice: {
      type: 'classify',
      prompt: 'Классифицируйте обработчики из IDT (слайд 99) по группам:',
      groups: ['Exception Handlers', 'Trap Handlers', 'Interrupt Handlers'],
      items: [
        { text: 'nt!KiTrap00 / KiTrap0F', group: 0 },
        { text: 'nt!KiTrap02 (via TSS)', group: 0 },
        { text: 'nt!KiSystemService', group: 1 },
        { text: 'nt!KiDebugService', group: 1 },
        { text: 'nt!HalpDispatchInterrupt', group: 2 },
        { text: 'nt!HalpApcInterrupt', group: 2 }
      ],
      explain: 'Три группы прямо показаны на схеме IDT на слайде 99.'
    },
    quiz: [
      { type: 'mcq', q: 'Чем прерывание отличается от исключения в классификации Windows (слайд 98)?', options: ['Прерывание асинхронно, исключение синхронно', 'Прерывание только внутреннее, исключение только внешнее', 'Исключение не попадает в IDT', 'Прерывание обрабатывается в user mode'], answer: 0, explain: 'Системный вызов — внутреннее синхронное событие.' },
      { type: 'input', q: 'Сколько максимум элементов может содержать таблица IDT?', answer: '256', synonyms: ['256 элементов'], explain: 'Слайд 98.' },
      { type: 'mcq', q: 'К какой группе в IDT относится nt!KiSystemService (слайд 99)?', options: ['Trap Handlers', 'Exception Handlers', 'Interrupt Handlers', 'Look-aside Lists'], answer: 0, explain: 'Системный вызов обслуживается Trap Handler.' },
      { type: 'tf', q: 'Для прерываний, исключений и системных вызовов Windows использует три разные таблицы IDT.', answer: false, explain: 'Слайд 98: «На все типы событий существует единая таблица векторов прерываний — IDT».' },
      { type: 'mcq', q: 'Где хранится адрес таблицы IDT после загрузки ОС?', options: ['Во внутреннем регистре процессора', 'В файле pagefile.sys', 'В заголовке POOL_HEADER', 'В HKCU'], answer: 0, explain: 'Инициализируется при старте ОС.' },
      { type: 'tf', q: 'Системный вызов считается внутренним синхронным событием.', answer: true, explain: 'Слайд 98.' }
    ],
    oral: [
      'Классификация: прерывание (асинхр.), исключение (синхр.), системный вызов (внутр. синхр.)',
      'Аппаратные и программные прерывания',
      'IDT: единая таблица, 256 элементов, адрес в регистре CPU',
      'Три группы обработчиков в IDT (Exception / Trap / Interrupt Handlers)'
    ]
  },

  {
    id: 'q34',
    group: 'exam',
    module: 'm7',
    num: 34,
    code: '34',
    coveredBy: 'main6',
    slides: '100–101, 104',
    title: 'Аппаратные прерывания. Программируемый контроллер прерываний. Механизм вызова прерываний. Обработка аппаратных прерываний. Понятие приоритета прерываний (IRQL). Понятие процедуры обработки прерываний (ISR).',
    diagrams: ['interrupt_hw', 'irql_table'],
    theory: `
      <h2>1. PIC / APIC и механизм вызова (слайд 100)</h2>
      <ol class="steps-list">
        <li><div>Внешние устройства подают сигналы на <strong>PIC (Programmable Interrupt Controller, эквивалент i8259A)</strong>, а в современных ПК — на <strong>APIC (Advanced PIC)</strong>: внешние линии → <code>I/O APIC</code> → <code>Local APIC</code> каждого CPU.</div></li>
        <li><div>Контроллер выставляет запрос <strong>IRQ (Interrupt Request)</strong> и подаёт сигнал CPU по одной линии.</div></li>
        <li><div>CPU прерывает поток, переходит в kernel mode, забирает IRQ, транслирует его в номер (вектор) прерывания, берёт адрес из <strong>IDT</strong> и передаёт управление.</div></li>
        <li><div>ОС программирует трансляцию IRQ → номер в IDT и задаёт приоритеты — <strong>IRQL</strong>.</div></li>
      </ol>

      <h2>2. Понятие IRQL и API (слайд 101)</h2>
      <p><strong>IRQL (Interrupt Request Level)</strong> маскирует запросы более низкого приоритета на время обработки более высокого (на SMP у каждого CPU свой IRQL; хранится как <em>Lazy IRQL</em> в <code>KPCR.Prcb</code>). Уровни: 0 (<code>PASSIVE_LEVEL</code>) — вне обработчиков; x86 — 32 уровня, x64 — 0..15. Функции HAL: <code>KeRaiseIrql()</code>, <code>KeLowerIrql()</code>, <code>KeGetCurrentIrql()</code>, <code>KeRaiseIrqlToDpcLevel()</code>.</p>

      <h2>3. Понятие ISR (слайд 104)</h2>
      <p>В IDT хранятся указатели на код <strong>объектов прерываний (Interrupt Objects)</strong>, созданный из шаблона <code>KiInterruptTemplate</code>. Он вызывает либо <code>KiInterruptDispatch</code> (1 объект), либо <code>KiChainedDispatch</code> (несколько объектов в цепочке). Диспетчер: <em>Raise IRQL → Grab Spinlock → Driver ISR → Drop Spinlock → Lower IRQL</em>. Регистрация драйвером: <code>IoConnectInterrupt</code> / <code>IoDisconnectInterrupt</code>.</p>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте путь аппаратного прерывания от устройства до ISR драйвера:',
      steps: [
        'Периферийное устройство подаёт сигнал на линию контроллера PIC / I/O APIC',
        'Контроллер выставляет IRQ и сигнализирует CPU через Local APIC',
        'CPU транслирует IRQ в вектор IDT и вызывает код Interrupt Object (KiInterruptTemplate)',
        'KiInterruptDispatch (или KiChainedDispatch) поднимает IRQL и берёт спин-блокировку',
        'Выполняется Driver ISR (читает минимум с устройства, подтверждает, запрашивает DPC)',
        'Спин-блокировка отпускается и IRQL понижается обратно'
      ],
      explain: 'Схема слайдов 100 и 104.'
    },
    quiz: [
      { type: 'mcq', q: 'Какой современный контроллер прерываний используется вместо i8259A PIC?', options: ['APIC (I/O APIC + Local APIC)', 'MMU', 'TLB', 'DMA'], answer: 0, explain: 'Слайд 100.' },
      { type: 'input', q: 'Какая функция подключает процедуру ISR драйвера к прерыванию (слайд 104)?', answer: 'IoConnectInterrupt', synonyms: ['ioconnectinterrupt()'], explain: 'Отключение — IoDisconnectInterrupt().' },
      { type: 'mcq', q: 'Где хранится текущий Lazy IRQL процессора?', options: ['В структуре KPCR.Prcb', 'В KTHREAD.ApcState', 'В POOL_HEADER', 'В registry hive'], answer: 0, explain: 'Слайд 101: Processor Control Region / Block (KPCR.Prcb).' },
      { type: 'tf', q: 'В многопроцессорной системе все процессоры обязаны находиться на одном и том же уровне IRQL.', answer: false, explain: 'Слайд 101: «каждый процессор может находиться на своём IRQL».' },
      { type: 'mcq', q: 'Из какого шаблона создаётся код внутри Interrupt Object (слайд 104)?', options: ['KiInterruptTemplate', 'KiFastCallEntry', 'KeServiceDescriptorTable', 'WINMAIN'], answer: 0, explain: 'Этот код вызывает KiInterruptDispatch или KiChainedDispatch.' },
      { type: 'tf', q: 'Функции KeRaiseIrql() и KeLowerIrql() расположены в модуле Hal.dll.', answer: true, explain: 'Слайд 101: «расположенных в HAL».' }
    ],
    oral: [
      'PIC (i8259A) vs APIC (I/O APIC + Local APIC) и IRQ → IDT',
      'IRQL, маскирование, Lazy IRQL в KPCR.Prcb, функции HAL',
      'Interrupt Object (KiInterruptTemplate), KiInterruptDispatch vs KiChainedDispatch',
      'IoConnectInterrupt / IoDisconnectInterrupt и действия внутри Driver ISR'
    ]
  },

  {
    id: 'q35',
    group: 'exam',
    module: 'm7',
    num: 35,
    code: '35',
    coveredBy: 'main6',
    slides: '101–105',
    title: 'Понятие приоритета прерываний (IRQL). Приоритеты прерываний для процессора x86 или x64. Процедура обработки прерываний (ISR). Схема обработки аппаратных прерываний.',
    diagrams: ['irql_table', 'interrupt_hw'],
    theory: `
      <h2>1. Таблицы IRQL для x86 и x64 (слайды 102–103)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>x86 (0..31)</th><th>Имя (x86)</th><th>x64 (0..15)</th><th>Назначение</th></tr></thead>
        <tbody>
          <tr><td>31</td><td><code>HIGH_LEVEL</code></td><td>15 (High)</td><td>Machine check, NMI, остановка ОС (<code>KeBugCheckEx</code>)</td></tr>
          <tr><td>30</td><td><code>POWER_LEVEL</code></td><td>14 (IPI/Power)</td><td>Пропадание питания (фактически не использовался)</td></tr>
          <tr><td>29</td><td><code>IPI_LEVEL</code></td><td>14 (IPI/Power)</td><td>Межпроцессорное прерывание (сброс TLB и др.)</td></tr>
          <tr><td>28</td><td><code>CLOCK_LEVEL</code></td><td>13 (Clock)</td><td>Системное время и учёт квантов потоков</td></tr>
          <tr><td>27</td><td><code>PROFILE_LEVEL</code></td><td>12 (Synch)</td><td>Профилирование ядра / синхронизация</td></tr>
          <tr><td>3–26</td><td><code>DEVICE_LEVEL</code></td><td>3–11 (Device)</td><td>DIRQLx устройств (на x86: 27−IRQ или round-robin; x64: IRQ/16)</td></tr>
          <tr><td>2</td><td><code>DISPATCH_LEVEL / DPC_LEVEL</code></td><td>2</td><td>Планировщик потоков (диспетчер) и DPC</td></tr>
          <tr><td>1</td><td><code>APC_LEVEL</code></td><td>1</td><td>APC и обработчик пробоя страницы (page fault)</td></tr>
          <tr><td>0</td><td><code>PASSIVE_LEVEL / LOW_LEVEL</code></td><td>0</td><td>Обычное выполнение потоков (системный вызов IRQL не меняет)</td></tr>
        </tbody>
      </table></div>
      <div class="callout callout-note"><div class="callout-title">📌 Замечание по слайдам 101 и 103</div>Текст слайда 101 говорит «для x64 — 15 приоритетов», а таблица слайда 103 показывает уровни <code>0..15</code> (т. е. 16 значений вместе с нулевым).</div>

      <h2>2. Особенности ISR и запреты (слайд 105)</h2>
      <p>На уровнях аппаратных прерываний (3+) и на <strong><code>DISPATCH_LEVEL (2)</code></strong> <strong>нельзя</strong>: 1) ждать объекты с переключением потока (планировщик сам на уровне 2 — возникнет блокировка!); 2) обращаться к <strong>подкачиваемой (paged) памяти</strong> (только <em>non-paged memory</em>!). Нарушение → сбой <strong><code>IRQL_NOT_LESS_OR_EQUAL</code></strong>. Инструмент поиска ошибок в WDK — <strong>Driver Verifier</strong>.</p>
      <p>Схема ISR (слайд 104): <code>Driver ISR</code> читает минимум данных с устройства → подтверждает прерывание контроллеру → запрашивает <strong>DPC</strong> для основной работы.</p>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте уровень IRQL (x86) с его назначением (слайд 102):',
      pairs: [
        { left: '31 — HIGH_LEVEL', right: 'Machine check, NMI, KeBugCheckEx' },
        { left: '29 — IPI_LEVEL', right: 'Межпроцессорный запрос (например, обновить TLB)' },
        { left: '28 — CLOCK_LEVEL', right: 'Обновление системного времени и учёт квантов' },
        { left: '2 — DISPATCH_LEVEL', right: 'Планировщик потоков и DPC (paged memory запрещена)' },
        { left: '1 — APC_LEVEL', right: 'APC и обработчик page fault' }
      ],
      explain: 'Все строки взяты напрямую из таблицы слайда 102.'
    },
    quiz: [
      { type: 'mcq', q: 'На каком уровне IRQL работает планировщик потоков (диспетчер)?', options: ['DISPATCH_LEVEL (2)', 'APC_LEVEL (1)', 'PASSIVE_LEVEL (0)', 'CLOCK_LEVEL (28)'], answer: 0, explain: 'Слайд 102.' },
      { type: 'mcq', q: 'Какой номер имеет HIGH_LEVEL на процессорах x64 (слайд 103)?', options: ['15', '31', '12', '2'], answer: 0, explain: 'x86 — 31, x64 — 15.' },
      { type: 'tf', q: 'На уровне PASSIVE_LEVEL (0) системный вызов автоматически повышает IRQL до DISPATCH_LEVEL.', answer: false, explain: 'Слайд 102: «Если поток выполняет системный вызов… IRQL не изменяется».' },
      { type: 'input', q: 'Какой сбой (BSOD) возникает при обращении к paged memory на уровне DISPATCH_LEVEL?', answer: 'IRQL_NOT_LESS_OR_EQUAL', synonyms: ['irql not less or equal'], explain: 'Слайд 105.' },
      { type: 'mcq', q: 'Какой уровень x86 используется, чтобы попросить другой CPU обновить кэш TLB?', options: ['IPI_LEVEL (29)', 'PROFILE_LEVEL (27)', 'POWER_LEVEL (30)', 'APC_LEVEL (1)'], answer: 0, explain: 'Inter-Processor Interrupt (слайд 102).' },
      { type: 'tf', q: 'Внутри ISR драйвера нужно использовать исключительно резидентную (non-paged) память.', answer: true, explain: 'Иначе пробой страницы потребует ожидания диска на уровне ≥ DISPATCH_LEVEL.' }
    ],
    oral: [
      'Отличие IRQL от приоритета потока',
      'Полная таблица уровней x86 (0..31) и x64 (0..15)',
      'Ограничения на DISPATCH_LEVEL и выше (нет wait, только non-paged)',
      'IRQL_NOT_LESS_OR_EQUAL и Driver Verifier',
      'Схема обработки аппаратного прерывания (Interrupt Object → KiInterruptDispatch → Driver ISR → DPC)'
    ]
  },

  {
    id: 'q36',
    group: 'exam',
    module: 'm7',
    num: 36,
    code: '36',
    coveredBy: 'main6',
    slides: '106–110',
    title: 'Программные прерывания. Понятие отложенной процедуры (DPC). Назначение отложенных процедур. Механизм обслуживания отложенных процедур. Операции с отложенными процедурами.',
    diagrams: ['isr_dpc_apc'],
    theory: `
      <h2>1. Назначение и свойства DPC (слайды 106–107)</h2>
      <p><strong>Отложенная процедура (Deferred Procedure Call, DPC)</strong> уменьшает задержку (latency) системы: ISR делает абсолютный минимум на высоком IRQL и ставит DPC на <strong><code>DISPATCH_LEVEL / DPC_LEVEL (IRQL = 2)</code></strong>. (И диспетчер потоков, и DPC разделяют уровень 2.)</p>
      <ul>
        <li>Выполняется на том же процессоре, что и ISR, либо на <em>заданном процессоре</em>.</li>
        <li>Работает в контексте <strong>произвольного потока</strong> (нельзя прямо трогать память user mode!).</li>
        <li>Подключает отдельный стек: <strong><code>KPCR.PrcbData.DpcStack</code></strong>.</li>
        <li>Очередь хранится в <strong><code>KPCR.PrcbData.DpcListHead</code></strong> (элемент — структура <strong><code>KDPC</code></strong> с адресом callback).</li>
      </ul>

      <h2>2. Приоритеты DPC и правила прерываний (слайды 107, 109)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Приоритет</th><th>Куда в очередь</th><th>На том же CPU, что ISR</th><th>На другом CPU</th></tr></thead>
        <tbody>
          <tr><td><strong>Low</strong></td><td>В конец</td><td>Длина &gt; макс. <em>или</em> частота запросов &lt; порога</td><td>Длина &gt; макс. <em>или</em> система свободна</td></tr>
          <tr><td><strong>Medium</strong></td><td>В конец</td><td><strong>Всегда</strong></td><td>Длина &gt; макс. <em>или</em> система свободна</td></tr>
          <tr><td><strong>High</strong></td><td><strong>В начало</strong></td><td><strong>Всегда</strong></td><td><strong>Всегда</strong></td></tr>
        </tbody>
      </table></div>

      <h2>3. Функции управления DPC (слайд 110)</h2>
      <p><code>KeInitializeDpc()</code>, <code>KeInsertQueueDpc()</code>, <code>KeRemoveQueueDpc()</code>, <code>KeSetTargetProcessorDpc()</code>, <code>KeSetImportanceDpc()</code>, <code>KeFlushQueuedDpcs()</code>.</p>
      <div class="callout callout-note"><div class="callout-title">📌 Пометка по слайду 107</div>На слайде 107 встречается опечатка <code>DIPATCH_LEVEL</code> вместо <code>DISPATCH_LEVEL</code>.</div>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте элемент или функцию DPC со слайдов 109–110 с назначением:',
      pairs: [
        { left: 'KDPC', right: 'Структура ядра с адресом callback-процедуры DPC' },
        { left: 'KPCR.PrcbData.DpcListHead', right: 'Голова очереди отложенных процедур процессора' },
        { left: 'KPCR.PrcbData.DpcStack', right: 'Отдельный стек для выполнения DPC' },
        { left: 'KeSetTargetProcessorDpc()', right: 'Задаёт целевой процессор выполнения DPC' },
        { left: 'KeSetImportanceDpc()', right: 'Задаёт важность (Low / Medium / High)' }
      ],
      explain: 'Слайд 110.'
    },
    quiz: [
      { type: 'mcq', q: 'На каком уровне IRQL выполняется DPC-процедура?', options: ['DISPATCH_LEVEL / DPC_LEVEL (2)', 'APC_LEVEL (1)', 'PASSIVE_LEVEL (0)', 'DEVICE_LEVEL (3–26)'], answer: 0, explain: 'Слайд 107.' },
      { type: 'mcq', q: 'Какой приоритет DPC ставит задачу в НАЧАЛО очереди и вызывает прерывание ВСЕГДА?', options: ['High', 'Medium', 'Low', 'Idle'], answer: 0, explain: 'Low и Medium идут в конец очереди (слайды 107 и 109).' },
      { type: 'tf', q: 'DPC может спокойно ждать объект ядра и обращаться к страничной (paged) памяти.', answer: false, explain: 'DPC работает на IRQL = 2 (DISPATCH_LEVEL), где ожидания и paged memory запрещены!' },
      { type: 'input', q: 'Как называется структура ядра, представляющая отложенную процедуру DPC (4 буквы)?', answer: 'KDPC', synonyms: ['struct kdpc'], explain: 'Слайд 110.' },
      { type: 'mcq', q: 'Какая функция дожидается выполнения всех уже поставленных в очередь DPC?', options: ['KeFlushQueuedDpcs()', 'KeRemoveQueueDpc()', 'KeInitializeDpc()', 'QueueUserApc()'], answer: 0, explain: 'Слайд 110.' },
      { type: 'tf', q: 'При приоритете Medium на ДРУГОМ процессоре DPC запрашивает прерывание всегда.', answer: false, explain: 'На том же — всегда, на другом — только если длина очереди > макс. или система свободна (слайд 109).' }
    ],
    oral: [
      'Проблема задержки (latency) и назначение DPC',
      'IRQL=2, произвольный поток, DpcStack, KDPC, DpcListHead',
      'Таблица приоритетов Low / Medium / High (на том же и другом CPU)',
      '6 функций: Initialize, InsertQueue, RemoveQueue, SetTargetProcessor, SetImportance, FlushQueuedDpcs'
    ]
  },

  {
    id: 'q37',
    group: 'exam',
    module: 'm7',
    num: 37,
    code: '37',
    coveredBy: 'main6',
    slides: '111–113',
    title: 'Понятие асинхронной процедуры (APC). Назначение асинхронных процедур. Типы асинхронных процедур. Операции с асинхронными процедурами.',
    diagrams: ['isr_dpc_apc'],
    theory: `
      <h2>1. Понятие и назначение APC (слайд 111)</h2>
      <p><strong>Асинхронная процедура (Asynchronous Procedure Call, APC)</strong> применяется для отложенных действий, которым нужен доступ к конкретному потоку. В отличие от DPC:</p>
      <ul>
        <li>Выполняется на уровне <strong><code>APC_LEVEL (1)</code></strong> или <strong><code>PASSIVE_LEVEL (0)</code></strong>.</li>
        <li>Работает в контексте <strong>заданного потока</strong> (в виртуальном адресном пространстве его процесса).</li>
        <li><strong>Не подвержена ограничениям DPC</strong>: может захватывать объекты ядра, ждать, обращаться к отсутствующим (paged) страницам и делать системные вызовы.</li>
      </ul>
      <p><strong>Типы APC:</strong> 1) <em>Kernel Mode APC</em> (Special и Normal); 2) <em>User Mode APC</em>.</p>

      <h2>2. Структура KAPC и очереди (слайд 112)</h2>
      <p>Структура ядра <code>KAPC</code> хранит указатели на 3 подпрограммы:</p>
      <ul>
        <li><code>RundownRoutine</code> — вызывается, если <code>KAPC</code> удаляется из-за удаления потока.</li>
        <li><code>KernelRoutine</code> — выполняется на уровне <code>APC_LEVEL</code>.</li>
        <li><code>NormalRoutine</code> — выполняется на уровне <code>PASSIVE_LEVEL</code>.</li>
      </ul>
      <p>У каждого потока 2 очереди в массиве <strong><code>KTHREAD.ApcState.ApcListHead[]</code></strong>: для ядра (<code>K</code>) и пользовательского режима (<code>U</code>). Чтобы поток проснулся из ожидания для APC, он должен ждать в <strong>alertable-режиме</strong> (<code>WaitForSingleObjectEx(..., true)</code>, <code>SleepEx(..., true)</code>). При переключении CPU на поток APC в очереди имеет приоритет над остальным кодом потока.</p>

      <h2>3. Операции с APC (слайд 113)</h2>
      <ul>
        <li>Ядро: <code>KeInitializeApc()</code>, <code>KeInsertQueueApc()</code>, <code>KeRemoveQueueApc()</code>, <code>KeFlushQueueApc()</code>, <code>KeAreApcsDisabled()</code>, <code>KeEnterGuardedRegion()</code> / <code>KeLeaveGuardedRegion()</code>, <code>KeEnterCriticalRegion()</code> / <code>KeLeaveCriticalRegion()</code>.</li>
        <li>User mode: <strong><code>QueueUserApc()</code></strong>.</li>
      </ul>
      <div class="callout callout-note"><div class="callout-title">📌 Пометка по рисунку слайда 113</div>На схеме слайда 113 функции внутри блоков подписаны <code>KernelDpcRoutine()</code> / <code>UserDpcRoutine()</code> — это опечатка на иллюстрации, речь идёт об APC-процедурах.</div>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте подпрограмму или функцию APC с её назначением (слайды 112–113):',
      pairs: [
        { left: 'RundownRoutine', right: 'Выполняется при удалении KAPC из-за удаления потока' },
        { left: 'KernelRoutine', right: 'Работает на уровне APC_LEVEL (1)' },
        { left: 'NormalRoutine', right: 'Работает на уровне PASSIVE_LEVEL (0)' },
        { left: 'KTHREAD.ApcState.ApcListHead[]', right: 'Две очереди APC потока (Kernel и User)' },
        { left: 'QueueUserApc()', right: 'Постановка User Mode APC из пользовательского режима' }
      ],
      explain: 'Слайды 112–113.'
    },
    quiz: [
      { type: 'mcq', q: 'Сколько очередей APC хранит массив KTHREAD.ApcState.ApcListHead[] у каждого потока?', options: ['2 (ядро и пользовательский режим)', '1 (общая на весь CPU)', '3 (Low, Medium, High)', '32 (как look-aside)'], answer: 0, explain: 'Слайд 112.' },
      { type: 'input', q: 'Как называется структура ядра, представляющая асинхронную процедуру APC?', answer: 'KAPC', synonyms: ['struct kapc'], explain: 'Содержит RundownRoutine, KernelRoutine и NormalRoutine.' },
      { type: 'tf', q: 'В отличие от DPC, APC может обращаться к подкачиваемым (paged) страницам памяти.', answer: true, explain: 'APC выполняется на IRQL 0 или 1 (слайд 111).' },
      { type: 'mcq', q: 'Какое условие нужно, чтобы спящий на объекте ядра поток проснулся для обработки User APC?', options: ['Alertable-ожидание (WaitForSingleObjectEx / SleepEx с true)', 'Поднять IRQL до HIGH_LEVEL', 'Вызвать SuspendThread', 'Использовать __cdecl'], answer: 0, explain: 'Слайд 112.' },
      { type: 'mcq', q: 'Какие три функции образуют «критические» и «защищённые» регионы отключения APC (слайд 113)?', options: ['KeEnterCriticalRegion / KeEnterGuardedRegion (и Leave)', 'EnterCriticalSection / LeaveCriticalSection', 'BeginPaint / EndPaint', 'IoCallDriver / IoCompleteRequest'], answer: 0, explain: 'Слайд 113.' },
      { type: 'tf', q: 'Обычный вызов WaitForSingleObject() разбудит поток при постановке APC в его очередь.', answer: false, explain: 'Обычное ожидание не является alertable — нужен *Ex(..., true).' }
    ],
    oral: [
      'Отличие APC от DPC (IRQL 0/1, контекст нужного потока, paged memory и ожидания разрешены)',
      'Типы APC (Special Kernel, Normal Kernel, User Mode)',
      'KAPC (3 callback-а) и KTHREAD.ApcState.ApcListHead[] (2 очереди)',
      'Alertable-ожидание и приоритет APC над кодом потока',
      '9 функций ядра (слайд 113) + QueueUserApc()'
    ]
  },

  {
    id: 'q38',
    group: 'exam',
    module: 'm7',
    num: 38,
    code: '38',
    coveredBy: 'main6',
    slides: '114–116',
    title: 'Понятие асинхронной процедуры (APC). Асинхронные процедуры режима ядра: специальная и нормальная APC-процедуры. Асинхронные процедуры пользовательского режима.',
    diagrams: ['isr_dpc_apc'],
    theory: `
      <h2>Сравнение трёх видов APC (слайды 114–115)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Параметр</th><th>Special Kernel Mode APC</th><th>Normal Kernel Mode APC</th><th>User Mode APC</th></tr></thead>
        <tbody>
          <tr><td><code>NormalRoutine</code></td><td><strong><code>NULL</code></strong></td><td><code>PASSIVE_LEVEL (0)</code></td><td><code>PASSIVE_LEVEL (0)</code> (в user mode)</td></tr>
          <tr><td><code>KernelRoutine</code></td><td><code>APC_LEVEL (1)</code></td><td><em>вызывается перед Normal</em></td><td>Дополнительно перед <code>NormalRoutine</code> на <code>APC_LEVEL</code></td></tr>
          <tr><td>Условие вызова</td><td><code>IRQL == PASSIVE_LEVEL</code>, вне <em>guarded region</em> (см. примечание ниже)</td><td><code>IRQL == PASSIVE_LEVEL</code>, вне <em>guarded</em> и <em>critical region</em>, нет Special APC</td><td>Только при <strong>alertable-ожидании</strong> (<code>WaitFor…Ex/SleepEx(…, true)</code>)</td></tr>
          <tr><td>Ограничения</td><td>Не может захватить блокировку, работающую на <code>PASSIVE_LEVEL</code></td><td>Разрешены <strong>все системные вызовы</strong></td><td>Создаётся через <code>QueueUserApc()</code></td></tr>
          <tr><td>Применение</td><td>Завершение процесса, передача результатов I/O в адресное пространство потока</td><td>Завершение обработки запроса драйвера — <strong>IRP</strong></td><td>Выполнение <strong>I/O Completion Routine</strong> асинхронного ввода-вывода</td></tr>
        </tbody>
      </table></div>
      <div class="callout callout-trap"><div class="callout-title">⚠️ Важная пометка по слайду 114</div>На слайде 114 напечатано <code>KTHREAD.SpecialApcDisable != 0</code> и <code>KTHREAD.KernelApcDisable != 0</code>. <strong>Осторожно:</strong> в реальном ядре Windows эти поля — счётчики <em>запретов</em>, поэтому значение <code>0</code> означает, что APC <strong>разрешены</strong>, а ненулевое (отрицательное) — запрещены (guarded/critical region). На экзамене можно аккуратно упомянуть эту инверсию!</div>

      <h2>Сетевой сценарий (слайд 116)</h2>
      <p>1) Сетевой адаптер по DMA кладёт кадр и даёт прерывание → 2) CPU начинает обработку → 3) По IDT вызывается Interrupt Object / ISR → 4) <strong>ISR (IRQL &gt; 2)</strong> переключает DMA-буфер, подтверждает APIC, ставит DPC → 5) <strong>DPC (IRQL = 2)</strong> копирует из DMA в память ядра → 6) DPC ставит <strong>Normal Kernel APC</strong> конкретному потоку → 7) <strong>APC (IRQL = 0)</strong> копирует данные в память процесса.</p>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите свойства по трём типам APC (слайды 114–115):',
      groups: ['Special Kernel APC', 'Normal Kernel APC', 'User Mode APC'],
      items: [
        { text: 'NormalRoutine == NULL', group: 0 },
        { text: 'Ставится впереди Normal APC; не берёт блокировку PASSIVE_LEVEL', group: 0 },
        { text: 'Разрешены все системные вызовы; завершает IRP', group: 1 },
        { text: 'Блокируется и critical, и guarded region', group: 1 },
        { text: 'Создаётся через QueueUserApc()', group: 2 },
        { text: 'Запускает I/O Completion Routine только в alertable wait', group: 2 }
      ],
      explain: 'Точная классификация со слайдов 114–115.'
    },
    quiz: [
      { type: 'mcq', q: 'Какой тип APC используется ОС для завершения обработки IRP-запроса драйвера?', options: ['Normal Kernel Mode APC', 'Special Kernel Mode APC', 'User Mode APC', 'DPC'], answer: 0, explain: 'Слайд 114: Normal APC завершает обработку IRP.' },
      { type: 'mcq', q: 'Какой тип APC имеет NormalRoutine == NULL?', options: ['Special Kernel Mode APC', 'Normal Kernel Mode APC', 'User Mode APC', 'Все типы'], answer: 0, explain: 'У Special APC выполняется только KernelRoutine на APC_LEVEL.' },
      { type: 'tf', q: 'Normal Kernel Mode APC разрешено выполнять все системные вызовы.', answer: true, explain: 'Слайд 114.' },
      { type: 'input', q: 'Какой функцией создаётся User Mode APC (слайд 115)?', answer: 'QueueUserApc', synonyms: ['queueuserapc()'], explain: 'Используется и для TimerAPCProc, и для пользовательских APC.' },
      { type: 'tf', q: 'Special Kernel Mode APC имеет право захватывать блокировку, работающую на PASSIVE_LEVEL.', answer: false, explain: 'Слайд 114 прямо запрещает это (она выполняется на APC_LEVEL).' },
      { type: 'mcq', q: 'На каком шаге сетевого сценария (слайд 116) данные копируются из системной памяти в память процесса?', options: ['Шаг 7 — Normal Kernel APC (IRQL = 0)', 'Шаг 4 — ISR (IRQL > 2)', 'Шаг 5 — DPC (IRQL = 2)', 'Шаг 1 — DMA'], answer: 0, explain: 'Только APC работает в контексте нужного потока.' }
    ],
    oral: [
      'Special Kernel Mode APC (KernelRoutine, NormalRoutine == NULL, guarded region, применение)',
      'Normal Kernel Mode APC (PASSIVE_LEVEL, critical+guarded, все syscall, завершение IRP)',
      'User Mode APC (QueueUserApc, alertable wait, I/O Completion Routine, доп. KernelRoutine)',
      'Аккуратная оговорка о знаке != 0 / == 0 на слайде 114',
      '7 шагов сетевого сценария (слайд 116)'
    ]
  },

  {
    id: 'q39',
    group: 'exam',
    module: 'm7',
    num: 39,
    code: '39',
    slides: '117–118',
    title: 'Понятие элемента работы (Work Item). Назначение элементов работы. Операции с элементами работы. Очереди элементов работы. Обслуживание элементов работы.',
    diagrams: ['isr_dpc_apc'],
    theory: `
      <h2>1. Назначение и операции с Work Item (слайд 117)</h2>
      <p><strong>Элемент работы (Work Item, <code>IO_WORKITEM</code>)</strong> — механизм отложенных асинхронных действий в контексте <em>системного рабочего потока</em> на уровне <strong><code>PASSIVE_LEVEL (0)</code></strong> (удобнее, чем создавать собственный поток через <code>PsCreateSystemThread()</code>, так как это затратно).</p>
      <ul>
        <li>Выделение/освобождение: <code>IoAllocateWorkItem()</code> / <code>IoFreeWorkItem()</code>.</li>
        <li>Если драйвер сам выделяет место под <code>IO_WORKITEM</code>: память <strong>должна быть non-paged</strong>! Инициализация — <code>IoInitializeWorkItem()</code> / <code>IoUninitializeWorkItem()</code>, размер — <code>IoSizeofWorkItem()</code>.</li>
        <li>Постановка в очередь: <code>IoQueueWorkItem()</code> или <code>IoQueueWorkItemEx()</code>. <strong>Один и тот же элемент нельзя ставить в очередь дважды!</strong></li>
        <li>Callback программиста: <code>void WorkItemEx(void* IoObject, void* Context, IO_WORKITEM* WorkItem)</code> — во время её работы элемент уже <em>изъят</em> из очереди, поэтому его можно снова поставить в очередь.</li>
      </ul>

      <h2>2. Три системные очереди элементов работы (слайд 118)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Очередь (ExWorkerQueue)</th><th>Потоки</th><th>Приоритет</th><th>Стек / назначение</th></tr></thead>
        <tbody>
          <tr><td><code>DelayedWorkQueue</code></td><td>7–16 обычных потоков</td><td>12</td><td>Страничный стек (фоновые задачи)</td></tr>
          <tr><td><code>CriticalWorkQueue</code></td><td>5–16 real-time потоков</td><td>13</td><td>Резидентный стек (срочные задачи)</td></tr>
          <tr><td><code>HyperCriticalWorkQueue</code></td><td>1 real-time поток</td><td>15</td><td>Удаление завершённых потоков</td></tr>
        </tbody>
      </table></div>
      <p>Рабочие потоки <code>ExpWorkerThread</code> вынимают элемент (<code>KeRemoveQueue()</code>) и запускают <code>IoProcessWorkItem()</code> (<code>Reference(DeviceObject) → DriverWorkItemRoutine() → Dereference(DeviceObject)</code>).</p>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте очередь или функцию Work Item с описанием (слайды 117–118):',
      pairs: [
        { left: 'DelayedWorkQueue', right: '7–16 обычных потоков, приоритет 12, страничный стек' },
        { left: 'CriticalWorkQueue', right: '5–16 real-time потоков, приоритет 13, резидентный стек' },
        { left: 'HyperCriticalWorkQueue', right: '1 real-time поток, приоритет 15 (удаление завершённых потоков)' },
        { left: 'IoAllocateWorkItem()', right: 'Выделяет структуру IO_WORKITEM средствами I/O Manager' },
        { left: 'PsCreateSystemThread()', right: 'Более затратная альтернатива созданию Work Item' }
      ],
      explain: 'Все числа и функции указаны на слайдах 117 и 118.'
    },
    quiz: [
      { type: 'mcq', q: 'На каком уровне IRQL выполняется callback-процедура элемента работы (Work Item)?', options: ['PASSIVE_LEVEL (0)', 'APC_LEVEL (1)', 'DISPATCH_LEVEL (2)', 'CLOCK_LEVEL (28)'], answer: 0, explain: 'Слайд 117: выполняется системным потоком на PASSIVE_LEVEL.' },
      { type: 'mcq', q: 'Какая очередь используется для удаления завершённых потоков?', options: ['HyperCriticalWorkQueue', 'DelayedWorkQueue', 'CriticalWorkQueue', 'DpcListHead'], answer: 0, explain: '1 real-time поток с приоритетом 15 (слайд 118).' },
      { type: 'tf', q: 'Один и тот же IO_WORKITEM можно одновременно поставить в очередь дважды для параллельного запуска.', answer: false, explain: 'Слайд 117: «Один и тот же элемент нельзя ставить в очередь дважды».' },
      { type: 'input', q: 'В какой памяти (paged / non-paged) должен размещаться IO_WORKITEM при ручном выделении драйвером?', answer: 'non-paged', synonyms: ['неподкачиваемой', 'резидентной', 'nonpaged'], explain: 'Слайд 117: «память должна быть не подкачиваемой (non-paged)».' },
      { type: 'tf', q: 'Когда начинает работать процедура WorkItemEx, элемент уже изъят из очереди, и его можно поставить заново.', answer: true, explain: 'Слайд 117.' },
      { type: 'mcq', q: 'Какой тип стека имеют потоки очереди CriticalWorkQueue?', options: ['Резидентный стек', 'Страничный стек', 'Пользовательский стек', 'DpcStack'], answer: 0, explain: 'DelayedWorkQueue — страничный, CriticalWorkQueue — резидентный (слайд 118).' }
    ],
    oral: [
      'Назначение Work Item (PASSIVE_LEVEL, системный поток, выгоднее PsCreateSystemThread)',
      'IO_WORKITEM: Allocate/Free vs ручное non-paged Initialize/Uninitialize/Sizeof',
      'IoQueueWorkItem/Ex (нельзя дважды!), WorkItemEx',
      '3 очереди: Delayed (12), Critical (13), HyperCritical (15) и схема ExpWorkerThread'
    ]
  },

  {
    id: 'q40',
    group: 'exam',
    module: 'm8',
    num: 40,
    code: '40',
    slides: '119–120',
    title: 'Управление памятью в ОС Windows. Менеджер памяти. Виртуальная память процесса. Управление памятью в пользовательском режиме. Страничная виртуальная память. Куча (свалка, heap). Проецирование файлов в память.',
    diagrams: ['mem_32bit', 'va_translation'],
    theory: `
      <h2>1. Менеджер памяти и виртуальная память процесса (слайд 119)</h2>
      <p><strong>Memory Manager</strong> выполняет 2 задачи: 1) отображение виртуальных адресов в физические (при аппаратной поддержке <strong>MMU</strong> в CPU); 2) страничная организация памяти с отображением страниц на диск.</p>
      <ul>
        <li>Виртуальная память процесса: от <strong>2 ГБ до 2 ТБ</strong> (в зависимости от разрядности/версии).</li>
        <li><strong>Гранулярность user mode: 64 КБ</strong> (информация через <code>GetSystemInfo()</code>).</li>
        <li><strong>Рабочий набор (Working Set)</strong> — резидентная часть виртуальной памяти процесса в RAM. Диапазон настраивается <code>SetProcessWorkingSetSize()</code> (стандартно: мин. <strong>50 страниц × 4 КБ = 200 КБ</strong>, макс. <strong>345 страниц × 4 КБ = 1380 КБ</strong>).</li>
        <li>Ключ конфигурации в реестре: <code>HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management</code>.</li>
      </ul>

      <h2>2. Три способа управления памятью в user mode (слайд 120)</h2>
      <ul>
        <li><strong>Страничная виртуальная память</strong> (гранулярность 64 КБ): <code>VirtualAlloc</code> / <code>Ex</code> / <code>ExNuma</code>, <code>VirtualFree</code> / <code>Ex</code>, защита <code>VirtualProtect</code> / <code>Ex</code>, фиксация в RAM <code>VirtualLock</code> / <code>Unlock</code>, информация <code>VirtualQuery</code> / <code>Ex</code>.</li>
        <li><strong>Куча (Heap)</strong> (гранулярность <strong>8 байт на x86</strong>, <strong>16 байт на x64</strong>): <code>HeapCreate</code> / <code>Destroy</code>, <code>HeapAlloc</code> / <code>ReAlloc</code> / <code>Size</code> / <code>Free</code>, проверка/обход/настройка <code>HeapValidate</code> / <code>Walk</code> / <code>QueryInformation</code> / <code>SetInformation</code>. Стандартная куча процесса — <code>GetProcessHeap()</code> (ориентир слайда — <strong>1 МБ</strong>), все кучи — <code>GetProcessHeaps()</code>.</li>
        <li><strong>Проецирование файлов в память (File Mapping)</strong>: объект ядра, описывающий отображение фрагмента файла в виртуальный диапазон, называется разделом — <strong>Section Object</strong>.</li>
      </ul>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите API и числа между страничной памятью и кучей (user mode):',
      groups: ['Страничная память (Virtual*)', 'Куча (Heap*)'],
      items: [
        { text: 'Гранулярность 64 КБ', group: 0 },
        { text: 'VirtualProtect() / VirtualLock()', group: 0 },
        { text: 'VirtualQueryEx()', group: 0 },
        { text: 'Гранулярность 8 байт (x86) / 16 байт (x64)', group: 1 },
        { text: 'HeapCreate() / HeapReAlloc() / HeapWalk()', group: 1 },
        { text: 'GetProcessHeap() (стандартно 1 МБ)', group: 1 }
      ],
      explain: 'Слайд 120.'
    },
    quiz: [
      { type: 'mcq', q: 'Какая гранулярность выделения страничной памяти в user mode указана на слайде 119?', options: ['64 КБ', '4 КБ', '8 байт', '1 МБ'], answer: 0, explain: 'Получить гранулярность можно функцией GetSystemInfo().' },
      { type: 'mcq', q: 'Какой стандартный минимальный рабочий набор (Working Set) приведён на слайде 119?', options: ['50 страниц по 4 КБ (200 КБ)', '345 страниц (1380 КБ)', '10 страниц (40 КБ)', '1024 страницы (4 МБ)'], answer: 0, explain: 'Максимальный — 345 страниц по 4 КБ (1380 КБ).' },
      { type: 'input', q: 'Как называется аппаратное устройство в процессоре, транслирующее виртуальные адреса в физические?', answer: 'MMU', synonyms: ['memory management unit'], explain: 'Слайд 119.' },
      { type: 'mcq', q: 'Какая гранулярность выделения блоков в куче (Heap) на x86 и x64?', options: ['8 байт (x86) и 16 байт (x64)', '64 КБ (обе)', '4 КБ (обе)', '256 байт (x86) и 512 байт (x64)'], answer: 0, explain: 'Слайд 120.' },
      { type: 'tf', q: 'Функция VirtualLock() фиксирует страницы памяти процесса в физической памяти (RAM).', answer: true, explain: 'Снятие фиксации — VirtualUnlock().' },
      { type: 'input', q: 'Как называется объект ядра, описывающий проецирование файла в виртуальную память (слайд 120)?', answer: 'Section Object', synonyms: ['раздел', 'section'], explain: 'Слайд 120: «называется разделом (Section Object)».' }
    ],
    oral: [
      '2 задачи Memory Manager и аппаратный блок MMU',
      'Гранулярность 64 КБ (GetSystemInfo), Working Set (50 / 345 стр., SetProcessWorkingSetSize), ветка реестра',
      'VirtualAlloc/Protect/Lock/Query',
      'HeapCreate/Alloc/ReAlloc/Walk/SetInformation, GetProcessHeap(s), гранулярность 8/16 байт',
      'File Mapping и Section Object'
    ]
  }
);