/* ==========================================================================
   Экзаменационные вопросы 11–20 (модули m2, m3, m4)
   Источник: слайды К. А. Суркова и В. А. Савёнка (185 слайдов).
   ========================================================================== */
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
  {
    id: 'q11',
    group: 'exam',
    module: 'm2',
    num: 11,
    code: '11',
    slides: '30–36',
    title: 'Вывод текста в ОС Windows. Понятие шрифта. Характеристики шрифта. Понятия физического и логического шрифта. Операции с физическими шрифтами. Операции с логическими шрифтами. Параметры ширины и высоты логического шрифта.',
    diagrams: ['font_metrics'],
    theory: `
      <h2>1. Функции вывода текста GDI (слайд 30)</h2>
      <ul>
        <li><code>TextOut(hdc, x, y, str, len)</code> + атрибуты: <code>Set/GetTextAlign</code>, <code>Set/GetTextColor</code>, <code>Set/GetTextJustification</code>, <code>Set/GetTextCharacterExtra</code>.</li>
        <li><code>ExtTextOut(hdc, x, y, opt, rect, str, cnt, dx)</code> + замер строки: <code>GetTextExtentPoint</code>, <code>GetTextExtentExPoint</code>.</li>
        <li><code>PolyTextOut</code> (массив строк <code>POLYTEXT</code>), <code>TabbedTextOut</code> + <code>GetTabbedTextExtent</code>.</li>
        <li><code>DrawText(hdc, str, cnt, rect, format)</code> и <code>DrawTextEx(..., DRAWTEXTPARAMS*)</code> — вывод в прямоугольник с переносом/выравниванием.</li>
      </ul>

      <h2>2. Понятие, характеристики, семейства и типы шрифтов (слайды 31–32)</h2>
      <p><strong>Шрифт</strong> — множество символов со сходными размерами и начертанием контуров. Параметры: <strong>гарнитура (typeface)</strong> (с засечками / без), <strong>начертание (style)</strong> (полужирный, курсив), <strong>кегль (size)</strong> в пунктах (<code>10 pt = 3.76 мм</code>).</p>
      <p><strong>5 семейств:</strong> <code>Decorative</code> (Wingdings), <code>Modern</code> (Courier New), <code>Roman</code> (Times New Roman), <code>Swiss</code> (Arial), <code>Script</code> (Script MT Bold).</p>
      <p><strong>Типы шрифта (слайд 32):</strong> растровый, векторный, <strong>TrueType</strong> (сплайны 3-го порядка), <strong>OpenType</strong> (сплайны 2-го (Adobe PostScript) или 3-го порядка).</p>

      <h2>3. Физический и логический шрифт (слайды 32–34)</h2>
      <ul>
        <li><strong>Физический</strong> — устанавливаемый файл шрифта. <em>Установка:</em> копировать в <code>C:\\Windows\\Fonts</code> → <code>AddFontResource(lpFilename)</code> → <code>SendMessage</code> с <code>WM_FONTCHANGE</code>. <em>Удаление:</em> <code>RemoveFontResource</code> → удалить файл → <code>WM_FONTCHANGE</code>. <em>Временно:</em> не копировать в Fonts или использовать <code>AddFontMemResourceEx</code> / <code>RemoveFontMemResourceEx</code>.</li>
        <li><strong>Логический</strong> — описание параметров (<code>LOGFONT</code>), запрашиваемое программой у ОС. <em>Создание:</em> <code>CreateFontIndirect</code> / <code>CreateFont</code> → <code>SelectObject</code> → <code>DeleteObject</code>. <em>Поиск:</em> callback-перечисление <code>EnumFonts</code>, <code>EnumFontFamilies</code>, <code>EnumFontFamiliesEx</code>.</li>
      </ul>

      <h2>4. Параметры ширины и высоты (слайды 35–36)</h2>
      <ul>
        <li><strong>Ширина (ABC):</strong> <code>GetCharABCWidths(hdc, first, last, ABC*)</code>, <code>GetCharABCWidthsFloat</code>, <code>GetCharABCWidthsI</code> — интервалы <strong>A</strong> (отступ слева), <strong>B</strong> (ширина глифа), <strong>C</strong> (отступ справа).</li>
        <li><strong>Высота:</strong> <code>GetTextMetrics(hdc, TEXTMETRIC*)</code> и <code>GetOutlineTextMetrics(hdc, cb, OUTLINETEXTMETRIC*)</code> (для TrueType): <code>tmHeight</code>, <code>tmInternalLeading</code>, <code>tmExternalLeading</code>, <code>otmMacAscent</code>, <code>otmMacDescent</code>, <code>otmMacLineGap</code>.</li>
      </ul>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте семейство шрифта с примером со слайда 31:',
      pairs: [
        { left: 'Decorative', right: 'Wingdings (декоративный)' },
        { left: 'Modern', right: 'Courier New (моноширинный)' },
        { left: 'Roman', right: 'Times New Roman (с засечками)' },
        { left: 'Swiss', right: 'Arial (без засечек)' },
        { left: 'Script', right: 'Script MT Bold (рукописный)' }
      ],
      explain: 'Классификация 5 семейств приведена на слайде 31.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое сообщение рассылается после установки или удаления физического шрифта?', options: ['WM_FONTCHANGE', 'WM_PAINT', 'WM_CHAR', 'WM_USER'], answer: 0, explain: 'Слайд 33: вызвать SendMessage с кодом WM_FONTCHANGE.' },
      { type: 'mcq', q: 'К какому семейству шрифтов относится Courier New по слайду 31?', options: ['Modern (моноширинный)', 'Roman', 'Swiss', 'Script'], answer: 0, explain: 'Modern — моноширинный, Roman — с засечками, Swiss — без засечек.' },
      { type: 'input', q: 'Какая структура описывает запрашиваемый программой логический шрифт?', answer: 'LOGFONT', synonyms: ['logfont'], explain: 'Передаётся в CreateFontIndirect().' },
      { type: 'tf', q: 'GetOutlineTextMetrics() применяется для получения расширенных метрик TrueType-шрифта.', answer: true, explain: 'Слайд 36: OUTLINETEXTMETRIC — для шрифта TrueType.' },
      { type: 'mcq', q: 'Какая пара функций временно загружает шрифт прямо из памяти?', options: ['AddFontMemResourceEx / RemoveFontMemResourceEx', 'AddFontResource / RemoveFontResource', 'EnumFonts / EnumFontFamilies', 'TextOut / DrawText'], answer: 0, explain: 'Слайд 33: раздел «Временная установка шрифта».' },
      { type: 'tf', q: 'GetCharABCWidths() возвращает параметры высоты строки (ascent и descent).', answer: false, explain: 'Она возвращает горизонтальные ширины A, B и C глифа.' }
    ],
    oral: [
      'Функции вывода текста (TextOut, ExtTextOut, Poly/TabbedTextOut, DrawText/Ex)',
      'Параметры, 5 семейств и типы шрифтов (растр, вектор, TrueType, OpenType)',
      'Физический шрифт: установка, удаление (WM_FONTCHANGE), временная загрузка',
      'Логический шрифт (LOGFONT): CreateFontIndirect, EnumFontFamilies*',
      'Ширина ABC (GetCharABCWidths*) и высота (GetTextMetrics / GetOutlineTextMetrics)'
    ]
  },

  {
    id: 'q12',
    group: 'exam',
    module: 'm2',
    num: 12,
    code: '12',
    slides: '37–43',
    title: 'Системы координат. Трансформации. Матрица трансформаций. Виды трансформаций и их представление в матрице трансформаций. Преобразования в страничной системе координат. Режимы масштабирования.',
    diagrams: ['coord_spaces'],
    theory: `
      <h2>1. Четыре системы координат (слайд 37)</h2>
      <ol>
        <li><strong>Мировая (world, 2<sup>32</sup>)</strong>: параллельный перенос, масштабирование, отражение, <em>поворот, наклон</em>.</li>
        <li><strong>Логическая / страничная (page, 2<sup>32</sup>)</strong>: устаревшая, на режимах масштабирования (перенос, масштаб, отражение).</li>
        <li><strong>Устройства (device, 2<sup>27</sup>)</strong>: параллельный перенос к началу координат устройства.</li>
        <li><strong>Физическая (physical device)</strong>: например, клиентская область окна на экране.</li>
      </ol>

      <h2>2. Матрица трансформации XFORM (слайды 38–41)</h2>
      <p>Включается расширенный режим: <code>SetGraphicsMode(hdc, GM_ADVANCED)</code>. Функции: <code>SetWorldTransform</code>, <code>ModifyWorldTransform</code>, <code>GetWorldTransform</code>.</p>
      <div class="math-block">
        <span>| x′ y′ 1 | = | x y 1 | ·</span>
        <span class="math-matrix"><span>eM11</span><span>eM12</span><span>0</span><span>eM21</span><span>eM22</span><span>0</span><span>eDx</span><span>eDy</span><span>1</span></span>
      </div>
      <div class="math-block">
        <span>x′ = x·eM11 + y·eM21 + eDx</span><span>;</span><span>y′ = x·eM12 + y·eM22 + eDy</span>
      </div>
      <ul>
        <li><strong>Перенос:</strong> <code>eM11=1, eM22=1, eM12=eM21=0</code>, смещение в <code>eDx, eDy</code>.</li>
        <li><strong>Масштабирование:</strong> диагональ <code>eM11, eM22</code> (остальные 0, кроме 1).</li>
        <li><strong>Отражение (слайд 40):</strong> <code>eM11 = −1, eM22 = −1</code> (центральная инверсия).</li>
        <li><strong>Поворот:</strong> <code>eM11 = cos, eM12 = sin, eM21 = −sin, eM22 = cos</code>.</li>
        <li><strong>Наклон (shear):</strong> <code>eM11 = 1, eM22 = 1</code>, коэффициенты <code>eM12, eM21</code>.</li>
      </ul>

      <h2>3. Страничная система и режимы масштабирования (слайды 42–43)</h2>
      <div class="math-block">
        <span>DX = (LX − XWO) ·</span><span class="math-frac"><span class="math-num">XVE</span><span class="math-den">XWE</span></span><span>+ XVO</span>
        <span>;&nbsp;&nbsp;DY = (LY − YWO) ·</span><span class="math-frac"><span class="math-num">YVE</span><span class="math-den">YWE</span></span><span>+ YVO</span>
      </div>
      <p>Функции: <code>LPtoDP</code>, <code>DPtoLP</code>, смещения <code>SetWindowOrgEx</code>/<code>SetViewportOrgEx</code>, масштаб <code>SetViewportExtEx</code>/<code>SetWindowExtEx</code> (по отдельности смысла не имеют!), режим <code>SetMapMode</code>/<code>GetMapMode</code>.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Режим</th><th>Лог. ед.</th><th>Физ. ед.</th><th>Оси X / Y</th></tr></thead>
        <tbody>
          <tr><td><code>MM_TEXT</code> (default)</td><td>1</td><td>1 pixel</td><td>→ / ↓</td></tr>
          <tr><td><code>MM_LOMETRIC</code> / <code>MM_HIMETRIC</code></td><td>10 / 100</td><td>1 mm</td><td>→ / ↑</td></tr>
          <tr><td><code>MM_LOENGLISH</code> / <code>MM_HIENGLISH</code></td><td>100 / 1000</td><td>1 inch</td><td>→ / ↑</td></tr>
          <tr><td><code>MM_TWIPS</code></td><td>1440</td><td>1 inch</td><td>→ / ↑</td></tr>
          <tr><td><code>MM_ISOTROPIC</code> / <code>MM_ANISOTROPIC</code></td><td>Задаётся</td><td>Задаётся</td><td>→ / ↑</td></tr>
        </tbody>
      </table></div>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте режим SetMapMode с масштабом (слайд 43):',
      pairs: [
        { left: 'MM_TEXT', right: '1 лог. ед. = 1 pixel, ось Y вниз' },
        { left: 'MM_LOMETRIC', right: '10 лог. ед. = 1 мм, ось Y вверх' },
        { left: 'MM_HIMETRIC', right: '100 лог. ед. = 1 мм, ось Y вверх' },
        { left: 'MM_TWIPS', right: '1440 лог. ед. = 1 дюйм, ось Y вверх' },
        { left: 'MM_HIENGLISH', right: '1000 лог. ед. = 1 дюйм, ось Y вверх' }
      ],
      explain: 'Полная таблица 8 режимов дана на слайде 43.'
    },
    quiz: [
      { type: 'input', q: 'Какой флаг передаётся в SetGraphicsMode(), чтобы разрешить мировую матрицу XFORM?', answer: 'GM_ADVANCED', synonyms: ['gm advanced'], explain: 'Слайд 38: SetGraphicsMode(hdc, GM_ADVANCED).' },
      { type: 'mcq', q: 'Какие трансформации поддерживает мировая система, но НЕ поддерживает страничная?', options: ['Поворот и наклон', 'Параллельный перенос', 'Масштабирование', 'Отражение'], answer: 0, explain: 'Слайд 37: поворот и наклон доступны только в world coordinate space.' },
      { type: 'mcq', q: 'Сколько логических единиц соответствует 1 дюйму в режиме MM_TWIPS?', options: ['1440', '1000', '100', '10'], answer: 0, explain: '1440 твипов на дюйм (1/20 типографского пункта).' },
      { type: 'tf', q: 'В режиме MM_TEXT (по умолчанию) ось Y направлена вниз.', answer: true, explain: 'Во всех остальных режимах таблицы слайда 43 ось Y направлена вверх.' },
      { type: 'mcq', q: 'В каких полях struct XFORM задаётся параллельный перенос?', options: ['eDx и eDy', 'eM11 и eM22', 'eM12 и eM21', 'XWO и YWO'], answer: 0, explain: 'Последняя строка матрицы: | eDx eDy 1 |.' },
      { type: 'tf', q: 'Вызов SetWindowExtEx() имеет смысл сам по себе без SetViewportExtEx().', answer: false, explain: 'Слайд 42: «Взятые отдельно, эти функции смысла не имеют».' }
    ],
    oral: [
      '4 системы координат (world 2^32, page 2^32, device 2^27, physical)',
      'GM_ADVANCED, struct XFORM, формулы x′/y′, Set/Modify/GetWorldTransform',
      '5 матриц (перенос, масштаб, отражение, поворот, наклон)',
      'Формула DX/DY в страничной системе и функции OrgEx/ExtEx, LPtoDP/DPtoLP',
      'Таблица 8 режимов SetMapMode'
    ]
  },

  {
    id: 'q13',
    group: 'exam',
    module: 'm2',
    num: 13,
    code: '13',
    slides: '44–45',
    title: 'Понятие ресурсов программ Windows. Виды ресурсов. Операции с ресурсами.',
    diagrams: ['arch_full'],
    theory: `
      <h2>1. Понятие и 15 стандартных видов ресурсов (слайд 44)</h2>
      <p><strong>Ресурсы</strong> — двоичные данные, записываемые прямо в исполняемый модуль приложения (EXE или DLL).</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Категория</th><th>Стандартные виды со слайда 44</th></tr></thead>
        <tbody>
          <tr><td>Графика и интерфейс</td><td><code>Cursor</code> (курсор), <code>Bitmap</code> (картинка), <code>Icon</code> (значок), <code>Menu</code> (меню), <code>Dialog Box</code> (диалог), <code>Font</code> (шрифт)</td></tr>
          <tr><td>Текст и клавиши</td><td><code>String Table</code> (строки), <code>Message Table</code> (сообщения об ошибках), <code>Accelerator Table</code> (горячие клавиши)</td></tr>
          <tr><td>Метаданные и система</td><td><code>Version Information</code>, <code>Plug and Play</code>, <code>VXD</code>, <code>HTML</code>, <code>Side-by-Side Assembly Manifest</code></td></tr>
          <tr><td>Произвольные данные</td><td><code>RCData</code> (двоичные данные пользователя)</td></tr>
        </tbody>
      </table></div>

      <h2>2. Операции с ресурсами исполняемого модуля (слайд 45)</h2>
      <ul>
        <li><strong>Добавление и удаление (обновление файла):</strong>
          <ol>
            <li><code>HANDLE BeginUpdateResource(LPCTSTR pFileName, bool bDeleteExistingResources)</code></li>
            <li><code>bool UpdateResource(hUpdate, lpType, lpName, wLanguage, lpData, cbData)</code></li>
            <li><code>bool EndUpdateResource(hUpdate, bool fDiscard)</code> — сохраняет или отбрасывает изменения.</li>
          </ol>
        </li>
        <li><strong>Загрузка ресурсов из модуля:</strong>
          <ul>
            <li>Поиск и перечисление: <code>FindResourceEx</code>, <code>FindResource</code>, <code>EnumResourceXxx</code> → возвращают <code>HRSRC</code>.</li>
            <li>Загрузка: <code>LoadResource(hModule, hResInfo)</code> (возвращает <code>HGLOBAL</code>), специализированные <code>LoadImage</code>, <code>LoadMenu</code>, <code>LoadXxx</code>.</li>
            <li>Размер: <code>DWORD SizeofResource(hModule, hResInfo)</code>.</li>
          </ul>
        </li>
      </ul>
    `,
    practice: {
      type: 'classify',
      prompt: 'Разделите функции на изменение ресурсов в файле и загрузку ресурсов из модуля:',
      groups: ['Добавление/удаление (обновление)', 'Поиск и загрузка'],
      items: [
        { text: 'BeginUpdateResource()', group: 0 },
        { text: 'UpdateResource()', group: 0 },
        { text: 'EndUpdateResource()', group: 0 },
        { text: 'FindResourceEx()', group: 1 },
        { text: 'LoadResource()', group: 1 },
        { text: 'SizeofResource()', group: 1 }
      ],
      explain: 'Две независимые группы API со слайда 45.'
    },
    quiz: [
      { type: 'mcq', q: 'Какой тип ресурса используется для хранения произвольных двоичных данных?', options: ['RCData', 'String Table', 'Message Table', 'Accelerator Table'], answer: 0, explain: 'Слайд 44: «Двоичные данные — RCData».' },
      { type: 'input', q: 'Какая функция завершает сеанс редактирования ресурсов файла (с параметром fDiscard)?', answer: 'EndUpdateResource', synonyms: ['endupdateresource()'], explain: 'При fDiscard = false изменения записываются в файл.' },
      { type: 'tf', q: 'Манифест Side-by-Side Assembly может храниться как стандартный ресурс внутри EXE.', answer: true, explain: 'Он перечислен среди стандартных ресурсов на слайде 44.' },
      { type: 'mcq', q: 'Какая функция возвращает размер найденного ресурса в байтах?', options: ['SizeofResource()', 'LoadResource()', 'FindResource()', 'EnumResourceXxx()'], answer: 0, explain: 'Принимает HMODULE и HRSRC (слайд 45).' },
      { type: 'mcq', q: 'Что означает параметр bDeleteExistingResources в BeginUpdateResource()?', options: ['Удалить ли существующие ресурсы перед обновлением', 'Удалить ли сам EXE-файл', 'Зашифровать ли данные', 'Перевести ли строки в Unicode'], answer: 0, explain: 'Слайд 45.' },
      { type: 'tf', q: 'FindResourceEx() принимает в том числе идентификатор языка WORD wLanguage.', answer: true, explain: 'Это позволяет хранить локализованные версии ресурсов в одном модуле.' }
    ],
    oral: [
      'Определение ресурсов (двоичные данные в исполняемом модуле)',
      '15 стандартных видов (графика, таблицы, версия, manifest, RCData)',
      'Триада изменения: BeginUpdateResource → UpdateResource → EndUpdateResource',
      'Триада чтения: FindResourceEx/EnumResourceXxx → LoadResource/LoadXxx → SizeofResource'
    ]
  },

  {
    id: 'q14',
    group: 'exam',
    module: 'm3',
    num: 14,
    code: '14',
    coveredBy: 'main2',
    slides: '46–49, 52',
    title: 'Понятие динамически-загружаемой библиотеки. Создание DLL-библиотеки. Использование DLL-библиотеки в программе методом статического импорта процедур. Соглашения о вызовах процедур DLL-библиотеки. Точка входа-выхода DLL-библиотеки.',
    diagrams: ['dll_import'],
    theory: `
      <h2>1. DLL и статический импорт (load-time) (слайды 46–47)</h2>
      <p><strong>DLL</strong> — двоичный модуль ОС с множеством точек входа (код, данные, ресурсы). При <strong>импорте на старте (load-time)</strong> DLL подключается как статическая, но остаётся отдельным файлом и заменяется до старта программы:</p>
      <ul>
        <li>Экспорт в DLL: <code>__declspec(dllexport) int Min(int X, int Y);</code></li>
        <li>Импорт в EXE: добавить DLL/LIB в проект Visual Studio и объявить <code>__declspec(dllimport) int Min(int X, int Y);</code></li>
        <li>При сборке DLL создаётся статическая <strong>библиотека импорта <code>.lib</code></strong>, включаемая в EXE и содержащая <em>код вызова</em> функции из DLL.</li>
      </ul>

      <h2>2. Соглашения о вызовах и DEF-файл (слайды 48–49)</h2>
      <p><code>__cdecl</code> (стек справа налево, чистит <em>вызывающая</em>); <code>__stdcall</code> (справа налево, чистит <em>вызванная</em> — стандарт DLL Windows); <code>__pascal</code> (прямой порядок, чистит вызванная); <code>__fastcall</code>/<code>__register</code> (регистры, не стандартизовано — не для DLL).</p>
      <p>В VS при <code>__stdcall</code> имя декорируется как <code>_Имя@Байты</code> (пример: <code>_Min@8</code>; в C++ нужен <code>extern "C"</code>). При наличии текстового <strong>DEF-файла</strong> (<code>EXPORTS Min Max</code>) компилятор берёт имена из него.</p>

      <h2>3. Точка входа-выхода DllMain (слайд 52)</h2>
      <p><code>bool WINAPI DllMain(HINSTANCE hinstDLL, DWORD fdwReason, LPVOID lpvReserved)</code> (имя не закреплено): <code>DLL_PROCESS_ATTACH</code>, <code>DLL_THREAD_ATTACH</code> (не для 1-го потока), <code>DLL_THREAD_DETACH</code>, <code>DLL_PROCESS_DETACH</code>. Можно вызывать <strong>только функции Kernel32.dll</strong> (нельзя <code>LoadLibrary/Ex</code> и другие DLL). При <code>TerminateProcess</code> / <code>TerminateThread</code> функция <code>DllMain</code> <strong>не вызывается</strong>!</p>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте соглашение о вызовах или событие DllMain с его характеристикой:',
      pairs: [
        { left: '__cdecl', right: 'Параметры справа налево, стек чистит вызывающий' },
        { left: '__stdcall', right: 'Справа налево, стек чистит вызванный; стандарт WinAPI' },
        { left: '__pascal', right: 'Параметры в прямом порядке, стек чистит вызванный' },
        { left: 'DLL_PROCESS_ATTACH', right: 'Первая загрузка DLL каким-либо потоком' },
        { left: 'DLL_THREAD_ATTACH', right: 'Подключение нового потока (не для первого)' }
      ],
      explain: 'По материалам слайдов 48 и 52.'
    },
    quiz: [
      { type: 'mcq', q: 'Что содержит статическая библиотека импорта .lib, создаваемая вместе с DLL?', options: ['Код вызова функций из DLL', 'Полную реализацию функций', 'Все ресурсы Windows', 'Отладочный дамп памяти'], answer: 0, explain: 'Слайд 47: «содержит код вызова функции Min из DLL-библиотеки».' },
      { type: 'input', q: 'Какое ключевое слово нужно добавить в C++, чтобы __stdcall имя _Min@8 не искажалось правилами C++?', answer: 'extern "C"', synonyms: ['extern c'], explain: 'Слайд 49.' },
      { type: 'tf', q: 'Соглашение __fastcall рекомендуется для экспорта функций в DLL, чтобы ускорить вызовы.', answer: false, explain: 'Слайд 48: «Не используется при создании DLL, поскольку не стандартизировано».' },
      { type: 'mcq', q: 'Какую библиотеку разрешено вызывать внутри DllMain по слайду 52?', options: ['Только Kernel32.dll (без LoadLibrary/Ex)', 'User32.dll и Gdi32.dll', 'Любые DLL через LoadLibrary', 'Advapi32.dll'], answer: 0, explain: 'Вызов других DLL и LoadLibrary может нарушить порядок инициализации.' },
      { type: 'tf', q: 'Текстовый DEF-файл позволяет задать точные имена экспортируемых процедур без декорирования.', answer: true, explain: 'Слайд 49: раздел EXPORTS.' },
      { type: 'mcq', q: 'Когда вызывается сценарий DLL_PROCESS_DETACH?', options: ['При упорядоченном завершении процесса (напр. ExitProcess)', 'При вызове TerminateProcess', 'При создании первого потока', 'Только при ошибке сборки'], answer: 0, explain: 'TerminateProcess не вызывает DllMain.' }
    ],
    oral: [
      'Определение DLL и суть load-time импорта (__declspec(dllexport/dllimport), .lib)',
      '4 соглашения о вызовах и таблица очистки стека',
      'Декорирование _Min@8, extern "C" и DEF-файл',
      'DllMain: 4 сценария, ограничения Kernel32.dll, TerminateProcess/Thread'
    ]
  },

  {
    id: 'q15',
    group: 'exam',
    module: 'm3',
    num: 15,
    code: '15',
    coveredBy: 'main2',
    slides: '46, 50–51',
    title: 'Понятие динамически-загружаемой библиотеки. Создание DLL-библиотеки. Использование DLL-библиотеки в программе методом динамический импорта процедур.',
    diagrams: ['dll_import'],
    theory: `
      <h2>1. Суть динамического импорта (run-time) (слайд 46)</h2>
      <p>При импорте во время работы программы (<strong>run-time</strong>) приложение не линкуется с библиотекой импорта <code>.lib</code>: оно само загружает DLL в память при необходимости, вручную находит адреса нужных функций, вызывает их по указателю и выгружает модуль.</p>

      <h2>2. API загрузки, поиска и освобождения (слайды 50–51)</h2>
      <ul>
        <li><code>HMODULE LoadLibrary(LPCTSTR lpFileName)</code> — загрузить DLL в память.</li>
        <li><code>HMODULE LoadLibraryEx(lpFileName, hFile, dwFlags)</code> — расширенная загрузка (с флагами).</li>
        <li><code>HMODULE GetModuleHandle(LPCTSTR lpModuleName)</code> / <code>GetModuleHandleEx</code> — получить описатель уже загруженного модуля.</li>
        <li><code>DWORD GetModuleFileName(hModule, lpFilename, nSize)</code> — получить полный путь к модулю.</li>
        <li><code>void* GetProcAddress(HMODULE hModule, LPCSTR lpProcName)</code> — получить адрес экспортируемой функции (строка всегда ANSI — <code>LPCSTR</code>!).</li>
        <li><code>bool FreeLibrary(HMODULE hModule)</code> / <code>FreeLibraryAndExitThread</code> — выгрузить DLL (уменьшить счётчик ссылок).</li>
      </ul>
      <pre><code>typedef int (__stdcall TMin)(int x, int y); // на слайде 51 пометка: добавить __stdcall!
HMODULE hMod = LoadLibrary(TEXT("MyDll.dll"));
if (hMod) {
  TMin* pMin = (TMin*)GetProcAddress(hMod, "_Min@8");
  if (pMin) { int a = pMin(10, 20); }
  FreeLibrary(hMod);
}</code></pre>
      <div class="callout callout-mnemonic"><div class="callout-title">💡 Плюсы run-time</div>Программа запустится даже без необязательной DLL (можно реализовать плагины), гибко выбирает версию и подгружает модуль только по требованию. Минус — больше ручного кода и строгая обязанность совпасть по соглашению о вызовах (<code>__stdcall</code>).</div>
    `,
    practice: {
      type: 'order',
      prompt: 'Расставьте действия при динамическом (run-time) импорте функции из DLL:',
      steps: [
        'Описать тип указателя на функцию с точным соглашением (__stdcall)',
        'Загрузить DLL вызовом LoadLibrary() и проверить hModule != NULL',
        'Получить адрес функции через GetProcAddress(hModule, "_Min@8")',
        'Проверить указатель и вызвать функцию pMin(10, 20)',
        'Освободить библиотеку вызовом FreeLibrary(hModule)'
      ],
      explain: 'Классический цикл run-time импорта со слайдов 50–51.'
    },
    quiz: [
      { type: 'mcq', q: 'Какой тип имеет имя функции lpProcName в GetProcAddress()?', options: ['LPCSTR (ANSI-строка)', 'LPCWSTR (всегда Unicode)', 'UNICODE_STRING*', 'DWORD'], answer: 0, explain: 'Слайд 51: void* GetProcAddress(HMODULE hModule, LPCSTR lpProcName).' },
      { type: 'mcq', q: 'Какая функция позволяет получить HMODULE уже загруженной библиотеки без увеличения счётчика ссылок?', options: ['GetModuleHandle()', 'LoadLibrary()', 'FreeLibrary()', 'GetModuleFileName()'], answer: 0, explain: 'LoadLibrary загружает и увеличивает счётчик; GetModuleHandle только ищет уже загруженный модуль.' },
      { type: 'tf', q: 'Если при run-time импорте забыть __stdcall в typedef для __stdcall-функции DLL, стек будет повреждён.', answer: true, explain: 'Вызывающая и вызываемая стороны по-разному очистят стек (на это указывает комментарий слайда 51!).' },
      { type: 'input', q: 'Какая функция выгружает DLL из адресного пространства процесса?', answer: 'FreeLibrary', synonyms: ['freelibrary()'], explain: 'Также существует FreeLibraryAndExitThread.' },
      { type: 'tf', q: 'Для run-time импорта обязательно подключать библиотеку импорта .lib в проект клиента.', answer: false, explain: 'В этом главное преимущество динамического импорта: .lib не нужна.' },
      { type: 'mcq', q: 'Какое преимущество даёт run-time импорт перед load-time?', options: ['Возможность загружать плагины по требованию и обрабатывать отсутствие DLL', 'Автоматический вызов без указателей', 'Не требуется проверять соглашение о вызовах', 'Работает быстрее, чем обычный вызов'], answer: 0, explain: 'Run-time позволяет гибко управлять загрузкой в ходе выполнения.' }
    ],
    oral: [
      'Отличие run-time от load-time импорта (без .lib)',
      'Функции LoadLibrary/Ex, GetModuleHandle/Ex, GetModuleFileName, FreeLibrary/AndExitThread',
      'GetProcAddress (LPCSTR, учёт декорированного имени _Min@8)',
      'Обязательность указания __stdcall в typedef',
      'Сравнение плюсов и минусов обоих способов'
    ]
  },

  {
    id: 'q16',
    group: 'exam',
    module: 'm3',
    num: 16,
    code: '16',
    coveredBy: 'main2',
    slides: '46, 49, 53–54',
    title: 'Понятие динамически-загружаемой библиотеки. Создание в DLL-библиотеке разделяемых между приложениями глобальных данных. Разделы импорта и экспорта DLL-библиотеки. Переадресация вызовов процедур DLL-библиотек к другим DLL-библиотекам. Исключение конфликта версий DLL.',
    diagrams: ['dll_import'],
    theory: `
      <h2>1. Разделяемые глобальные данные (shared data) (слайд 53)</h2>
      <p>По умолчанию каждый процесс получает свою копию глобальных переменных DLL. Чтобы разделить переменную между всеми процессами, загружающими DLL, её помещают в именованную секцию с атрибутом <code>shared</code>:</p>
      <pre><code>#pragma section("mysection", read, write, shared)
__declspec(allocate("mysection")) int Number = 0;</code></pre>

      <h2>2. Разделы импорта/экспорта и переадресация (слайды 47, 49, 53)</h2>
      <ul>
        <li><strong>Раздел экспорта</strong> перечисляет функции, предоставляемые DLL наружу (через <code>__declspec(dllexport)</code> или <code>DEF</code>-файл). <strong>Раздел импорта</strong> модуля содержит список DLL и процедур, которые он запрашивает (при load-time заполняется по <code>.lib</code>).</li>
        <li><strong>Переадресация (export forwarding)</strong> позволяет экспортировать имя <code>MyProc</code>, которое сразу пересылает вызов в <code>OtherProc</code> другой библиотеки <code>OtherDll</code>:
          <pre><code>#pragma comment(linker, "/export:MyProc=OtherDll.OtherProc")</code></pre>
        </li>
        <li><strong>Просмотр раздела экспорта:</strong> <code>C:\\&gt;dumpbin -exports MyDll.dll</code> (из Developer Command Prompt for VS).</li>
      </ul>

      <h2>3. Исключение конфликта версий DLL (DLL redirection) (слайд 54)</h2>
      <p>Пример проблемы: <code>c:\\myapp\\myapp.exe</code> по ошибке грузит старую <code>c:\\program files\\common files\\system\\mydll.dll</code> вместо новой из своей папки. Три решения со слайда 54:</p>
      <ol>
        <li>Создать <strong>пустой файл</strong> <code>c:\\myapp\\myapp.exe.local</code> — будет грузиться <code>c:\\myapp\\mydll.dll</code>.</li>
        <li>Создать <strong>каталог</strong> <code>c:\\myapp\\myapp.exe.local</code> — будет грузиться <code>c:\\myapp\\myapp.exe.local\\mydll.dll</code>.</li>
        <li>Создать <strong>файл манифеста</strong> для приложения (Side-by-Side) — в этом случае файлы/каталоги <code>.local</code> будут <strong>игнорироваться</strong>!</li>
      </ol>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте механизм DLL с синтаксисом или правилом (слайды 53–54):',
      pairs: [
        { left: 'Разделяемые данные', right: '#pragma section(..., read, write, shared)' },
        { left: 'Переадресация экспорта', right: '#pragma comment(linker, "/export:MyProc=OtherDll.OtherProc")' },
        { left: 'Просмотр экспорта', right: 'dumpbin -exports MyDll.dll' },
        { left: 'Пустой файл myapp.exe.local', right: 'Загрузка mydll.dll из каталога myapp' },
        { left: 'Наличие манифеста', right: 'Механизм .local полностью игнорируется' }
      ],
      explain: 'Все 5 пунктов взяты напрямую со слайдов 53 и 54.'
    },
    quiz: [
      { type: 'mcq', q: 'Какой атрибут секции в #pragma section делает глобальную переменную DLL общей для всех процессов?', options: ['shared', 'public', 'static', 'global'], answer: 0, explain: 'Слайд 53: #pragma section("mysection", read, write, shared).' },
      { type: 'input', q: 'Какое расширение имеет файл или каталог перенаправления DLL (например, myapp.exe.____)?', answer: 'local', synonyms: ['.local', 'myapp.exe.local'], explain: 'Слайд 54.' },
      { type: 'tf', q: 'Если к приложению подключён файл манифеста, перенаправление через myapp.exe.local имеет приоритет над манифестом.', answer: false, explain: 'Наоборот: при наличии манифеста .local игнорируется.' },
      { type: 'mcq', q: 'Что делает директива /export:MyProc=OtherDll.OtherProc?', options: ['Переадресует вызов MyProc к процедуре OtherProc в OtherDll', 'Удаляет OtherDll с диска', 'Кэширует DLL в памяти', 'Меняет соглашение о вызовах'], answer: 0, explain: 'В разделе экспорта создаётся запись-переадресация (export forwarding).' },
      { type: 'mcq', q: 'Какая команда позволяет вывести таблицу экспорта MyDll.dll?', options: ['dumpbin -exports MyDll.dll', 'reg.exe query MyDll.dll', 'bcdedit /exports', 'kd.exe MyDll.dll'], answer: 0, explain: 'Доступна в Developer Command Prompt for Visual Studio.' },
      { type: 'tf', q: 'Если создан каталог c:\\myapp\\myapp.exe.local, загрузчик ищет библиотеку внутри этого каталога.', answer: true, explain: 'Слайд 54: будет грузиться c:\\myapp\\myapp.exe.local\\mydll.dll.' }
    ],
    oral: [
      'Директивы создания shared data (#pragma section + __declspec(allocate))',
      'Разделы импорта и экспорта, утилита dumpbin -exports',
      'Переадресация экспорта (/export:MyProc=OtherDll.OtherProc)',
      '3 варианта решения конфликта версий DLL (файл .local, папка .local, манифест)'
    ]
  },

  {
    id: 'q17',
    group: 'exam',
    module: 'm3',
    num: 17,
    code: '17',
    slides: '55–57',
    title: 'Понятие объекта ядра ОС Windows. Виды объектов ядра. Атрибуты защиты объекта ядра. Дескриптор защиты объекта ядра. Создание и удаление объектов ядра.',
    diagrams: ['object_mem'],
    theory: `
      <h2>1. Три класса объектов и список объектов ядра (слайд 55)</h2>
      <p>Классы: <strong>User Objects</strong> (окна), <strong>GDI Objects</strong> (графика), <strong>Kernel Objects</strong> (объекты ядра). Перечень объектов ядра с атрибутами защиты (слайд 55):</p>
      <ul>
        <li><code>Access Token</code>, <code>Communications device</code>, <code>Console input</code>, <code>Console screen buffer</code>, <code>Desktop</code>, <code>Directory</code></li>
        <li><code>Event</code>, <code>File</code>, <code>File mapping</code>, <code>Job</code>, <code>Mailslot</code>, <code>Mutex</code>, <code>Pipe</code></li>
        <li><code>Process</code>, <code>Registry key</code>, <code>Semaphore</code>, <code>Socket</code>, <code>Thread</code>, <code>Timer</code>, <code>Window station</code></li>
      </ul>

      <h2>2. Атрибуты и дескриптор защиты (слайд 56)</h2>
      <pre><code>struct SECURITY_ATTRIBUTES {
  DWORD nLength;               // размер структуры
  void* lpSecurityDescriptor;  // указатель на SECURITY_DESCRIPTOR
  bool  bInheritHandle;        // наследуется ли описатель дочерними процессами
};</code></pre>
      <p><strong>Дескриптор защиты (<code>SECURITY_DESCRIPTOR</code>)</strong> включает 4 компонента:</p>
      <ul>
        <li><strong>Owner SID</strong> (идентификатор владельца) и <strong>Primary group SID</strong> (основная группа).</li>
        <li><strong>DACL</strong> (Discretionary Access Control List) — избирательный список контроля доступа (кому разрешено/запрещено).</li>
        <li><strong>SACL</strong> (System Access Control List) — системный список контроля доступа (аудит событий).</li>
      </ul>
      <p>API: <code>InitializeSecurityDescriptor(pSD, dwRevision)</code>, <code>SetSecurityDescriptorXxx</code>, <code>GetSecurityDescriptorXxx</code>.</p>

      <h2>3. Создание, наследование и удаление (слайд 57)</h2>
      <ul>
        <li><code>CreateXxx(SECURITY_ATTRIBUTES*, …, lpName)</code> — создать новый (именованный или безымянный).</li>
        <li><code>OpenXxx(dwDesiredAccess, bInheritHandle, lpName)</code> — открыть существующий именованный объект.</li>
        <li><code>DuplicateHandle(hSrcProc, hSrc, hTgtProc, &amp;hTgt, dwAccess, bInherit, dwOpts)</code> — копировать описатель (в т. ч. в другой процесс).</li>
        <li><code>SetHandleInformation</code> / <code>GetHandleInformation</code> — флаги <code>HANDLE_FLAG_INHERIT</code> и <code>HANDLE_FLAG_PROTECT_FROM_CLOSE</code>.</li>
        <li><code>CloseHandle(hObject)</code> — закрыть описатель (объект удалится, когда исчезнут все ссылки на него).</li>
      </ul>
    `,
    practice: {
      type: 'match',
      prompt: 'Сопоставьте элемент защиты объекта ядра с его ролью (слайд 56):',
      pairs: [
        { left: 'bInheritHandle', right: 'Разрешает наследование описателя дочерними процессами' },
        { left: 'Owner SID', right: 'Идентификатор владельца объекта' },
        { left: 'DACL', right: 'Список разрешений и запретов доступа' },
        { left: 'SACL', right: 'Список правил аудита обращений к объекту' },
        { left: 'DuplicateHandle()', right: 'Передаёт/копирует handle между процессами' }
      ],
      explain: 'Компоненты SECURITY_ATTRIBUTES и SECURITY_DESCRIPTOR из слайдов 56–57.'
    },
    quiz: [
      { type: 'mcq', q: 'Какой компонент SECURITY_DESCRIPTOR отвечает за аудит доступа к объекту?', options: ['SACL', 'DACL', 'Owner SID', 'bInheritHandle'], answer: 0, explain: 'DACL — права доступа, SACL — аудит (System Access Control List).' },
      { type: 'tf', q: 'К объектам ядра относятся Mutex, File mapping, Registry key и Window station.', answer: true, explain: 'Все четыре указаны в таблице на слайде 55.' },
      { type: 'mcq', q: 'Какой флаг защищает описатель от случайного закрытия через CloseHandle?', options: ['HANDLE_FLAG_PROTECT_FROM_CLOSE', 'HANDLE_FLAG_INHERIT', 'CS_OWNDC', 'CREATE_SUSPENDED'], answer: 0, explain: 'Слайд 57: устанавливается через SetHandleInformation().' },
      { type: 'input', q: 'Как называется функция, инициализирующая новый пустой дескриптор защиты SECURITY_DESCRIPTOR?', answer: 'InitializeSecurityDescriptor', synonyms: ['initializesecuritydescriptor()'], explain: 'Принимает PSECURITY_DESCRIPTOR и DWORD dwRevision.' },
      { type: 'tf', q: 'Функция OpenXxx() используется для создания нового безымянного объекта ядра.', answer: false, explain: 'OpenXxx открывает уже существующий объект по имени lpName; создаёт — CreateXxx.' },
      { type: 'mcq', q: 'Сколько основных классов объектов выделено на слайде 55?', options: ['3 (User, GDI, Kernel)', '2 (Process, Thread)', '4 (File, Pipe, Socket, Key)', '5 (по числу пулов)'], answer: 0, explain: 'User Objects, GDI Objects и Kernel Objects.' }
    ],
    oral: [
      '3 класса объектов и перечень объектов ядра (слайд 55)',
      'SECURITY_ATTRIBUTES (3 поля) и SECURITY_DESCRIPTOR (4 поля: Owner/Group SID, DACL, SACL)',
      'InitializeSecurityDescriptor, Set/GetSecurityDescriptorXxx',
      'CreateXxx, OpenXxx, DuplicateHandle, Set/GetHandleInformation, CloseHandle'
    ]
  },

  {
    id: 'q18',
    group: 'exam',
    module: 'm3',
    num: 18,
    code: '18',
    slides: '58–61',
    title: 'Проецирование файлов в память. Отличие в механизме проецирования файлов в память в ОС Windows и UNIX/Linux. Действия по проецированию файла в память.',
    diagrams: ['file_mapping'],
    theory: `
      <h2>1. Постановка задачи и реализация (слайд 58)</h2>
      <p><strong>Цель:</strong> закрепить за началом файла адрес в виртуальной памяти и читать/писать файл обычными операциями чтения/записи байтов ОЗУ. Поскольку файл может быть больше RAM, он делится на <strong>страницы</strong>; подгружаются только страницы, к которым идёт обращение (требуется аппаратная поддержка виртуальной памяти).</p>
      <p><strong>Важно:</strong> при проецировании файлов <strong>файл подкачки (<code>pagefile.sys</code>) не затрагивается</strong> — в таблице страниц хранится прямая ссылка на исходный файл на диске!</p>

      <h2>2. Отличие Windows от UNIX/Linux (слайд 59)</h2>
      <ul>
        <li><strong>Windows (двухуровневое):</strong> <em>Файл</em> → <strong>Проекция файла (Section Object)</strong> → <em>Окно проекции (View)</em>.</li>
        <li><strong>UNIX / Linux (одноуровневое):</strong> <em>Файл</em> → <em>Окно проекции</em> (<code>mmap</code>).</li>
      </ul>

      <h2>3. Пошаговые действия в Windows (слайды 60–61)</h2>
      <ol class="steps-list">
        <li><div><strong>Создать/открыть файл</strong>: <code>HANDLE CreateFile(lpFileName, dwDesiredAccess, dwShareMode, lpSA, dwCreationDisposition, dwFlagsAndAttributes, hTemplateFile)</code>.</div></li>
        <li><div><strong>Создать объект ядра «проекция файла»</strong>: <code>HANDLE CreateFileMapping(hFile, lpAttributes, flProtect, dwMaxSizeHigh, dwMaxSizeLow, lpName)</code> (или <code>CreateFileMappingNuma</code>).</div></li>
        <li><div><strong>Создать окно проекции</strong>: <code>void* MapViewOfFileEx(hMapping, dwAccess, offHigh, offLow, bytesToMap, lpBaseAddress)</code> (или <code>MapViewOfFile</code>).</div></li>
        <li><div><strong>Работа с памятью</strong> и при нужде сброс на диск: <code>bool FlushViewOfFile(lpBaseAddress, dwBytesToFlush)</code>.</div></li>
        <li><div><strong>Закрыть окно проекции</strong>: <code>bool UnmapViewOfFile(lpBaseAddress)</code>.</div></li>
        <li><div><strong>Закрыть описатели</strong>: <code>bool CloseHandle(hMapping)</code> и <code>CloseHandle(hFile)</code>.</div></li>
      </ol>
      <div class="callout callout-note"><div class="callout-title">📌 Пометка по слайду 59</div>На исходном рисунке слайда 59 надписи на стрелках перекрыты прямоугольниками, но схема ясно показывает 3 блока для Windows (Файл → Проекция файла → Окно проекции) и 2 блока для UNIX/Linux (Файл → Окно проекции).</div>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте шаги проецирования файла в память в ОС Windows:',
      steps: [
        'Открыть/создать объект ядра файл через CreateFile()',
        'Создать объект проекции файла (Section) через CreateFileMapping()',
        'Спроецировать окно в адресное пространство через MapViewOfFile()',
        'Синхронизировать изменения с диском через FlushViewOfFile()',
        'Закрыть окно проекции через UnmapViewOfFile()',
        'Закрыть описатели проекции и файла через CloseHandle()'
      ],
      explain: 'Последовательность API из слайдов 60–61.'
    },
    quiz: [
      { type: 'tf', q: 'При проецировании обычного файла в память его страницы сбрасываются в pagefile.sys.', answer: false, explain: 'Слайд 58: файл подкачки не затрагивается — в таблице страниц хранится ссылка на сам файл.' },
      { type: 'mcq', q: 'Сколько уровней имеет механизм проецирования файлов в Windows (слайд 59)?', options: ['2 (файл → проекция → окно проекции)', '1 (файл → окно проекции)', '3 (файл → куча → пул → окно)', '4'], answer: 0, explain: 'В UNIX/Linux — 1 уровень, в Windows — 2 (есть промежуточный Section Object).' },
      { type: 'input', q: 'Какая функция сбрасывает изменённые страницы окна проекции обратно на диск?', answer: 'FlushViewOfFile', synonyms: ['flushviewoffile()'], explain: 'Слайд 61.' },
      { type: 'mcq', q: 'Какая функция закрывает окно проекции (но не закрывает объект файла)?', options: ['UnmapViewOfFile()', 'CloseHandle()', 'DeleteObject()', 'FreeLibrary()'], answer: 0, explain: 'UnmapViewOfFile отменяет отображение адреса, затем CloseHandle закрывает handles.' },
      { type: 'mcq', q: 'Чем MapViewOfFileEx отличается от MapViewOfFile?', options: ['Позволяет указать желаемый базовый адрес lpBaseAddress', 'Не требует объекта проекции', 'Пишет в реестр', 'Работает только с DDB'], answer: 0, explain: 'Последний параметр MapViewOfFileEx — void* lpBaseAddress.' },
      { type: 'tf', q: 'Спроецированный файл может быть значительно больше объёма физической оперативной памяти.', answer: true, explain: 'Адресное пространство файла виртуально; в ОЗУ грузятся только запрашиваемые страницы.' }
    ],
    oral: [
      'Идея file mapping и постраничная подгрузка (почему pagefile.sys не используется)',
      'Отличие Windows (двухуровневое) от UNIX/Linux (одноуровневое)',
      'Полный цикл функций: CreateFile → CreateFileMapping(Numa) → MapViewOfFile(Ex) → FlushViewOfFile → UnmapViewOfFile → CloseHandle'
    ]
  },

  {
    id: 'q19',
    group: 'exam',
    module: 'm3',
    num: 19,
    code: '19',
    slides: '62–65',
    title: 'Современные многопроцессорные архитектуры SMP и NUMA. Многоуровневое кэширование памяти в современных процессорах. Проблема перестановки операций чтения и записи в архитектурах с ослабленной моделью памяти. Способы решения проблемы перестановки операций чтения и записи.',
    diagrams: ['smp_numa'],
    theory: `
      <h2>1. Архитектуры SMP и NUMA (слайд 62)</h2>
      <ul>
        <li><strong>SMP (Symmetric Multi-Processor)</strong>: процессоры равноправны и обращаются к единой общей памяти через общую шину (<code>Bus</code>) — одинаковая задержка доступа.</li>
        <li><strong>NUMA (Non-Uniform Memory Access)</strong>: узлы имеют собственные CPU и локальную память; узлы соединены через маршрутизатор (<code>Router</code>). Доступ к локальной памяти быстрее удалённого.</li>
      </ul>

      <h2>2. Многоуровневое кэширование (слайд 63)</h2>
      <p>Уровни кэша: <strong>L1</strong> и <strong>L2</strong> (на каждое ядро), <strong>L3</strong> (общий на кристалл CPU). Кэши разных CPU бывают <em>когерентными</em> и <em>некогерентными</em>; при некогерентности возможна перестановка видимых операций чтения/записи.</p>

      <h2>3. Проблема перестановки операций (слайд 64)</h2>
      <p>Причины: 1) оптимизации компилятора; 2) кэширование / буферы в процессоре. Пример снятия блокировки:</p>
      <pre><code>LOAD  [&amp;value], %o0   // загрузить переменную
