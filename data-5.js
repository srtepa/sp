/* ==========================================================================
   Экзаменационные вопросы 41–50 (модули m8 и m9)
   Источник: слайды К. А. Суркова и В. А. Савёнка (185 слайдов).
   ========================================================================== */
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
  {
    id: 'q41',
    group: 'exam',
    module: 'm8',
    num: 41,
    code: '41',
    slides: '121',
    title: 'Управление памятью в пользовательском режиме ОС Windows. Оптимизация работы кучи с помощью списков предыстории (Look-aside Lists) и низко-фрагментированной кучи (Low Fragmentation Heap).',
    diagrams: ['pool_layout'],
    theory: `
      <h2>1. Списки предыстории кучи — Look-aside Lists (слайд 121)</h2>
      <p>Применяются менеджером кучи для быстрого выделения/освобождения элементов <strong>фиксированного размера</strong> (в ядре могут использоваться и драйверами):</p>
      <ul>
        <li>Представлены в виде <strong>128 связных списков</strong> свободных блоков.</li>
        <li>Диапазон размеров блоков в списках: от <strong>8 байт до 1 КБ (x86)</strong> и от <strong>16 байт до 2 КБ (x64)</strong>.</li>
        <li>При освобождении блок помещается в соответствующий список; при повторном запросе такого же размера извлекается по принципу <strong>LIFO</strong>.</li>
        <li>Для неблокирующей организации используются атомарные функции <strong><code>InterlockedPushEntrySList()</code></strong> и <strong><code>InterlockedPopEntrySList()</code></strong>.</li>
        <li><strong>Раз в секунду</strong> ОС уменьшает глубину списков функцией <code>KiAdjustLookasideDepth()</code> (указана на слайде 121).</li>
      </ul>

      <h2>2. Низко-фрагментированная куча — Low Fragmentation Heap (LFH)</h2>
      <ul>
        <li>Включается вызовом <strong><code>HeapSetInformation()</code></strong>.</li>
        <li><strong>Уменьшает фрагментацию</strong> памяти за счёт хранения элементов одного размера вместе.</li>
        <li><strong>Улучшает масштабируемость</strong> на многопроцессорных системах: число внутренних структур данных равно <strong>количество процессоров × 2</strong>.</li>
      </ul>
      <div class="callout callout-mnemonic"><div class="callout-title">💡 Сравнение Look-aside vs LFH</div>Look-aside — кэш недавно освобождённых блоков фиксированного размера (LIFO). LFH — политика размещения самой кучи по классам размеров и числу CPU (×2) для борьбы с фрагментацией и конкуренцией.</div>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите характеристики между Look-aside Lists (куча) и Low Fragmentation Heap:',
      groups: ['Look-aside Lists (куча)', 'Low Fragmentation Heap (LFH)'],
      items: [
        { text: '128 связных списков (8 Б..1 КБ x86, 16 Б..2 КБ x64)', group: 0 },
        { text: 'LIFO через InterlockedPush/PopEntrySList()', group: 0 },
        { text: 'Глубина уменьшается раз в секунду (KiAdjustLookasideDepth)', group: 0 },
        { text: 'Включается через HeapSetInformation()', group: 1 },
        { text: 'Внутренних структур = число CPU × 2', group: 1 },
        { text: 'Хранит элементы одного размера вместе против фрагментации', group: 1 }
      ],
      explain: 'Слайд 121.'
    },
    quiz: [
      { type: 'mcq', q: 'Сколько связных списков образуют Look-aside Lists менеджера кучи по слайду 121?', options: ['128', '32', '512', '16'], answer: 0, explain: '128 — для пользовательской кучи (32 — на процессор в KPRCB для пулов ядра).' },
      { type: 'mcq', q: 'По какому принципу извлекается свободный блок из Look-aside списка?', options: ['LIFO (последний вошёл — первый вышел)', 'FIFO', 'Случайный выбор', 'По убыванию адреса'], answer: 0, explain: 'Блок горячий в кэше CPU, поэтому LIFO быстрее.' },
      { type: 'input', q: 'Какая функция WinAPI включает режим Low Fragmentation Heap для кучи?', answer: 'HeapSetInformation', synonyms: ['heapsetinformation()'], explain: 'Слайд 121.' },
      { type: 'mcq', q: 'Сколько внутренних структур данных поддерживает LFH для масштабируемости на SMP?', options: ['Число процессоров × 2', 'Строго 1 на процесс', '512', 'Число потоков × 4'], answer: 0, explain: 'Слайд 121.' },
      { type: 'tf', q: 'Функция KiAdjustLookasideDepth() вызывается каждую секунду, чтобы уменьшать глубину списков предыстории.', answer: true, explain: 'Это не даёт кэшу освобождённых блоков бесконечно удерживать лишнюю память.' },
      { type: 'tf', q: 'На x86 диапазон размеров блоков в 128 списках кучи составляет от 8 байт до 1 КБ.', answer: true, explain: 'На x64 — от 16 байт до 2 КБ (слайд 121).' }
    ],
    oral: [
      'Look-aside Lists кучи: 128 списков, 8Б–1КБ (x86) / 16Б–2КБ (x64), LIFO',
      'InterlockedPushEntrySList / InterlockedPopEntrySList, KiAdjustLookasideDepth (раз в секунду)',
      'LFH: HeapSetInformation, группировка по размеру, число структур = CPU × 2'
    ]
  },

  {
    id: 'q42',
    group: 'exam',
    module: 'm8',
    num: 42,
    code: '42',
    slides: '122–125',
    title: 'Структура виртуальной памяти в ОС Windows. Виды страниц. Состояния страниц. Структура виртуального адреса. Трансляция виртуального адреса в физический. Кэширование виртуальных адресов.',
    diagrams: ['va_translation'],
    theory: `
      <h2>1. Два вида страниц и три состояния (слайд 122)</h2>
      <ul>
        <li><strong>Малые страницы:</strong> <strong>4 КБ</strong>.</li>
        <li><strong>Большие страницы:</strong> <strong>4 МБ (x86)</strong> или <strong>2 МБ (x64)</strong>. Применяются для <code>Ntoskrnl.exe</code>, <code>Hal.dll</code>, структур описания резидентной памяти и состояния физических страниц. В <code>VirtualAlloc()</code> задаётся флаг <strong><code>MEM_LARGE_PAGE</code></strong>. Для всей страницы — единый режим защиты и блокировки.</li>
      </ul>
      <div class="table-wrap"><table>
        <thead><tr><th>Состояние страницы</th><th>Смысл по слайду 122</th></tr></thead>
        <tbody>
          <tr><td><strong>Free</strong> (отсутствует)</td><td>Обращение к адресу приводит к сбою</td></tr>
          <tr><td><strong>Committed</strong> (передана)</td><td>Транслируется в физический адрес памяти</td></tr>
          <tr><td><strong>Reserved</strong> (зарезервирована)</td><td>Место занято в таблице страниц для непрерывного диапазона. Пример: <strong>стек потока</strong> — 1 committed + остальные reserved (стандартно <strong>1 МБ</strong>)</td></tr>
        </tbody>
      </table></div>

      <h2>2. Структура 32-битного виртуального адреса и трансляция (слайды 123–124)</h2>
      <div class="math-block">
        <span>[ <strong>Page directory index: 10 бит</strong> (31..22) ]</span>
        <span>[ <strong>Page table index: 10 бит</strong> (21..12) ]</span>
        <span>[ <strong>Byte index: 12 бит</strong> (11..0) ]</span>
      </div>
      <p>Старшие 20 бит образуют <strong>Virtual page number</strong>; младшие 12 бит адресуют байт внутри страницы 4 КБ (<code>2<sup>12</sup> = 4096</code>). Регистр <strong><code>CR3</code></strong> (из <code>KPROCESS</code>) хранит физический адрес каталога таблиц страниц (<code>Page directory</code>, 1 на процесс, 1024 записи <code>PDE</code>). По <code>PDE</code> находится <code>PFN</code> таблицы страниц (<code>Page table</code>, до 512 на процесс + до 512 системных, 1024 записи <code>PTE</code>). По <code>PTE</code> находится <strong><code>PFN</code> (Page Frame Number)</strong> физической страницы + <code>Byte index</code>.</p>

      <h2>3. Кэширование виртуальных адресов — TLB (слайд 125)</h2>
      <p><strong>TLB (Translation Look-aside Buffer)</strong> — ассоциативный кэш трансляций в CPU (<em>simultaneous read and compare</em>): по номеру виртуальной страницы мгновенно выдаёт номер физического кадра (<code>Page frame</code>) без повторного обхода таблиц страниц.</p>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте шаги трансляции 32-битного виртуального адреса (при промахе TLB):',
      steps: [
        'Прочитать физический адрес Page Directory из регистра CR3',
        'По старшим 10 битам (Page directory index) выбрать запись PDE',
        'Из PDE получить номер кадра (PFN) нужной таблицы страниц Page Table',
        'По средним 10 битам (Page table index) выбрать запись PTE',
        'Из PTE получить PFN физического кадра и прибавить младшие 12 бит (Byte index)'
      ],
      explain: 'Двухуровневая трансляция x86 10+10+12 показана на слайдах 123–124.'
    },
    quiz: [
      { type: 'mcq', q: 'Какой размер имеют большие страницы на x86 и x64 по слайду 122?', options: ['4 МБ на x86 и 2 МБ на x64', '64 КБ и 1 МБ', '4 КБ и 8 КБ', '16 МБ и 32 МБ'], answer: 0, explain: 'Слайд 122.' },
      { type: 'mcq', q: 'Какая битовая раскладка 32-битного виртуального адреса x86 показана на слайде 123?', options: ['10 бит (PD) + 10 бит (PT) + 12 бит (Byte)', '16 + 16', '8 + 12 + 12', '12 + 10 + 10'], answer: 0, explain: '10+10=20 бит номер страницы (1024 PDE × 1024 PTE), 12 бит смещение (4 КБ).' },
      { type: 'input', q: 'Какой регистр процессора хранит физический адрес каталога таблиц страниц (Page directory)?', answer: 'CR3', synonyms: ['cr3'], explain: 'Слайд 124.' },
      { type: 'input', q: 'Как называется кэш трансляции виртуальных адресов в CPU (аббревиатура из 3 букв)?', answer: 'TLB', synonyms: ['translation look-aside buffer'], explain: 'Слайд 125.' },
      { type: 'tf', q: 'Стек потока (стандартно 1 МБ) состоит из одной committed-страницы и набора reserved-страниц.', answer: true, explain: 'Слайд 122: наглядный пример использования состояния Reserved.' },
      { type: 'mcq', q: 'Что означает аббревиатура PFN на схеме трансляции (слайд 124)?', options: ['Page Frame Number (номер страничного кадра)', 'Process File Name', 'Paged Free Node', 'Pool Function Number'], answer: 0, explain: 'Слайд 124.' }
    ],
    oral: [
      'Малые (4 КБ) и большие страницы (4 МБ x86 / 2 МБ x64, MEM_LARGE_PAGE)',
      '3 состояния страниц: Free, Committed, Reserved (+ пример стека 1 МБ)',
      'Раскладка адреса 10 + 10 + 12 бит',
      'Трансляция CR3 → PDE → Page Table → PTE → PFN + Byte index',
      'Назначение и принцип работы TLB'
    ]
  },

  {
    id: 'q43',
    group: 'exam',
    module: 'm8',
    num: 43,
    code: '43',
    coveredBy: 'main7',
    slides: '126–130',
    title: 'Управление памятью в режиме ядра ОС Windows. Пулы памяти. Выделение и освобождение памяти в пулах памяти. Структура описателя пула памяти. Доступ к описателям пулов памяти на однопроцессорной и многопроцессорной системах.',
    diagrams: ['pool_layout'],
    theory: `
      <h2>1. Выделение, освобождение и описатель POOL_DESCRIPTOR (слайды 127–129)</h2>
      <p><strong>Пул памяти</strong> — динамически расширяемая область виртуальной памяти режима ядра для выделения блоков ядром и драйверами. Выделение: <code>ExAllocatePoolWithTag(PoolType, NumberOfBytes, Tag)</code> (также <code>…WithQuota</code>, <code>…WithQuotaTag</code>, <code>ExAllocatePool</code>, <code>…WithTagPriority</code>). Освобождение: <code>ExFreePoolWithTag(P, Tag)</code>, <code>ExFreePool</code>.</p>
      <pre><code>struct POOL_DESCRIPTOR { // Windows 7 (слайд 129)
  POOL_TYPE     PoolType;
  KGUARDED_MUTEX PagedLock;
  ULONG         NonPagedLock;
  LONG          RunningAllocs, RunningDeAllocs;
  LONG          TotalBigPages, ThreadsProcessingDereferrals;
  ULONG         TotalBytes, PoolIndex;
  LONG          TotalPages;
  VOID**        PendingFrees;
  LONG          PendingFreeDepth;
  LIST_ENTRY    ListHeads[512]; // списки свободных блоков
};</code></pre>

      <h2>2. Доступ к описателям на UP и SMP/NUMA (слайд 130)</h2>
      <ul>
        <li><strong>Однопроцессорная система (UP):</strong> переменная <strong><code>nt!PoolVector</code></strong> хранит массив указателей на описатели (первый — non-paged пул, остальные — paged пулы). Также доступны <code>nt!ExpPagedPoolDescriptor</code> (массив из 5 указателей) и счётчик <code>nt!ExpNumberOfPagedPools</code>.</li>
        <li><strong>Многопроцессорная система (SMP / NUMA):</strong> каждый NUMA-узел описывается структурой <strong><code>KNODE</code></strong> (указатели из массива <code>nt!KeNodeBlock</code>), хранящей свой резидентный и страничный пулы. Массивы описателей всех узлов: <strong><code>nt!ExpNonPagedPoolDescriptor</code></strong> (число в <code>nt!ExpNumberOfNonPagedPools</code>) и <strong><code>nt!ExpPagedPoolDescriptor</code></strong> (по одному на узел плюс один; число в <code>nt!ExpNumberOfPagedPools</code>).</li>
      </ul>
      <div class="callout callout-note"><div class="callout-title">📌 Несогласованность слайдов 127 и 130</div>На слайде 127 указано «на однопроцессорных системах — 3 страничных пула», а на слайде 130 — массив из 5 указателей в <code>nt!ExpPagedPoolDescriptor</code>. Упомяните оба факта при ответе!</div>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте глобальный символ ядра с его назначением (слайд 130):',
      pairs: [
        { left: 'nt!PoolVector', right: 'Массив указателей на описатели пулов на однопроцессорной системе' },
        { left: 'KNODE', right: 'Структура NUMA-узла с указателями на его пулы' },
        { left: 'nt!KeNodeBlock', right: 'Массив указателей на все структуры KNODE' },
        { left: 'nt!ExpNonPagedPoolDescriptor', right: 'Описатели non-paged пулов всех NUMA-узлов' },
        { left: 'nt!ExpNumberOfPagedPools', right: 'Количество всех страничных пулов в системе' }
      ],
      explain: 'Слайд 130.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое поле POOL_DESCRIPTOR хранит 512 списков свободных блоков?', options: ['ListHeads[512]', 'PendingFrees', 'PoolIndex', 'TotalBigPages'], answer: 0, explain: 'Слайд 129: LIST_ENTRY ListHeads[512].' },
      { type: 'input', q: 'Как называется структура, описывающая один NUMA-узел (слайд 130)?', answer: 'KNODE', synonyms: ['struct knode'], explain: 'Хранится по указателям из массива nt!KeNodeBlock.' },
      { type: 'mcq', q: 'На что указывает первый элемент массива nt!PoolVector на однопроцессорной системе?', options: ['На описатель резидентного (Non-Paged) пула', 'На описатель Session Pool', 'На таблицу IDT', 'На драйвер Hal.dll'], answer: 0, explain: 'Слайд 130.' },
      { type: 'tf', q: 'Для синхронизации страничного пула в POOL_DESCRIPTOR предусмотрено поле KGUARDED_MUTEX PagedLock.', answer: true, explain: 'Для резидентного — ULONG NonPagedLock (слайд 129).' },
      { type: 'mcq', q: 'Какая функция освобождает блок памяти пула с проверкой тега?', options: ['ExFreePoolWithTag()', 'HeapFree()', 'VirtualFree()', 'IoFreeMdl()'], answer: 0, explain: 'Слайд 128.' },
      { type: 'tf', q: 'Переменная nt!ExpPagedPoolDescriptor содержит по одному страничному пулу на каждый NUMA-узел плюс один.', answer: true, explain: 'Слайд 130.' }
    ],
    oral: [
      'API выделения/освобождения памяти в пуле (ExAllocatePool* / ExFreePool*)',
      'Поля структуры POOL_DESCRIPTOR (включая ListHeads[512], PagedLock/NonPagedLock, PendingFrees)',
      'Доступ на UP (nt!PoolVector, ExpPagedPoolDescriptor, оговорка 3 vs 5)',
      'Доступ на SMP/NUMA (KNODE, KeNodeBlock, ExpNonPagedPoolDescriptor, ExpNumberOf*)'
    ]
  },

  {
    id: 'q44',
    group: 'exam',
    module: 'm8',
    num: 44,
    code: '44',
    coveredBy: 'main7',
    slides: '127–128, 131–132',
    title: 'Пулы памяти ОС Windows. Пул подкачиваемой памяти, пул неподкачиваемой памяти, пул сессии, особый пул. Тегирование пулов. Структура данных пула. Выделение и освобождение памяти в пулах памяти. Организация списков свободных блоков в пуле памяти. Заголовок блока пула памяти.',
    diagrams: ['pool_layout'],
    theory: `
      <h2>1. Виды пулов и тегирование (слайды 127–128)</h2>
      <ul>
        <li><strong>Non-Paged Pool</strong> (резидентный, 1 на ядро; предел 256 МБ x86 / 128 ГБ x64) и <strong>NX Non-Paged Pool</strong> (запрет исполнения кода, обязателен для резидентных данных драйверов с Win 8).</li>
        <li><strong>Paged Pool</strong> (страничный; 5 на SMP, 3 на UP по слайду 127; предел 2 ГБ x86 / 128 ГБ x64).</li>
        <li><strong>Session Pool</strong> (страничный пул сеанса) и <strong>Special Pool</strong> (отладочный пул: резидентная + страничная память).</li>
        <li><strong>Тег</strong> — 4 байта (<code>Ntfs</code> → <code>"sftN"</code>). Ключи пределов в реестре <code>Memory Management</code>: <code>NonPagedPoolQuota</code> (&lt;128 МБ), <code>NonPagedPoolSize</code>, <code>PagedPoolQuota</code> (&lt;128 МБ), <code>PagedPoolSize</code>, <code>SessionPoolSize</code>.</li>
      </ul>

      <h2>2. Свободные блоки (ListHeads) и POOL_HEADER (слайды 131–132)</h2>
      <p>В <code>POOL_DESCRIPTOR.ListHeads[512]</code> (x86) содержатся 512 двусвязных списков свободных блоков размером от <strong>8 до 4088 байт с шагом 8 байт</strong> (полезный размер от 0 до 4080 из-за 8-байтового заголовка <code>POOL_HEADER</code>). В свободном блоке указатели <code>Flink</code>/<code>Blink</code> размещаются прямо в теле блока.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Поле POOL_HEADER</th><th>Назначение (слайд 132)</th></tr></thead>
        <tbody>
          <tr><td><code>PreviousSize</code></td><td>Размер предыдущего блока</td></tr>
          <tr><td><code>PoolIndex</code></td><td>Индекс пула в массиве описателей</td></tr>
          <tr><td><code>BlockSize</code></td><td>x86: <code>(NumberOfBytes + 0xF) &gt;&gt; 3</code> · x64: <code>(NumberOfBytes + 0x1F) &gt;&gt; 4</code></td></tr>
          <tr><td><code>PoolType</code></td><td>Тип пула (резидентный, страничный, сеансовый и т. д.)</td></tr>
          <tr><td><code>PoolTag</code></td><td>Тег драйвера, выделившего блок</td></tr>
          <tr><td><code>ProcessBilled</code></td><td>Указатель на <code>EPROCESS</code>, из квоты которого выделен блок (<em>только на x64</em> по слайду)</td></tr>
        </tbody>
      </table></div>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте поле POOL_HEADER или тип пула с его описанием:',
      pairs: [
        { left: 'Special Pool', right: 'Отладочный пул (резидентная + страничная память)' },
        { left: 'Session Pool', right: 'Страничный пул сеансовой памяти' },
        { left: 'PreviousSize', right: 'Размер предыдущего соседнего блока пула' },
        { left: 'PoolTag', right: '4-байтовый тег владельца (напр. "sftN")' },
        { left: 'ProcessBilled', right: 'Указатель на EPROCESS, чей процесс оплачивает квоту' }
      ],
      explain: 'Слайды 127–128 и 132.'
    },
    quiz: [
      { type: 'mcq', q: 'Какой максимальный полезный размер блока помещается в ListHeads[512] на x86 (слайд 131)?', options: ['4080 байт (+ 8 байт POOL_HEADER = 4088)', '4096 байт', '256 байт', '1024 байта'], answer: 0, explain: 'Слайд 131: от 8 до 4088 с шагом 8 (полезный размер от 0 до 4080).' },
      { type: 'mcq', q: 'Какой шаг размеров блоков используется в ListHeads[512] на x86?', options: ['8 байт', '4 байта', '16 байт', '64 КБ'], answer: 0, explain: 'От 8 до 4088 байт с шагом 8.' },
      { type: 'input', q: 'Какой 4-байтовый тег соответствует строке "sftN" в памяти (название драйвера)?', answer: 'Ntfs', synonyms: ['ntfs.sys'], explain: 'Слайд 128.' },
      { type: 'tf', q: 'В свободном блоке пула указатели LIST_ENTRY (Flink, Blink) хранятся в области, которая в занятом блоке содержит данные драйвера.', answer: true, explain: 'Видно на схеме слайда 131 (Allocated Block vs Free Block).' },
      { type: 'mcq', q: 'Какое максимальное значение квот NonPagedPoolQuota и PagedPoolQuota указано на слайде 128?', options: ['< 128 МБ', '< 4 ГБ', '< 64 КБ', '< 1 ТБ'], answer: 0, explain: 'Слайд 128.' },
      { type: 'tf', q: 'На x64 BlockSize в POOL_HEADER вычисляется как (NumberOfBytes + 0x1F) >> 4.', answer: true, explain: 'Слайд 132.' }
    ],
    oral: [
      '5 пулов (Paged, Non-Paged, Session, Special, NX) и пределы x86/x64',
      'Тегирование (4 байта, "sftN") и ключи реестра Memory Management',
      'Организация ListHeads[512] (8..4088 шаг 8, полезный размер 0..4080)',
      'Все 6 полей POOL_HEADER и формула BlockSize (x86 / x64)'
    ]
  },

  {
    id: 'q45',
    group: 'exam',
    module: 'm8',
    num: 45,
    code: '45',
    coveredBy: 'main7',
    slides: '133–134',
    title: 'Управление памятью в режиме ядра ОС Windows. Оптимизация использования оперативной памяти с помощью списков предыстории – Look-aside Lists.',
    diagrams: ['pool_layout'],
    theory: `
      <h2>1. Списки предыстории на процессор (слайд 133)</h2>
      <p>Для ускорения частых выделений/освобождений мелких блоков без глобальных блокировок пула на каждый процессор в структуре <strong><code>KPRCB</code></strong> создаётся набор списков предыстории:</p>
      <ul>
        <li><strong>32 списка предыстории на процессор</strong>: <code>PPNPagedLookasideList[32]</code> (non-paged) и <code>PPPagedLookasideList[32]</code> (paged).</li>
        <li>В каждом списке — свободные блоки строго определённого размера от <strong>8 до 256 байт с гранулярностью 8 байт (x86)</strong>.</li>
        <li>Размер одного элемента массива описателя списка (<code>GENERAL_LOOKASIDE_POOL</code>) — <strong><code>0x48</code> байт</strong> (из схемы слайда 133).</li>
      </ul>

      <h2>2. API и специальные списки (слайд 134)</h2>
      <ul>
        <li><strong>Paged Look-aside:</strong> <code>ExInitializePagedLookasideList()</code>, <code>ExAllocateFromPagedLookasideList()</code>, <code>ExFreeToPagedLookasideList()</code>, <code>ExDeletePagedLookasideList()</code>.</li>
        <li><strong>Non-Paged Look-aside:</strong> <code>ExInitializeNPagedLookasideList()</code>, <code>ExAllocateFromNPagedLookasideList()</code>, <code>ExFreeToNPagedLookasideList()</code>, <code>ExDeleteNPagedLookasideList()</code>.</li>
        <li>В <code>KPRCB</code> также хранятся <strong>16 специальных списков предыстории</strong> для: 1) информации о создании объектов; 2) пакетов ввода-вывода (<strong>IRP</strong>); 3) таблиц описания памяти (<strong>MDL</strong>).</li>
        <li>Для каждого сеанса в <strong><code>MM_SESSION_SPACE</code></strong> хранятся <strong>25 сеансовых списков</strong> предыстории.</li>
      </ul>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте число списков предыстории с их местоположением и назначением (слайды 121, 133–134):',
      pairs: [
        { left: '32 списка в KPRCB', right: 'На каждый CPU, блоки 8..256 байт с шагом 8 (x86)' },
        { left: '16 специальных списков в KPRCB', right: 'Для создания объектов, пакетов IRP и таблиц MDL' },
        { left: '25 списков в MM_SESSION_SPACE', right: 'Сеансовые списки предыстории для каждого сеанса' },
        { left: '128 списков (user mode)', right: 'Менеджер кучи (8Б..1КБ x86, 16Б..2КБ x64)' }
      ],
      explain: 'Все 4 цифры важно не путать между собой!'
    },
    quiz: [
      { type: 'mcq', q: 'Каков диапазон размеров блоков в 32 списках KPRCB на x86 (слайд 133)?', options: ['От 8 до 256 байт с шагом 8', 'От 8 до 4088 байт с шагом 8', 'От 16 до 2048 байт', 'От 4 КБ до 2 МБ'], answer: 0, explain: '8..4088 — это ListHeads[512] пула, а 8..256 — Look-aside списки KPRCB.' },
      { type: 'input', q: 'Сколько специальных списков предыстории в KPRCB используется для IRP, MDL и создания объектов?', answer: '16', synonyms: ['16 списков'], explain: 'Слайд 134.' },
      { type: 'mcq', q: 'Сколько сеансовых списков предыстории хранится для каждого сеанса в MM_SESSION_SPACE?', options: ['25', '16', '32', '128'], answer: 0, explain: 'Слайд 134.' },
      { type: 'tf', q: 'На каждую пару Paged/Non-Paged для Look-aside Lists в ядре есть 4 функции (Initialize, AllocateFrom, FreeTo, Delete).', answer: true, explain: 'Слайд 134 перечисляет ровно эти 8 функций.' },
      { type: 'mcq', q: 'В какой структуре хранятся массивы PPNPagedLookasideList[32] и PPPagedLookasideList[32]?', options: ['KPRCB (внутри KPCR)', 'POOL_DESCRIPTOR', 'DRIVER_OBJECT', 'FILE_OBJECT'], answer: 0, explain: 'Схема слайда 133.' },
      { type: 'tf', q: 'Обычный пул выделяет блоки произвольного размера, а Look-aside List оптимизирует блоки строго фиксированного размера.', answer: true, explain: 'За счёт отсутствия поиска по списку и минимизации блокировок.' }
    ],
    oral: [
      'Отличие Look-aside List от пула и 32 списка на CPU в KPRCB (8..256 шаг 8, 0x48 байт)',
      '8 функций API (*PagedLookasideList и *NPagedLookasideList)',
      '16 специальных списков (объекты, IRP, MDL) и 25 сеансовых в MM_SESSION_SPACE'
    ]
  },

  {
    id: 'q46',
    group: 'exam',
    module: 'm8',
    num: 46,
    code: '46',
    slides: '55–57, 135',
    title: 'Представление объекта ядра в памяти. Менеджер объектов.',
    diagrams: ['object_mem'],
    theory: `
      <h2>Размещение объекта ядра в пулах памяти (слайд 135)</h2>
      <p><strong>Менеджер объектов (Object Manager)</strong> единообразно создаёт, именует, защищает и отслеживает ссылки на все объекты ядра. Схема размещения:</p>
      <ul>
        <li><strong>Таблица указателей (описателей) на объекты ядра</strong> размещается в <strong>Paged Pool</strong>. Каждый элемент описывается структурой <strong><code>HANDLE_TABLE_ENTRY</code></strong>: поле <strong><code>Granted Access</code></strong> (режим/права доступа) + поле <strong><code>Object Pointer</code></strong> (указатель на объект).</li>
        <li><strong>Сам объект ядра</strong> хранится в <strong>Non-Paged Pool</strong>:
          <ol>
            <li><code>POOL_HEADER</code> — содержит <strong>тег</strong>, кодирующий тип объекта (например, у файловых объектов тег <strong><code>"File"</code></strong>, что удобно при отладке).</li>
            <li><code>Optional Object Headers</code> — необязательные заголовки.</li>
            <li><code>OBJECT_HEADER</code> — хранит указатель на <strong>дескриптор защиты (<code>SECURITY_DESCRIPTOR</code>)</strong>, который сам размещается в <strong>Paged Pool</strong>!</li>
            <li><code>Object</code> — тело самого объекта ядра.</li>
          </ol>
        </li>
      </ul>
      <div class="callout callout-trap"><div class="callout-title">⚠️ Почему таблица в Paged, а объект в Non-Paged?</div>Таблица описателей процесса нужна только при системных вызовах на <code>PASSIVE_LEVEL</code> (можно выгрузить). А сам объект ядра (например, <code>Event</code>, <code>Mutex</code>, <code>File</code>, <code>DPC</code>) может понадобиться ядру на высоком IRQL, поэтому он лежит в резидентном пуле!</div>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите структуры представления объекта ядра по пулам памяти (слайд 135):',
      groups: ['Paged Pool (страничный)', 'Non-Paged Pool (резидентный)'],
      items: [
        { text: 'Таблица описателей (HANDLE_TABLE_ENTRY)', group: 0 },
        { text: 'Дескриптор защиты объекта (SECURITY_DESCRIPTOR)', group: 0 },
        { text: 'POOL_HEADER (с тегом, напр. "File")', group: 1 },
        { text: 'Optional Object Headers и OBJECT_HEADER', group: 1 },
        { text: 'Тело объекта ядра (Object)', group: 1 }
      ],
      explain: 'Именно так структуры разнесены между Paged и Non-Paged Pool на слайде 135.'
    },
    quiz: [
      { type: 'mcq', q: 'Какие два поля показаны внутри HANDLE_TABLE_ENTRY на слайде 135?', options: ['Granted Access и Object Pointer', 'Flink и Blink', 'StartVa и ByteOffset', 'PoolTag и PreviousSize'], answer: 0, explain: 'Права доступа и указатель на объект в Non-Paged Pool.' },
      { type: 'input', q: 'Какой тег блока пула указан на слайде 135 в качестве примера для файловых объектов?', answer: 'File', synonyms: ['"file"'], explain: 'Слайд 135: «у файловых объектов тег называется "File"».' },
      { type: 'tf', q: 'Таблица описателей (HANDLE_TABLE_ENTRY) размещается в Non-Paged Pool, а сам объект — в Paged Pool.', answer: false, explain: 'Наоборот! Таблица и дескриптор защиты — в Paged Pool; объект и OBJECT_HEADER — в Non-Paged Pool.' },
      { type: 'mcq', q: 'Где хранится указатель на дескриптор защиты объекта ядра (слайд 135)?', options: ['В заголовке объекта (OBJECT_HEADER)', 'В поле Granted Access', 'В реестре HKCU', 'В файле pagefile.sys'], answer: 0, explain: 'Сам дескриптор защиты лежит в страничном пуле.' },
      { type: 'mcq', q: 'Какой компонент Executive отвечает за таблицу описателей и единый доступ к объектам ядра?', options: ['Object Manager', 'Filter Manager', 'Window Manager', 'HAL'], answer: 0, explain: 'Видно также на общей схеме Windows (слайд 149).' },
      { type: 'tf', q: 'Один объект ядра может иметь несколько описателей HANDLE с разными правами Granted Access.', answer: true, explain: 'Каждый handle соответствует своей записи HANDLE_TABLE_ENTRY.' }
    ],
    oral: [
      'Роль Object Manager (создание, защита, подсчёт ссылок)',
      'HANDLE_TABLE_ENTRY в Paged Pool (Granted Access + Object Pointer)',
      'Размещение объекта в Non-Paged Pool (POOL_HEADER → Optional → OBJECT_HEADER → Object)',
      'Тег типа объекта (пример "File") и указатель на дескриптор защиты в Paged Pool'
    ]
  },

  {
    id: 'q47',
    group: 'exam',
    module: 'm8',
    num: 47,
    code: '47',
    coveredBy: 'main8',
    slides: '136–138',
    title: 'Фиксация данных в физической памяти ОС Windows. Таблица описания памяти (MDL) и ее использование.',
    diagrams: ['mdl_map'],
    theory: `
      <h2>1. Способы фиксации физической памяти (слайд 136)</h2>
      <ol>
        <li>Физически непрерывный блок в non-paged пуле (<em>дорого!</em> — <code>MmAllocateContiguousMemory</code>).</li>
        <li>Физически прерывающийся блок в non-paged пуле.</li>
        <li>Блок в paged пуле + фиксация страниц в RAM (<code>MmLockPageableCodeSection</code> / <code>DataSection</code> / <code>SectionByHandle</code>, снятие — <code>MmUnlockPageableImageSection</code>).</li>
        <li><strong>Таблица описания памяти (Memory Descriptor List, MDL)</strong> — отображает непрерывный виртуальный буфер в набор разрозненных физических страниц.</li>
      </ol>
      <p>Прочие функции слайда 136: <code>MmGetPhysicalAddress</code>, <code>MmPageEntireDriver</code>, <code>MmResetDriverPaging</code>, <code>MmMapIoSpace</code>.</p>

      <h2>2. Структура MDL и API (слайды 137–138)</h2>
      <p>Заголовком <code>struct MDL</code> идут поля: <code>Next</code> (цепочка буферов), <code>Size</code> (включая массив страниц), <code>MdlFlags</code>, <code>Process</code> (квота), <code>MappedSystemVa</code>, <code>StartVa</code> (выровнен по границе страницы!), <code>ByteCount</code>, <code>ByteOffset</code> — далее <strong>массив номеров физических страниц (PFN)</strong>.</p>
      <ul>
        <li>Выделение/инициализация: <code>IoAllocateMdl(VA, Length, SecondaryBuffer, ChargeQuota, Irp)</code>, <code>IoFreeMdl</code>, <code>IoBuildPartialMdl</code>, <code>MmInitializeMdl</code>, <code>MmSizeOfMdl</code>, <code>MmBuildMdlForNonPagedPool</code>.</li>
        <li>Метаданные: <code>MmGetMdlVirtualAddress</code>, <code>MmGetMdlByteCount</code>, <code>MmGetMdlByteOffset</code>, <code>MmGetSystemAddressForMdlSafe</code>.</li>
        <li>Фиксация/отображение: <code>MmProbeAndLockPages</code> ↔ <code>MmUnlockPages</code>; <code>MmMapLockedPages</code> / <code>SpecifyCache</code> ↔ <code>MmUnmapLockedPages</code>.</li>
      </ul>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте поле или функцию MDL с назначением (слайд 138):',
      pairs: [
        { left: 'StartVa', right: 'Виртуальный адрес начала первой страницы (page aligned)' },
        { left: 'ByteOffset', right: 'Смещение полезных данных относительно StartVa' },
        { left: 'MappedSystemVa', right: 'Отображённый системный виртуальный адрес буфера' },
        { left: 'MmProbeAndLockPages()', right: 'Проверяет буфер и закрепляет его физические страницы' },
        { left: 'MmBuildMdlForNonPagedPool()', right: 'Заполняет PFN для уже резидентного буфера' }
      ],
      explain: 'Слайды 137–138.'
    },
    quiz: [
      { type: 'tf', q: 'MDL позволяет описать непрерывный виртуальный буфер, расположенный на несмежных физических страницах.', answer: true, explain: 'Именно это показано на схеме VAS → MDL → PAS слайда 137.' },
      { type: 'mcq', q: 'Какое поле struct MDL содержит смещение внутри первой страницы?', options: ['ByteOffset', 'ByteCount', 'StartVa', 'Next'], answer: 0, explain: 'Слайд 138.' },
      { type: 'input', q: 'Какая функция выделяет структуру MDL для заданного виртуального адреса и длины?', answer: 'IoAllocateMdl', synonyms: ['ioallocatemdl()'], explain: 'Освобождение — IoFreeMdl().' },
      { type: 'mcq', q: 'Какую функцию применяют, чтобы получить безопасный системный адрес для заблокированной MDL?', options: ['MmGetSystemAddressForMdlSafe()', 'MmAllocateContiguousMemory()', 'MmPageEntireDriver()', 'IoCallDriver()'], answer: 0, explain: 'Слайд 138.' },
      { type: 'tf', q: 'Чтобы объединить несколько буферов в цепочку MDL, используется поле Next.', answer: true, explain: 'Комментарий слайда 138: «PMDL Next; // Цепочка буферов. Можно обратиться напрямую».' },
      { type: 'mcq', q: 'Какая функция снимает отображение страниц, созданное через MmMapLockedPages?', options: ['MmUnmapLockedPages()', 'MmUnlockPages()', 'IoFreeMdl()', 'UnmapViewOfFile()'], answer: 0, explain: 'UnmapViewOfFile — для user-mode File Mapping; MmUnmapLockedPages — для MDL.' }
    ],
    oral: [
      '4 способа фиксации/получения физической памяти и прочие функции Mm* (слайд 136)',
      'Назначение MDL и отличие от копирования буфера',
      'Поля struct MDL + массив PFN',
      'Функции выделения, проверки, фиксации, отображения и освобождения MDL'
    ]
  },

  {
    id: 'q48',
    group: 'exam',
    module: 'm9',
    num: 48,
    code: '48',
    coveredBy: 'main9',
    slides: '139–142',
    title: 'Понятие драйвера ОС Windows. Виды драйверов. Типы драйверов в режиме ядра. Точки входа в драйвер.',
    diagrams: ['driver_objects', 'arch_full'],
    theory: `
      <h2>1. Виды и типы драйверов (слайд 139)</h2>
      <p>Два вида: <strong>kernel-mode (WDM-драйвер)</strong> — есть в любой версии Windows, и <strong>user-mode драйвер</strong> — с Vista на базе <strong>WDF</strong>. В режиме ядра 4 типа: <strong>драйвер ФС</strong> (NTFS, FAT, CDFS), <strong>функциональный</strong> (Functional / пара <em>Class + Minidriver</em>), <strong>фильтрующий</strong> (Filter — между шинным, функциональным и ФС), <strong>шинный</strong> (Bus: SCSI, PCI, parallel, serial, i8042).</p>

      <h2>2. Точки входа (слайды 141–142)</h2>
      <p>Главная точка входа: <code>NTSTATUS DriverEntry(DRIVER_OBJECT* DriverObject, UNICODE_STRING* RegistryPath)</code>, где путь реестра — <code>\\Registry\\Machine\\System\\CurrentControlSet\\Services\\DriverName</code>.</p>
      <ul>
        <li><code>DriverObject-&gt;DriverUnload = XxxUnload;</code></li>
        <li><code>DriverObject-&gt;DriverStartIo = XxxStartIo; // optional</code></li>
        <li><code>DriverObject-&gt;DriverExtension-&gt;AddDevice = XxxAddDevice;</code></li>
        <li><code>DriverObject-&gt;MajorFunction[IRP_MJ_PNP / POWER / CREATE / CLOSE / READ / WRITE / DEVICE_CONTROL / SYSTEM_CONTROL...]</code></li>
        <li>Отдельные вызовы ядра: <strong>ISR</strong> (<code>IoConnectInterrupt</code>), <strong>I/O Completion</strong> (<code>IoSetCompletionRoutine</code>), <strong>DPC</strong>, <strong>Cancel</strong>.</li>
        <li>Дополнительно: <code>IoAllocateDriverObjectExtension</code> и <code>IoRegister[Boot]DriverReinitialization</code>.</li>
      </ul>
    `,
    practice: {
      type: 'classify',
      prompt: 'Распределите примеры драйверов по 4 типам режима ядра (слайд 139):',
      groups: ['Драйвер ФС', 'Functional / Class–Mini', 'Filter', 'Bus Driver'],
      items: [
        { text: 'NTFS, FAT, CDFS', group: 0 },
        { text: 'Пара Class Driver + Miniclass Driver', group: 1 },
        { text: 'Upper-level / Lower-level class filter', group: 2 },
        { text: 'SCSI, PCI, i8042, serial/parallel ports', group: 3 }
      ],
      explain: 'Слайд 139.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое другое название дано драйверу режима ядра на слайде 139?', options: ['WDM-драйвер', 'GDI-драйвер', 'Win32-драйвер', 'COM-драйвер'], answer: 0, explain: 'Windows Driver Model.' },
      { type: 'input', q: 'Как называется главная точка входа любого драйвера Windows?', answer: 'DriverEntry', synonyms: ['driverentry()'], explain: 'Слайд 142.' },
      { type: 'mcq', q: 'В какой ветке реестра лежит RegistryPath, передаваемый в DriverEntry?', options: ['\\Registry\\Machine\\System\\CurrentControlSet\\Services\\DriverName', 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', 'HKCR\\CLSID', 'HKCC\\Hardware'], answer: 0, explain: 'Слайд 142.' },
      { type: 'tf', q: 'Правильно написанный WDM-драйвер совместим на уровне исходного кода между версиями Windows.', answer: true, explain: 'Слайд 139.' },
      { type: 'tf', q: 'Указатель на DriverStartIo является строго обязательным для каждого драйвера.', answer: false, explain: 'Слайд 142 помечает его «// optional».' },
      { type: 'mcq', q: 'Куда записывается указатель на функцию XxxDispatchPower?', options: ['DriverObject->MajorFunction[IRP_MJ_POWER]', 'DriverObject->DriverExtension->AddDevice', 'DriverObject->DriverUnload', 'DRIVER_OBJECT.DeviceObject'], answer: 0, explain: 'Слайд 142.' }
    ],
    oral: [
      'Kernel-mode (WDM) vs User-mode (WDF с Vista)',
      '4 типа драйверов режима ядра и примеры',
      'DriverEntry, RegistryPath, регистрация Unload/StartIo/AddDevice/MajorFunction',
      'ISR, Completion, IoAllocateDriverObjectExtension, Reinitialization'
    ]
  },

  {
    id: 'q49',
    group: 'exam',
    module: 'm9',
    num: 49,
    code: '49',
    slides: '140, 143–148',
    title: 'Объект, описывающий драйвер. Объект, описывающий устройство. Объект, описывающий файл. Структура и взаимосвязь объектов.',
    diagrams: ['driver_objects'],
    theory: `
      <h2>1. DRIVER_OBJECT (слайды 143–144)</h2>
      <p>Создаётся в <strong>единственном экземпляре</strong> при загрузке модуля драйвера, уничтожается при выгрузке. Передаётся в <code>DriverEntry</code> и <code>XxxAddDevice</code>. Содержит: имя драйвера (<code>DriverName</code>, напр. <code>\\Driver\\MyDriver</code>), начальный адрес и размер (<code>DriverStart</code>, <code>DriverSize</code>), таблицу точек входа (<code>DriverInit</code>, <code>DriverUnload</code>, <code>MajorFunction[]</code>), указатель на расширение (<code>DriverExtension</code> → <code>AddDevice</code>) и голову списка созданных устройств (<code>DeviceObject</code>).</p>

      <h2>2. DEVICE_OBJECT (слайды 145–146)</h2>
      <p>Представляет физическое или логическое устройство; создаётся <strong><code>IoCreateDevice()</code></strong>, удаляется <strong><code>IoDeleteDevice()</code></strong> (если без имени — генерируется <code>FILE_AUTOGENERATED_DEVICE_NAME</code>). Имеет фиксированную часть + переменную <strong><code>DeviceExtension</code></strong> (определяется драйвером) + расширение <strong><code>DeviceObjectExtension</code> (<code>DEVOBJ_EXTENSION</code>)</strong> — итого <em>два расширения</em>! Ключевые поля: <code>DriverObject</code> (владелец), <strong><code>AttachedDevice</code></strong> (устройство драйвера верхнего уровня → <em>стек драйверов</em>!), <strong><code>NextDevice</code></strong> (следующее устройство этого драйвера), <code>DeviceQueue</code>, <code>CurrentIrp</code>, <code>Vpb</code>, <code>Dpc</code>, <code>DeviceLock</code>, <code>SecurityDescriptor</code>, <code>SectorSize</code>.</p>

      <h2>3. FILE_OBJECT и взаимосвязь (слайды 140, 147–148)</h2>
      <p>Представляет открытый файл/доступ к устройству; создаётся <strong><code>CreateFile()/ZwCreateFile()</code></strong>, удаляется <strong><code>CloseHandle()/ZwClose()</code></strong>. Поля: <code>DeviceObject</code> (владелец), <code>FileName</code> (относительное имя <code>UNICODE_STRING</code>), <code>FsContext</code> и <code>FsContext2</code> (данные драйвера/ФС), <code>Vpb</code> (блок параметров тома), <code>Event</code> (блокировка синхронных запросов — сами запросы идут асинхронно), <code>Lock</code>, <code>CurrentByteOffset</code>, <code>IrpList</code>, <code>Flags</code>.</p>
      <p><strong>Цепочка связей:</strong> <code>DRIVER_OBJECT</code> → (<code>DeviceObject</code> / <code>NextDevice</code>) → <code>DEVICE_OBJECT</code> ← (<code>DeviceObject</code>) ← <code>FILE_OBJECT</code> (плюс стек по <code>AttachedDevice</code>).</p>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте поле с объектом и его ролью (слайды 143–148):',
      pairs: [
        { left: 'DRIVER_OBJECT.DriverExtension', right: 'Содержит точку входа AddDevice' },
        { left: 'DEVICE_OBJECT.AttachedDevice', right: 'Образует стек драйверов (ссылка вверх)' },
        { left: 'DEVICE_OBJECT.NextDevice', right: 'Связывает все устройства одного драйвера в список' },
        { left: 'FILE_OBJECT.FsContext / FsContext2', right: 'Контекст, необходимый драйверу/ФС для файла' },
        { left: 'FILE_OBJECT.Event', right: 'Синхронизирует синхронные запросы поверх асинхронного I/O' }
      ],
      explain: 'Точная структура трёх объектов ядра со слайдов 143–148.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое поле DEVICE_OBJECT связывает устройства разных уровней в стек драйверов?', options: ['AttachedDevice', 'NextDevice', 'DriverObject', 'Vpb'], answer: 0, explain: 'NextDevice — список устройств одного драйвера; AttachedDevice — стек вверх.' },
      { type: 'input', q: 'Какая функция создаёт объект устройства DEVICE_OBJECT (слайд 145)?', answer: 'IoCreateDevice', synonyms: ['iocreatedevice()'], explain: 'Уничтожение — IoDeleteDevice().' },
      { type: 'tf', q: 'На один загруженный модуль драйвера может приходиться несколько объектов DEVICE_OBJECT.', answer: true, explain: 'Пример слайда 140: serial.sys имеет \\Device\\Serial0, Serial1, Serial2 под одним \\Driver\\Serial.' },
      { type: 'mcq', q: 'Сколько расширений имеется у DEVICE_OBJECT по слайду 145?', options: ['2 (DeviceExtension и DeviceObjectExtension)', '1', '3', '0'], answer: 0, explain: 'Слайд 145: «Таким образом, расширений получается два».' },
      { type: 'mcq', q: 'Какое поле связывает FILE_OBJECT с блоком параметров смонтированного тома?', options: ['Vpb (Volume Parameter Block)', 'DeviceQueue', 'DriverSize', 'FileName'], answer: 0, explain: 'Слайд 147–148.' },
      { type: 'tf', q: 'Если устройство создаётся без имени, ОС присваивает ему имя флагом FILE_AUTOGENERATED_DEVICE_NAME.', answer: true, explain: 'Слайд 145.' }
    ],
    oral: [
      'DRIVER_OBJECT (единственный экземпляр, поля, DriverExtension)',
      'DEVICE_OBJECT (IoCreate/DeleteDevice, 2 расширения, AttachedDevice vs NextDevice, DeviceQueue/CurrentIrp)',
      'FILE_OBJECT (CreateFile/ZwCreateFile, FsContext/2, Vpb, FileName, Event)',
      'Схема взаимосвязи: \\??\\COM2 → FILE_OBJECT → DEVICE_OBJECT (Serial0..2) ↔ DRIVER_OBJECT'
    ]
  },

  {
    id: 'q50',
    group: 'exam',
    module: 'm9',
    num: 50,
    code: '50',
    coveredBy: 'main10',
    slides: '151–159',
    title: 'Понятие пакета ввода-вывода (IRP). Структура пакета ввода-вывода. Схема обработки пакета ввода-вывода при открытии файла.',
    diagrams: ['irp_stack'],
    theory: `
      <h2>1. Модель I/O и структура IRP (слайды 151–153)</h2>
      <p><strong>IRP (Input-Output Request Packet)</strong> — единый пакет запроса ввода-вывода в многоуровневой асинхронной модели Windows (<em>Подсистема → I/O Manager → Драйверы → Устройства</em>). Создаётся: <code>IoAllocateIrp</code>, <code>IoMakeAssociatedIrp</code>, <code>IoBuildXxxRequest</code> (из non-paged look-aside списка). Диспетчеризация: <code>IoCallDriver</code>. Завершение/удаление: <code>IoCompleteRequest</code> / <code>IoFreeIrp</code>.</p>
      <p><strong>Состав IRP:</strong> фиксированная часть (<code>MdlAddress</code>, <code>Flags</code>, <code>AssociatedIrp.SystemBuffer</code>/<code>MasterIrp</code>, <code>IoStatus</code>, <code>RequestorMode</code>, <code>PendingReturned</code>, <code>Cancel</code>/<code>CancelIrql</code>/<code>CancelRoutine</code>, <code>UserBuffer</code>, <code>Tail.Overlay.Thread</code>, <code>Tail.Overlay.OriginalFileObject</code>, <code>StackCount</code>) + массив <strong><code>IO_STACK_LOCATION</code></strong> (по одному на драйвер: <code>MajorFunction</code>, <code>MinorFunction</code>, <code>Flags</code>, <code>Control</code>, <code>Parameters</code>, <code>DeviceObject</code>, <code>FileObject</code>, <code>CompletionRoutine</code>, <code>Context</code>).</p>

      <h2>2. Алгоритм обработки IRP при открытии файла (10 шагов, слайды 155–158)</h2>
      <ol class="steps-list">
        <li><div>Подсистема ОС вызывает функцию открытия файла в ядре (в I/O Manager).</div></li>
        <li><div>I/O Manager обращается к Object Manager, чтобы по имени создать <code>FILE_OBJECT</code> (идёт проверка прав — Security).</div></li>
        <li><div>Если том не смонтирован — открытие приостанавливается, выполняется монтирование тома.</div></li>
        <li><div>I/O Manager выделяет и инициализирует IRP (<code>IoAllocateIrp</code>) и <code>IO_STACK_LOCATION</code> верхнего драйвера.</div></li>
        <li><div>Вызов <code>XxxDispatchCreate()</code>: <code>IoGetCurrentIrpStackLocation()</code> → проверка кэша → <code>IoCopyCurrentIrpStackLocationToNext()</code> → <code>IoSetCompletionRoutine()</code> → <code>IoCallDriver()</code> следующему драйверу.</div></li>
        <li><div>Каждый драйвер в стеке выполняет свою часть обработки IRP.</div></li>
        <li><div>Последний драйвер заполняет <code>IRP.IoStatus</code> и вызывает <code>IoCompleteRequest()</code> — вверх вызываются все зарегистрированные <code>CompletionRoutine</code>.</div></li>
        <li><div>I/O Manager проверяет <code>IRP.IoStatus</code> и копирует код возврата в адресное пространство подсистемы.</div></li>
        <li><div>I/O Manager удаляет IRP-пакет вызовом <code>IoFreeIrp()</code>.</div></li>
        <li><div>В процессе создаётся описатель (handle) для <code>FILE_OBJECT</code> (или возвращается код ошибки).</div></li>
      </ol>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте основные этапы обработки IRP при открытии файла (слайды 155–158):',
      steps: [
        'Object Manager создаёт FILE_OBJECT и проверяет права доступа (Security)',
        'При необходимости выполняется монтирование тома',
        'I/O Manager выделяет IRP через IoAllocateIrp()',
        'Верхние драйверы копируют стек (IoCopyCurrentIrpStackLocationToNext), ставят CompletionRoutine и вызывают IoCallDriver()',
        'Нижний драйвер ставит IoStatus и вызывает IoCompleteRequest()',
        'I/O Manager копирует статус, вызывает IoFreeIrp() и возвращает handle в user mode'
      ],
      explain: 'Классический путь вниз по стеку и возврат вверх через CompletionRoutine (слайды 155–159).'
    },
    quiz: [
      { type: 'mcq', q: 'Какое поле IO_STACK_LOCATION хранит код основной операции (например, IRP_MJ_CREATE)?', options: ['MajorFunction', 'MinorFunction', 'StackCount', 'PendingReturned'], answer: 0, explain: 'Схема слайда 159.' },
      { type: 'input', q: 'Какая функция передаёт IRP следующему драйверу в стеке?', answer: 'IoCallDriver', synonyms: ['iocalldriver()'], explain: 'Слайд 152 и 156.' },
      { type: 'tf', q: 'При открытии файла Object Manager создаёт FILE_OBJECT ещё до того, как I/O Manager выделит IRP.', answer: true, explain: 'Шаг 2 — создание FILE_OBJECT; шаг 4 — IoAllocateIrp() (слайд 158).' },
      { type: 'mcq', q: 'В каком поле IRP хранится буфер данных в системной памяти?', options: ['AssociatedIrp.SystemBuffer', 'UserBuffer', 'MdlAddress', 'IoStatus'], answer: 0, explain: 'Слайд 152.' },
      { type: 'mcq', q: 'Какая функция позволяет верхнему драйверу подписаться на уведомление о завершении IRP?', options: ['IoSetCompletionRoutine()', 'IoStartNextPacket()', 'IoMarkIrpPending()', 'IoFreeIrp()'], answer: 0, explain: 'Слайд 156 и 159.' },
      { type: 'tf', q: 'Если файл расположен на несмонтированном томе, открытие файла немедленно завершается неустранимой ошибкой.', answer: false, explain: 'Слайд 155: «открытие файла приостанавливается, выполняется монтирование тома и обработка продолжается».' }
    ],
    oral: [
      '4 уровня асинхронной модели I/O, именованные устройства \\\\.\\DeviceName',
      'Создание/передача/завершение IRP и поля (MdlAddress, SystemBuffer, UserBuffer, IoStatus, OriginalFileObject, Thread)',
      'Массив IO_STACK_LOCATION (StackCount, поля схемы слайда 159)',
      'Все 10 шагов открытия файла (слайды 155–158)'
    ]
  }
);