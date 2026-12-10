const projects = [
  {
    "id": "hochu-skazat",
    "title": "Хочу сказать",
    "stacks": [
      "Frontend",
      "JavaScript"
    ],
    "description": "Веб-коммуникатор для детей с трудностями устной речи. Карточки, составление фраз и озвучивание.",
    "status": "Готово к показу",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Web Speech API"
    ],
    "details": "Задача проекта — помочь детям с трудностями устной речи выражать просьбы и мысли с помощью изображений. В приложении 301 карточка в 14 категориях: можно выбирать их, составлять фразы и озвучивать предложения. Предусмотрены собственные карточки с фотографиями, избранное и настройки голоса. Карточки и настройки сохраняются в браузере, поэтому отдельный сервер не нужен.",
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
    "id": "anastasia-math",
    "title": "Сайт репетитора по математике",
    "stacks": [
      "Frontend",
      "React",
      "JavaScript"
    ],
    "description": "Сайт-визитка репетитора по математике: информация о занятиях, фотографии, отзывы и запись через Telegram.",
    "status": "Готово к показу",
    "tags": [
      "React",
      "JavaScript",
      "CSS",
      "Vite"
    ],
    "details": "Задача сайта — собрать информацию о занятиях и упростить запись к репетитору. На одной странице представлены направления подготовки, стоимость, фотографии и отзывы. Для удобства посетителей предусмотрены адаптивная вёрстка, галерея, карусель отзывов и форма, которая открывает Telegram с подготовленной заявкой.",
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
    "id": "modern-villa",
    "title": "Modern Villa",
    "stacks": [
      "Frontend"
    ],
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
    "id": "noty",
    "title": "NOTY — Case 4",
    "stacks": [
      "Frontend",
      "React"
    ],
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
    "details": "Сайт создан в рамках учебного задания для представления моих навыков и работ. Основная задача — сделать каталог удобным для просмотра и отделить проекты разработки от дизайн-макетов. На сайте есть адаптивная карусель, фильтрация по технологиям, отдельные страницы работ и форма связи через Telegram. Для русского, английского и итальянского языков предусмотрены переводы интерфейса и описаний проектов.",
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
  },
  {
    "id": "recipes",
    "title": "RECIPES",
    "stacks": [
      "UI/UX"
    ],
    "description": "Дизайн приложения для поиска, просмотра и сохранения рецептов. Мобильная и десктопная версии.",
    "status": "Дизайн-макет",
    "tags": [
      "Pixso",
      "UI/UX",
      "Mobile Design",
      "Web Design"
    ],
    "details": "Совместный учебный UI/UX-проект приложения с рецептами. Задача макета — показать понятный путь от поиска блюда до просмотра рецепта и сохранения в избранное. Подготовлены экраны авторизации, каталога и карточек рецептов для компьютеров и мобильных устройств, а также UI-kit и мудборд. При доработке сохранена исходная розово-лиловая палитра. Это дизайн-макет, не реализованное приложение.",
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
    "stacks": [
      "UI/UX"
    ],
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
        "href": "https://pixso.net/app/design/HURs8xSDPjI7jA6GeuZExA?icon_type=1&page-id=0%3A1"
      }
    ],
    "visual": "travelly",
    "image": "/images/travelly-screenshot.png",
    "alt": "TRAVELLY — дизайн страницы 404"
  }
];

const projectTranslations = {
  "EN": {
    "portfolio": {
      "title": "Personal portfolio",
      "description": "A responsive portfolio website with a project catalog, technology filters and three languages.",
      "details": "This website was created for a college assignment to present my skills and work. The main goal is to make the catalog easy to browse and distinguish development projects from design mockups. It includes a responsive carousel, technology filters, individual project pages and a contact form that opens Telegram. Interface text and project descriptions are available in Russian, English and Italian.",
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
      "details": "The website brings lesson information together and makes booking easier. One page presents lesson types, prices, photos and reviews. It includes a responsive layout, photo gallery, review carousel and a form that opens Telegram with a prepared booking request.",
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
      "details": "The goal is to help children with speech difficulties express requests and thoughts using pictures. The app contains 301 cards in 14 categories for selecting words, building phrases and speaking them aloud. It supports custom photo cards, favorites and voice settings. Cards and preferences are stored in the browser, so no separate backend is needed.",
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
      "details": "A collaborative student UI/UX project for a recipe app. The design aims to show a clear journey from finding a dish to viewing and saving its recipe. It includes sign-in, catalog and recipe screens for desktop and mobile, plus a UI kit and moodboard. The original pink and lilac palette was retained during refinement. This is a design mockup, not an implemented app.",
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
      "details": "Il sito è stato creato per un compito di studio per presentare le mie competenze e i miei lavori. L’obiettivo principale è rendere il catalogo facile da consultare e distinguere i progetti di sviluppo dai mockup di design. Include un carosello responsive, filtri per tecnologia, pagine dedicate ai progetti e un modulo di contatto tramite Telegram. L’interfaccia e le descrizioni sono disponibili in russo, inglese e italiano.",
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
      "details": "Il sito raccoglie le informazioni sulle lezioni e semplifica la prenotazione. Una sola pagina presenta tipologie di lezioni, prezzi, foto e recensioni. Comprende un layout responsive, una galleria, un carosello di recensioni e un modulo che apre Telegram con una richiesta già preparata.",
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
      "details": "L’obiettivo è aiutare i bambini con difficoltà del linguaggio a esprimere richieste e pensieri tramite immagini. L’app contiene 301 schede in 14 categorie per scegliere parole, comporre frasi e ascoltarle. Sono disponibili schede personalizzate con foto, preferiti e impostazioni della voce. Schede e preferenze vengono salvate nel browser, senza un backend separato.",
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
      "details": "Progetto UI/UX di studio realizzato in gruppo per un’app di ricette. L’obiettivo è mostrare un percorso chiaro dalla ricerca di un piatto alla consultazione e al salvataggio della ricetta. Include schermate di accesso, catalogo e ricette per desktop e mobile, oltre a UI kit e moodboard. La palette rosa e lilla originale è stata mantenuta. È un mockup di design, non un’applicazione implementata.",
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