ADD   %o0, 1, %o0     // увеличить на 1
STORE %o0, [&amp;value]   // записать новое значение
STORE 0, [&amp;lock]      // отпустить блокировку</code></pre>
      <p>На архитектурах с <strong>ослабленной моделью памяти (weak memory ordering)</strong> другой CPU может увидеть снятие блокировки (<code>lock == 0</code>) <em>раньше</em>, чем новое <code>value</code>, захватить замок и прочитать старое значение!</p>

      <h2>4. Решения и модель TSO (слайд 65)</h2>
      <ul>
        <li><strong>Синхронизация кэшей (cache coherence)</strong>.</li>
        <li><strong>Барьеры памяти (memory barrier / memory fence)</strong> — инструкция <code>MEMORYBARRIER</code> между <code>STORE %o0, [&amp;value]</code> и <code>STORE 0, [&amp;lock]</code> запрещает перестановку через границу.</li>
        <li>В процессорах <strong>x86 и SPARC</strong> действует строгая модель <strong>strong memory ordering</strong> — <strong>TSO (Total Store Ordering)</strong>: чтения упорядочены относительно предыдущих чтений (могут «проглядеть» прошлые записи); записи упорядочены относительно предыдущих чтений и записей (не могут их «проглядеть»).</li>
      </ul>
    `,
    practice: {
      type: 'case',
      prompt: 'Кейс: перестановка записи на многопроцессорной системе',
      scenario: 'В критической секции на архитектуре со слабой моделью памяти выполняется: value = value + 1; lock = 0;. Иногда второй поток на другом ядре захватывает lock и видит старое значение value. Объясните причину и укажите решение по слайдам 64–65.',
      hint: 'Вспомните про порядок видимости двух операций STORE и инструкцию-разделитель.',
      solution: '<p><strong>Причина:</strong> компилятор или некогерентный кэш процессора при weak memory ordering может сделать запись <code>lock = 0</code> видимой другим CPU раньше записи нового <code>value</code>.</p><p><strong>Решение:</strong> обеспечить когерентность кэшей и вставить <strong>барьер памяти (memory barrier / memory fence)</strong> между записью <code>value</code> и записью <code>lock = 0</code>, чтобы гарантировать порядок видимости операций.</p>'
    },
    quiz: [
      { type: 'mcq', q: 'Какой элемент соединяет узлы памяти в схеме NUMA на слайде 62?', options: ['Router (маршрутизатор)', 'Единая шина памяти без разделения', 'IDT', 'Local APIC'], answer: 0, explain: 'В NUMA шины узлов соединены через Router.' },
      { type: 'input', q: 'Как называется строгая модель памяти с упорядочением записей в x86 и SPARC (аббревиатура)?', answer: 'TSO', synonyms: ['total store ordering'], explain: 'Слайд 65: Total Store Ordering (TSO).' },
      { type: 'tf', q: 'При TSO операции записи (STORE) могут «проглядеть» предыдущие чтения и записи.', answer: false, explain: 'Слайд 65: записи не могут «проглядеть» предыдущие чтения и записи (а вот чтения могут «проглядеть» прошлые записи).' },
      { type: 'mcq', q: 'Назовите две причины перестановки операций чтения/записи со слайда 64.', options: ['Оптимизации компилятора и кэш в процессоре', 'Только сбой диска и фрагментация', 'Нехватка handle и потоков', 'Вызов WinMain и WndProc'], answer: 0, explain: 'Обе причины указаны в начале слайда 64.' },
      { type: 'mcq', q: 'Какая инструкция на слайде 65 разделяет STORE value и STORE lock?', options: ['MEMORYBARRIER (memory fence)', 'RET', 'SYSCALL', 'INT 0x2E'], answer: 0, explain: 'Барьер памяти запрещает перестановку операций записи через границу.' },
      { type: 'tf', q: 'На схеме кэширования (слайд 63) кэш L3 является общим для ядер внутри одного CPU.', answer: true, explain: 'L1 и L2 — на каждом ядре, L3 (8 MB) — общий на CPU.' }
    ],
    oral: [
      'Отличие SMP от NUMA (единая шина vs локальные узлы и Router)',
      'Уровни кэша L1/L2/L3 и когерентность',
      'Пример LOAD/ADD/STORE value/STORE lock и weak memory ordering',
      'Решения: cache coherence и memory barrier (memory fence)',
      'TSO (Total Store Ordering) в x86 и SPARC'
    ]
  },

  {
    id: 'q20',
    group: 'exam',
    module: 'm4',
    num: 20,
    code: '20',
    coveredBy: 'main3',
    slides: '66–69',
    title: 'Средства распараллеливания вычислений в ОС Windows. Понятия процесса и потока. Достоинства и недостатки процессов и потоков. Создание и завершение процесса. Запуск процессов по цепочке.',
    diagrams: ['proc_thread'],
    theory: `
      <h2>1. Процесс и поток: плюсы и минусы (слайд 66)</h2>
      <p><strong>Процесс</strong> — выполняемая программа с собственным виртуальным адресным пространством, кодом, данными и ресурсами ОС. Надёжен (сбой изолирован), но менее эффективен (обмен через <strong>IPC</strong>).</p>
      <p><strong>Поток (нить)</strong> — выполняемая подпрограмма внутри процесса, разделяющая ресурсы процесса. Эффективен (расход памяти — в основном стек; максимальная скорость через общую память), но менее надёжен (авария потока рушит процесс и портит общие данные).</p>

      <h2>2. Создание процесса и поиск EXE (слайды 67–68)</h2>
      <p>Основная функция: <code>bool CreateProcess(lpAppName, lpCmdLine, lpProcessAttributes, lpThreadAttributes, bInheritHandles, dwCreationFlags, lpEnvironment, lpCurrentDirectory, lpStartupInfo, lpProcessInformation)</code>. Альтернативы: <code>CreateProcessAsUser</code>, <code>LogonUser</code>, <code>CreateProcessWithLogonW</code>, <code>CreateProcessWithTokenW</code>, <code>ShellExecute</code>.</p>
      <p><strong>Поиск EXE:</strong> 1) каталог EXE вызывающего → 2) текущий каталог → 3) системный каталог Windows → 4) основной каталог Windows → 5) каталоги <code>PATH</code>.</p>
      <p><code>STARTUPINFO</code> задаёт параметры окна/консоли и <code>hStdInput/Output/Error</code>. <code>PROCESS_INFORMATION</code> возвращает <code>hProcess</code>, <code>hThread</code>, <code>dwProcessId</code>, <code>dwThreadId</code>.</p>

      <h2>3. Завершение и запуск по цепочке (слайд 69)</h2>
      <ul>
        <li><code>GetCurrentProcess()</code> / <code>GetCurrentThread()</code> — псевдоописатели (<code>CloseHandle</code> ничего не делает); <code>GetCurrentProcessId()</code> / <code>GetCurrentThreadId()</code>.</li>
        <li><code>ExitProcess(uExitCode)</code> (код возврата всех потоков), <code>TerminateProcess(hProcess, exitCode)</code>, <code>GetExitCodeProcess(hProcess, &amp;code)</code>, <code>WaitForInputIdle(hProcess, ms)</code>.</li>
      </ul>
      <pre><code>CreateProcess(..., &amp;pi);
