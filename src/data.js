// Общие данные проектов: ссылки, изображения и русский текст.
const projects = [
  {
    "id": "modern-villa",
    "title": "Modern Villa",
    "stacks": ["Frontend"],
    "description": "Учебный лендинг на HTML и CSS по готовому макету Figma.",
    "status": "Готово к показу",
    "tags": [
      "HTML",
      "CSS",
      "Responsive"
    ],
    "details": "В рамках учебного задания нужно было воспроизвести готовый дизайн-макет из Figma с помощью HTML и CSS. Макет создан не мной и был предоставлен в общем доступе. Моя работа — вёрстка страницы, оформление секций и адаптация интерфейса.",
    "features": [
      "Вёрстка по готовому макету Figma",
      "Структура страницы на HTML",
      "Стилизация элементов на CSS"
    ],
    "links": [
      {
        "label": "openSite",
        "href": "https://kuposha.github.io/modern-villa/"
      },
      {
        "label": "sourceCode",
        "href": "https://github.com/kuposha/modern-villa"
      }
    ],
    "visual": "villa",
    "image": "/images/modern-villa-screenshot.png",
    "alt": "Modern Luxury Villa — скриншот сайта"
  },
  {
    "id": "anastasia-math",
    "title": "Сайт репетитора по математике",
    "stacks": ["Frontend","React","JavaScript"],
    "description": "Сайт-визитка репетитора по математике: информация о занятиях, фотографии, отзывы и запись через Telegram.",
    "status": "Готово к показу",
    "tags": [
      "React",
      "JavaScript",
      "CSS",
      "Vite"
    ],
    "details": "Разработала адаптивный сайт для репетитора по математике. На странице можно узнать о направлениях подготовки и стоимости, посмотреть фотографии и отзывы, а затем отправить заявку через Telegram.",
    "features": [
      "Адаптивная вёрстка для компьютеров и телефонов",
      "Галерея фотографий и карусель отзывов",
      "Форма записи с переходом в Telegram"
    ],
    "links": [
      {
        "label": "openSite",
        "href": "https://kuposha.github.io/anastasia-math/"
      },
      {
        "label": "sourceCode",
        "href": "https://github.com/kuposha/anastasia-math"
      }
    ],
    "visual": "math",
    "image": "/images/math-tutor-screenshot.png",
    "alt": "Сайт репетитора по математике — скриншот"
  },
  {
    "id": "hochu-skazat",
    "title": "Хочу сказать",
    "stacks": ["Frontend","JavaScript"],
    "description": "Веб-коммуникатор для детей с трудностями устной речи. Карточки, составление фраз и озвучивание.",
    "status": "Готово к показу",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Web Speech API"
    ],
    "details": "Учебное веб-приложение с 301 карточкой в 14 категориях. Пользователь выбирает изображения, составляет фразы и озвучивает их. Можно добавлять свои фотографии, сохранять избранное и настраивать голос. Проект работает без серверной части.",
    "features": [
      "Библиотека коммуникационных пиктограмм",
      "Синтез речи и составление предложений",
      "Собственные карточки и локальное сохранение настроек"
    ],
    "links": [
      {
        "label": "sourceCode",
        "href": "https://github.com/kuposha/hochu-skazat"
      }
    ],
    "visual": "voice",
    "image": "/images/hochu-skazat-screenshot.png",
    "alt": "Хочу сказать — интерфейс веб-коммуникатора"
  },
  {
    "id": "noty",
    "title": "NOTY — Case 4",
    "stacks": ["Frontend","React"],
    "description": "Командный проект системы мониторинга IT-инфраструктуры: состояние серверов, контейнеров и метрики.",
    "status": "Готово к показу",
    "tags": [
      "Базы данных",
      "GitHub",
      "React"
    ],
    "details": "В рамках командного кейса мы работали над системой мониторинга IT-инфраструктуры. Моя роль — база данных, хранение информации и работа с репозиториями. На скриншоте представлен интерфейс, созданный командой.",
    "features": [
      "Хранение информации в базе данных",
      "Работа с репозиториями проекта",
      "Командная разработка системы мониторинга"
    ],
    "links": [
      {
        "label": "teamRepo",
        "href": "https://github.com/vanitas-sss/case4"
      }
    ],
    "visual": "noty",
    "image": "/images/noty-screenshot.png",
    "alt": "NOTY — панель мониторинга метрик"
  },
  {
    "id": "recipes",
    "title": "RECIPES",
    "stacks": ["UI/UX"],
    "description": "Дизайн приложения для поиска, просмотра и сохранения рецептов. Мобильная и десктопная версии.",
    "status": "Дизайн-макет",
    "tags": [
      "Pixso",
      "UI/UX",
      "Mobile Design",
      "Web Design"
    ],
    "details": "Совместный учебный UI/UX-проект приложения с рецептами. В макете представлены авторизация, каталог, поиск, просмотр рецептов и избранное. Исходную концепцию доработали, сохранив мягкую розово-лиловую палитру. Подготовлены десктопные и мобильные экраны, UI-kit и мудборд. Это дизайн-проект, а не готовое приложение.",
    "features": [
      "Десктопные и мобильные интерфейсы",
      "Сценарии поиска, просмотра и сохранения рецептов",
      "UI-kit и визуальная концепция"
    ],
    "links": [
      {
        "label": "viewDesign",
        "href": "https://pixso.net/app/design/tuo59pRnplzYWievWQtRoA?page-id=3%3A1"
      }
    ],
    "visual": "recipes",
    "image": "/images/recipes/cover.jpg",
    "alt": "RECIPES — десктопный каталог и мобильные экраны"
  },
  {
    "id": "travelly",
    "title": "TRAVELLY",
    "stacks": ["UI/UX"],
    "description": "Дизайн страницы 404 для туристического сервиса: иллюстрация, навигация и дружелюбное сообщение об ошибке.",
    "status": "Дизайн-макет",
    "tags": [
      "Pixso",
      "UI/UX",
      "Web Design"
    ],
    "details": "Учебный дизайн-макет страницы ошибки 404 для туристического сайта. Основная идея — обыграть потерянную страницу как путешествие по незнакомому маршруту. Для этого использованы карта, авиационные и туристические иллюстрации, спокойная палитра и кнопка возвращения к маршруту.",
    "features": [
      "Визуальная концепция страницы 404",
      "Иллюстративная композиция и типографика",
      "Сценарий возвращения к навигации сайта"
    ],
    "links": [
      {
        "label": "viewDesign",
        "href": "https://pixso.net/app/design/pr9b9hbGJ__Z9sIWrXt9pg?icon_type=1&page-id=0%3A1"
      }
    ],
    "visual": "travelly",
    "image": "/images/travelly-screenshot.png",
    "alt": "TRAVELLY — дизайн страницы 404"
  },
  {
    "id": "portfolio",
    "title": "Личное портфолио",
    "stacks": [
      "Frontend",
      "React",
      "JavaScript"
    ],
    "description": "Адаптивный сайт-портфолио с каталогом работ, фильтрацией и поддержкой трёх языков.",
    "status": "Готово к показу",
    "tags": [
      "React",
      "JavaScript",
      "CSS",
      "Vite"
    ],
    "details": "Сайт создан в рамках учебного задания для представления моих навыков и проектов. Включает главную страницу, каталог работ с фильтрацией по технологиям, отдельные страницы проектов и форму связи через Telegram. Интерфейс поддерживает русский, английский и итальянский языки. При разработке использовались AI-инструменты, а дизайн и функциональность дорабатывались по моим требованиям.",
    "features": [
      "Адаптивный интерфейс и компонентная структура React",
      "Маршрутизация, карусель и фильтрация проектов",
      "Три языка с сохранением выбора в localStorage"
    ],
    "links": [
      {
        "label": "openSite",
        "href": "/"
      },
      {
        "label": "sourceCode",
        "href": "https://github.com/kuposha/Portfolio"
      }
    ],
    "visual": "portfolio",
    "image": "/images/portfolio-screenshot.png",
    "alt": "Личное портфолио — главная страница"
  }
];

