(() => {
  const DRAWER_DATA = {
    "node-wall": {
      kicker: "Узел 01 / Бетонная «Стена»",
      title: "Пропуск закрепления и запас на 2–3 месяца",
      blocks: [
        { type: "p", text: "Устойчивый рост всегда идёт по одной формуле акклиматизации:" },
        { type: "accent", text: "Поднялся → закрепился → поднялся → закрепился." },
        { type: "p", text: "Кто проскакивает этап закрепления, обречён годами кататься вверх-вниз." },
        { type: "p", text: "Даже у крепких компаний живого кэша на счетах редко хватает больше чем на 2–3 месяца хода — при таком же цикле B2B-сделки." },
        { type: "beat", text: "Эту бетонную стену впереди видит только собственник. Половине штата всё равно, а вторая половина не удерживает в голове столько переменных." }
      ],
      related: [
        { id: "node-donor", label: "Синдром донора" },
        { id: "node-channel", label: "Физика канала" }
      ]
    },
    "node-donor": {
      kicker: "Узел 02 / Синдром донора",
      title: "Жизнь с процента или проедание тела вклада",
      blocks: [
        { type: "p", text: "Репутация, вес и оборотный капитал работают как банковский вклад. Процесс строго однонаправленный:" },
        { type: "accent", text: "Либо пополняете тело вклада и живёте на процент — либо проедаете само тело." },
        { type: "p", text: "Когда основной бизнес начинает стабильно кормить, владелец «гуляет налево» — запускает второй и третий проекты ради новизны." },
        { type: "beat", text: "Прежде чем искать новую нишу, остановите утечку ресурса из дела, которое уже доказало способность приносить миллион." }
      ],
      related: [
        { id: "node-floor", label: "Не свой этаж" },
        { id: "node-wall", label: "Бетонная «Стена»" }
      ]
    },
    "node-floor": {
      kicker: "Узел 03 / Не свой этаж",
      title: "Миллиардер, стремянка и украденные $50",
      blocks: [
        { type: "p", text: "Реальная история: миллиардер пожалел вызывать бригаду и сам полез на стремянку вешать новогодние гирлянды на фасаде дома. Сорвался с высоты, чудом выжил и на месяцы выпал из управления." },
        { type: "beat", text: "Он думал, что сэкономил. А по факту украл $50 у рабочего и заплатил миллионами потерянного фокуса." },
        { type: "p", text: "Слово «адекватный» (adaequatus) означает «соответствующий своему положению». Ручной напор вывел вас на первый миллион как первая ступень ракеты." },
        { type: "accent", text: "Её задача — вывести на орбиту и отделиться." }
      ],
      related: [
        { id: "node-channel", label: "Физика канала" },
        { id: "node-donor", label: "Синдром донора" }
      ]
    },
    "node-channel": {
      kicker: "Узел 04 / Физика канала",
      title: "Почему «убрать лишнее» сильнее, чем «добавить новое»",
      blocks: [
        { type: "p", text: "Пока цель одна — пробить потолок, фокус бьёт в одну точку как лазер. Как только деньги пошли, свободный кэш начинает жечь руки." },
        { type: "p", text: "С энергией и капиталом работает простая физика воды. Без берегов вода растекается в мелкую лужу." },
        { type: "accent", text: "Жёсткий канал ограничений не уменьшает объём воды — он возвращает ей напор и ударную силу." },
        { type: "beat", text: "Если не выстроить этот канал добровольно, пока у бизнеса есть запас прочности — ограничения всё равно придут снаружи, через кассовый разрыв." }
      ],
      related: [
        { id: "node-wall", label: "Бетонная «Стена»" },
        { id: "node-floor", label: "Не свой этаж" }
      ]
    },
    "calc-examples": {
      kicker: "Экономика сделки / Расчёт базы",
      title: "Как считается 10% без перекосов",
      blocks: [
        { type: "beat", text: "1) Базовый сценарий (услуги, агентства, брокеридж):" },
        { type: "p", text: "Фиксируем среднюю фактическую выручку за 3 последних месяца. Например: база $30,000/мес → вышли на $45,000/мес → прирост $15,000 → 10% = $1,500. Базовые $30,000 целиком ваши." },
        { type: "beat", text: "2) Товарка, розница или стройка (если низкая маржа):" },
        { type: "p", text: "Чтобы не брать 10% с себестоимости закупки и не считать чистую прибыль (в которую уходят личные траты и офис), фиксируем базу по валовой марже: выручка минус прямая закупка товара/субподряд." },
        { type: "beat", text: "3) Если бизнес сезонный или сделки рваные:" },
        { type: "p", text: "Используем кумулятивный зачёт (High-Water Mark) или сравнение с аналогичным периодом прошлого года. За календарный перекос кассы вы не платите." }
      ]
    },
    "bonus-outreach": {
      kicker: "Бонус 01 / SLSBMB Autopilot",
      title: "Реальные условия автономного B2B-аутрича",
      blocks: [
        { type: "p", text: "SLSBMB — автономный AI-аутрич для B2B на английском (основной домен компании не затрагивается, прогрев от 14 дней, разбор входящих ответов)." },
        { type: "beat", text: "Как устроена оплата на платформе (по моему партнёрскому коду −10%):" },
        { type: "p", text: "• Интервью с PROXY — бесплатно." },
        { type: "p", text: "• AI Outreach Playbook — $99 разово (со скидкой ~$89). Playbook, аудитории и письма остаются у вас навсегда." },
        { type: "p", text: "• Sending Engine — помесячно от $800/мес (2 домена, 8 ящиков, до 160 писем в рабочий день). Обязательной привязки на 3 месяца нет." },
        { type: "p", text: "Дисклеймер: партнёрская ссылка даёт клиенту скидку 10%, а исполнителю — партнёрскую комиссию платформы в течение 12 месяцев. Подключаем только если ваш бизнес продаёт B2B на английском." }
      ]
    },
    "legal-accounting": {
      kicker: "Регламент учёта · B2B",
      title: "Фиксация базы и порядок расчёта",
      blocks: [
        { type: "p", text: "Метрика базы (выручка для услуг или валовая маржа для товарных/проектных компаний) и учёт сезонности фиксируются письменно в договоре до первой сессии." },
        { type: "p", text: "Подтверждение — по выгрузке учёта, отчёту платёжного шлюза или банковским выпискам за вычетом возвратов и косвенных налогов (IVA / VAT / Sales Tax)." },
        { type: "p", text: "Срок действия комиссии — ровно 12 расчётных месяцев с даты старта. Счёт выставляется до 5-го числа следующего месяца со сроком оплаты 7 календарных дней." }
      ]
    },
    "legal-aviso": {
      kicker: "Aviso Legal · España",
      title: "Правовая информация и условия B2B",
      blocks: [
        { type: "p", text: "Исполнитель: Александр Беспаликов (office@bespalikov.com · Испания · CNAE 7022: Servicios de consultoría de gestión empresarial). Коммерческое обозначение — Протокол «Экзорцизм»." },
        { type: "p", text: "Строго B2B (empresas y autónomos). Обязательства носят характер надлежащего профессионального усердия (obligación de medios), а не гарантии финансового результата." },
        { type: "p", text: "Налоги (IVA): суммы указаны без учёта НДС. 21% IVA для резидентов Испании; 0% inversión del sujeto pasivo для компаний ЕС с активным ROI/VIES; вне сферы испанского IVA для заказчиков вне ЕС." }
      ]
    },
    "legal-rgpd": {
      kicker: "Política de Privacidad · RGPD",
      title: "Конфиденциальность и удаление записей",
      blocks: [
        { type: "p", text: "Сайт не собирает платёжные данные и не ведёт скрытого рекламного профилирования. Обрабатываются только сведения, которые представитель бизнеса добровольно направляет для подготовки к стратегической сессии (ст. 6.1.b RGPD)." },
        { type: "p", text: "Рабочие сессии могут записываться с согласия сторон строго для фиксации задач. Доступ имеют только стороны договора." },
        { type: "p", text: "Все записи автоматически удаляются через 30 календарных дней после завершения контракта и расчётов либо ранее по запросу на office@bespalikov.com." }
      ]
    },
    "legal-cookies": {
      kicker: "Política de Cookies · LSSI-CE",
      title: "Технические файлы и минимализм данных",
      blocks: [
        { type: "p", text: "Сайт не устанавливает сторонние рекламные или ретаргетинговые файлы cookie и не передаёт поведенческие профили третьим лицам." },
        { type: "p", text: "Используются только строго необходимые технические механизмы браузера для работы интерфейса согласно ст. 22.2 LSSI-CE." }
      ]
    }
  };

  const drawer = document.getElementById("drawer");
  const drawerKicker = document.getElementById("drawer-kicker");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerBody = document.getElementById("drawer-body");
  const drawerLinks = document.getElementById("drawer-links");
  const drawerClose = document.getElementById("drawer-close");

  function openDrawer(key) {
    const item = DRAWER_DATA[key];
    if (!item) return;

    drawerKicker.textContent = item.kicker;
    drawerTitle.textContent = item.title;
    drawerBody.innerHTML = item.blocks.map((b) => {
      if (b.type === "accent") return `<p class="d-accent">${b.text}</p>`;
      if (b.type === "beat") return `<p class="d-beat">${b.text}</p>`;
      return `<p>${b.text}</p>`;
    }).join("");

    if (item.related && item.related.length) {
      drawerLinks.innerHTML =
        `<span class="drawer-links-label">Связано:</span>` +
        item.related.map((r) => `<button type="button" class="drawer-chip" data-drawer="${r.id}">${r.label} →</button>`).join("");
      drawerLinks.hidden = false;
      drawerLinks.querySelectorAll("[data-drawer]").forEach((btn) => {
        btn.addEventListener("click", () => openDrawer(btn.getAttribute("data-drawer")));
      });
    } else {
      drawerLinks.hidden = true;
      drawerLinks.innerHTML = "";
    }

    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    drawer.querySelector(".drawer-panel").scrollTop = 0;
  }

  function closeDrawer() {
    drawer.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-drawer]").forEach((el) => {
    el.addEventListener("click", () => openDrawer(el.getAttribute("data-drawer")));
  });

  drawerClose.addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) closeDrawer();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) closeDrawer();
  });

  // Scroll progress bar
  const progressBar = document.getElementById("scroll-progress");
  function updateProgress() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Subtle theme toggle (Graphite default / Paper option)
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeLabel.textContent = theme === "ink" ? "Светлая тема" : "Тёмная тема";
    if (themeMeta) themeMeta.setAttribute("content", theme === "ink" ? "#090a0d" : "#f6f3ec");
  }

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "ink";
    applyTheme(current === "ink" ? "paper" : "ink");
  });
})();