CloseHandle(pi.hThread);
WaitForSingleObject(pi.hProcess, INFINITE); // на слайде 69 2-й аргумент опущен
DWORD exitCode;
GetExitCodeProcess(pi.hProcess, &amp;exitCode);
CloseHandle(pi.hProcess);</code></pre>
    `,
    practice: {
      type: 'order',
      prompt: 'Выстройте цепочку последовательного запуска процесса (слайд 69):',
      steps: [
        'Вызвать CreateProcess(..., &pi)',
        'Закрыть ненужный описатель первичного потока CloseHandle(pi.hThread)',
        'Дождаться завершения процесса WaitForSingleObject(pi.hProcess, INFINITE)',
        'Получить код завершения GetExitCodeProcess(pi.hProcess, &exitCode)',
        'Закрыть описатель процесса CloseHandle(pi.hProcess)'
      ],
      explain: 'Такой порядок исключает утечку описателей и позволяет запускать следующий процесс строго после завершения предыдущего.'
    },
    quiz: [
      { type: 'mcq', q: 'Какое поле PROCESS_INFORMATION хранит уникальный ID процесса в системе?', options: ['dwProcessId', 'hProcess', 'hThread', 'dwFillAttribute'], answer: 0, explain: 'hProcess — описатель, dwProcessId — числовой ID процесса.' },
      { type: 'tf', q: 'Первым при поиске EXE в CreateProcess просматривается переменная окружения PATH.', answer: false, explain: 'PATH — последний (5-й) шаг; 1-й шаг — каталог EXE вызывающего процесса.' },
      { type: 'mcq', q: 'Какая функция позволяет дождаться готовности GUI-процесса к приёму пользовательского ввода?', options: ['WaitForInputIdle()', 'ExitProcess()', 'TerminateProcess()', 'ShellExecute()'], answer: 0, explain: 'Слайд 69.' },
      { type: 'input', q: 'Как называется структура дополнительных начальных параметров (заголовок, размеры окна, StdIn/Out/Err) для CreateProcess?', answer: 'STARTUPINFO', synonyms: ['startupinfo'], explain: 'Слайд 68.' },
      { type: 'tf', q: 'Отказ (аварийное завершение) одного процесса в Windows обычно приводит к утечке ресурсов других процессов.', answer: false, explain: 'Благодаря изоляции адресных пространств процесс надёжен (слайд 66).' },
      { type: 'mcq', q: 'Почему в примере слайда 69 сразу вызывают CloseHandle(pi.hThread)?', options: ['Описатель потока не нужен, его закрытие освобождает ссылку (поток продолжает работать)', 'Это немедленно убивает поток', 'Это переводит процесс в режим ядра', 'Это копирует адресное пространство'], answer: 0, explain: 'CloseHandle лишь закрывает описатель; сам поток не завершается.' }
    ],
    oral: [
      'Сравнение процессов (надёжность, IPC) и потоков (стек, скорость, риск)',
      'Параметры CreateProcess и альтернативные функции запуска',
      '5 шагов поиска исполняемого файла',
      'STARTUPINFO и PROCESS_INFORMATION',
      'Завершение (Exit/Terminate/GetExitCodeProcess) и запуск по цепочке'
    ]
  }
);