// Переводы текстов проектов без дублирования ссылок и изображений.
const projectTranslations = {
  "EN": {
    "portfolio": {
      "title": "Personal portfolio",
      "description": "A responsive portfolio website with a project catalog, technology filters and three languages.",
      "details": "This website was created for a college assignment to present my skills and projects. It includes a home page, a project catalog with technology filters, individual project pages and a contact form that opens Telegram. The interface supports Russian, English and Italian. AI tools assisted development, while the design and functionality were refined according to my requirements.",
      "features": [
        "Responsive interface and React component structure",
        "Routing, project carousel and filtering",
        "Three languages with preferences saved in localStorage"
      ],
      "alt": "Personal portfolio — home page"
    },
    "modern-villa": {
      "title": "Modern Villa",
      "description": "A student landing page built with HTML and CSS from a provided Figma design.",
      "details": "As part of a college assignment, I recreated a provided Figma design using HTML and CSS. The original design was made by someone else and was publicly available. My work involved building the page layout, styling its sections and adapting the interface.",
      "features": [
        "Building a page from a provided Figma design",
        "HTML page structure",
        "CSS styling"
      ],
      "tags": [
        "HTML",
        "CSS",
        "Responsive"
      ],
      "alt": "Modern Luxury Villa — website screenshot"
    },
    "anastasia-math": {
      "title": "Math tutor website",
      "description": "A website for a math tutor with lesson information, photos, reviews and booking via Telegram.",
      "details": "I developed a responsive website for a math tutor. Visitors can explore the types of lessons and pricing, view photos and reviews, and send a booking request through Telegram.",
      "features": [
        "Responsive layout for computers and phones",
        "Photo gallery and review carousel",
        "Booking form that opens Telegram"
      ],
      "alt": "Math tutor website — screenshot"
    },
    "hochu-skazat": {
      "title": "I Want to Speak",
      "description": "A web communication tool for children with speech difficulties, using picture cards, phrase building and speech synthesis.",
      "details": "A student web application with 301 cards in 14 categories. Users select pictures, build phrases and play them aloud. They can add their own photos, save favorites and adjust the voice. The project works without a backend.",
      "features": [
        "Communication pictogram library",
        "Speech synthesis and phrase building",
        "Custom cards and locally saved settings"
      ],
      "alt": "I Want to Speak — communication interface"
    },
    "noty": {
      "title": "NOTY — Case 4",
      "description": "A team project for monitoring IT infrastructure: server and container status and metrics.",
      "details": "As part of a team case study, we worked on an IT infrastructure monitoring system. My role involved the database, data storage and repository management. The screenshot shows the interface created by the team.",
      "features": [
        "Database storage",
        "Working with project repositories",
        "Team development of a monitoring system"
      ],
      "tags": [
        "Databases",
        "GitHub",
        "React"
      ],
      "alt": "NOTY — metrics monitoring dashboard"
    },
    "recipes": {
      "title": "RECIPES",
      "description": "An app design for discovering, viewing and saving recipes, with mobile and desktop versions.",
      "details": "A collaborative student UI/UX project for a recipe app. The design includes sign-in, a catalog, search, recipe details and favorites. We refined the original concept while retaining its soft pink and lilac palette. Desktop and mobile screens, a UI kit and a moodboard were prepared. This is a design project, not a finished application.",
      "features": [
        "Desktop and mobile interfaces",
        "Recipe discovery, viewing and saving flows",
        "UI kit and visual concept"
      ],
      "alt": "RECIPES — desktop catalog and mobile screens"
    },
    "travelly": {
      "title": "TRAVELLY",
      "description": "A 404 page design for a travel service, with illustrations, navigation and a friendly error message.",
      "details": "A student design for a travel website’s 404 error page. The idea is to turn a missing page into a journey along an unfamiliar route, using a map, aviation and travel illustrations, a calm palette and a button to return to the route.",
      "features": [
        "Visual concept for a 404 page",
        "Illustration composition and typography",
        "A path back to website navigation"
      ],
      "alt": "TRAVELLY — 404 page design"
    }
  },
  "IT": {
    "portfolio": {
      "title": "Portfolio personale",
      "description": "Sito portfolio responsive con catalogo dei progetti, filtri per tecnologia e tre lingue.",
      "details": "Il sito è stato creato per un compito di studio per presentare le mie competenze e i miei progetti. Comprende una pagina iniziale, un catalogo con filtri per tecnologia, pagine dedicate ai progetti e un modulo di contatto tramite Telegram. L’interfaccia è disponibile in russo, inglese e italiano. Lo sviluppo è stato supportato da strumenti di IA, mentre il design e le funzionalità sono stati perfezionati secondo le mie esigenze.",
      "features": [
        "Interfaccia responsive e struttura a componenti React",
        "Routing, carosello e filtri dei progetti",
        "Tre lingue con preferenza salvata in localStorage"
      ],
      "alt": "Portfolio personale — pagina iniziale"
    },
    "modern-villa": {
      "title": "Modern Villa",
      "description": "Landing page didattica realizzata in HTML e CSS a partire da un design Figma fornito.",
      "details": "Per un compito di studio ho riprodotto un design Figma fornito usando HTML e CSS. Il design originale era stato realizzato da altri ed era disponibile pubblicamente. Mi sono occupata della struttura della pagina, dello stile delle sezioni e dell’adattamento dell’interfaccia.",
      "features": [
        "Realizzazione a partire da un design Figma fornito",
        "Struttura della pagina in HTML",
        "Stile degli elementi in CSS"
      ],
      "tags": [
        "HTML",
        "CSS",
        "Responsive"
      ],
      "alt": "Modern Luxury Villa — schermata del sito"
    },
    "anastasia-math": {
      "title": "Sito per lezioni di matematica",
      "description": "Sito per un’insegnante di matematica con informazioni sulle lezioni, foto, recensioni e prenotazioni tramite Telegram.",
      "details": "Ho sviluppato un sito responsive per un’insegnante di matematica. I visitatori possono consultare le tipologie di lezioni e i prezzi, vedere foto e recensioni e inviare una richiesta tramite Telegram.",
      "features": [
        "Layout responsive per computer e smartphone",
        "Galleria fotografica e carosello di recensioni",
        "Modulo di prenotazione con apertura di Telegram"
      ],
      "alt": "Sito per lezioni di matematica — schermata"
    },
    "hochu-skazat": {
      "title": "Voglio parlare",
      "description": "Strumento web di comunicazione per bambini con difficoltà del linguaggio, con immagini, composizione di frasi e sintesi vocale.",
      "details": "Applicazione web didattica con 301 schede in 14 categorie. Gli utenti selezionano immagini, compongono frasi e le ascoltano. Possono aggiungere foto personali, salvare i preferiti e regolare la voce. Il progetto funziona senza un backend.",
      "features": [
        "Libreria di pittogrammi per la comunicazione",
        "Sintesi vocale e composizione di frasi",
        "Schede personalizzate e salvataggio locale delle impostazioni"
      ],
      "alt": "Voglio parlare — interfaccia di comunicazione"
    },
    "noty": {
      "title": "NOTY — Case 4",
      "description": "Progetto di gruppo per il monitoraggio dell’infrastruttura IT: stato dei server, container e metriche.",
      "details": "Nell’ambito di un progetto di gruppo abbiamo lavorato a un sistema di monitoraggio dell’infrastruttura IT. Mi sono occupata del database, dell’archiviazione dei dati e dei repository. La schermata mostra l’interfaccia creata dal team.",
      "features": [
        "Archiviazione delle informazioni nel database",
        "Gestione dei repository del progetto",
        "Sviluppo di gruppo del sistema di monitoraggio"
      ],
      "tags": [
        "Database",
        "GitHub",
        "React"
      ],
      "alt": "NOTY — pannello di monitoraggio"
    },
    "recipes": {
      "title": "RECIPES",
      "description": "Design di un’app per cercare, consultare e salvare ricette, con versioni mobile e desktop.",
      "details": "Progetto UI/UX di studio realizzato in gruppo per un’app di ricette. Il design comprende accesso, catalogo, ricerca, dettagli delle ricette e preferiti. Abbiamo perfezionato il concept originale mantenendo la palette rosa e lilla. Sono stati preparati schermi desktop e mobile, UI kit e moodboard. È un progetto di design, non un’applicazione completa.",
      "features": [
        "Interfacce desktop e mobile",
        "Percorsi di ricerca, consultazione e salvataggio delle ricette",
        "UI kit e concept visivo"
      ],
      "tags": [
        "Pixso",
        "UI/UX",
        "Design mobile",
        "Web design"
      ],
      "alt": "RECIPES — catalogo desktop e schermate mobile"
    },
    "travelly": {
      "title": "TRAVELLY",
      "description": "Design di una pagina 404 per un servizio turistico, con illustrazioni, navigazione e un messaggio di errore amichevole.",
      "details": "Progetto di studio per una pagina di errore 404 di un sito turistico. L’idea è trasformare una pagina mancante in un viaggio lungo un itinerario sconosciuto, attraverso una mappa, illustrazioni di viaggio, colori delicati e un pulsante per tornare al percorso.",
      "features": [
        "Concept visivo della pagina 404",
        "Composizione illustrativa e tipografia",
        "Percorso di ritorno alla navigazione del sito"
      ],
      "tags": [
        "Pixso",
        "UI/UX",
        "Web design"
      ],
      "alt": "TRAVELLY — design della pagina 404"
    }
  }
};
const statuses = {
  "EN": {
    "Готово к показу": "Ready to show",
    "Дизайн-макет": "Design mockup"
  },
  "IT": {
    "Готово к показу": "Pronto da mostrare",
    "Дизайн-макет": "Progetto grafico"
  }
};

export function getProjects(lang) {
  return projects.map(project => ({
    ...project,
    ...projectTranslations[lang]?.[project.id],
    status: statuses[lang]?.[project.status] || project.status
  }));
}
