window.PORTFOLIO_LOCALES = {
  en: {
    htmlLang: "en",
    meta: {
      title: "Rustambek Rustamkhanov — Computer Systems & Software Portfolio",
      description: "Personal engineering portfolio of Rustambek Rustamkhanov, Computer Systems and Software student at KBTU and exchange alumnus at Politechnika Krakowska."
    },
    nav: {
      skip: "Skip to main content",
      identity: "01. Identity",
      education: "02. Education",
      coursework: "03. Coursework",
      projects: "04. Projects",
      trajectory: "05. Trajectory",
      connect: "06. Connect"
    },
    identity: {
      index: "01 // IDENTITY",
      badge: "KBTU BSc · Politechnika Krakowska Exchange",
      name: "Rustambek Rustamkhanov",
      role: "Computer Systems & Software Engineering Student",
      summary: "Third-year undergraduate at Kazakh-British Technical University (SITE) from Karnak, Turkestan Region. I build reliable systems spanning IoT telemetry, full-stack web engineering, interactive cryptography, augmented reality, and parametric 3D CAD.",
      ctaProjects: "Explore Engineering Projects",
      ctaConnect: "Contact & Links",
      photoAlt: "Portrait of Rustambek Rustamkhanov",
      quickFacts: [
        "Base: Almaty, Kazakhstan (originally from Karnak)",
        "Program: BSc Computer Systems & Software (KBTU, English Track)",
        "Mobility: Cracow University of Technology (Spring 2026)",
        "Languages: Uzbek (Native), Kazakh, Russian, English, Italian"
      ]
    },
    education: {
      index: "02 // EDUCATION",
      title: "Academic Progression",
      subtitle: "From foundational schooling in Karnak and Kentau to computer engineering studies in Almaty and Kraków.",
      items: [
        {
          period: "2024 – Present",
          institution: "Kazakh-British Technical University (KBTU), Almaty",
          program: "BSc in Computer Systems and Software — School of Information Technologies and Engineering (SITE)",
          details: "Third-year state educational grant student in the English-taught division, focusing on software engineering, computer systems architecture, embedded IoT, and autonomous robotics."
        },
        {
          period: "Spring 2026",
          institution: "Cracow University of Technology (Politechnika Krakowska), Poland",
          program: "Academic Mobility Exchange Semester",
          details: "Completed international engineering coursework and laboratory projects in Internet of Things, Web Development, Machine Learning, Computer Networks, Object-Oriented Design, and Parametric CAD."
        },
        {
          period: "2019 – 2024",
          institution: "Specialized Boarding School 'Daryn', Kentau",
          program: "Secondary Honors Track (Grades 7–11) — 'Altyn Belgi' Graduate",
          details: "Graduated with the 'Altyn Belgi' gold distinction while competing at regional and republican scientific research competitions and subject olympiads."
        },
        {
          period: "2012 – 2019",
          institution: "Mahmud Kashgari School-Lyceum, Karnak",
          program: "Primary & Early Secondary Foundation (Grades 1–6)",
          details: "Completed early foundational education in my hometown of Karnak before advancing to the specialized boarding school in Kentau."
        }
      ]
    },
    coursework: {
      index: "03 // COURSEWORK",
      title: "Completed & Current University Subjects",
      subtitle: "Selected engineering, software, and mathematical coursework completed at KBTU and Politechnika Krakowska (presented without private grade records).",
      items: [
        {
          code: "IoT & Embedded",
          title: "Internet of Things & Embedded Systems",
          desc: "ESP32 edge sensing, MQTT telemetry brokers, Node-RED event routing, InfluxDB time-series storage, and Grafana visualization."
        },
        {
          code: "OOP & Software",
          title: "Object-Oriented Programming, Design & Dev Tools",
          desc: "Modular software architecture, SOLID design principles, UML modeling, Git workflows, and automated verification."
        },
        {
          code: "Full-Stack Web",
          title: "Web Development & Databases",
          desc: "Semantic frontend engineering, REST APIs, relational schema design, SQL querying, and secure client-server integration."
        },
        {
          code: "Algorithms & AI",
          title: "Algorithms, Data Structures & Intro to Machine Learning",
          desc: "Graph and search algorithms, complexity analysis, discrete structures, supervised learning pipelines, and statistical evaluation."
        },
        {
          code: "Systems & Nets",
          title: "Computer Systems Architecture & Computer Networks",
          desc: "Low-level computer organization, TCP/IP packet inspection in Wireshark, routing infrastructure, and network protocols."
        },
        {
          code: "Robotics & CAD",
          title: "Autonomous Mobile Robotics, Electrical Foundations & CAD",
          desc: "Parametric 3D mechanical assembly in AutoCAD and Autodesk Inventor, kinematic constraints, circuit fundamentals, and mobile robotics."
        }
      ]
    },
    projects: {
      index: "04 // PROJECTS & SKILLS",
      title: "Engineering Projects & Applied Systems",
      subtitle: "Verified software, embedded IoT, augmented reality, and parametric CAD systems with public source code and technical documentation.",
      repoLabel: "GitHub Source ↗",
      demoLabel: "Live Deployment ↗",
      items: [
        {
          title: "Automated Cold Chain Monitoring, Control & Alerting IoT System",
          context: "Politechnika Krakowska · Event-Driven IoT Architecture",
          desc: "End-to-end cold-chain telemetry platform sampling ESP32 + DHT22 sensors over MQTT, verifying TCP/MQTT frames in Wireshark, routing alerts via Node-RED to InfluxDB v2, Grafana dashboards, a Java Spring Boot ERP consumer, and instant Telegram Bot API webhooks.",
          tags: ["ESP32", "MQTT", "Node-RED", "InfluxDB", "Grafana", "Java Spring Boot"],
          repoUrl: "",
          demoUrl: ""
        },
        {
          title: "PGT — Personal Growth Tracker",
          context: "Full-Stack Web Application · Cloud Deployed",
          desc: "Bilingual personal planning platform for notes, tasks, categories, and habit tracking with an interactive calendar. Built with a Dockerized Java 17 + Spring Boot + JWT + PostgreSQL REST API and a React 18 + TypeScript SPA.",
          tags: ["Java 17", "Spring Boot", "JWT", "PostgreSQL", "React 18", "TypeScript"],
          repoUrl: "https://github.com/Rustambek06/PGT",
          demoUrl: "https://pgtracker.vercel.app"
        },
        {
          title: "CryptoWeb — Visual Cryptography Learning Platform",
          context: "Educational Security Web App",
          desc: "Interactive web platform dedicated to teaching classical and modern cryptographic concepts through clear visual step-by-step algorithm animations.",
          tags: ["Python", "HTML5", "CSS3", "Cryptography", "Animations"],
          repoUrl: "https://github.com/Rustambek06/CryptoWeb",
          demoUrl: "https://cryptoweb.pythonanywhere.com"
        },
        {
          title: "PhysicsAR — AI-Enhanced Augmented Reality Lab",
          context: "Android Educational AR Application",
          desc: "Mobile Augmented Reality application built in Unity and C# for school physics classes, combining interactive 3D physical models, a virtual laboratory, and GPT-assisted explanations.",
          tags: ["C#", "Unity", "Android AR", "3D Simulation", "AI Integration"],
          repoUrl: "https://github.com/Rustambek06/PhysicsAR",
          demoUrl: ""
        },
        {
          title: "10-Blade Parametric Iris Diaphragm Shutter Mechanism",
          context: "Politechnika Krakowska · Mechanical CAD & Kinematics",
          desc: "Parametric 3D mechanical assembly modeled in Autodesk Inventor (Body, Slots, 10 Blades, Actuator Ring, Ring & Slot Pins) validated with rotational/transitional contact kinematics and interference analysis.",
          tags: ["Autodesk Inventor", "Parametric 3D CAD", "Kinematics", "Mechanical Design"],
          repoUrl: "",
          demoUrl: ""
        }
      ]
    },
    trajectory: {
      index: "05 // HONORS, INTERESTS & TRAJECTORY",
      title: "Achievements, Beyond Code & Future Plans",
      honorsTitle: "Academic & Olympiad Honors",
      honors: [
        "'Altyn Belgi' gold distinction graduate (Kentau 'Daryn', 2024).",
        "2nd Place — Republican Stage of Scientific Research Projects in Informatics.",
        "1st Place — Regional Physics Research Competition; 3rd Place — Regional Biology Research.",
        "3rd Place — Regional Robotics Competition.",
        "Two-time 2nd Place — Regional Informatics Olympiad; 2nd & 3rd Place — Regional Kazakh Language Olympiad; 2nd Place — Regional Linguistics Olympiad.",
        "Awarded KBTU State Educational Grant, full grant offer at Kh. Dosmukhamedov Atyrau University, 50% merit scholarship offer at Coventry University Kazakhstan, and certified Upper-Intermediate/Academic English."
      ],
      lifeTitle: "Languages, Exchange Journey & Sports",
      lifeSummary: "Growing up in Karnak in an Uzbek family (Khoja lineage), I speak Uzbek, Kazakh, Russian, and English, and studied Italian out of admiration for Italian culture—practicing it daily with my Italian roommate during my exchange semester in Kraków, alongside basic Polish. During mobility, I explored 11 European cities:",
      cities: ["Kraków", "Zakopane", "Warsaw", "Gdańsk", "Katowice", "Vienna", "Bratislava", "Budapest", "Venice", "Milan", "Marseille"],
      hobbies: [
        "Passionate AC Milan supporter since 2014 — attended Juventus vs. AC Milan live on April 26, 2026.",
        "Golden State Warriors basketball fan.",
        "Active player of volleyball, table tennis, and chess."
      ],
      futureTitle: "Future Study & Engineering Career Goals",
      futureCopy: "After completing my BSc at KBTU, I plan to pursue a Master's degree in Computer/Electrical Engineering or Robotics, with a strong research interest in Bio-Robotics. My long-term ambition is to engineer high-performance hardware-software and robotics platforms at global technology leaders such as NVIDIA."
    },
    connect: {
      index: "06 // CONNECT & PRIVACY",
      title: "Professional Links & Direct Message",
      subtitle: "Reach out through verified engineering profiles or compose a validated message directly in your browser.",
      profilesTitle: "Verified Channels",
      privacyTitle: "Privacy & Data Ethics Statement",
      privacyBody: "This website uses zero tracking cookies or external analytics, stores only your chosen language locally in your browser, and intentionally omits private identifiers, phone numbers, home addresses, academic grades, and official documents.",
      formTitle: "Message Composer",
      nameLabel: "Your Name",
      namePlaceholder: "Enter your name",
      emailLabel: "Your Email",
      emailPlaceholder: "name@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Write a concise message regarding collaboration, projects, or research...",
      submitMail: "Open Email Draft",
      copyBtn: "Copy Formatted Message",
      validation: {
        nameRequired: "Please enter your name (at least 2 characters).",
        emailInvalid: "Please enter a valid email address.",
        messageShort: "Please enter a message of at least 10 characters.",
        mailReady: "Validation passed — opening your email client.",
        copied: "Formatted message copied to clipboard."
      }
    },
    footer: {
      copy: "© 2026 Rustambek Rustamkhanov · KBTU Computer Systems & Software · Semantic HTML5, CSS3 & Vanilla ES6.",
      backTop: "Back to top ↑"
    }
  },

  ru: {
    htmlLang: "ru",
    meta: {
      title: "Рустамбек Рустамханов — Инженерное портфолио (ВТиПО, КБТУ)",
      description: "Личный инженерный сайт Рустамбека Рустамханова — студента программы «Вычислительная техника и программное обеспечение» КБТУ и участника обмена в Politechnika Krakowska."
    },
    nav: {
      skip: "Перейти к основному содержанию",
      identity: "01. Профиль",
      education: "02. Образование",
      coursework: "03. Дисциплины",
      projects: "04. Проекты",
      trajectory: "05. Траектория",
      connect: "06. Контакты"
    },
    identity: {
      index: "01 // ПРОФИЛЬ",
      badge: "Бакалавриат КБТУ · Обмен в Politechnika Krakowska",
      name: "Рустамханов Рустамбек",
      role: "Студент направления «Вычислительная техника и программное обеспечение»",
      summary: "Студент 3-го курса Казахстанско-Британского технического университета (ШИТиИ) родом из села Карнак Туркестанской области. Разрабатываю надёжные инженерные системы на стыке IoT-телеметрии, full-stack веб-разработки, визуальной криптографии, дополненной реальности и параметрического 3D-моделирования.",
      ctaProjects: "Смотреть инженерные проекты",
      ctaConnect: "Связаться и ссылки",
      photoAlt: "Портрет Рустамбека Рустамханова",
      quickFacts: [
        "Локация: Алматы, Казахстан (родом из с. Карнак)",
        "Программа: ВТиПО, ШИТиИ КБТУ (английское отделение)",
        "Академическая мобильность: Politechnika Krakowska (весна 2026)",
        "Языки: узбекский (родной), казахский, русский, английский, итальянский"
      ]
    },
    education: {
      index: "02 // ОБРАЗОВАНИЕ",
      title: "Образовательный путь",
      subtitle: "От фундаментальной школы в Карнаке и лицея «Дарын» в Кентау до инженерной подготовки в Алматы и Кракове.",
      items: [
        {
          period: "2024 – настоящее время",
          institution: "Казахстанско-Британский технический университет (КБТУ), Алматы",
          program: "Бакалавриат «Вычислительная техника и программное обеспечение» — ШИТиИ",
          details: "Студент 3-го курса английского отделения на государственном образовательном гранте. Фокус: программная инженерия, архитектура компьютерных систем, встроенные IoT-системы и автономная робототехника."
        },
        {
          period: "Весна 2026",
          institution: "Краковский политехнический университет (Politechnika Krakowska), Польша",
          program: "Семестр академической мобильности по обмену",
          details: "Успешно освоил инженерные дисциплины и выполнил лабораторные проекты по Интернету вещей, веб-разработке, машинному обучению, компьютерным сетям, ООП и инженерной 3D-графике."
        },
        {
          period: "2019 – 2024",
          institution: "Специализированная школа-интернат «Дарын», г. Кентау",
          program: "Профильное обучение (7–11 классы) — обладатель знака «Алтын белгі»",
          details: "Окончил школу со знаком отличия «Алтын белгі», став призёром республиканских и областных научных соревнований и предметных олимпиад."
        },
        {
          period: "2012 – 2019",
          institution: "Школа-лицей имени Махмуда Кашгари, с. Карнак",
          program: "Начальное и базовое образование (1–6 классы)",
          details: "Получил базовую школьную подготовку в родном селе Карнак перед поступлением в специализированную школу-интернат «Дарын»."
        }
      ]
    },
    coursework: {
      index: "03 // ДИСЦИПЛИНЫ",
      title: "Изученные и текущие университетские курсы",
      subtitle: "Ключевые инженерные, программные и математические дисциплины КБТУ и Politechnika Krakowska (без публикации закрытых оценок и GPA).",
      items: [
        {
          code: "IoT и встраиваемые системы",
          title: "Интернет вещей и встроенные системы",
          desc: "Микроконтроллеры ESP32, протокол MQTT, маршрутизация событий в Node-RED, временные ряды InfluxDB и аналитика в Grafana."
        },
        {
          code: "ООП и инженерия ПО",
          title: "ООП и дизайн, средства разработки ПО",
          desc: "Модульная архитектура, принципы SOLID, проектирование в UML, командная работа с Git и автоматизированное тестирование."
        },
        {
          code: "Веб и базы данных",
          title: "Веб-разработка и базы данных",
          desc: "Семантическая фронтенд-разработка, REST API, реляционное моделирование, SQL-запросы и безопасное клиент-серверное взаимодействие."
        },
        {
          code: "Алгоритмы и ML",
          title: "Алгоритмы, структуры данных и введение в машинное обучение",
          desc: "Графовые и поисковые алгоритмы, оценка сложности, дискретные структуры, модели машинного обучения и статистика."
        },
        {
          code: "Архитектура и сети",
          title: "Архитектура компьютерных систем и ИТ-инфраструктура",
          desc: "Аппаратная организация вычислительных систем, анализ сетевых пакетов TCP/IP и MQTT в Wireshark, сетевые протоколы."
        },
        {
          code: "Робототехника и CAD",
          title: "Автономный мобильный робот, электротехника и инженерная графика",
          desc: "Параметрическое 3D-моделирование сборок в AutoCAD и Autodesk Inventor, кинематические связи, основы цепей и мобильная робототехника."
        }
      ]
    },
    projects: {
      index: "04 // ПРОЕКТЫ И НАВЫКИ",
      title: "Инженерные проекты и прикладные разработки",
      subtitle: "Реальные программные, IoT, AR и CAD-проекты с открытым исходным кодом и технической документацией.",
      repoLabel: "Исходный код GitHub ↗",
      demoLabel: "Открыть демо ↗",
      items: [
        {
          title: "Автоматизированная IoT-система мониторинга холодовой цепи",
          context: "Politechnika Krakowska · Событийно-ориентированная IoT-архитектура",
          desc: "Комплексная система контроля температуры и влажности: телеметрия ESP32 + DHT22 по MQTT, верификация пакетов в Wireshark, обработка в Node-RED с обратной индикацией, хранение в InfluxDB v2, дашборды Grafana, сервис Java Spring Boot и мгновенные оповещения через Telegram Bot API.",
          tags: ["ESP32", "MQTT", "Node-RED", "InfluxDB", "Grafana", "Java Spring Boot"],
          repoUrl: "",
          demoUrl: ""
        },
        {
          title: "PGT — Personal Growth Tracker",
          context: "Full-Stack веб-приложение · Облачный деплой",
          desc: "Двуязычная платформа личного планирования (заметки, задачи, категории, трекер привычек и календарь). Серверная часть на Java 17 + Spring Boot + JWT + PostgreSQL (Docker), клиентская SPA на React 18 + TypeScript.",
          tags: ["Java 17", "Spring Boot", "JWT", "PostgreSQL", "React 18", "TypeScript"],
          repoUrl: "https://github.com/Rustambek06/PGT",
          demoUrl: "https://pgtracker.vercel.app"
        },
        {
          title: "CryptoWeb — Платформа визуального изучения криптографии",
          context: "Образовательная веб-платформа",
          desc: "Интерактивный веб-ресурс для изучения классических и современных алгоритмов шифрования с наглядной пошаговой визуализацией и анимацией.",
          tags: ["Python", "HTML5", "CSS3", "Криптография", "Анимация"],
          repoUrl: "https://github.com/Rustambek06/CryptoWeb",
          demoUrl: "https://cryptoweb.pythonanywhere.com"
        },
        {
          title: "PhysicsAR — AR-лаборатория по физике с ИИ",
          context: "Мобильное AR-приложение для Android",
          desc: "Образовательное приложение дополненной реальности на Unity и C# для школьного курса физики: интерактивные 3D-модели явлений, виртуальная лаборатория и интеграция с GPT.",
          tags: ["C#", "Unity", "Android AR", "3D-моделирование", "ИИ"],
          repoUrl: "https://github.com/Rustambek06/PhysicsAR",
          demoUrl: ""
        },
        {
          title: "10-лепестковый параметрический ирисовый механизм затвора",
          context: "Politechnika Krakowska · Инженерная графика и кинематика",
          desc: "Параметрическая 3D-сборка оптической диафрагмы в Autodesk Inventor из 6 типов деталей (корпус, пазовая плита, 10 лепестков, ведущее кольцо и штифты) с проверкой кинематики и анализом интерференции.",
          tags: ["Autodesk Inventor", "3D CAD", "Кинематика", "Машиностроение"],
          repoUrl: "",
          demoUrl: ""
        }
      ]
    },
    trajectory: {
      index: "05 // ДОСТИЖЕНИЯ, ИНТЕРЕСЫ И ПЛАНЫ",
      title: "Награды, кругозор и будущая траектория",
      honorsTitle: "Академические и олимпиадные достижения",
      honors: [
        "Выпускник со знаком отличия «Алтын белгі» (школа-интернат «Дарын», Кентау, 2024).",
        "2-е место на республиканском этапе научных проектов по информатике.",
        "1-е место в области по научным проектам по физике; 3-е место в области по биологии.",
        "3-е место на областных соревнованиях по робототехнике.",
        "Двукратный призёр (2-е место) областной олимпиады по информатике; 2-е и 3-е места областной олимпиады по казахскому языку; 2-е место областной олимпиады по лингвистике.",
        "Обладатель государственного гранта КБТУ, гранта Атырауского университета им. Х. Досмухамедова, 50% гранта Coventry University Kazakhstan и международного сертификата академического английского языка."
      ],
      lifeTitle: "Языки, путешествия по Европе и спорт",
      lifeSummary: "Я родился в селе Карнак (узбек из рода Хожа), свободно владею узбекским, казахским, русским и английским языками. Из любви к культуре Италии изучил итальянский язык в Duolingo и ежедневно практиковал его с соседом-итальянцем по комнате во время обмена в Кракове, а также освоил базовый польский. За время мобильности посетил 11 городов Европы:",
      cities: ["Краков", "Закопане", "Варшава", "Гданьск", "Катовице", "Вена", "Братислава", "Будапешт", "Венеция", "Милан", "Марсель"],
      hobbies: [
        "Преданный болельщик ФК «Милан» с 2014 года — лично посетил матч «Ювентус» — «Милан» 26.04.2026.",
        "Болельщик баскетбольного клуба Golden State Warriors.",
        "Играю в волейбол, настольный теннис и шахматы."
      ],
      futureTitle: "Планы на магистратуру и инженерную карьеру",
      futureCopy: "После окончания бакалавриата КБТУ планирую продолжить обучение в магистратуре по направлению Computer / Electrical Engineering или Robotics с фокусом на биоробототехнику (Bio-Robotics). Моя долгосрочная цель — работать инженером по высокопроизводительным аппаратно-программным и робототехническим системам в мировых технологических лидерах уровня NVIDIA."
    },
    connect: {
      index: "06 // КОНТАКТЫ И ПРИВАТНОСТЬ",
      title: "Профессиональные профили и связь",
      subtitle: "Свяжитесь со мной через подтверждённые инженерные профили или подготовьте сообщение прямо в браузере.",
      profilesTitle: "Проверенные каналы",
      privacyTitle: "Заявление о конфиденциальности и этике данных",
      privacyBody: "Сайт не использует отслеживающие cookie и внешнюю аналитику, сохраняет только выбранный язык локально в браузере и намеренно исключает личные идентификаторы, номер телефона, домашний адрес, оценки и официальные документы.",
      formTitle: "Форма подготовки сообщения",
      nameLabel: "Ваше имя",
      namePlaceholder: "Введите ваше имя",
      emailLabel: "Ваш Email",
      emailPlaceholder: "name@example.com",
      messageLabel: "Сообщение",
      messagePlaceholder: "Кратко опишите тему сотрудничества, проекта или стажировки...",
      submitMail: "Открыть черновик письма",
      copyBtn: "Скопировать текст сообщения",
      validation: {
        nameRequired: "Пожалуйста, укажите имя (не менее 2 символов).",
        emailInvalid: "Пожалуйста, введите корректный адрес электронной почты.",
        messageShort: "Пожалуйста, напишите сообщение длиной не менее 10 символов.",
        mailReady: "Проверка пройдена — открывается почтовый клиент.",
        copied: "Отформатированное сообщение скопировано в буфер обмена."
      }
    },
    footer: {
      copy: "© 2026 Рустамбек Рустамханов · КБТУ ВТиПО · Семантический HTML5, CSS3 и чистый ES6.",
      backTop: "Наверх ↑"
    }
  },

  kk: {
    htmlLang: "kk",
    meta: {
      title: "Рүстемханов Рүстембек — Инженерлік портфолио (ЕТжБҚ, ҚБТУ)",
      description: "ҚБТУ «Есептеу техникасы және бағдарламалық қамтамасыз ету» білім беру бағдарламасының студенті және Politechnika Krakowska алмасу түлегі Рүстембек Рүстемхановтың жеке инженерлік сайты."
    },
    nav: {
      skip: "Негізгі мазмұнға өту",
      identity: "01. Тұлға",
      education: "02. Білім",
      coursework: "03. Пәндер",
      projects: "04. Жобалар",
      trajectory: "05. Бағыт",
      connect: "06. Байланыс"
    },
    identity: {
      index: "01 // ТҰЛҒА",
      badge: "ҚБТУ Бакалавриат · Politechnika Krakowska алмасу бағдарламасы",
      name: "Рүстемханов Рүстембек",
      role: "«Есептеу техникасы және бағдарламалық қамтамасыз ету» студенті",
      summary: "Түркістан облысы Қарнақ ауылынан шыққан Қазақстан-Британ техникалық университетінің (АТжИМ) 3-курс студентімін. IoT-телеметрия, full-stack веб-әзірлеу, визуалды криптография, толықтырылған шынайылық және параметрлік 3D CAD бағыттарында сенімді инженерлік жүйелер құрастырамын.",
      ctaProjects: "Инженерлік жобаларды көру",
      ctaConnect: "Байланыс және сілтемелер",
      photoAlt: "Рүстембек Рүстемхановтың портреті",
      quickFacts: [
        "Орналасуы: Алматы, Қазақстан (туған жері — Қарнақ ауылы)",
        "Мамандығы: ЕТжБҚ, ҚБТУ АТжИМ (ағылшын бөлімі)",
        "Академиялық ұтқырлық: Politechnika Krakowska (2026 көктемі)",
        "Тілдер: өзбек (ана тілі), қазақ, орыс, ағылшын, итальян"
      ]
    },
    education: {
      index: "02 // БІЛІМ",
      title: "Білім алу жолы",
      subtitle: "Қарнақ пен Кентаудағы іргелі мектеп қабырғасынан Алматы мен Краковтағы компьютерлік инженерияға дейін.",
      items: [
        {
          period: "2024 – қазіргі уақыт",
          institution: "Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы",
          program: "«Есептеу техникасы және бағдарламалық қамтамасыз ету» бакалавриаты — АТжИМ",
          details: "Мемлекеттік білім беру гранты негізінде ағылшын бөлімінің 3-курс студентімін. Негізгі бағыттарым: бағдарламалық инженерия, компьютерлік жүйелер архитектурасы, ендірілген IoT және автономды робототехника."
        },
        {
          period: "2026 ж. көктемі",
          institution: "Краков политехникалық университеті (Politechnika Krakowska), Польша",
          program: "Академиялық ұтқырлық бойынша алмасу семестрі",
          details: "Заттар интернеті (IoT), веб-әзірлеу, машиналық оқыту, компьютерлік желілер, ОББ және инженерлік 3D-графика пәндерінен халықаралық курстар мен зертханалық жобаларды орындадым."
        },
        {
          period: "2019 – 2024",
          institution: "Кентау қалалық «Дарын» мамандандырылған мектеп-интернаты",
          program: "Бейіндік оқыту (7–11 сыныптар) — «Алтын белгі» иегері",
          details: "Мектепті «Алтын белгі» үздік аттестатымен тәмамдап, республикалық және облыстық ғылыми жобалар мен пәндік олимпиадалардың жүлдегері атандым."
        },
        {
          period: "2012 – 2019",
          institution: "Махмұд Қашқари атындағы мектеп-лицей, Қарнақ ауылы",
          program: "Бастауыш және негізгі білім (1–6 сыныптар)",
          details: "Кентаудағы мамандандырылған мектеп-интернатқа түскенге дейін туған Қарнақ ауылында іргелі білім алдым."
        }
      ]
    },
    coursework: {
      index: "03 // ПӘНДЕР",
      title: "Меңгерілген және ағымдағы университеттік пәндер",
      subtitle: "ҚБТУ мен Politechnika Krakowska-да оқылған негізгі инженерлік, бағдарламалық және математикалық пәндер (жеке бағалар мен GPA көрсетілмейді).",
      items: [
        {
          code: "IoT және ендірілген жүйелер",
          title: "Заттар интернеті және ендірілген жүйелер",
          desc: "ESP32 микроконтроллерлері, MQTT хаттамасы, Node-RED оқиғаларды бағыттауы, InfluxDB уақыттық қатарлар қоры және Grafana визуализациясы."
        },
        {
          code: "ОББ және БҚ инженериясы",
          title: "Объектіге бағытталған бағдарламалау және БҚ әзірлеу құралдары",
          desc: "Модульдік архитектура, SOLID қағидаттары, UML модельдеу, Git үдерістері және автоматтандырылған тексеру."
        },
        {
          code: "Веб және деректер қоры",
          title: "Веб-әзірлеу және деректер қорлары",
          desc: "Семантикалық фронтенд, REST API, реляциялық деректер схемасы, SQL сұраныстары және қауіпсіз клиент-серверлік интеграция."
        },
        {
          code: "Алгоритмдер және ML",
          title: "Алгоритмдер, деректер құрылымдары және машиналық оқытуға кіріспе",
          desc: "Графтық және іздеу алгоритмдері, күрделілікті талдау, дискретті құрылымдар, машиналық оқыту модельдері мен статистика."
        },
        {
          code: "Архитектура және желілер",
          title: "Компьютерлік жүйелер архитектурасы және АТ инфрақұрылымы",
          desc: "Есептеу жүйелерінің аппараттық құрылымы, Wireshark-та TCP/IP және MQTT пакеттерін талдау, желілік хаттамалар."
        },
        {
          code: "Робототехника және CAD",
          title: "Автономды мобильді робот, электротехника негіздері және CAD",
          desc: "AutoCAD пен Autodesk Inventor ортасында параметрлік 3D құрастыру, кинематикалық шектеулер, тізбектер негізі және робототехника."
        }
      ]
    },
    projects: {
      index: "04 // ЖОБАЛАР МЕН ДАҒДЫЛАР",
      title: "Инженерлік жобалар және қолданбалы жүйелер",
      subtitle: "Ашық бастапқы коды мен техникалық құжаттамасы бар бағдарламалық, IoT, AR және параметрлік CAD жобалар.",
      repoLabel: "GitHub коды ↗",
      demoLabel: "Тікелей демо ↗",
      items: [
        {
          title: "Суық тізбекті бақылау, басқару және хабарлаудың автоматтандырылған IoT жүйесі",
          context: "Politechnika Krakowska · Оқиғаға негізделген IoT архитектурасы",
          desc: "Температура мен ылғалдылықты нақты уақытта бақылау жүйесі: ESP32 + DHT22 сенсорларынан MQTT арқылы дерек жинау, Wireshark-та пакеттерді тексеру, Node-RED логикасы, InfluxDB v2, Grafana панельдері, Java Spring Boot сервисі және Telegram Bot API жедел хабарламалары.",
          tags: ["ESP32", "MQTT", "Node-RED", "InfluxDB", "Grafana", "Java Spring Boot"],
          repoUrl: "",
          demoUrl: ""
        },
        {
          title: "PGT — Personal Growth Tracker",
          context: "Full-Stack веб-қосымша · Бұлттық деплой",
          desc: "Жазбалар, тапсырмалар, санаттар мен әдеттерді күнтізбе арқылы жоспарлауға арналған қос тілді веб-платформа. Java 17 + Spring Boot + JWT + PostgreSQL (Docker) сервері және React 18 + TypeScript SPA клиенті.",
          tags: ["Java 17", "Spring Boot", "JWT", "PostgreSQL", "React 18", "TypeScript"],
          repoUrl: "https://github.com/Rustambek06/PGT",
          demoUrl: "https://pgtracker.vercel.app"
        },
        {
          title: "CryptoWeb — Криптографияны визуалды оқыту платформасы",
          context: "Білім беру веб-платформасы",
          desc: "Классикалық және заманауи шифрлау алгоритмдерін қадамдық визуализация мен анимация арқылы түсіндіретін интерактивті веб-жоба.",
          tags: ["Python", "HTML5", "CSS3", "Криптография", "Анимация"],
          repoUrl: "https://github.com/Rustambek06/CryptoWeb",
          demoUrl: "https://cryptoweb.pythonanywhere.com"
        },
        {
          title: "PhysicsAR — ЖИ қолдауы бар AR физика зертханасы",
          context: "Android-қа арналған білім беру AR қосымшасы",
          desc: "Мектептегі физика сабақтарына арналған Unity және C# негізіндегі толықтырылған шынайылық қосымшасы: динамикалық 3D модельдер, виртуалды зертхана және GPT интеграциясы.",
          tags: ["C#", "Unity", "Android AR", "3D модельдеу", "ЖИ"],
          repoUrl: "https://github.com/Rustambek06/PhysicsAR",
          demoUrl: ""
        },
        {
          title: "10 жапырақшалы параметрлік ирис диафрагмасы механизмі",
          context: "Politechnika Krakowska · Инженерлік графика және кинематика",
          desc: "Autodesk Inventor бағдарламасында 6 негізгі бөлшектен (корпус, ойық тақта, 10 жапырақша, жетекші сақина және түйреуіштер) құрастырылған параметрлік 3D модель, кинематикалық симуляциясы мен интерференция талдауы.",
          tags: ["Autodesk Inventor", "3D CAD", "Кинематика", "Машина жасау"],
          repoUrl: "",
          demoUrl: ""
        }
      ]
    },
    trajectory: {
      index: "05 // ЖЕТІСТІКТЕР, ҚЫЗЫҒУШЫЛЫҚТАР ЖӘНЕ БОЛАШАҚ",
      title: "Марапаттар, мәдени тәжірибе және болашақ жоспарлар",
      honorsTitle: "Академиялық және олимпиадалық жетістіктер",
      honors: [
        "«Алтын белгі» иегері (Кентау қалалық «Дарын» мектеп-интернаты, 2024).",
        "Информатика пәнінен республикалық ғылыми жобалар кезеңінде 2-орын.",
        "Физикадан облыстық ғылыми жобалар жарысында 1-орын; биологиядан облыстық кезеңде 3-орын.",
        "Робототехникадан облыстық жарыста 3-орын.",
        "Информатикадан облыстық олимпиаданың екі дүркін 2-орын жүлдегері; қазақ тілінен облыстық олимпиадада 2 және 3-орын; лингвистикадан облыстық олимпиадада 2-орын.",
        "ҚБТУ мемлекеттік білім грантының, Х. Досмұхамедов атындағы Атырау университеті грантының, Coventry University Kazakhstan 50% грантының және халықаралық академиялық ағылшын сертификатының иегері."
      ],
      lifeTitle: "Тілдер, Еуропа сапары және спорт",
      lifeSummary: "Қарнақ ауылында өзбек отбасында (Қожа руынан) өсіп, өзбек, қазақ, орыс және ағылшын тілдерін еркін меңгердім. Италия мәдениетіне қызығушылығымның арқасында Duolingo арқылы итальян тілін үйреніп, Краковтағы алмасу кезінде бөлмелес итальяндық досыммен күнделікті сөйлесіп шыңдадым, сондай-ақ базалық поляк тілін меңгердім. Ұтқырлық барысында Еуропаның 11 қаласында болдым:",
      cities: ["Краков", "Закопане", "Варшава", "Гданьск", "Катовице", "Вена", "Братислава", "Будапешт", "Венеция", "Милан", "Марсель"],
      hobbies: [
        "2014 жылдан бері «Милан» футбол клубының жанкүйерімін — 26.04.2026 күні «Ювентус» — «Милан» матчында стадионда болдым.",
        "Golden State Warriors баскетбол клубының жанкүйерімін.",
        "Волейбол, үстел теннисі және шахмат ойнаймын."
      ],
      futureTitle: "Магистратура және инженерлік мансап жоспары",
      futureCopy: "ҚБТУ бакалавриатын аяқтаған соң Computer / Electrical Engineering немесе Robotics бағытында магистратурада оқуымды жалғастыруды жоспарлаймын, әсіресе биоробототехника (Bio-Robotics) саласы қатты қызықтырады. Болашақтағы арманым — NVIDIA сияқты әлемдік технологиялық алпауыт компанияда жоғары өнімді инженер болып қызмет ету."
    },
    connect: {
      index: "06 // БАЙЛАНЫС ЖӘНЕ ҚҰПИЯЛЫЛЫҚ",
      title: "Кәсіби сілтемелер және тікелей хат",
      subtitle: "Тексерілген кәсіби парақшалар арқылы байланысыңыз немесе браузерде тексерілген хабарлама дайындаңыз.",
      profilesTitle: "Ресми арналар",
      privacyTitle: "Құпиялылық және деректер этикасы туралы мәлімдеме",
      privacyBody: "Бұл сайт бақылаушы cookie файлдарын немесе сыртқы аналитиканы қолданбайды, тек таңдалған тілді браузерде жергілікті сақтайды және жеке идентификаторларды, телефон нөмірін, үй мекенжайын, академиялық бағаларды және ресми құжаттарды әдейі жарияламайды.",
      formTitle: "Хабарлама құрастырушы",
      nameLabel: "Аты-жөніңіз",
      namePlaceholder: "Атыңызды енгізіңіз",
      emailLabel: "Электрондық поштаңыз",
      emailPlaceholder: "name@example.com",
      messageLabel: "Хабарлама",
      messagePlaceholder: "Ынтымақтастық, жоба немесе тағылымдама туралы қысқаша жазыңыз...",
      submitMail: "Пошта жобасын ашу",
      copyBtn: "Хабарламаны көшіру",
      validation: {
        nameRequired: "Атыңызды енгізіңіз (кемінде 2 таңба).",
        emailInvalid: "Дұрыс электрондық пошта мекенжайын енгізіңіз.",
        messageShort: "Кемінде 10 таңбадан тұратын хабарлама жазыңыз.",
        mailReady: "Тексеру сәтті өтті — пошта бағдарламасы ашылуда.",
        copied: "Пішімделген хабарлама алмасу буферіне көшірілді."
      }
    },
    footer: {
      copy: "© 2026 Рүстембек Рүстемханов · ҚБТУ ЕТжБҚ · Семантикалық HTML5, CSS3 және таза ES6.",
      backTop: "Жоғарыға ↑"
    }
  }
};
