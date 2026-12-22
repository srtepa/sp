/* ==========================================================================
   Библиотека векторных SVG-схем курса «Системное программирование. ОС Windows»
   Инъекция явных стилей (light / dark) и скрытого <svg><defs> с маркерами.
   Никаких неинициализированных var(--...) и currentColor внутри SVG.
   ========================================================================== */
(function () {
  'use strict';

  function injectSvgAssets() {
    if (!document.getElementById('dg-styles')) {
      const st = document.createElement('style');
      st.id = 'dg-styles';
      st.textContent = `
        .dg-svg { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; }
        .dg-bg { fill: #f8fafd; stroke: #cbd5e1; stroke-width: 1; }
        .dg-box { fill: #ffffff; stroke: #334155; stroke-width: 1.5; rx: 7; }
        .dg-box-b { fill: #dbeafe; stroke: #1d4ed8; stroke-width: 1.5; rx: 7; }
        .dg-box-r { fill: #ffe4e6; stroke: #be123c; stroke-width: 1.5; rx: 7; }
        .dg-box-g { fill: #d1fae5; stroke: #047857; stroke-width: 1.5; rx: 7; }
        .dg-box-a { fill: #fef3c7; stroke: #b45309; stroke-width: 1.5; rx: 7; }
        .dg-box-p { fill: #ede9fe; stroke: #6d28d9; stroke-width: 1.5; rx: 7; }
        .dg-box-s { fill: #e2e8f0; stroke: #475569; stroke-width: 1.4; rx: 7; }
        .dg-box-w { fill: #ffffff; stroke: #64748b; stroke-width: 1.3; stroke-dasharray: 5 3; rx: 7; }
        .dg-zone-u { fill: rgba(219, 234, 254, 0.45); stroke: #2563eb; stroke-width: 1.3; stroke-dasharray: 6 4; rx: 10; }
        .dg-zone-k { fill: rgba(255, 228, 230, 0.45); stroke: #be123c; stroke-width: 1.3; stroke-dasharray: 6 4; rx: 10; }
        .dg-t { fill: #0f172a; font-size: 13px; font-weight: 700; }
        .dg-ts { fill: #334155; font-size: 11px; font-weight: 500; }
        .dg-tm { fill: #1e3a8a; font-size: 11px; font-family: Consolas, "Courier New", monospace; font-weight: 700; }
        .dg-th { fill: #9f1239; font-size: 12px; font-weight: 800; }
        .dg-tb { fill: #1d4ed8; font-size: 12px; font-weight: 800; }
        .dg-tg { fill: #047857; font-size: 11px; font-weight: 700; }
        .dg-ta { fill: #92400e; font-size: 11px; font-weight: 700; }
        .dg-pill { fill: #ffffff; stroke: #cbd5e1; stroke-width: 1; rx: 4; }
        .dg-pt { fill: #1e293b; font-size: 10.5px; font-weight: 700; }
        .dg-line { fill: none; stroke: #475569; stroke-width: 1.8; }
        .dg-line-b { fill: none; stroke: #1d4ed8; stroke-width: 1.9; }
        .dg-line-a { fill: none; stroke: #be123c; stroke-width: 1.9; }
        .dg-line-o { fill: none; stroke: #d97706; stroke-width: 1.9; }
        .dg-line-g { fill: none; stroke: #059669; stroke-width: 1.9; }
        .dg-line-r { fill: none; stroke: #dc2626; stroke-width: 1.9; }
        .dg-dash { stroke-dasharray: 6 4; }
        .dg-div { stroke: #64748b; stroke-width: 1.4; stroke-dasharray: 7 4; }
        .dg-m-n { fill: #475569; }
        .dg-m-b { fill: #1d4ed8; }
        .dg-m-a { fill: #be123c; }
        .dg-m-o { fill: #d97706; }
        .dg-m-g { fill: #059669; }
        .dg-m-r { fill: #dc2626; }

        [data-theme="dark"] .dg-bg { fill: #0f172a; stroke: #334155; }
        [data-theme="dark"] .dg-box { fill: #1e293b; stroke: #94a3b8; }
        [data-theme="dark"] .dg-box-b { fill: #172a4a; stroke: #60a5fa; }
        [data-theme="dark"] .dg-box-r { fill: #3b1522; stroke: #fb7185; }
        [data-theme="dark"] .dg-box-g { fill: #0f2f28; stroke: #34d399; }
        [data-theme="dark"] .dg-box-a { fill: #38270c; stroke: #fbbf24; }
        [data-theme="dark"] .dg-box-p { fill: #261b47; stroke: #a78bfa; }
        [data-theme="dark"] .dg-box-s { fill: #263348; stroke: #94a3b8; }
        [data-theme="dark"] .dg-box-w { fill: #172235; stroke: #64748b; }
        [data-theme="dark"] .dg-zone-u { fill: rgba(37, 99, 235, 0.14); stroke: #60a5fa; }
        [data-theme="dark"] .dg-zone-k { fill: rgba(244, 63, 94, 0.13); stroke: #fb7185; }
        [data-theme="dark"] .dg-t { fill: #f1f5f9; }
        [data-theme="dark"] .dg-ts { fill: #cbd5e1; }
        [data-theme="dark"] .dg-tm { fill: #93c5fd; }
        [data-theme="dark"] .dg-th { fill: #fda4af; }
        [data-theme="dark"] .dg-tb { fill: #93c5fd; }
        [data-theme="dark"] .dg-tg { fill: #6ee7b7; }
        [data-theme="dark"] .dg-ta { fill: #fcd34d; }
        [data-theme="dark"] .dg-pill { fill: #0f172a; stroke: #475569; }
        [data-theme="dark"] .dg-pt { fill: #e2e8f0; }
        [data-theme="dark"] .dg-line { stroke: #94a3b8; }
        [data-theme="dark"] .dg-line-b { stroke: #60a5fa; }
        [data-theme="dark"] .dg-line-a { stroke: #fb7185; }
        [data-theme="dark"] .dg-line-o { stroke: #fbbf24; }
        [data-theme="dark"] .dg-line-g { stroke: #34d399; }
        [data-theme="dark"] .dg-line-r { stroke: #f87171; }
        [data-theme="dark"] .dg-div { stroke: #94a3b8; }
        [data-theme="dark"] .dg-m-n { fill: #94a3b8; }
        [data-theme="dark"] .dg-m-b { fill: #60a5fa; }
        [data-theme="dark"] .dg-m-a { fill: #fb7185; }
        [data-theme="dark"] .dg-m-o { fill: #fbbf24; }
        [data-theme="dark"] .dg-m-g { fill: #34d399; }
        [data-theme="dark"] .dg-m-r { fill: #f87171; }
      `;
      document.head.appendChild(st);
    }

    if (!document.getElementById('dg-defs-svg')) {
      const wrap = document.createElement('div');
      wrap.innerHTML = `<svg id="dg-defs-svg" xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden;">
        <defs>
          <marker id="dg-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" class="dg-m-b" fill="#1d4ed8"/>
          </marker>
          <marker id="dg-arr-o" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" class="dg-m-o" fill="#d97706"/>
          </marker>
          <marker id="dg-arr-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" class="dg-m-a" fill="#be123c"/>
          </marker>
          <marker id="dg-arr-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" class="dg-m-g" fill="#059669"/>
          </marker>
          <marker id="dg-arr-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" class="dg-m-r" fill="#dc2626"/>
          </marker>
          <marker id="dg-arr-n" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" class="dg-m-n" fill="#475569"/>
          </marker>
        </defs>
      </svg>`;
      if (document.body) {
        document.body.insertBefore(wrap.firstElementChild, document.body.firstChild);
      } else {
        document.addEventListener('DOMContentLoaded', function () {
          if (!document.getElementById('dg-defs-svg')) {
            document.body.insertBefore(wrap.firstElementChild, document.body.firstChild);
          }
        });
      }
    }
  }

  injectSvgAssets();

  window.DIAGRAMS = {
    arch_simple: {
      title: 'Упрощённая модель архитектуры ОС Windows (слайд 4)',
      caption: 'Переход из User mode в Kernel mode проходит через границу внутри NtDll.dll (OS API). С аппаратурой ОС взаимодействует через Hal.dll (Hardware API).',
      svg: `<svg class="dg-svg" viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="308" rx="10" class="dg-bg"/>
        <rect x="20" y="20" width="165" height="106" class="dg-zone-u"/>
        <text x="102" y="66" text-anchor="middle" class="dg-tb">Пользовательский</text>
        <text x="102" y="84" text-anchor="middle" class="dg-tb">режим (User mode)</text>
        <rect x="20" y="136" width="165" height="122" class="dg-zone-k"/>
        <text x="102" y="191" text-anchor="middle" class="dg-th">Режим ядра</text>
        <text x="102" y="209" text-anchor="middle" class="dg-th">(Kernel mode)</text>

        <rect x="205" y="20" width="335" height="72" class="dg-box-b"/>
        <text x="372" y="61" text-anchor="middle" class="dg-t">Application (приложение)</text>

        <rect x="205" y="96" width="335" height="30" class="dg-box-b"/>
        <rect x="205" y="136" width="335" height="20" class="dg-box-r"/>
        <line x1="190" y1="131" x2="555" y2="131" class="dg-div"/>
        <rect x="305" y="114" width="134" height="30" class="dg-pill"/>
        <text x="372" y="134" text-anchor="middle" class="dg-t">NtDll.dll</text>

        <rect x="205" y="160" width="335" height="62" class="dg-box-r"/>
        <text x="372" y="196" text-anchor="middle" class="dg-t">Operating System (ядро и драйверы)</text>

        <rect x="205" y="226" width="335" height="32" class="dg-box-r"/>
        <text x="372" y="247" text-anchor="middle" class="dg-t">Hal.dll</text>

        <rect x="205" y="264" width="335" height="36" class="dg-box"/>
        <text x="372" y="287" text-anchor="middle" class="dg-t">Hardware (аппаратура)</text>

        <line x1="540" y1="131" x2="594" y2="131" class="dg-line-b" marker-end="url(#dg-arr)"/>
        <rect x="598" y="114" width="134" height="34" class="dg-box-s"/>
        <text x="665" y="135" text-anchor="middle" class="dg-t">OS API</text>

        <line x1="540" y1="242" x2="594" y2="242" class="dg-line-a" marker-end="url(#dg-arr-a)"/>
        <rect x="598" y="225" width="134" height="34" class="dg-box-s"/>
        <text x="665" y="246" text-anchor="middle" class="dg-t">Hardware API</text>

        <rect x="598" y="34" width="134" height="44" class="dg-pill"/>
        <text x="665" y="53" text-anchor="middle" class="dg-pt">Ограниченный доступ</text>
        <text x="665" y="69" text-anchor="middle" class="dg-ts">кольцо защиты 3</text>

        <rect x="598" y="168" width="134" height="44" class="dg-pill"/>
        <text x="665" y="187" text-anchor="middle" class="dg-pt">Полный доступ к ОЗУ</text>
        <text x="665" y="203" text-anchor="middle" class="dg-ts">кольцо защиты 0</text>
      </svg>`
    },

    mem_32bit: {
      title: 'Упрощённая модель виртуальной памяти 32-разрядной ОС (слайд 5)',
      caption: 'Всего 4 ГБ виртуального адресного пространства: нижние 2 ГБ — собственная память процесса, верхние 2 ГБ — память ОС, разделяемая всеми процессами.',
      svg: `<svg class="dg-svg" viewBox="0 0 740 280" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="728" height="268" rx="10" class="dg-bg"/>
        <text x="370" y="30" text-anchor="middle" class="dg-t">Виртуальная память 32-битного процесса = 4 ГБ</text>

        <rect x="215" y="48" width="290" height="72" class="dg-box-b"/>
        <text x="360" y="88" text-anchor="middle" class="dg-t">Application</text>
        <rect x="215" y="122" width="290" height="32" class="dg-box-b"/>
        <text x="360" y="143" text-anchor="middle" class="dg-t">NtDll.dll</text>

        <line x1="205" y1="158" x2="515" y2="158" class="dg-div"/>

        <rect x="215" y="162" width="290" height="60" class="dg-box-r"/>
        <text x="360" y="197" text-anchor="middle" class="dg-t">Operating System (ядро)</text>
        <rect x="215" y="224" width="290" height="30" class="dg-box-r"/>
        <text x="360" y="244" text-anchor="middle" class="dg-t">Hal.dll</text>

        <path d="M 202 48 L 190 48 L 190 154 L 202 154" class="dg-line-b"/>
        <text x="180" y="96" text-anchor="end" class="dg-tb">Собственная память</text>
        <text x="180" y="114" text-anchor="end" class="dg-tb">процесса: 2 ГБ</text>

        <path d="M 202 162 L 190 162 L 190 254 L 202 254" class="dg-line-a"/>
        <text x="180" y="203" text-anchor="end" class="dg-th">Разделяемая всеми</text>
        <text x="180" y="221" text-anchor="end" class="dg-th">процессами: 2 ГБ</text>

        <text x="525" y="56" class="dg-tm">0x00000000</text>
        <text x="525" y="152" class="dg-tm">0x7FFFFFFF</text>
        <text x="525" y="172" class="dg-tm">0x80000000</text>
        <text x="525" y="253" class="dg-tm">0xFFFFFFFF</text>

        <line x1="628" y1="50" x2="628" y2="252" class="dg-line-n" marker-start="url(#dg-arr-n)" marker-end="url(#dg-arr-n)"/>
        <rect x="638" y="130" width="84" height="42" class="dg-pill"/>
        <text x="680" y="148" text-anchor="middle" class="dg-pt">4 ГБ</text>
        <text x="680" y="164" text-anchor="middle" class="dg-ts">всего</text>
      </svg>`
    },

    arch_full: {
      title: 'Архитектура подсистем User mode и Kernel mode (слайды 6–7)',
      caption: 'User32.dll и Gdi32.dll опираются на драйвер Win32k.sys в режиме ядра; Kernel32 и Advapi32 — через NtDll.dll на Executive + Kernel внутри Ntoskrnl.exe.',
      svg: `<svg class="dg-svg" viewBox="0 0 780 340" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="768" height="328" rx="10" class="dg-bg"/>
        <text x="24" y="29" class="dg-tb">USER MODE (приложение и системные DLL)</text>
        <rect x="24" y="38" width="732" height="40" class="dg-box-b"/>
        <text x="390" y="63" text-anchor="middle" class="dg-t">Application</text>

        <rect x="24" y="84" width="176" height="38" class="dg-box-b"/>
        <text x="112" y="108" text-anchor="middle" class="dg-tm">Kernel32.dll</text>
        <rect x="208" y="84" width="176" height="38" class="dg-box-b"/>
        <text x="296" y="108" text-anchor="middle" class="dg-tm">Advapi32.dll</text>
        <rect x="392" y="84" width="178" height="38" class="dg-box-b"/>
        <text x="481" y="108" text-anchor="middle" class="dg-tm">User32.dll</text>
        <rect x="578" y="84" width="178" height="38" class="dg-box-b"/>
        <text x="667" y="108" text-anchor="middle" class="dg-tm">Gdi32.dll</text>

        <rect x="24" y="128" width="732" height="30" class="dg-box-s"/>
        <text x="390" y="148" text-anchor="middle" class="dg-t">NtDll.dll — интерфейсный модуль ядра (Native API)</text>

        <line x1="18" y1="170" x2="762" y2="170" class="dg-div"/>
        <text x="24" y="191" class="dg-th">KERNEL MODE (ядро и драйверы)</text>

        <rect x="24" y="200" width="528" height="42" class="dg-box-r"/>
        <text x="288" y="220" text-anchor="middle" class="dg-t">Ntoskrnl.exe: Executive + Kernel</text>
        <text x="288" y="235" text-anchor="middle" class="dg-ts">процессы, потоки, память, безопасность, I/O, планирование, прерывания</text>

        <rect x="560" y="200" width="196" height="84" class="dg-box-a"/>
        <text x="658" y="234" text-anchor="middle" class="dg-t">Win32k.sys</text>
        <text x="658" y="252" text-anchor="middle" class="dg-ts">реализация функций</text>
        <text x="658" y="267" text-anchor="middle" class="dg-ts">User32.dll и Gdi32.dll</text>

        <rect x="24" y="248" width="168" height="36" class="dg-box-r"/>
        <text x="108" y="271" text-anchor="middle" class="dg-tm">Ntfs.sys</text>
        <rect x="200" y="248" width="172" height="17" class="dg-box-r"/>
        <text x="286" y="261" text-anchor="middle" class="dg-tm" style="font-size:10px">Tcpip.sys</text>
        <rect x="200" y="267" width="172" height="17" class="dg-box-r"/>
        <text x="286" y="280" text-anchor="middle" class="dg-tm" style="font-size:10px">Ndis.sys</text>
        <rect x="380" y="248" width="172" height="36" class="dg-box-r"/>
        <text x="466" y="271" text-anchor="middle" class="dg-ts" style="font-weight:700">Other drivers</text>

        <rect x="24" y="292" width="732" height="30" class="dg-box-r"/>
        <text x="390" y="312" text-anchor="middle" class="dg-t">Hal.dll — уровень аппаратных абстракций (Hardware Abstraction Layer)</text>
      </svg>`
    },

    registry_tree: {
      title: 'Главные разделы и короткие пути реестра Windows (слайд 8)',
      caption: 'Физически реестр состоит из «кустов» (hives). Два главных корневых раздела — HKLM и HKU; остальные три — короткие пути (ссылки) внутрь них.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="238" rx="10" class="dg-bg"/>
        <rect x="295" y="18" width="170" height="38" class="dg-box-b"/>
        <text x="380" y="42" text-anchor="middle" class="dg-t">Реестр Windows (hives)</text>

        <path d="M 330 56 L 330 78 L 195 78 L 195 96" class="dg-line-b" marker-end="url(#dg-arr)"/>
        <path d="M 430 56 L 430 78 L 565 78 L 565 96" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="65" y="98" width="260" height="44" class="dg-box-r"/>
        <text x="195" y="118" text-anchor="middle" class="dg-tm">HKEY_LOCAL_MACHINE (HKLM)</text>
        <text x="195" y="134" text-anchor="middle" class="dg-ts">главный раздел: ПК, ОС, драйверы</text>

        <rect x="435" y="98" width="260" height="44" class="dg-box-r"/>
        <text x="565" y="118" text-anchor="middle" class="dg-tm">HKEY_USERS (HKU)</text>
        <text x="565" y="134" text-anchor="middle" class="dg-ts">главный раздел: профили всех пользователей</text>

        <line x1="125" y1="142" x2="125" y2="174" class="dg-line-a" marker-end="url(#dg-arr-a)"/>
        <line x1="275" y1="142" x2="275" y2="174" class="dg-line-a" marker-end="url(#dg-arr-a)"/>
        <line x1="565" y1="142" x2="565" y2="174" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="28" y="176" width="194" height="50" class="dg-box-g"/>
        <text x="125" y="198" text-anchor="middle" class="dg-tm">HKEY_CURRENT_CONFIG</text>
        <text x="125" y="214" text-anchor="middle" class="dg-ts">короткий путь (аппаратный профиль)</text>

        <rect x="234" y="176" width="206" height="50" class="dg-box-g"/>
        <text x="337" y="198" text-anchor="middle" class="dg-tm">HKEY_CLASSES_ROOT</text>
        <text x="337" y="214" text-anchor="middle" class="dg-ts">короткий путь (классы, ассоциации)</text>

        <rect x="462" y="176" width="222" height="50" class="dg-box-g"/>
        <text x="573" y="198" text-anchor="middle" class="dg-tm">HKEY_CURRENT_USER</text>
        <text x="573" y="214" text-anchor="middle" class="dg-ts">короткий путь (текущий пользователь)</text>

        <rect x="442" y="20" width="290" height="34" class="dg-pill"/>
        <text x="587" y="41" text-anchor="middle" class="dg-pt">Утилиты: regedit.exe (GUI) и reg.exe (консоль)</text>
      </svg>`
    },

    window_anatomy: {
      title: 'Основные элементы окна Windows (слайд 10)',
      caption: 'Окно делится на неклиентскую область (рамка, заголовок, меню, кнопки, полосы прокрутки) и рабочую область (client area).',
      svg: `<svg class="dg-svg" viewBox="0 0 760 295" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="283" rx="10" class="dg-bg"/>
        <!-- Окно -->
        <rect x="130" y="62" width="440" height="196" rx="4" class="dg-box"/>
        <rect x="130" y="62" width="440" height="30" rx="3" class="dg-box-b"/>
        <rect x="138" y="69" width="16" height="16" rx="3" class="dg-box-a"/>
        <text x="162" y="82" class="dg-t" style="font-size:12px">Заголовок окна (Untitled)</text>
        <!-- Кнопки -->
        <rect x="480" y="67" width="24" height="20" rx="3" class="dg-box"/>
        <text x="492" y="81" text-anchor="middle" class="dg-t">−</text>
        <rect x="509" y="67" width="24" height="20" rx="3" class="dg-box"/>
        <text x="521" y="81" text-anchor="middle" class="dg-t" style="font-size:11px">□</text>
        <rect x="538" y="67" width="24" height="20" rx="3" class="dg-box-r"/>
        <text x="550" y="81" text-anchor="middle" class="dg-th">×</text>

        <!-- Меню -->
        <rect x="131" y="92" width="438" height="22" class="dg-box-s"/>
        <text x="144" y="107" class="dg-ts">File   Edit   Format   View   Help</text>

        <!-- Client area -->
        <rect x="132" y="116" width="414" height="122" class="dg-zone-u"/>
        <text x="339" y="172" text-anchor="middle" class="dg-tb" style="font-size:14px">Рабочая область окна</text>
        <text x="339" y="191" text-anchor="middle" class="dg-ts">(client area)</text>

        <!-- Полосы прокрутки -->
        <rect x="548" y="115" width="20" height="124" class="dg-box-s"/>
        <rect x="550" y="138" width="16" height="44" rx="3" class="dg-box"/>
        <rect x="132" y="239" width="414" height="17" class="dg-box-s"/>
        <rect x="155" y="241" width="130" height="13" rx="3" class="dg-box"/>

        <!-- Выноски -->
        <line x1="146" y1="69" x2="105" y2="38" class="dg-line-b"/>
        <rect x="18" y="18" width="180" height="24" class="dg-pill"/>
        <text x="108" y="34" text-anchor="middle" class="dg-pt">Кнопка системного меню</text>

        <line x1="286" y1="62" x2="286" y2="42" class="dg-line-b"/>
        <rect x="218" y="18" width="136" height="24" class="dg-pill"/>
        <text x="286" y="34" text-anchor="middle" class="dg-pt">Строка заголовка</text>

        <line x1="492" y1="67" x2="455" y2="42" class="dg-line-b"/>
        <rect x="372" y="18" width="150" height="24" class="dg-pill"/>
        <text x="447" y="34" text-anchor="middle" class="dg-pt">Кнопка минимизации</text>

        <line x1="521" y1="67" x2="590" y2="42" class="dg-line-b"/>
        <rect x="536" y="18" width="170" height="24" class="dg-pill"/>
        <text x="621" y="34" text-anchor="middle" class="dg-pt">Кнопка максимизации</text>

        <line x1="562" y1="77" x2="606" y2="77" class="dg-line-a"/>
        <rect x="608" y="64" width="130" height="26" class="dg-pill"/>
        <text x="673" y="81" text-anchor="middle" class="dg-pt">Кнопка закрытия</text>

        <line x1="568" y1="162" x2="604" y2="162" class="dg-line-n"/>
        <rect x="606" y="140" width="136" height="44" class="dg-pill"/>
        <text x="674" y="159" text-anchor="middle" class="dg-pt">Вертикальная</text>
        <text x="674" y="174" text-anchor="middle" class="dg-pt">полоса прокрутки</text>

        <line x1="520" y1="248" x2="604" y2="248" class="dg-line-n"/>
        <rect x="606" y="226" width="136" height="44" class="dg-pill"/>
        <text x="674" y="245" text-anchor="middle" class="dg-pt">Горизонтальная</text>
        <text x="674" y="260" text-anchor="middle" class="dg-pt">полоса прокрутки</text>

        <rect x="18" y="240" width="102" height="36" class="dg-pill"/>
        <text x="69" y="255" text-anchor="middle" class="dg-pt">HWND</text>
        <text x="69" y="269" text-anchor="middle" class="dg-ts">описатель</text>
      </svg>`
    },

    event_loop: {
      title: 'Программа с событийным управлением и цикл сообщений (слайды 11–15)',
      caption: 'GetMessage возвращает 0 при получении WM_QUIT, завершая цикл. DispatchMessage передаёт сообщение в оконную процедуру WndProc.',
      svg: `<svg class="dg-svg" viewBox="0 0 740 310" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="728" height="298" rx="10" class="dg-bg"/>
        <rect x="240" y="18" width="260" height="38" class="dg-box-b"/>
        <text x="370" y="42" text-anchor="middle" class="dg-t">Инициализация (RegisterClassEx, CreateWindow)</text>

        <line x1="370" y1="56" x2="370" y2="80" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="240" y="82" width="260" height="38" class="dg-box-b"/>
        <text x="370" y="106" text-anchor="middle" class="dg-t">Получение события: GetMessage(&amp;msg)</text>

        <line x1="370" y1="120" x2="370" y2="138" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <polygon points="370,140 480,170 370,200 260,170" class="dg-box-a"/>
        <text x="370" y="168" text-anchor="middle" class="dg-t">Выход? (WM_QUIT)</text>
        <text x="370" y="183" text-anchor="middle" class="dg-ts">GetMessage == 0</text>

        <!-- Да -->
        <path d="M 260 170 L 128 170 L 128 271 L 236 271" class="dg-line-a" marker-end="url(#dg-arr-a)"/>
        <rect x="166" y="156" width="38" height="22" class="dg-pill"/>
        <text x="185" y="171" text-anchor="middle" class="dg-pt">Да</text>

        <!-- Нет -->
        <line x1="370" y1="200" x2="370" y2="215" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <rect x="380" y="198" width="44" height="19" class="dg-pill"/>
        <text x="402" y="211" text-anchor="middle" class="dg-pt">Нет</text>

        <rect x="215" y="216" width="310" height="34" class="dg-box-g"/>
        <text x="370" y="238" text-anchor="middle" class="dg-t">TranslateMessage → DispatchMessage → WndProc</text>

        <!-- Возврат в цикл -->
        <path d="M 525 233 L 615 233 L 615 101 L 504 101" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <rect x="556" y="155" width="118" height="24" class="dg-pill"/>
        <text x="615" y="171" text-anchor="middle" class="dg-pt">следующее сообщение</text>

        <rect x="240" y="254" width="260" height="36" class="dg-box-r"/>
        <text x="370" y="277" text-anchor="middle" class="dg-t">Деинициализация (return msg.wParam)</text>
      </svg>`
    },

    paint_cycle: {
      title: 'Перерисовка окна и область обновления (слайды 20–21)',
      caption: 'InvalidateRect/Rgn помечает область недействительной; WM_PAINT рисует её между BeginPaint и EndPaint. Вне WM_PAINT используется GetDC / ReleaseDC.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="208" rx="10" class="dg-bg"/>
        <rect x="24" y="42" width="150" height="62" class="dg-box-a"/>
        <text x="99" y="69" text-anchor="middle" class="dg-t">InvalidateRect /</text>
        <text x="99" y="86" text-anchor="middle" class="dg-t">InvalidateRgn</text>

        <line x1="174" y1="73" x2="206" y2="73" class="dg-line-o" marker-end="url(#dg-arr-o)"/>

        <rect x="208" y="42" width="146" height="62" class="dg-box-b"/>
        <text x="281" y="68" text-anchor="middle" class="dg-t">UPDATE REGION</text>
        <text x="281" y="86" text-anchor="middle" class="dg-ts">область обновления</text>

        <line x1="354" y1="73" x2="386" y2="73" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="388" y="42" width="142" height="62" class="dg-box-r"/>
        <text x="459" y="68" text-anchor="middle" class="dg-tm">WM_PAINT</text>
        <text x="459" y="86" text-anchor="middle" class="dg-ts">+ WM_ERASEBKGND</text>

        <line x1="530" y1="73" x2="562" y2="73" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="564" y="34" width="174" height="78" class="dg-box-g"/>
        <text x="651" y="57" text-anchor="middle" class="dg-t">BeginPaint(&amp;ps)</text>
        <text x="651" y="75" text-anchor="middle" class="dg-ts">рисование в HDC</text>
        <text x="651" y="93" text-anchor="middle" class="dg-t">EndPaint(&amp;ps)</text>

        <rect x="24" y="138" width="330" height="54" class="dg-box-s"/>
        <text x="189" y="160" text-anchor="middle" class="dg-t">UpdateWindow(hWnd)</text>
        <text x="189" y="177" text-anchor="middle" class="dg-ts">немедленный вызов WM_NCPAINT и WM_PAINT</text>

        <rect x="388" y="138" width="350" height="54" class="dg-box-w"/>
        <text x="563" y="160" text-anchor="middle" class="dg-t">Вне WM_PAINT: GetDC → рисование → ReleaseDC</text>
        <text x="563" y="177" text-anchor="middle" class="dg-ts">CS_OWNDC — собственный постоянный DC класса окна</text>
      </svg>`
    },

    gdi_bitmap: {
      title: 'Вывод растрового изображения Bitmap через memory DC (слайды 26–27)',
      caption: 'Bitmap нельзя вывести одной функцией: создаётся совместимый контекст памяти (CreateCompatibleDC), выбирается hBmp и выполняется перенос BitBlt.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="188" rx="10" class="dg-bg"/>
        <rect x="24" y="58" width="136" height="72" class="dg-box-a"/>
        <text x="92" y="88" text-anchor="middle" class="dg-tm">HBITMAP hBmp</text>
        <text x="92" y="108" text-anchor="middle" class="dg-ts">LoadBitmap / LoadImage</text>

        <line x1="160" y1="94" x2="226" y2="94" class="dg-line-o" marker-end="url(#dg-arr-o)"/>
        <rect x="164" y="66" width="60" height="20" class="dg-pill"/>
        <text x="194" y="80" text-anchor="middle" class="dg-pt">Select</text>

        <rect x="228" y="48" width="194" height="92" class="dg-box-b"/>
        <text x="325" y="76" text-anchor="middle" class="dg-t">Memory DC (memDC)</text>
        <text x="325" y="96" text-anchor="middle" class="dg-tm">CreateCompatibleDC</text>
        <text x="325" y="116" text-anchor="middle" class="dg-ts">поверхность в ОЗУ</text>

        <line x1="422" y1="94" x2="528" y2="94" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <rect x="434" y="63" width="84" height="22" class="dg-pill"/>
        <text x="476" y="78" text-anchor="middle" class="dg-pt">BitBlt / Stretch</text>

        <rect x="530" y="48" width="204" height="92" class="dg-box-g"/>
        <text x="632" y="76" text-anchor="middle" class="dg-t">Window DC (winDC)</text>
        <text x="632" y="96" text-anchor="middle" class="dg-tm">GetDC(hWnd)</text>
        <text x="632" y="116" text-anchor="middle" class="dg-ts">экран / клиентская область</text>

        <rect x="120" y="154" width="520" height="28" class="dg-pill"/>
        <text x="380" y="172" text-anchor="middle" class="dg-pt">Очистка: SelectObject(memDC, oldBmp) → DeleteDC(memDC) → ReleaseDC(hWnd, winDC)</text>
      </svg>`
    },

    font_metrics: {
      title: 'Метрики ширины (ABC) и высоты логического шрифта (слайды 35–36)',
      caption: 'GetCharABCWidths возвращает интервалы A (отступ слева), B (ширина глифа) и C (отступ справа); GetTextMetrics / GetOutlineTextMetrics — вертикальные размеры.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="213" rx="10" class="dg-bg"/>
        <!-- ABC слева -->
        <rect x="24" y="24" width="320" height="178" class="dg-box"/>
        <text x="184" y="46" text-anchor="middle" class="dg-t">Ширина символа: ABC</text>
        <text x="184" y="136" text-anchor="middle" style="font-size:96px;font-style:italic;font-weight:700" class="dg-th">f</text>
        <line x1="115" y1="68" x2="115" y2="165" class="dg-div"/>
        <line x1="152" y1="68" x2="152" y2="165" class="dg-div"/>
        <line x1="214" y1="68" x2="214" y2="165" class="dg-div"/>
        <line x1="252" y1="68" x2="252" y2="165" class="dg-div"/>
        <line x1="115" y1="168" x2="152" y2="168" class="dg-line-b"/>
        <line x1="152" y1="168" x2="214" y2="168" class="dg-line-g"/>
        <line x1="214" y1="168" x2="252" y2="168" class="dg-line-o"/>
        <text x="133" y="185" text-anchor="middle" class="dg-tb">A</text>
        <text x="183" y="185" text-anchor="middle" class="dg-tg">B</text>
        <text x="233" y="185" text-anchor="middle" class="dg-ta">C</text>

        <!-- Высота справа -->
        <rect x="366" y="24" width="370" height="178" class="dg-box"/>
        <text x="551" y="46" text-anchor="middle" class="dg-t">Высота строки (TEXTMETRIC / OTM)</text>
        <line x1="400" y1="68" x2="710" y2="68" class="dg-div"/>
        <line x1="400" y1="84" x2="710" y2="84" class="dg-line-o"/>
        <line x1="400" y1="138" x2="710" y2="138" class="dg-line-b"/>
        <line x1="400" y1="160" x2="710" y2="160" class="dg-line-g"/>
        <line x1="400" y1="176" x2="710" y2="176" class="dg-div"/>

        <text x="545" y="138" text-anchor="middle" style="font-size:66px;font-weight:700" class="dg-t">Mg</text>

        <line x1="418" y1="68" x2="418" y2="160" class="dg-line-a" marker-start="url(#dg-arr-a)" marker-end="url(#dg-arr-a)"/>
        <rect x="372" y="102" width="90" height="20" class="dg-pill"/>
        <text x="417" y="116" text-anchor="middle" class="dg-pt">tmHeight</text>

        <text x="642" y="79" text-anchor="middle" class="dg-ta" style="font-size:10px">InternalLeading</text>
        <text x="642" y="114" text-anchor="middle" class="dg-tb" style="font-size:10px">otmMacAscent</text>
        <text x="642" y="153" text-anchor="middle" class="dg-tg" style="font-size:10px">otmMacDescent</text>
        <text x="642" y="172" text-anchor="middle" class="dg-ts" style="font-size:10px">ExternalLeading</text>
      </svg>`
    },

    coord_spaces: {
      title: 'Четыре системы координат GDI Windows (слайды 37–43)',
      caption: 'Расширенный режим GM_ADVANCED включает мировую матрицу XFORM (SetWorldTransform); страничная система использует режимы масштабирования SetMapMode.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="178" rx="10" class="dg-bg"/>
        <rect x="20" y="52" width="154" height="84" class="dg-box-p"/>
        <text x="97" y="78" text-anchor="middle" class="dg-t">Мировая</text>
        <text x="97" y="95" text-anchor="middle" class="dg-ts">World (2³²)</text>
        <text x="97" y="114" text-anchor="middle" class="dg-tm" style="font-size:10px">XFORM, поворот</text>

        <line x1="174" y1="94" x2="206" y2="94" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="208" y="52" width="158" height="84" class="dg-box-b"/>
        <text x="287" y="78" text-anchor="middle" class="dg-t">Логическая</text>
        <text x="287" y="95" text-anchor="middle" class="dg-ts">Page (2³²)</text>
        <text x="287" y="114" text-anchor="middle" class="dg-tm" style="font-size:10px">SetMapMode</text>

        <line x1="366" y1="94" x2="398" y2="94" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="400" y="52" width="158" height="84" class="dg-box-g"/>
        <text x="479" y="78" text-anchor="middle" class="dg-t">Устройства</text>
        <text x="479" y="95" text-anchor="middle" class="dg-ts">Device (2²⁷)</text>
        <text x="479" y="114" text-anchor="middle" class="dg-tm" style="font-size:10px">LPtoDP / DPtoLP</text>

        <line x1="558" y1="94" x2="590" y2="94" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="592" y="52" width="148" height="84" class="dg-box-a"/>
        <text x="666" y="78" text-anchor="middle" class="dg-t">Физическая</text>
        <text x="666" y="95" text-anchor="middle" class="dg-ts">Physical device</text>
        <text x="666" y="114" text-anchor="middle" class="dg-ts">client area окна</text>

        <rect x="130" y="148" width="500" height="24" class="dg-pill"/>
        <text x="380" y="164" text-anchor="middle" class="dg-pt">Page: перенос, масштаб, отражение · World: + поворот и наклон (GM_ADVANCED)</text>
      </svg>`
    },

    dll_import: {
      title: 'Два способа подключения DLL: load-time и run-time (слайды 46–51)',
      caption: 'При импорте на старте библиотека подключается через файл импорта .lib; при импорте во время работы адреса функций получают вручную через GetProcAddress.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 236" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="224" rx="10" class="dg-bg"/>
        <text x="26" y="34" class="dg-tb">1. Импорт на старте (load-time / статический импорт DLL)</text>
        <rect x="26" y="46" width="166" height="50" class="dg-box-b"/>
        <text x="109" y="69" text-anchor="middle" class="dg-t">EXE + таблица</text>
        <text x="109" y="85" text-anchor="middle" class="dg-ts">импорта (.lib)</text>
        <line x1="192" y1="71" x2="224" y2="71" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="226" y="46" width="160" height="50" class="dg-box-s"/>
        <text x="306" y="69" text-anchor="middle" class="dg-t">Загрузчик ОС</text>
        <text x="306" y="85" text-anchor="middle" class="dg-ts">при старте процесса</text>
        <line x1="386" y1="71" x2="418" y2="71" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="420" y="46" width="150" height="50" class="dg-box-b"/>
        <text x="495" y="69" text-anchor="middle" class="dg-t">Загрузка DLL</text>
        <text x="495" y="85" text-anchor="middle" class="dg-ts">и привязка адресов</text>
        <line x1="570" y1="71" x2="602" y2="71" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="604" y="46" width="132" height="50" class="dg-box-g"/>
        <text x="670" y="75" text-anchor="middle" class="dg-t">Вызов Min()</text>

        <line x1="22" y1="116" x2="738" y2="116" class="dg-div"/>

        <text x="26" y="142" class="dg-th">2. Импорт во время работы (run-time / динамический импорт DLL)</text>
        <rect x="26" y="156" width="122" height="52" class="dg-box-r"/>
        <text x="87" y="186" text-anchor="middle" class="dg-t">Приложение</text>
        <line x1="148" y1="182" x2="174" y2="182" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="176" y="156" width="138" height="52" class="dg-box-a"/>
        <text x="245" y="179" text-anchor="middle" class="dg-tm">LoadLibrary()</text>
        <text x="245" y="196" text-anchor="middle" class="dg-ts">HMODULE</text>
        <line x1="314" y1="182" x2="340" y2="182" class="dg-line-o" marker-end="url(#dg-arr-o)"/>

        <rect x="342" y="156" width="152" height="52" class="dg-box-a"/>
        <text x="418" y="179" text-anchor="middle" class="dg-tm">GetProcAddress()</text>
        <text x="418" y="196" text-anchor="middle" class="dg-ts">"_Min@8" / "Min"</text>
        <line x1="494" y1="182" x2="520" y2="182" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="522" y="156" width="102" height="52" class="dg-box-g"/>
        <text x="573" y="186" text-anchor="middle" class="dg-t">pMin(10,20)</text>
        <line x1="624" y1="182" x2="644" y2="182" class="dg-line-n" marker-end="url(#dg-arr-n)"/>

        <rect x="646" y="156" width="90" height="52" class="dg-box-s"/>
        <text x="691" y="179" text-anchor="middle" class="dg-tm" style="font-size:10px">FreeLibrary</text>
        <text x="691" y="195" text-anchor="middle" class="dg-ts">выгрузка</text>
      </svg>`
    },

    file_mapping: {
      title: 'Проецирование файла в память: Windows vs UNIX/Linux (слайды 58–61)',
      caption: 'В Windows отображение двухуровневое: файл → объект проекции (CreateFileMapping) → окно проекции (MapViewOfFile). Файл подкачки pagefile.sys не затрагивается.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="208" rx="10" class="dg-bg"/>
        <text x="26" y="34" class="dg-tb">Windows — двухуровневое отображение</text>
        <rect x="26" y="46" width="180" height="54" class="dg-box-b"/>
        <text x="116" y="70" text-anchor="middle" class="dg-t">Файл на диске</text>
        <text x="116" y="87" text-anchor="middle" class="dg-tm">CreateFile()</text>

        <line x1="206" y1="73" x2="278" y2="73" class="dg-line-b" marker-end="url(#dg-arr)"/>
        <rect x="210" y="48" width="64" height="19" class="dg-pill"/>
        <text x="242" y="61" text-anchor="middle" class="dg-pt">1 уровень</text>

        <rect x="280" y="46" width="204" height="54" class="dg-box-p"/>
        <text x="382" y="70" text-anchor="middle" class="dg-t">Проекция файла (Section)</text>
        <text x="382" y="87" text-anchor="middle" class="dg-tm">CreateFileMapping()</text>

        <line x1="484" y1="73" x2="554" y2="73" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <rect x="487" y="48" width="64" height="19" class="dg-pill"/>
        <text x="519" y="61" text-anchor="middle" class="dg-pt">2 уровень</text>

        <rect x="556" y="46" width="178" height="54" class="dg-box-g"/>
        <text x="645" y="70" text-anchor="middle" class="dg-t">Окно проекции (View)</text>
        <text x="645" y="87" text-anchor="middle" class="dg-tm">MapViewOfFile()</text>

        <line x1="22" y1="120" x2="738" y2="120" class="dg-div"/>
        <text x="26" y="148" class="dg-th">UNIX / Linux — одноуровневое отображение</text>
        <rect x="26" y="158" width="180" height="44" class="dg-box-r"/>
        <text x="116" y="185" text-anchor="middle" class="dg-t">Файл на диске</text>

        <line x1="206" y1="180" x2="360" y2="180" class="dg-line-a" marker-end="url(#dg-arr-a)"/>
        <rect x="362" y="158" width="190" height="44" class="dg-box-a"/>
        <text x="457" y="185" text-anchor="middle" class="dg-t">Окно проекции (mmap)</text>
      </svg>`
    },

    smp_numa: {
      title: 'Архитектуры SMP и NUMA и уровни кэша (слайды 62–63)',
      caption: 'В SMP все процессоры имеют равный доступ к общей памяти через общую шину; в NUMA память распределена по узлам, и доступ к удалённому узлу идёт через маршрутизатор (Router).',
      svg: `<svg class="dg-svg" viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="238" rx="10" class="dg-bg"/>
        <!-- SMP -->
        <text x="180" y="29" text-anchor="middle" class="dg-tb">SMP (симметричная)</text>
        <rect x="52" y="42" width="74" height="36" class="dg-box-b"/><text x="89" y="64" text-anchor="middle" class="dg-t">CPU</text>
        <rect x="148" y="42" width="74" height="36" class="dg-box-b"/><text x="185" y="64" text-anchor="middle" class="dg-t">CPU</text>
        <line x1="89" y1="78" x2="89" y2="108" class="dg-line"/>
        <line x1="185" y1="78" x2="185" y2="108" class="dg-line"/>
        <rect x="44" y="108" width="190" height="28" class="dg-box-r"/><text x="139" y="127" text-anchor="middle" class="dg-t">Bus (общая шина)</text>
        <line x1="234" y1="122" x2="262" y2="122" class="dg-line"/>
        <rect x="262" y="102" width="76" height="40" class="dg-box-a"/><text x="300" y="127" text-anchor="middle" class="dg-t">RAM</text>
        <line x1="89" y1="136" x2="89" y2="164" class="dg-line"/>
        <line x1="185" y1="136" x2="185" y2="164" class="dg-line"/>
        <rect x="52" y="164" width="74" height="36" class="dg-box-b"/><text x="89" y="186" text-anchor="middle" class="dg-t">CPU</text>
        <rect x="148" y="164" width="74" height="36" class="dg-box-b"/><text x="185" y="186" text-anchor="middle" class="dg-t">CPU</text>
        <rect x="44" y="210" width="290" height="22" class="dg-pill"/>
        <text x="189" y="225" text-anchor="middle" class="dg-ts">L1/L2 (на ядро) → L3 (общий на CPU) → RAM</text>

        <line x1="376" y1="18" x2="376" y2="232" class="dg-div"/>

        <!-- NUMA -->
        <text x="568" y="29" text-anchor="middle" class="dg-th">NUMA (неоднородный доступ)</text>
        <rect x="424" y="42" width="66" height="32" class="dg-box-b"/><text x="457" y="63" text-anchor="middle" class="dg-t">CPU</text>
        <rect x="514" y="42" width="66" height="32" class="dg-box-b"/><text x="547" y="63" text-anchor="middle" class="dg-t">CPU</text>
        <rect x="614" y="42" width="84" height="32" class="dg-box-a"/><text x="656" y="63" text-anchor="middle" class="dg-t">RAM 0</text>
        <line x1="457" y1="74" x2="457" y2="90" class="dg-line"/>
        <line x1="547" y1="74" x2="547" y2="90" class="dg-line"/>
        <line x1="656" y1="74" x2="656" y2="90" class="dg-line"/>
        <rect x="416" y="90" width="292" height="24" class="dg-box-r"/><text x="562" y="106" text-anchor="middle" class="dg-ts" style="font-weight:700">Bus узла 0</text>

        <line x1="562" y1="114" x2="562" y2="128" class="dg-line-o"/>
        <rect x="498" y="128" width="128" height="26" class="dg-box-a"/><text x="562" y="145" text-anchor="middle" class="dg-t">Router</text>
        <line x1="562" y1="154" x2="562" y2="168" class="dg-line-o"/>

        <rect x="416" y="168" width="292" height="24" class="dg-box-r"/><text x="562" y="184" text-anchor="middle" class="dg-ts" style="font-weight:700">Bus узла 1</text>
        <line x1="457" y1="192" x2="457" y2="206" class="dg-line"/>
        <line x1="547" y1="192" x2="547" y2="206" class="dg-line"/>
        <line x1="656" y1="192" x2="656" y2="206" class="dg-line"/>
        <rect x="424" y="206" width="66" height="28" class="dg-box-b"/><text x="457" y="224" text-anchor="middle" class="dg-t">CPU</text>
        <rect x="514" y="206" width="66" height="28" class="dg-box-b"/><text x="547" y="224" text-anchor="middle" class="dg-t">CPU</text>
        <rect x="614" y="206" width="84" height="28" class="dg-box-a"/><text x="656" y="224" text-anchor="middle" class="dg-t">RAM 1</text>
      </svg>`
    },

    proc_thread: {
      title: 'Процесс и потоки: общие и индивидуальные ресурсы (слайды 66–71)',
      caption: 'Процесс — контейнер виртуального адресного пространства и ресурсов. Каждый поток внутри него имеет свой стек и контекст (_CONTEXT), но разделяет память процесса.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 236" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="224" rx="10" class="dg-bg"/>
        <rect x="24" y="20" width="712" height="196" class="dg-zone-u"/>
        <text x="380" y="42" text-anchor="middle" class="dg-tb" style="font-size:14px">ПРОЦЕСС (Process) — общее адресное пространство и ресурсы</text>

        <rect x="44" y="54" width="160" height="42" class="dg-box"/>
        <text x="124" y="79" text-anchor="middle" class="dg-t">Код и данные</text>
        <rect x="216" y="54" width="160" height="42" class="dg-box"/>
        <text x="296" y="79" text-anchor="middle" class="dg-t">Таблица описателей</text>
        <rect x="388" y="54" width="160" height="42" class="dg-box"/>
        <text x="468" y="79" text-anchor="middle" class="dg-t">Загруженные DLL</text>
        <rect x="560" y="54" width="156" height="42" class="dg-box"/>
        <text x="638" y="79" text-anchor="middle" class="dg-t">Куча (Heap) и I/O</text>

        <rect x="44" y="114" width="214" height="86" class="dg-box-g"/>
        <text x="151" y="138" text-anchor="middle" class="dg-t">Поток 1 (Thread)</text>
        <text x="151" y="158" text-anchor="middle" class="dg-ts">Собственный стек (~1 МБ)</text>
        <text x="151" y="176" text-anchor="middle" class="dg-ts">Контекст (_CONTEXT: EIP, ESP…)</text>

        <rect x="273" y="114" width="214" height="86" class="dg-box-g"/>
        <text x="380" y="138" text-anchor="middle" class="dg-t">Поток 2 (Thread)</text>
        <text x="380" y="158" text-anchor="middle" class="dg-ts">Собственный стек (~1 МБ)</text>
        <text x="380" y="176" text-anchor="middle" class="dg-ts">Контекст (_CONTEXT: EIP, ESP…)</text>

        <rect x="502" y="114" width="214" height="86" class="dg-box-g"/>
        <text x="609" y="138" text-anchor="middle" class="dg-t">Поток 3 (Thread)</text>
        <text x="609" y="158" text-anchor="middle" class="dg-ts">Собственный стек (~1 МБ)</text>
        <text x="609" y="176" text-anchor="middle" class="dg-ts">Контекст (_CONTEXT: EIP, ESP…)</text>
      </svg>`
    },

    thread_pool: {
      title: 'Архитектура пула потоков Windows (слайд 72)',
      caption: 'Задачи попадают в очередь (work queue); менеджер рабочих потоков (worker factory) управляет набором рабочих потоков (стандартный предел в лекции — 500) и ожидающих потоков.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="188" rx="10" class="dg-bg"/>
        <rect x="26" y="60" width="150" height="72" class="dg-box-b"/>
        <text x="101" y="90" text-anchor="middle" class="dg-t">Запросы / задачи</text>
        <text x="101" y="109" text-anchor="middle" class="dg-ts">callback-функции</text>

        <line x1="176" y1="96" x2="218" y2="96" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="220" y="54" width="166" height="84" class="dg-box-a"/>
        <text x="303" y="82" text-anchor="middle" class="dg-t">Очередь работы</text>
        <text x="303" y="100" text-anchor="middle" class="dg-ts">(work queue)</text>
        <text x="303" y="119" text-anchor="middle" class="dg-tm" style="font-size:10px">[Task 1][Task 2][Task 3]</text>

        <line x1="386" y1="96" x2="430" y2="96" class="dg-line-o" marker-end="url(#dg-arr-o)"/>

        <rect x="432" y="28" width="142" height="58" class="dg-box-p"/>
        <text x="503" y="53" text-anchor="middle" class="dg-t">Worker Factory</text>
        <text x="503" y="70" text-anchor="middle" class="dg-ts">менеджер пула</text>
        <line x1="503" y1="86" x2="503" y2="112" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="432" y="114" width="142" height="58" class="dg-box-s"/>
        <text x="503" y="139" text-anchor="middle" class="dg-t">Ожидающие</text>
        <text x="503" y="156" text-anchor="middle" class="dg-ts">wait handles</text>

        <line x1="574" y1="96" x2="606" y2="96" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="608" y="34" width="128" height="128" class="dg-box-g"/>
        <text x="672" y="60" text-anchor="middle" class="dg-t">Рабочие потоки</text>
        <text x="672" y="80" text-anchor="middle" class="dg-ts">worker threads</text>
        <rect x="624" y="92" width="96" height="22" class="dg-pill"/>
        <text x="672" y="107" text-anchor="middle" class="dg-pt">до 500 потоков</text>
        <text x="672" y="136" text-anchor="middle" class="dg-ts">(ориентир слайда)</text>
      </svg>`
    },

    priorities: {
      title: 'Формирование уровня приоритета потока (слайды 73–75)',
      caption: 'Диапазон 0..31 (0 — поток обнуления страниц). Динамическое повышение (+2, затем −1 и −1) действует только до уровня 15; уровни 16..31 — реального времени.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="208" rx="10" class="dg-bg"/>
        <rect x="24" y="34" width="212" height="66" class="dg-box-b"/>
        <text x="130" y="59" text-anchor="middle" class="dg-t">1. Класс приоритета процесса</text>
        <text x="130" y="78" text-anchor="middle" class="dg-ts">IDLE=4, NORMAL=8, HIGH=13, RT=24</text>

        <rect x="24" y="120" width="212" height="66" class="dg-box-p"/>
        <text x="130" y="145" text-anchor="middle" class="dg-t">2. Относительный уровень</text>
        <text x="130" y="164" text-anchor="middle" class="dg-ts">LOWEST −2 … +2 HIGHEST; IDLE/TC</text>

        <path d="M 236 67 L 280 67 L 280 98 L 310 98" class="dg-line-b" marker-end="url(#dg-arr)"/>
        <path d="M 236 153 L 280 153 L 280 122 L 310 122" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="312" y="72" width="166" height="76" class="dg-box-g"/>
        <text x="395" y="100" text-anchor="middle" class="dg-t">Базовый приоритет</text>
        <text x="395" y="119" text-anchor="middle" class="dg-ts">по таблице ОС</text>
        <text x="395" y="135" text-anchor="middle" class="dg-tm">1..31</text>

        <line x1="478" y1="110" x2="516" y2="110" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <!-- Шкала 0..31 -->
        <rect x="520" y="28" width="216" height="44" class="dg-box-r"/>
        <text x="628" y="47" text-anchor="middle" class="dg-th">16–31: Real-time</text>
        <text x="628" y="63" text-anchor="middle" class="dg-ts">без динамики; выше драйверов</text>

        <rect x="520" y="80" width="216" height="60" class="dg-box-a"/>
        <text x="628" y="103" text-anchor="middle" class="dg-ta">1–15: Динамический диапазон</text>
        <text x="628" y="121" text-anchor="middle" class="dg-ts">+2 при событии → −1 → −1</text>

        <rect x="520" y="148" width="216" height="42" class="dg-box-s"/>
        <text x="628" y="167" text-anchor="middle" class="dg-t">0: Zero Page Thread</text>
        <text x="628" y="182" text-anchor="middle" class="dg-ts">только обнуление страниц</text>
      </svg>`
    },

    sync_map: {
      title: 'Классификация механизмов синхронизации Windows (слайд 77)',
      caption: 'Выбор механизма определяется областью действия: внутри одного процесса (самые быстрые), между локальными процессами (объекты ядра) или по сети.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 228" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="216" rx="10" class="dg-bg"/>
        <rect x="20" y="24" width="230" height="184" class="dg-box-g"/>
        <text x="135" y="48" text-anchor="middle" class="dg-tg" style="font-size:13px">Внутри одного процесса</text>
        <text x="135" y="65" text-anchor="middle" class="dg-ts">быстрые (user mode)</text>
        <rect x="36" y="78" width="198" height="26" class="dg-pill"/><text x="135" y="95" text-anchor="middle" class="dg-pt">Critical Section</text>
        <rect x="36" y="110" width="198" height="26" class="dg-pill"/><text x="135" y="127" text-anchor="middle" class="dg-pt">Condition Variable</text>
        <rect x="36" y="142" width="198" height="26" class="dg-pill"/><text x="135" y="159" text-anchor="middle" class="dg-pt">Interlocked (атомарные)</text>
        <rect x="36" y="174" width="198" height="26" class="dg-pill"/><text x="135" y="191" text-anchor="middle" class="dg-pt">Synchronization Barrier</text>

        <rect x="265" y="24" width="230" height="184" class="dg-box-b"/>
        <text x="380" y="48" text-anchor="middle" class="dg-tb" style="font-size:13px">Локальные процессы</text>
        <text x="380" y="65" text-anchor="middle" class="dg-ts">объекты ядра (WaitFor…)</text>
        <rect x="281" y="78" width="198" height="26" class="dg-pill"/><text x="380" y="95" text-anchor="middle" class="dg-pt">Mutex (блокировка, 1)</text>
        <rect x="281" y="110" width="198" height="26" class="dg-pill"/><text x="380" y="127" text-anchor="middle" class="dg-pt">Semaphore (счётчик, N)</text>
        <rect x="281" y="142" width="198" height="26" class="dg-pill"/><text x="380" y="159" text-anchor="middle" class="dg-pt">Event (manual / auto reset)</text>
        <rect x="281" y="174" width="198" height="26" class="dg-pill"/><text x="380" y="191" text-anchor="middle" class="dg-pt">Waitable Timer</text>

        <rect x="510" y="24" width="230" height="184" class="dg-box-a"/>
        <text x="625" y="48" text-anchor="middle" class="dg-ta" style="font-size:13px">Удалённые процессы</text>
        <text x="625" y="65" text-anchor="middle" class="dg-ts">межмашинный IPC</text>
        <rect x="526" y="88" width="198" height="30" class="dg-pill"/><text x="625" y="107" text-anchor="middle" class="dg-pt">Mailslot (почтовый ящик)</text>
        <rect x="526" y="126" width="198" height="30" class="dg-pill"/><text x="625" y="145" text-anchor="middle" class="dg-pt">Named / Unnamed Pipe</text>
        <rect x="526" y="164" width="198" height="30" class="dg-pill"/><text x="625" y="183" text-anchor="middle" class="dg-pt">Windows Socket</text>
      </svg>`
    },

    native_api_stack: {
      title: 'Структура системного вызова Windows 7, 8 и выше (слайд 89)',
      caption: 'На слайде 89 между Advapi32/Kernel32 и NtDll показаны модули-переходники (api-ms-win-core-*.dll и KernelBase.dll). Внимание: на самом слайде 89 ядро ошибочно подписано Ntoskrnl.dll вместо Ntoskrnl.exe.',
      svg: `<svg class="dg-svg" viewBox="0 0 740 310" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="728" height="298" rx="10" class="dg-bg"/>
        <rect x="130" y="18" width="320" height="32" class="dg-box-b"/><text x="290" y="39" text-anchor="middle" class="dg-t">Application</text>
        <rect x="130" y="54" width="320" height="32" class="dg-box-b"/><text x="290" y="75" text-anchor="middle" class="dg-tm">Advapi32.dll</text>
        <rect x="130" y="90" width="320" height="32" class="dg-box-s"/><text x="290" y="111" text-anchor="middle" class="dg-tm">api-ms-win-core-*.dll</text>
        <rect x="130" y="126" width="320" height="32" class="dg-box-b"/><text x="290" y="147" text-anchor="middle" class="dg-tm">Kernel32.dll</text>
        <rect x="130" y="162" width="320" height="32" class="dg-box-s"/><text x="290" y="183" text-anchor="middle" class="dg-tm">KernelBase.dll</text>
        <rect x="130" y="198" width="320" height="32" class="dg-box-b"/><text x="290" y="219" text-anchor="middle" class="dg-tm">NtDll.dll (Native API)</text>

        <line x1="90" y1="238" x2="660" y2="238" class="dg-div"/>

        <rect x="130" y="246" width="320" height="44" class="dg-box-r"/>
        <text x="290" y="266" text-anchor="middle" class="dg-tm">Ntoskrnl.exe</text>
        <text x="290" y="282" text-anchor="middle" class="dg-ts">(на слайде 89 опечатка: Ntoskrnl.dll)</text>

        <line x1="450" y1="106" x2="496" y2="106" class="dg-line-n" marker-end="url(#dg-arr-n)"/>
        <rect x="498" y="90" width="188" height="32" class="dg-pill"/>
        <text x="592" y="110" text-anchor="middle" class="dg-pt">переходник (jmp на адрес)</text>

        <line x1="450" y1="178" x2="496" y2="178" class="dg-line-n" marker-end="url(#dg-arr-n)"/>
        <rect x="498" y="162" width="188" height="32" class="dg-pill"/>
        <text x="592" y="182" text-anchor="middle" class="dg-pt">переходник (jmp на адрес)</text>

        <rect x="498" y="252" width="188" height="32" class="dg-box-r"/>
        <text x="592" y="272" text-anchor="middle" class="dg-th">Режим ядра (Kernel mode)</text>
      </svg>`
    },

    syscall_flow: {
      title: 'Алгоритм системного вызова NtDll → Ntoskrnl (слайды 90–93)',
      caption: 'EAX хранит индекс функции в таблицах KiServiceTable и KiArgumentTable (указатели — в KeServiceDescriptorTable). Вызов из ядра выполняется через Zw-функцию без проверки указателей.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="274" rx="10" class="dg-bg"/>
        <rect x="20" y="20" width="720" height="86" class="dg-zone-u"/>
        <text x="34" y="39" class="dg-tb">USER MODE</text>

        <rect x="34" y="48" width="144" height="46" class="dg-box-b"/>
        <text x="106" y="68" text-anchor="middle" class="dg-t">Nt-функция (NtDll)</text>
        <text x="106" y="84" text-anchor="middle" class="dg-ts">например NtReadFile</text>
        <line x1="178" y1="71" x2="210" y2="71" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="212" y="48" width="222" height="46" class="dg-box-b"/>
        <text x="323" y="68" text-anchor="middle" class="dg-tm">1. EAX = № службы</text>
        <text x="323" y="84" text-anchor="middle" class="dg-tm">2. EDX = ESP (стек)</text>
        <line x1="434" y1="71" x2="468" y2="71" class="dg-line-o" marker-end="url(#dg-arr-o)"/>

        <rect x="470" y="48" width="250" height="46" class="dg-box-a"/>
        <text x="595" y="67" text-anchor="middle" class="dg-t">3. Переход в ядро</text>
        <text x="595" y="83" text-anchor="middle" class="dg-tm">int 0x2E | sysenter | syscall</text>

        <path d="M 595 94 L 595 140" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="20" y="120" width="720" height="148" class="dg-zone-k"/>
        <text x="34" y="139" class="dg-th">KERNEL MODE</text>

        <rect x="470" y="142" width="250" height="50" class="dg-box-r"/>
        <text x="595" y="163" text-anchor="middle" class="dg-tm">KiSystemService() (IDT 0x2E)</text>
        <text x="595" y="180" text-anchor="middle" class="dg-tm">или KiFastCallEntry() (MSR)</text>

        <line x1="470" y1="167" x2="438" y2="167" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="212" y="142" width="224" height="50" class="dg-box-r"/>
        <text x="324" y="162" text-anchor="middle" class="dg-ts" style="font-weight:700">1. nt!KiArgumentTable[EAX]</text>
        <text x="324" y="179" text-anchor="middle" class="dg-ts">копирование стека в стек ядра</text>

        <line x1="212" y1="167" x2="180" y2="167" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="34" y="142" width="144" height="50" class="dg-box-r"/>
        <text x="106" y="162" text-anchor="middle" class="dg-ts" style="font-weight:700">nt!KiServiceTable</text>
        <text x="106" y="179" text-anchor="middle" class="dg-ts">адрес Nt*-функции</text>

        <line x1="106" y1="192" x2="106" y2="212" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="34" y="214" width="350" height="42" class="dg-box-g"/>
        <text x="209" y="232" text-anchor="middle" class="dg-t">Проверка аргументов (если из User mode)</text>
        <text x="209" y="247" text-anchor="middle" class="dg-tm">ProbeForRead / ProbeForWrite в __try/__except</text>

        <line x1="384" y1="235" x2="424" y2="235" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="426" y="214" width="294" height="42" class="dg-box-s"/>
        <text x="573" y="232" text-anchor="middle" class="dg-t">Возврат: iret | sysexit | sysret</text>
        <text x="573" y="247" text-anchor="middle" class="dg-ts">и далее ret из NtDll.dll</text>
      </svg>`
    },

    unicode_list: {
      title: 'Структуры ядра: UNICODE_STRING и кольцевой LIST_ENTRY (слайды 96–97)',
      caption: 'Length хранит длину в байтах (не в WCHAR) без учёта UNICODE_NULL. В LIST_ENTRY поля Flink и Blink указывают на вложенный LIST_ENTRY, а при пустом списке — сами на ListHead.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="238" rx="10" class="dg-bg"/>
        <!-- UNICODE_STRING -->
        <text x="26" y="30" class="dg-tb">UNICODE_STRING (строка "HELLO" — 10 байт в UTF-16)</text>
        <rect x="26" y="46" width="90" height="28" class="dg-box-b"/><text x="71" y="64" text-anchor="middle" class="dg-tm">Length=10</text>
        <rect x="116" y="46" width="110" height="28" class="dg-box-a"/><text x="171" y="64" text-anchor="middle" class="dg-tm">MaxLen=14</text>
        <rect x="26" y="74" width="200" height="28" class="dg-box-s"/><text x="126" y="92" text-anchor="middle" class="dg-tm">Buffer →</text>

        <line x1="226" y1="88" x2="296" y2="88" class="dg-line-b" marker-end="url(#dg-arr)"/>
        <rect x="298" y="64" width="38" height="36" class="dg-box"/><text x="317" y="87" text-anchor="middle" class="dg-tm">H</text>
        <rect x="336" y="64" width="28" height="36" class="dg-box-s"/><text x="350" y="87" text-anchor="middle" class="dg-ts">\0</text>
        <rect x="364" y="64" width="38" height="36" class="dg-box"/><text x="383" y="87" text-anchor="middle" class="dg-tm">E</text>
        <rect x="402" y="64" width="28" height="36" class="dg-box-s"/><text x="416" y="87" text-anchor="middle" class="dg-ts">\0</text>
        <rect x="430" y="64" width="38" height="36" class="dg-box"/><text x="449" y="87" text-anchor="middle" class="dg-tm">L</text>
        <rect x="468" y="64" width="28" height="36" class="dg-box-s"/><text x="482" y="87" text-anchor="middle" class="dg-ts">\0</text>
        <rect x="496" y="64" width="38" height="36" class="dg-box"/><text x="515" y="87" text-anchor="middle" class="dg-tm">L</text>
        <rect x="534" y="64" width="28" height="36" class="dg-box-s"/><text x="548" y="87" text-anchor="middle" class="dg-ts">\0</text>
        <rect x="562" y="64" width="38" height="36" class="dg-box"/><text x="581" y="87" text-anchor="middle" class="dg-tm">O</text>
        <rect x="600" y="64" width="28" height="36" class="dg-box-s"/><text x="614" y="87" text-anchor="middle" class="dg-ts">\0</text>
        <rect x="628" y="64" width="52" height="36" class="dg-box-a"/><text x="654" y="87" text-anchor="middle" class="dg-ts">\0\0</text>
        <rect x="680" y="64" width="46" height="36" class="dg-box-w"/>
        <line x1="298" y1="54" x2="628" y2="54" class="dg-line-b" marker-start="url(#dg-arr)" marker-end="url(#dg-arr)"/>
        <rect x="405" y="42" width="110" height="19" class="dg-pill"/>
        <text x="460" y="55" text-anchor="middle" class="dg-pt">Length = 10 байт</text>

        <line x1="22" y1="120" x2="738" y2="120" class="dg-div"/>

        <!-- LIST_ENTRY -->
        <text x="26" y="142" class="dg-th">LIST_ENTRY — кольцевой двусвязный список ядра</text>
        <rect x="78" y="158" width="126" height="58" class="dg-box-r"/>
        <text x="141" y="176" text-anchor="middle" class="dg-tm">ListHead</text>
        <text x="141" y="193" text-anchor="middle" class="dg-ts">Flink | Blink</text>

        <rect x="316" y="158" width="126" height="58" class="dg-box-g"/>
        <text x="379" y="176" text-anchor="middle" class="dg-tm">Элемент 1</text>
        <text x="379" y="193" text-anchor="middle" class="dg-ts">Flink | Blink</text>

        <rect x="554" y="158" width="126" height="58" class="dg-box-g"/>
        <text x="617" y="176" text-anchor="middle" class="dg-tm">Элемент 2</text>
        <text x="617" y="193" text-anchor="middle" class="dg-ts">Flink | Blink</text>

        <line x1="204" y1="176" x2="314" y2="176" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <line x1="316" y1="198" x2="206" y2="198" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <line x1="442" y1="176" x2="552" y2="176" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <line x1="554" y1="198" x2="444" y2="198" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <path d="M 680 176 L 718 176 L 718 232 L 44 232 L 44 176 L 76 176" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <path d="M 78 202 L 58 202 L 58 148 L 704 148 L 704 198 L 682 198" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="228" y="162" width="60" height="17" class="dg-pill"/><text x="258" y="174" text-anchor="middle" class="dg-pt">Flink</text>
        <rect x="228" y="191" width="60" height="17" class="dg-pill"/><text x="258" y="203" text-anchor="middle" class="dg-pt">Blink</text>
      </svg>`
    },

    interrupt_hw: {
      title: 'Обработка аппаратного прерывания: PIC/APIC → IDT → ISR (слайды 98–104)',
      caption: 'Запрос IRQ проходит через контроллер (I/O APIC → Local APIC), переводится в индекс IDT, где хранится код Interrupt Object (шаблон KiInterruptTemplate), вызывающий KiInterruptDispatch / KiChainedDispatch → Driver ISR.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 226" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="214" rx="10" class="dg-bg"/>
        <rect x="20" y="42" width="118" height="68" class="dg-box-a"/>
        <text x="79" y="72" text-anchor="middle" class="dg-t">Устройство</text>
        <text x="79" y="90" text-anchor="middle" class="dg-ts">IRQ-линия</text>
        <line x1="138" y1="76" x2="168" y2="76" class="dg-line-o" marker-end="url(#dg-arr-o)"/>

        <rect x="170" y="42" width="136" height="68" class="dg-box-b"/>
        <text x="238" y="70" text-anchor="middle" class="dg-t">PIC / APIC</text>
        <text x="238" y="88" text-anchor="middle" class="dg-ts">I/O APIC → Local</text>
        <line x1="306" y1="76" x2="338" y2="76" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="340" y="42" width="128" height="68" class="dg-box-p"/>
        <text x="404" y="69" text-anchor="middle" class="dg-t">IDT (до 256)</text>
        <text x="404" y="87" text-anchor="middle" class="dg-ts">индекс вектора</text>
        <line x1="468" y1="76" x2="498" y2="76" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="500" y="42" width="126" height="68" class="dg-box-r"/>
        <text x="563" y="68" text-anchor="middle" class="dg-t">Interrupt Obj</text>
        <text x="563" y="85" text-anchor="middle" class="dg-ts">KiInterrupt-</text>
        <text x="563" y="99" text-anchor="middle" class="dg-ts">Dispatch</text>
        <line x1="626" y1="76" x2="648" y2="76" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="650" y="42" width="90" height="68" class="dg-box-g"/>
        <text x="695" y="71" text-anchor="middle" class="dg-t">Driver</text>
        <text x="695" y="89" text-anchor="middle" class="dg-tm">ISR()</text>

        <rect x="20" y="136" width="234" height="68" class="dg-box-s"/>
        <text x="137" y="159" text-anchor="middle" class="dg-t">Подключение ISR</text>
        <text x="137" y="177" text-anchor="middle" class="dg-tm">IoConnectInterrupt()</text>
        <text x="137" y="193" text-anchor="middle" class="dg-tm">IoDisconnectInterrupt()</text>

        <rect x="268" y="136" width="236" height="68" class="dg-box-s"/>
        <text x="386" y="158" text-anchor="middle" class="dg-t">KiInterruptDispatch</text>
        <text x="386" y="175" text-anchor="middle" class="dg-ts">Raise IRQL → Grab Spinlock</text>
        <text x="386" y="191" text-anchor="middle" class="dg-ts">→ ISR → Drop → Lower IRQL</text>

        <rect x="518" y="136" width="222" height="68" class="dg-box-s"/>
        <text x="629" y="158" text-anchor="middle" class="dg-t">Шаги Driver ISR</text>
        <text x="629" y="175" text-anchor="middle" class="dg-ts">1. Снять минимум с устройства</text>
        <text x="629" y="191" text-anchor="middle" class="dg-ts">2. Подтвердить  3. Запросить DPC</text>
      </svg>`
    },

    irql_table: {
      title: 'Приоритеты прерываний (IRQL) для x86 и x64 (слайды 101–103, 105)',
      caption: 'На уровне DISPATCH_LEVEL (2) и выше запрещены ожидания с переключением потока и обращение к страничной (paged) памяти — иначе IRQL_NOT_LESS_OR_EQUAL.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="274" rx="10" class="dg-bg"/>
        <text x="195" y="28" text-anchor="middle" class="dg-tb">x86 (уровни 0..31)</text>
        <text x="530" y="28" text-anchor="middle" class="dg-th">x64 (уровни 0..15)</text>

        <!-- x86 -->
        <rect x="44" y="40" width="300" height="24" class="dg-box-r"/><text x="194" y="56" text-anchor="middle" class="dg-pt">31 — HIGH_LEVEL (Machine check, NMI)</text>
        <rect x="44" y="66" width="300" height="24" class="dg-box-r"/><text x="194" y="82" text-anchor="middle" class="dg-pt">30 — POWER_LEVEL (Power fail)</text>
        <rect x="44" y="92" width="300" height="24" class="dg-box-r"/><text x="194" y="108" text-anchor="middle" class="dg-pt">29 — IPI_LEVEL (Inter-processor)</text>
        <rect x="44" y="118" width="300" height="24" class="dg-box-a"/><text x="194" y="134" text-anchor="middle" class="dg-pt">28 — CLOCK_LEVEL · 27 — PROFILE_LEVEL</text>
        <rect x="44" y="144" width="300" height="32" class="dg-box-a"/><text x="194" y="164" text-anchor="middle" class="dg-pt">3–26 — DEVICE_LEVEL (DIRQLx устройств)</text>
        <rect x="44" y="184" width="300" height="26" class="dg-box-b"/><text x="194" y="201" text-anchor="middle" class="dg-pt">2 — DISPATCH_LEVEL / DPC_LEVEL</text>
        <rect x="44" y="213" width="300" height="24" class="dg-box-g"/><text x="194" y="229" text-anchor="middle" class="dg-pt">1 — APC_LEVEL (APC и page faults)</text>
        <rect x="44" y="240" width="300" height="26" class="dg-box-s"/><text x="194" y="257" text-anchor="middle" class="dg-pt">0 — PASSIVE_LEVEL / LOW_LEVEL</text>

        <!-- x64 -->
        <rect x="380" y="40" width="300" height="24" class="dg-box-r"/><text x="530" y="56" text-anchor="middle" class="dg-pt">15 — High</text>
        <rect x="380" y="66" width="300" height="24" class="dg-box-r"/><text x="530" y="82" text-anchor="middle" class="dg-pt">14 — Interprocessor Interrupt / Power</text>
        <rect x="380" y="92" width="300" height="24" class="dg-box-a"/><text x="530" y="108" text-anchor="middle" class="dg-pt">13 — Clock</text>
        <rect x="380" y="118" width="300" height="24" class="dg-box-a"/><text x="530" y="134" text-anchor="middle" class="dg-pt">12 — Synch</text>
        <rect x="380" y="144" width="300" height="32" class="dg-box-a"/><text x="530" y="164" text-anchor="middle" class="dg-pt">3–11 — Device 1 … Device N</text>
        <rect x="380" y="184" width="300" height="26" class="dg-box-b"/><text x="530" y="201" text-anchor="middle" class="dg-pt">2 — DPC / Dispatch</text>
        <rect x="380" y="213" width="300" height="24" class="dg-box-g"/><text x="530" y="229" text-anchor="middle" class="dg-pt">1 — APC</text>
        <rect x="380" y="240" width="300" height="26" class="dg-box-s"/><text x="530" y="257" text-anchor="middle" class="dg-pt">0 — Passive / Low</text>

        <!-- Граница paged/non-paged -->
        <line x1="20" y1="211" x2="740" y2="211" class="dg-line-r dg-dash"/>
        <rect x="690" y="100" width="54" height="106" class="dg-box-r"/>
        <text x="717" y="138" text-anchor="middle" class="dg-th" style="font-size:9.5px">Только</text>
        <text x="717" y="152" text-anchor="middle" class="dg-th" style="font-size:9.5px">Non-</text>
        <text x="717" y="166" text-anchor="middle" class="dg-th" style="font-size:9.5px">Paged!</text>
        <text x="717" y="184" text-anchor="middle" class="dg-ts" style="font-size:9px">без wait</text>

        <rect x="690" y="215" width="54" height="50" class="dg-box-g"/>
        <text x="717" y="238" text-anchor="middle" class="dg-tg" style="font-size:9.5px">Paged</text>
        <text x="717" y="252" text-anchor="middle" class="dg-tg" style="font-size:9.5px">OK</text>
      </svg>`
    },

    isr_dpc_apc: {
      title: 'Сценарий снижения IRQL: ISR → DPC → APC / Work Item (слайды 107–118)',
      caption: 'Получение сетевых данных: ISR (IRQL>2) быстро подтверждает прерывание и ставит DPC; DPC (IRQL=2) копирует из DMA и ставит APC; Normal Kernel APC (IRQL=0) передаёт данные в память потока.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="208" rx="10" class="dg-bg"/>
        <rect x="20" y="34" width="126" height="86" class="dg-box-a"/>
        <text x="83" y="58" text-anchor="middle" class="dg-t">Устройство</text>
        <text x="83" y="76" text-anchor="middle" class="dg-ts">DMA-буфер</text>
        <text x="83" y="96" text-anchor="middle" class="dg-tm">IRQ → IDT</text>
        <line x1="146" y1="77" x2="174" y2="77" class="dg-line-o" marker-end="url(#dg-arr-o)"/>

        <rect x="176" y="34" width="136" height="86" class="dg-box-r"/>
        <text x="244" y="56" text-anchor="middle" class="dg-t">ISR</text>
        <text x="244" y="73" text-anchor="middle" class="dg-th">IRQL &gt; 2</text>
        <text x="244" y="91" text-anchor="middle" class="dg-ts">быстрый минимум</text>
        <text x="244" y="106" text-anchor="middle" class="dg-ts">→ очередь DPC</text>
        <line x1="312" y1="77" x2="340" y2="77" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="342" y="34" width="150" height="86" class="dg-box-b"/>
        <text x="417" y="56" text-anchor="middle" class="dg-t">DPC (KDPC)</text>
        <text x="417" y="73" text-anchor="middle" class="dg-tb">IRQL = 2</text>
        <text x="417" y="91" text-anchor="middle" class="dg-ts">произвольный поток</text>
        <text x="417" y="106" text-anchor="middle" class="dg-ts">DpcStack, Non-Paged</text>
        <line x1="492" y1="77" x2="520" y2="77" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="522" y="34" width="132" height="86" class="dg-box-g"/>
        <text x="588" y="56" text-anchor="middle" class="dg-t">APC (KAPC)</text>
        <text x="588" y="73" text-anchor="middle" class="dg-tg">IRQL = 0 / 1</text>
        <text x="588" y="91" text-anchor="middle" class="dg-ts">контекст нужного</text>
        <text x="588" y="106" text-anchor="middle" class="dg-ts">потока, Paged OK</text>
        <line x1="654" y1="77" x2="674" y2="77" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="676" y="34" width="66" height="86" class="dg-box-s"/>
        <text x="709" y="71" text-anchor="middle" class="dg-t" style="font-size:11.5px">Память</text>
        <text x="709" y="88" text-anchor="middle" class="dg-t" style="font-size:11.5px">потока</text>

        <!-- Work Item ветка -->
        <path d="M 417 120 L 417 148" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <rect x="200" y="150" width="440" height="48" class="dg-box-p"/>
        <text x="420" y="170" text-anchor="middle" class="dg-t">Альтернатива: Work Item (IO_WORKITEM) — IRQL = PASSIVE_LEVEL (0)</text>
        <text x="420" y="187" text-anchor="middle" class="dg-ts">Системный рабочий поток: Delayed / Critical / HyperCriticalWorkQueue</text>
      </svg>`
    },

    va_translation: {
      title: 'Трансляция 32-битного виртуального адреса x86 и кэш TLB (слайды 123–125)',
      caption: 'Регистр CR3 указывает на каталог таблиц страниц (1024 PDE). Номер виртуальной страницы (20 бит) кэшируется в TLB для ускорения доступа к PFN.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 264" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="252" rx="10" class="dg-bg"/>
        <!-- Биты адреса -->
        <text x="26" y="29" class="dg-tb">Виртуальный адрес (32 бита, страница 4 КБ)</text>
        <rect x="26" y="38" width="160" height="36" class="dg-box-b"/>
        <text x="106" y="54" text-anchor="middle" class="dg-pt">Page directory index</text>
        <text x="106" y="68" text-anchor="middle" class="dg-ts">10 бит (31..22)</text>

        <rect x="188" y="38" width="160" height="36" class="dg-box-p"/>
        <text x="268" y="54" text-anchor="middle" class="dg-pt">Page table index</text>
        <text x="268" y="68" text-anchor="middle" class="dg-ts">10 бит (21..12)</text>

        <rect x="350" y="38" width="166" height="36" class="dg-box-a"/>
        <text x="433" y="54" text-anchor="middle" class="dg-pt">Byte index (смещение)</text>
        <text x="433" y="68" text-anchor="middle" class="dg-ts">12 бит (11..0 → 4 КБ)</text>

        <!-- TLB -->
        <rect x="548" y="32" width="188" height="82" class="dg-box-g"/>
        <text x="642" y="54" text-anchor="middle" class="dg-t">TLB (кэш трансляции)</text>
        <text x="642" y="72" text-anchor="middle" class="dg-ts">VPN 17 → PFN 1004 ✓</text>
        <text x="642" y="90" text-anchor="middle" class="dg-ts">При промахе — обход</text>
        <text x="642" y="104" text-anchor="middle" class="dg-ts">таблиц ниже</text>
        <line x1="516" y1="56" x2="546" y2="56" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <!-- CR3 -> PD -> PT -> RAM -->
        <rect x="26" y="114" width="94" height="44" class="dg-box-r"/>
        <text x="73" y="135" text-anchor="middle" class="dg-tm">CR3</text>
        <text x="73" y="150" text-anchor="middle" class="dg-ts">KPROCESS</text>
        <line x1="120" y1="136" x2="152" y2="136" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="154" y="106" width="150" height="106" class="dg-box-b"/>
        <text x="229" y="128" text-anchor="middle" class="dg-t">Page Directory</text>
        <text x="229" y="144" text-anchor="middle" class="dg-ts">1024 записи (PDE)</text>
        <rect x="168" y="156" width="122" height="28" class="dg-pill"/>
        <text x="229" y="174" text-anchor="middle" class="dg-tm">PFN таблицы</text>
        <line x1="106" y1="74" x2="106" y2="100" class="dg-line-b"/>
        <path d="M 106 100 L 180 100 L 180 104" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <line x1="304" y1="170" x2="346" y2="170" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="348" y="106" width="158" height="106" class="dg-box-p"/>
        <text x="427" y="128" text-anchor="middle" class="dg-t">Page Table</text>
        <text x="427" y="144" text-anchor="middle" class="dg-ts">1024 записи (PTE)</text>
        <rect x="362" y="156" width="130" height="28" class="dg-pill"/>
        <text x="427" y="174" text-anchor="middle" class="dg-tm">PFN страницы</text>

        <line x1="506" y1="170" x2="546" y2="170" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="548" y="130" width="188" height="92" class="dg-box-a"/>
        <text x="642" y="154" text-anchor="middle" class="dg-t">Физическая память</text>
        <rect x="562" y="166" width="160" height="26" class="dg-pill"/>
        <text x="642" y="183" text-anchor="middle" class="dg-pt">Нужный кадр + байт</text>

        <path d="M 433 74 L 433 96 L 642 96 L 642 128" class="dg-line-o dg-dash" marker-end="url(#dg-arr-o)"/>
        <rect x="26" y="226" width="710" height="22" class="dg-pill"/>
        <text x="381" y="241" text-anchor="middle" class="dg-ts">Состояния страниц: Free (свободна → сбой) · Reserved (адрес занят, например стек) · Committed (передана в память)</text>
      </svg>`
    },

    pool_layout: {
      title: 'Пулы памяти ядра, POOL_HEADER и Look-aside Lists (слайды 129–133)',
      caption: 'POOL_DESCRIPTOR хранит 512 списков свободных блоков (x86: от 8 до 4088 байт с шагом 8). В KPRCB лежат 32 списка предыстории на процессор (блоки 8..256 байт).',
      svg: `<svg class="dg-svg" viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="238" rx="10" class="dg-bg"/>
        <!-- ListHeads -->
        <rect x="22" y="26" width="218" height="200" class="dg-box-b"/>
        <text x="131" y="48" text-anchor="middle" class="dg-t">POOL_DESCRIPTOR</text>
        <text x="131" y="64" text-anchor="middle" class="dg-ts">ListHeads[512] (x86)</text>
        <rect x="38" y="76" width="186" height="24" class="dg-pill"/><text x="131" y="92" text-anchor="middle" class="dg-tm">[0] — 8 байт</text>
        <rect x="38" y="106" width="186" height="24" class="dg-pill"/><text x="131" y="122" text-anchor="middle" class="dg-tm">[1] — 16 байт</text>
        <rect x="38" y="136" width="186" height="24" class="dg-pill"/><text x="131" y="152" text-anchor="middle" class="dg-tm">[3] — 24 + 8 header</text>
        <rect x="38" y="166" width="186" height="24" class="dg-pill"/><text x="131" y="182" text-anchor="middle" class="dg-tm">…</text>
        <rect x="38" y="194" width="186" height="24" class="dg-pill"/><text x="131" y="210" text-anchor="middle" class="dg-tm">[511] — 4088 байт</text>

        <!-- Занятый / свободный блок -->
        <rect x="268" y="26" width="244" height="200" class="dg-box-r"/>
        <text x="390" y="48" text-anchor="middle" class="dg-t">Блок памяти пула</text>
        <rect x="284" y="60" width="212" height="58" class="dg-box-a"/>
        <text x="390" y="78" text-anchor="middle" class="dg-tm">POOL_HEADER</text>
        <text x="390" y="94" text-anchor="middle" class="dg-ts">PrevSize · PoolIndex · BlockSize</text>
        <text x="390" y="108" text-anchor="middle" class="dg-ts">PoolType · PoolTag · ProcessBilled</text>

        <rect x="284" y="122" width="212" height="44" class="dg-box-g"/>
        <text x="390" y="142" text-anchor="middle" class="dg-t">Данные драйвера</text>
        <text x="390" y="157" text-anchor="middle" class="dg-ts">(указатель от ExAllocatePool*)</text>

        <rect x="284" y="172" width="212" height="42" class="dg-box-s"/>
        <text x="390" y="190" text-anchor="middle" class="dg-ts" style="font-weight:700">Если свободен: LIST_ENTRY</text>
        <text x="390" y="205" text-anchor="middle" class="dg-tm">Flink | Blink</text>

        <!-- Look-aside -->
        <rect x="538" y="26" width="202" height="200" class="dg-box-p"/>
        <text x="639" y="48" text-anchor="middle" class="dg-t">Look-aside Lists</text>
        <text x="639" y="64" text-anchor="middle" class="dg-ts">в KPRCB (на каждый CPU)</text>
        <rect x="554" y="78" width="170" height="44" class="dg-pill"/>
        <text x="639" y="97" text-anchor="middle" class="dg-pt">PPNPagedLookasideList[32]</text>
        <text x="639" y="113" text-anchor="middle" class="dg-ts">Non-Paged (8..256 байт)</text>
        <rect x="554" y="130" width="170" height="44" class="dg-pill"/>
        <text x="639" y="149" text-anchor="middle" class="dg-pt">PPPagedLookasideList[32]</text>
        <text x="639" y="165" text-anchor="middle" class="dg-ts">Paged (LIFO без блокировок)</text>
        <rect x="554" y="182" width="170" height="32" class="dg-box-w"/>
        <text x="639" y="202" text-anchor="middle" class="dg-ts">16 спец. списков (IRP, MDL)</text>
      </svg>`
    },

    object_mem: {
      title: 'Представление объекта ядра в памяти (слайд 135)',
      caption: 'Таблица описателей процесса (Paged Pool) хранит записи HANDLE_TABLE_ENTRY с правами доступа и указателем на тело объекта в Non-Paged Pool.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="208" rx="10" class="dg-bg"/>
        <!-- Paged pool -->
        <rect x="28" y="68" width="336" height="90" class="dg-box-b"/>
        <text x="196" y="90" text-anchor="middle" class="dg-tb">Paged Pool (таблица описателей)</text>
        <rect x="44" y="102" width="152" height="42" class="dg-pill"/>
        <text x="120" y="121" text-anchor="middle" class="dg-pt">Granted Access</text>
        <text x="120" y="135" text-anchor="middle" class="dg-ts">маска прав</text>
        <rect x="198" y="102" width="150" height="42" class="dg-pill"/>
        <text x="273" y="121" text-anchor="middle" class="dg-pt">Object Pointer</text>
        <text x="273" y="135" text-anchor="middle" class="dg-ts">HANDLE_TABLE_ENTRY</text>

        <line x1="348" y1="123" x2="432" y2="123" class="dg-line-a" marker-end="url(#dg-arr-a)"/>
        <rect x="358" y="97" width="66" height="20" class="dg-pill"/>
        <text x="391" y="111" text-anchor="middle" class="dg-pt">указывает</text>

        <!-- Non-Paged pool -->
        <rect x="434" y="20" width="296" height="180" class="dg-box-r"/>
        <text x="582" y="42" text-anchor="middle" class="dg-th">Non-Paged Pool</text>
        <rect x="458" y="52" width="248" height="28" class="dg-box-a"/>
        <text x="582" y="70" text-anchor="middle" class="dg-tm">POOL_HEADER (тег, напр. "File")</text>
        <rect x="458" y="84" width="248" height="28" class="dg-box-s"/>
        <text x="582" y="102" text-anchor="middle" class="dg-ts">Optional Object Headers</text>
        <rect x="458" y="116" width="248" height="32" class="dg-box-p"/>
        <text x="582" y="136" text-anchor="middle" class="dg-tm">OBJECT_HEADER (→ SecurityDesc)</text>
        <rect x="458" y="152" width="248" height="36" class="dg-box-g"/>
        <text x="582" y="175" text-anchor="middle" class="dg-t">Object (тело объекта ядра)</text>
      </svg>`
    },

    mdl_map: {
      title: 'Таблица описания памяти MDL (слайды 137–138)',
      caption: 'MDL не копирует данные буфера, а связывает непрерывный виртуальный диапазон (StartVa + ByteOffset, ByteCount) с массивом номеров физических страниц (PFN), которые могут быть разбросаны по RAM.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 258" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="246" rx="10" class="dg-bg"/>
        <!-- VAS -->
        <rect x="28" y="28" width="166" height="196" class="dg-box-b"/>
        <text x="111" y="50" text-anchor="middle" class="dg-t">VAS (виртуальное)</text>
        <rect x="46" y="64" width="130" height="32" class="dg-box-w"/>
        <rect x="46" y="96" width="130" height="34" class="dg-box-a"/><text x="111" y="117" text-anchor="middle" class="dg-pt">VA страница 0</text>
        <rect x="46" y="130" width="130" height="34" class="dg-box-a"/><text x="111" y="151" text-anchor="middle" class="dg-pt">VA страница 1</text>
        <rect x="46" y="164" width="130" height="34" class="dg-box-a"/><text x="111" y="185" text-anchor="middle" class="dg-pt">VA страница 2</text>

        <!-- MDL -->
        <rect x="274" y="34" width="212" height="190" class="dg-box-p"/>
        <text x="380" y="56" text-anchor="middle" class="dg-t">Структура MDL</text>
        <rect x="290" y="66" width="180" height="22" class="dg-pill"/><text x="380" y="81" text-anchor="middle" class="dg-tm">Size / MdlFlags / Next</text>
        <rect x="290" y="92" width="180" height="22" class="dg-pill"/><text x="380" y="107" text-anchor="middle" class="dg-tm">StartVa · MappedSystemVa</text>
        <rect x="290" y="118" width="180" height="22" class="dg-pill"/><text x="380" y="133" text-anchor="middle" class="dg-tm">ByteOffset · ByteCount</text>
        <rect x="290" y="146" width="180" height="21" class="dg-box-g"/><text x="380" y="161" text-anchor="middle" class="dg-tm">Page 0 → PFN 41</text>
        <rect x="290" y="169" width="180" height="21" class="dg-box-g"/><text x="380" y="184" text-anchor="middle" class="dg-tm">Page 1 → PFN 7</text>
        <rect x="290" y="192" width="180" height="21" class="dg-box-g"/><text x="380" y="207" text-anchor="middle" class="dg-tm">Page 2 → PFN 93</text>

        <!-- PAS -->
        <rect x="566" y="28" width="166" height="196" class="dg-box-g"/>
        <text x="649" y="50" text-anchor="middle" class="dg-t">PAS (физическая RAM)</text>
        <rect x="584" y="62" width="130" height="32" class="dg-box-a"/><text x="649" y="82" text-anchor="middle" class="dg-pt">PFN 7 (не смежно!)</text>
        <rect x="584" y="104" width="130" height="26" class="dg-box-w"/>
        <rect x="584" y="134" width="130" height="32" class="dg-box-a"/><text x="649" y="154" text-anchor="middle" class="dg-pt">PFN 41</text>
        <rect x="584" y="176" width="130" height="32" class="dg-box-a"/><text x="649" y="196" text-anchor="middle" class="dg-pt">PFN 93</text>

        <!-- Стрелки -->
        <line x1="176" y1="113" x2="288" y2="103" class="dg-line-b" marker-end="url(#dg-arr)"/>
        <line x1="176" y1="156" x2="288" y2="129" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <line x1="470" y1="156" x2="582" y2="150" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <path d="M 470 179 L 520 179 L 520 78 L 582 78" class="dg-line-o" marker-end="url(#dg-arr-o)"/>
        <path d="M 470 202 L 542 202 L 542 192 L 582 192" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
      </svg>`
    },

    driver_objects: {
      title: 'Взаимосвязь DRIVER_OBJECT, DEVICE_OBJECT и FILE_OBJECT (слайды 140–148)',
      caption: 'Один DRIVER_OBJECT обслуживает список устройств (NextDevice); каждое устройство может быть связано со стеком верхнего уровня (AttachedDevice). Открытый файл (FILE_OBJECT) ссылается на целевое устройство.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="238" rx="10" class="dg-bg"/>
        <!-- FILE_OBJECTs -->
        <rect x="130" y="20" width="210" height="52" class="dg-box-a"/>
        <text x="235" y="42" text-anchor="middle" class="dg-tm">FILE_OBJECT (\??\COM2)</text>
        <text x="235" y="59" text-anchor="middle" class="dg-ts">CreateFile() → ZwClose()</text>

        <rect x="420" y="20" width="210" height="52" class="dg-box-a"/>
        <text x="525" y="42" text-anchor="middle" class="dg-tm">FILE_OBJECT (\??\COM2)</text>
        <text x="525" y="59" text-anchor="middle" class="dg-ts">DeviceObject · FileName · Vpb</text>

        <line x1="255" y1="72" x2="345" y2="104" class="dg-line-o" marker-end="url(#dg-arr-o)"/>
        <line x1="505" y1="72" x2="415" y2="104" class="dg-line-o" marker-end="url(#dg-arr-o)"/>

        <!-- DEVICE_OBJECTs -->
        <rect x="42" y="106" width="194" height="54" class="dg-box-b"/>
        <text x="139" y="128" text-anchor="middle" class="dg-tm">DEVICE_OBJECT</text>
        <text x="139" y="146" text-anchor="middle" class="dg-ts">\Device\Serial0</text>

        <rect x="283" y="106" width="194" height="54" class="dg-box-b"/>
        <text x="380" y="128" text-anchor="middle" class="dg-tm">DEVICE_OBJECT</text>
        <text x="380" y="146" text-anchor="middle" class="dg-ts">\Device\Serial1</text>

        <rect x="524" y="106" width="194" height="54" class="dg-box-b"/>
        <text x="621" y="128" text-anchor="middle" class="dg-tm">DEVICE_OBJECT</text>
        <text x="621" y="146" text-anchor="middle" class="dg-ts">\Device\Serial2</text>

        <line x1="236" y1="133" x2="281" y2="133" class="dg-line-b" marker-end="url(#dg-arr)"/>
        <line x1="477" y1="133" x2="522" y2="133" class="dg-line-b" marker-end="url(#dg-arr)"/>
        <rect x="239" y="110" width="40" height="17" class="dg-pill"/><text x="259" y="122" text-anchor="middle" class="dg-pt" style="font-size:8.5px">Next</text>
        <rect x="480" y="110" width="40" height="17" class="dg-pill"/><text x="500" y="122" text-anchor="middle" class="dg-pt" style="font-size:8.5px">Next</text>

        <!-- DRIVER_OBJECT -->
        <rect x="176" y="182" width="408" height="52" class="dg-box-r"/>
        <text x="380" y="204" text-anchor="middle" class="dg-tm">DRIVER_OBJECT (\Driver\Serial)</text>
        <text x="380" y="221" text-anchor="middle" class="dg-ts">DriverInit · DriverUnload · MajorFunction[IRP_MJ_*] · AddDevice</text>

        <path d="M 176 208 L 24 208 L 24 133 L 40 133" class="dg-line-a" marker-end="url(#dg-arr-a)"/>
        <line x1="180" y1="160" x2="255" y2="180" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <line x1="380" y1="160" x2="380" y2="180" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <line x1="580" y1="160" x2="505" y2="180" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
      </svg>`
    },

    irp_stack: {
      title: 'Структура IRP и прохождение через стек драйверов (слайды 152–159)',
      caption: 'Каждый драйвер работает со своей записью IO_STACK_LOCATION. При проходе вниз вызывается IoCallDriver; при возврате вверх IoCompleteRequest вызывает зарегистрированные CompletionRoutine.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 258" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="246" rx="10" class="dg-bg"/>
        <!-- Стек -->
        <rect x="24" y="24" width="166" height="40" class="dg-box-s"/>
        <text x="107" y="49" text-anchor="middle" class="dg-t">I/O Manager</text>
        <line x1="107" y1="64" x2="107" y2="82" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="24" y="84" width="166" height="44" class="dg-box-b"/>
        <text x="107" y="103" text-anchor="middle" class="dg-t">Driver 1 (верхний)</text>
        <text x="107" y="119" text-anchor="middle" class="dg-ts">Filter / Dispatch</text>
        <line x1="107" y1="128" x2="107" y2="146" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="24" y="148" width="166" height="44" class="dg-box-p"/>
        <text x="107" y="167" text-anchor="middle" class="dg-t">Driver 2 (средний)</text>
        <text x="107" y="183" text-anchor="middle" class="dg-ts">ФС (NTFS / FAT)</text>
        <line x1="107" y1="192" x2="107" y2="206" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="24" y="208" width="166" height="36" class="dg-box-r"/>
        <text x="107" y="231" text-anchor="middle" class="dg-t">Driver 3 (устройства)</text>

        <!-- Возврат -->
        <path d="M 190 226 L 238 226 L 238 44 L 194 44" class="dg-line-g" marker-end="url(#dg-arr-g)"/>
        <rect x="197" y="100" width="84" height="36" class="dg-pill"/>
        <text x="239" y="115" text-anchor="middle" class="dg-pt" style="font-size:9.5px">Completion</text>
        <text x="239" y="129" text-anchor="middle" class="dg-pt" style="font-size:9.5px">Routines ↑</text>

        <!-- IRP -->
        <rect x="314" y="24" width="212" height="220" class="dg-box"/>
        <text x="420" y="46" text-anchor="middle" class="dg-t">Пакет IRP</text>
        <rect x="328" y="56" width="184" height="22" class="dg-box-s"/><text x="420" y="71" text-anchor="middle" class="dg-tm" style="font-size:10px">MdlAddress · Flags</text>
        <rect x="328" y="81" width="184" height="22" class="dg-box-s"/><text x="420" y="96" text-anchor="middle" class="dg-tm" style="font-size:10px">SystemBuffer · UserBuffer</text>
        <rect x="328" y="106" width="184" height="22" class="dg-box-s"/><text x="420" y="121" text-anchor="middle" class="dg-tm" style="font-size:10px">IoStatus · StackCount</text>
        <rect x="328" y="131" width="184" height="22" class="dg-box-s"/><text x="420" y="146" text-anchor="middle" class="dg-tm" style="font-size:10px">Tail.Overlay.OriginalFileObj</text>

        <rect x="328" y="160" width="184" height="24" class="dg-box-b"/><text x="420" y="176" text-anchor="middle" class="dg-tm" style="font-size:10px">IO_STACK_LOCATION [3] (D1)</text>
        <rect x="328" y="187" width="184" height="24" class="dg-box-p"/><text x="420" y="203" text-anchor="middle" class="dg-tm" style="font-size:10px">IO_STACK_LOCATION [2] (D2)</text>
        <rect x="328" y="214" width="184" height="24" class="dg-box-r"/><text x="420" y="230" text-anchor="middle" class="dg-tm" style="font-size:10px">IO_STACK_LOCATION [1] (D3)</text>

        <!-- IO_STACK_LOCATION детали -->
        <rect x="556" y="54" width="182" height="162" class="dg-box-a"/>
        <text x="647" y="76" text-anchor="middle" class="dg-t">IO_STACK_LOCATION</text>
        <text x="647" y="96" text-anchor="middle" class="dg-tm">MajorFunction</text>
        <text x="647" y="114" text-anchor="middle" class="dg-tm">MinorFunction</text>
        <text x="647" y="132" text-anchor="middle" class="dg-tm">Flags / Control</text>
        <text x="647" y="150" text-anchor="middle" class="dg-tm">Parameters…</text>
        <text x="647" y="168" text-anchor="middle" class="dg-tm">DeviceObject / FileObject</text>
        <text x="647" y="186" text-anchor="middle" class="dg-tm">CompletionRoutine</text>
        <text x="647" y="204" text-anchor="middle" class="dg-tm">Context</text>
        <line x1="512" y1="172" x2="554" y2="140" class="dg-line-o" marker-end="url(#dg-arr-o)"/>
      </svg>`
    },

    irp_async_rw: {
      title: 'Асинхронная обработка IRP при чтении/записи файла (слайды 160–164)',
      caption: 'Драйвер устройства помечает IRP через IoMarkIrpPending и ставит в очередь; по прерыванию (ISR) запрашивается DPC, который завершает операцию через IoCompleteRequest.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 226" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="214" rx="10" class="dg-bg"/>
        <rect x="20" y="34" width="128" height="58" class="dg-box-s"/>
        <text x="84" y="59" text-anchor="middle" class="dg-t">1. I/O Manager</text>
        <text x="84" y="76" text-anchor="middle" class="dg-ts">IRP Read/Write</text>
        <line x1="148" y1="63" x2="180" y2="63" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="182" y="34" width="176" height="58" class="dg-box-b"/>
        <text x="270" y="56" text-anchor="middle" class="dg-t">2–3. Драйвер ФС</text>
        <text x="270" y="73" text-anchor="middle" class="dg-ts">IoSetCompletionRoutine</text>
        <text x="270" y="86" text-anchor="middle" class="dg-ts">→ IoCallDriver</text>
        <line x1="358" y1="63" x2="392" y2="63" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="394" y="34" width="184" height="58" class="dg-box-r"/>
        <text x="486" y="56" text-anchor="middle" class="dg-t">4–5. Драйвер устройства</text>
        <text x="486" y="73" text-anchor="middle" class="dg-tm">IoMarkIrpPending()</text>
        <text x="486" y="86" text-anchor="middle" class="dg-ts">в очередь DEVICE_OBJECT</text>
        <line x1="578" y1="63" x2="606" y2="63" class="dg-line-o" marker-end="url(#dg-arr-o)"/>

        <rect x="608" y="34" width="132" height="58" class="dg-box-a"/>
        <text x="674" y="59" text-anchor="middle" class="dg-t">6. ISR</text>
        <text x="674" y="76" text-anchor="middle" class="dg-tm">IoRequestDpc()</text>

        <path d="M 674 92 L 674 156 L 580 156" class="dg-line-o" marker-end="url(#dg-arr-o)"/>

        <rect x="394" y="128" width="184" height="58" class="dg-box-p"/>
        <text x="486" y="150" text-anchor="middle" class="dg-t">7. DPC-процедура</text>
        <text x="486" y="167" text-anchor="middle" class="dg-tm">IoStartNextPacket()</text>
        <text x="486" y="180" text-anchor="middle" class="dg-tm">IoCompleteRequest()</text>

        <line x1="394" y1="157" x2="360" y2="157" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="182" y="128" width="176" height="58" class="dg-box-g"/>
        <text x="270" y="150" text-anchor="middle" class="dg-t">8. CompletionRoutine</text>
        <text x="270" y="167" text-anchor="middle" class="dg-ts">повтор при сбое или</text>
        <text x="270" y="180" text-anchor="middle" class="dg-ts">удаление своих IRP</text>

        <line x1="182" y1="157" x2="150" y2="157" class="dg-line-g" marker-end="url(#dg-arr-g)"/>

        <rect x="20" y="128" width="128" height="58" class="dg-box-s"/>
        <text x="84" y="153" text-anchor="middle" class="dg-t">NTSTATUS</text>
        <text x="84" y="170" text-anchor="middle" class="dg-ts">вызывающему потоку</text>
      </svg>`
    },

    hook_user: {
      title: 'Способы перехвата API в пользовательском режиме (слайды 165–168)',
      caption: 'Для изменения поведения чужого процесса нужно внедрить код (AppInit_DLLs, Windows Hooks, CreateRemoteThread) и перенаправить вызов (IAT Hooking или Inline Hooking / Detours).',
      svg: `<svg class="dg-svg" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="208" rx="10" class="dg-bg"/>
        <rect x="24" y="24" width="330" height="174" class="dg-box-b"/>
        <text x="189" y="48" text-anchor="middle" class="dg-tb" style="font-size:13px">Этап 1. Внедрение DLL в процесс</text>
        <rect x="40" y="60" width="298" height="36" class="dg-pill"/>
        <text x="189" y="82" text-anchor="middle" class="dg-pt">Реестр: AppInit_DLLs (не при Secure Boot)</text>
        <rect x="40" y="104" width="298" height="36" class="dg-pill"/>
        <text x="189" y="126" text-anchor="middle" class="dg-pt">Ловушки: SetWindowsHookEx() + HOOKPROC</text>
        <rect x="40" y="148" width="298" height="36" class="dg-pill"/>
        <text x="189" y="170" text-anchor="middle" class="dg-pt">Дистанц. поток: CreateRemoteThread(LoadLibraryW)</text>

        <line x1="354" y1="111" x2="404" y2="111" class="dg-line-a" marker-end="url(#dg-arr-a)"/>

        <rect x="406" y="24" width="330" height="174" class="dg-box-r"/>
        <text x="571" y="48" text-anchor="middle" class="dg-th" style="font-size:13px">Этап 2. Перенаправление вызова</text>
        <rect x="422" y="64" width="298" height="54" class="dg-pill"/>
        <text x="571" y="86" text-anchor="middle" class="dg-pt">IAT Hooking (таблица импорта модуля)</text>
        <text x="571" y="104" text-anchor="middle" class="dg-ts">ImageDirectoryEntryToDataEx(…IMPORT)</text>
        <rect x="422" y="128" width="298" height="54" class="dg-pill"/>
        <text x="571" y="150" text-anchor="middle" class="dg-pt">Inline Hooking (подмена пролога)</text>
        <text x="571" y="168" text-anchor="middle" class="dg-ts">jmp → MyFunc → trampoline (Microsoft Detours)</text>
      </svg>`
    },

    hook_kernel: {
      title: 'Перехват в режиме ядра: KPP vs официальные callbacks (слайды 169–178)',
      caption: 'Прямое изменение SSDT/IDT/GDT/MSR на x64 блокируется Kernel Patch Protection (CRITICAL_STRUCTURE_CORRUPTION). Разрешённый путь — подписанные драйверы (/integritycheck) с callback-механизмами.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 236" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="224" rx="10" class="dg-bg"/>
        <!-- Неофициальный путь -->
        <rect x="24" y="24" width="336" height="188" class="dg-box-r"/>
        <text x="192" y="48" text-anchor="middle" class="dg-th">Патч таблиц ядра (устаревший / запрещён)</text>
        <rect x="42" y="60" width="300" height="32" class="dg-pill"/><text x="192" y="80" text-anchor="middle" class="dg-tm">KeServiceDescriptorTable (SSDT)</text>
        <rect x="42" y="98" width="300" height="32" class="dg-pill"/><text x="192" y="118" text-anchor="middle" class="dg-tm">KeServiceDescriptorTableShadow (Win32k)</text>
        <rect x="42" y="140" width="300" height="58" class="dg-box-a"/>
        <text x="192" y="162" text-anchor="middle" class="dg-ta">Kernel Patch Protection (x64)</text>
        <text x="192" y="179" text-anchor="middle" class="dg-ts">GDT · IDT · MSRs · SSDT →</text>
        <text x="192" y="192" text-anchor="middle" class="dg-tm" style="font-size:10px">CRITICAL_STRUCTURE_CORRUPTION</text>

        <!-- Официальный путь -->
        <rect x="394" y="24" width="342" height="188" class="dg-box-g"/>
        <text x="565" y="48" text-anchor="middle" class="dg-tg">Официальные callbacks (/integritycheck + подпись)</text>
        <rect x="412" y="60" width="306" height="22" class="dg-pill"/><text x="565" y="75" text-anchor="middle" class="dg-pt">Object Manager Callbacks (ObRegisterCallbacks)</text>
        <rect x="412" y="86" width="306" height="22" class="dg-pill"/><text x="565" y="101" text-anchor="middle" class="dg-pt">Process (PsSetCreateProcessNotifyRoutineEx)</text>
        <rect x="412" y="112" width="306" height="22" class="dg-pill"/><text x="565" y="127" text-anchor="middle" class="dg-pt">Thread (PsSetCreateThreadNotifyRoutine)</text>
        <rect x="412" y="138" width="306" height="22" class="dg-pill"/><text x="565" y="153" text-anchor="middle" class="dg-pt">Module Load (PsSetLoadImageNotifyRoutine)</text>
        <rect x="412" y="164" width="306" height="22" class="dg-pill"/><text x="565" y="179" text-anchor="middle" class="dg-pt">Registry (CmRegisterCallbackEx)</text>
        <rect x="412" y="188" width="306" height="18" class="dg-box-w"/><text x="565" y="201" text-anchor="middle" class="dg-ts" style="font-size:10px">File System Mini-Filters (fltmgr.sys) · Win32k без callbacks</text>
      </svg>`
    },

    minifilter_stack: {
      title: 'Стек мини-фильтров файловой системы и высоты Altitude (слайд 179)',
      caption: 'Filter Manager (fltmgr.sys) размещается между I/O Manager и драйвером ФС и вызывает мини-фильтры в порядке убывания высоты Altitude; может обхватывать legacy-фильтры несколькими фреймами.',
      svg: `<svg class="dg-svg" viewBox="0 0 760 284" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="748" height="272" rx="10" class="dg-bg"/>
        <rect x="46" y="20" width="250" height="36" class="dg-box-s"/>
        <text x="171" y="43" text-anchor="middle" class="dg-t">I/O Manager (запрос к файлу)</text>
        <line x1="171" y1="56" x2="171" y2="74" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="46" y="76" width="250" height="58" class="dg-box-b"/>
        <text x="171" y="100" text-anchor="middle" class="dg-t">Filter Manager — Frame 1</text>
        <text x="171" y="118" text-anchor="middle" class="dg-tm">fltmgr.sys</text>
        <line x1="171" y1="134" x2="171" y2="152" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="46" y="154" width="250" height="32" class="dg-box-a"/>
        <text x="171" y="174" text-anchor="middle" class="dg-ts" style="font-weight:700">Legacy Filter Driver (без altitude)</text>
        <line x1="171" y1="186" x2="171" y2="200" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="46" y="202" width="250" height="34" class="dg-box-b"/>
        <text x="171" y="224" text-anchor="middle" class="dg-t">Filter Manager — Frame 0</text>
        <line x1="171" y1="236" x2="171" y2="246" class="dg-line-b" marker-end="url(#dg-arr)"/>

        <rect x="46" y="248" width="250" height="24" class="dg-box-r"/>
        <text x="171" y="264" text-anchor="middle" class="dg-pt">File System Driver (NTFS / FAT) → диск</text>

        <!-- Мини-фильтры Frame 1 -->
        <line x1="296" y1="90" x2="368" y2="54" class="dg-line-g" marker-start="url(#dg-arr-g)" marker-end="url(#dg-arr-g)"/>
        <line x1="296" y1="105" x2="368" y2="100" class="dg-line-g" marker-start="url(#dg-arr-g)" marker-end="url(#dg-arr-g)"/>
        <line x1="296" y1="120" x2="368" y2="146" class="dg-line-g" marker-start="url(#dg-arr-g)" marker-end="url(#dg-arr-g)"/>

        <rect x="372" y="34" width="346" height="36" class="dg-box-g"/>
        <text x="545" y="56" text-anchor="middle" class="dg-pt">Minifilter A · Activity Monitor · Altitude 365000</text>

        <rect x="372" y="80" width="346" height="36" class="dg-box-g"/>
        <text x="545" y="102" text-anchor="middle" class="dg-pt">Minifilter B · Anti-Virus · Altitude 325000</text>

        <rect x="372" y="126" width="346" height="36" class="dg-box-g"/>
        <text x="545" y="148" text-anchor="middle" class="dg-pt">Minifilter C · Replication · Altitude 305000</text>

        <!-- Мини-фильтры Frame 0 -->
        <line x1="296" y1="212" x2="368" y2="202" class="dg-line-o" marker-start="url(#dg-arr-o)" marker-end="url(#dg-arr-o)"/>
        <line x1="296" y1="226" x2="368" y2="246" class="dg-line-o" marker-start="url(#dg-arr-o)" marker-end="url(#dg-arr-o)"/>

        <rect x="372" y="182" width="346" height="36" class="dg-box-a"/>
        <text x="545" y="204" text-anchor="middle" class="dg-pt">Minifilter D · Compression · Altitude 165000</text>

        <rect x="372" y="228" width="346" height="36" class="dg-box-a"/>
        <text x="545" y="250" text-anchor="middle" class="dg-pt">Minifilter E · Encryption · Altitude 145000</text>
      </svg>`
    }
  };
})();
