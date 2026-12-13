'use strict';

const STORAGE_KEY = 'rn_roadmap_progress_v1';
const THEME_KEY = 'rn_roadmap_theme_v1';

const ONE_MONTH_PLAN = [
  {
    week: 1,
    title: 'JavaScript & React.js Foundations',
    subtitle: 'Days 1–7 • Core JS ES6+ & React Hooks',
    days: [
      {
        id: 'w1-d1',
        day: 'Days 1–2',
        title: 'Modern JavaScript Fundamentals',
        detail:
          'Variables (var, let, const), data types, operators, conditionals, loops, functions & arrow functions, arrays/objects, map/filter/reduce.'
      },
      {
        id: 'w1-d2',
        day: 'Days 3–4',
        title: 'ES6+ & Asynchronous JavaScript',
        detail:
          'Destructuring, spread/rest, template literals, ES6 modules, callbacks, promises, async/await, try/catch, JSON.stringify/parse & LocalStorage.'
      },
      {
        id: 'w1-d3',
        day: 'Days 5–6',
        title: 'React.js Core & Hooks',
        detail:
          'JSX, functional components, props, state (useState), event handling, conditional rendering, lists & keys, useEffect, useRef, useMemo, useCallback.'
      },
      {
        id: 'w1-d4',
        day: 'Day 7',
        title: 'Context API, Routing & API Calls',
        detail:
          'Context API, React Router basics, component lifecycle, and integrating REST APIs with Fetch / Axios.'
      }
    ]
  },
  {
    week: 2,
    title: 'React Native CLI, Core UI & Navigation',
    subtitle: 'Days 8–14 • Environment Setup, Flexbox & Screens',
    days: [
      {
        id: 'w2-d1',
        day: 'Days 8–9',
        title: 'React Native CLI & Android Setup',
        detail:
          'React Native vs React.js, React Native CLI setup, JDK, Android Studio & SDK, ADB commands, Android Emulator, and project structure.'
      },
      {
        id: 'w2-d2',
        day: 'Days 10–11',
        title: 'Core Components, StyleSheet & Flexbox',
        detail:
          'View, Text, Image, TextInput, Button, ScrollView, FlatList, SectionList, Pressable, TouchableOpacity, SafeAreaView, Dimensions & Platform code.'
      },
      {
        id: 'w2-d3',
        day: 'Days 12–13',
        title: 'React Navigation Mastery',
        detail:
          'Stack, Bottom Tab & Drawer navigators, passing params, navigation lifecycle, nested navigation & auth-based navigation flows.'
      },
      {
        id: 'w2-d4',
        day: 'Day 14',
        title: 'Project 1: Build the To-Do App',
        detail:
          'Create a To-Do mobile app with add/edit/delete tasks using FlatList and AsyncStorage.'
      }
    ]
  },
  {
    week: 3,
    title: 'APIs, Auth, Storage & State Management',
    subtitle: 'Days 15–21 • Backend Integration & Redux Toolkit',
    days: [
      {
        id: 'w3-d1',
        day: 'Days 15–16',
        title: 'REST APIs, JWT Auth & Node/Express',
        detail:
          'GET/POST/PUT/PATCH/DELETE with Fetch & Axios, loading indicators, error handling, Login/Register APIs, JWT token management & Node.js/Express.'
      },
      {
        id: 'w3-d2',
        day: 'Day 17',
        title: 'Project 2: Build the Weather App',
        detail:
          'Integrate a live weather API with city search, loading states, and clean error handling.'
      },
      {
        id: 'w3-d3',
        day: 'Days 18–19',
        title: 'Local Storage & Global State',
        detail:
          'AsyncStorage, Secure Storage, SQLite, Context API, Redux Toolkit, Zustand, persisting user sessions & offline data handling.'
      },
      {
        id: 'w3-d4',
        day: 'Days 20–21',
        title: 'Project 3: Build the E-Commerce App',
        detail:
          'Implement authentication, product listing, cart, and checkout state powered by Redux Toolkit.'
      }
    ]
  },
  {
    week: 4,
    title: 'Advanced RN, Native Android, Testing & Interviews',
    subtitle: 'Days 22–30 • Production Polish & Turing Prep',
    days: [
      {
        id: 'w4-d1',
        day: 'Days 22–23',
        title: 'Advanced Device & UI Capabilities',
        detail:
          'Camera, Image Picker, Location & GPS, Google Maps, Push Notifications (FCM), Firebase Auth, Deep Linking, Permissions, Reanimated & Gesture Handler.'
      },
      {
        id: 'w4-d2',
        day: 'Days 24–25',
        title: 'Native Android, Testing & Deployment',
        detail:
          'AndroidManifest, Gradle, Build Variants, APK/AAB, Native Modules (Java/Kotlin), App Signing, Jest, RN Testing Library, Performance & Play Store.'
      },
      {
        id: 'w4-d3',
        day: 'Days 26–28',
        title: 'Project 4: Restaurant Booking App',
        detail:
          'Build table booking, QR code generation/scanning, WebView/payment gateway integration, and admin panel API.'
      },
      {
        id: 'w4-d4',
        day: 'Days 29–30',
        title: 'Turing Interview Prep & Mock Review',
        detail:
          'Practice all 15 Beginner/Intermediate/Advanced Turing React Native interview Q&As (Bridge, JSI, Fabric, FlatList, Memory) and polish GitHub READMEs.'
      }
    ]
  }
];

const SYLLABUS_MODULES = [
  {
    id: 'm1',
    number: 1,
    title: 'Programming Fundamentals (JavaScript)',
    subtitle: 'Before learning React Native, understand modern JavaScript',
    topics: [
      'Variables (var, let, const)',
      'Data types',
      'Operators',
      'Conditional statements (if-else, switch)',
      'Loops (for, while)',
      'Functions and arrow functions',
      'Arrays and objects',
      'Array methods (map, filter, reduce)',
      'Destructuring',
      'Spread and Rest operators',
      'Template literals',
      'ES6 modules (import, export)',
      'Callbacks',
      'Promises',
      'Async/Await',
      'Try/Catch',
      'JSON (stringify, parse)',
      'LocalStorage basics (browser concept)'
    ]
  },
  {
    id: 'm2',
    number: 2,
    title: 'React.js Fundamentals',
    subtitle: 'Component architecture, hooks, routing, and API integration',
    topics: [
      'What is React?',
      'Components',
      'JSX',
      'Functional Components',
      'Props',
      'State (useState)',
      'Event Handling',
      'Conditional Rendering',
      'Lists and Keys',
      'Hook: useState',
      'Hook: useEffect',
      'Hook: useRef',
      'Hook: useMemo',
      'Hook: useCallback',
      'Context API',
      'React Router basics',
      'API integration using Fetch/Axios',
      'Component lifecycle'
    ]
  },
  {
    id: 'm3',
    number: 3,
    title: 'React Native Basics',
    subtitle: 'CLI setup, Android Studio, Core Components, StyleSheet & Flexbox',
    topics: [
      'What is React Native?',
      'React Native vs React.js',
      'React Native CLI setup',
      'Android Studio setup',
      'JDK and Android SDK',
      'ADB commands',
      'Android Emulator',
      'Project structure',
      'Core Component: View',
      'Core Component: Text',
      'Core Component: Image',
      'Core Component: TextInput',
      'Core Component: Button',
      'Core Component: ScrollView',
      'Core Component: FlatList',
      'Core Component: SectionList',
      'Core Component: Pressable',
      'Core Component: TouchableOpacity',
      'Core Component: SafeAreaView',
      'Styling with StyleSheet',
      'Flexbox',
      'Dimensions',
      'Platform-specific code'
    ]
  },
  {
    id: 'm4',
    number: 4,
    title: 'React Native Navigation',
    subtitle: 'Multi-screen flows, nested navigators, and auth routing',
    topics: [
      'React Navigation',
      'Stack Navigation',
      'Bottom Tab Navigation',
      'Drawer Navigation',
      'Passing parameters between screens',
      'Navigation lifecycle',
      'Nested Navigation',
      'Authentication-based navigation'
    ]
  },
  {
    id: 'm5',
    number: 5,
    title: 'API & Backend Integration',
    subtitle: 'RESTful networking, JWT auth, and Node.js/Express integration',
    topics: [
      'REST API',
      'Fetch API',
      'Axios',
      'GET, POST, PUT, PATCH, DELETE',
      'Async/Await',
      'API error handling',
      'Loading indicators',
      'JWT Authentication',
      'Login/Register API',
      'Token management',
      'Node.js and Express integration'
    ]
  },
  {
    id: 'm6',
    number: 6,
    title: 'Storage & State Management',
    subtitle: 'Persistent storage, offline support, Redux Toolkit & Zustand',
    topics: [
      'AsyncStorage',
      'Secure Storage',
      'SQLite',
      'Context API',
      'Redux Toolkit',
      'Zustand',
      'Persisting user sessions',
      'Offline data handling'
    ]
  },
  {
    id: 'm7',
    number: 7,
    title: 'Advanced React Native',
    subtitle: 'Device hardware, Firebase, animations, maps, and payments',
    topics: [
      'Camera integration',
      'Image Picker',
      'Location and GPS',
      'Google Maps',
      'Push Notifications',
      'Firebase Authentication',
      'Firebase Cloud Messaging',
      'Deep Linking',
      'Permissions',
      'Background tasks',
      'Animations',
      'Gesture Handler',
      'Reanimated',
      'WebView integration',
      'Payment Gateway Integration'
    ]
  },
  {
    id: 'm8',
    number: 8,
    title: 'Native Android Concepts',
    subtitle: 'Android internals, Gradle builds, native modules & app signing',
    topics: [
      'Android Manifest',
      'Gradle',
      'Build Variants',
      'APK and AAB',
      'Debugging',
      'Native Modules',
      'Java/Kotlin basics',
      'Android permissions',
      'App signing',
      'Release builds'
    ]
  },
  {
    id: 'm9',
    number: 9,
    title: 'Testing & Deployment',
    subtitle: 'Automated testing, profiling, memory & Play Store release',
    topics: [
      'Jest',
      'React Native Testing Library',
      'Debugging',
      'Performance Optimization',
      'Memory Management',
      'Play Store deployment',
      'App versioning',
      'Production builds'
    ]
  },
  {
    id: 'm10',
    number: 10,
    title: 'Practical Projects for Learning',
    subtitle: 'Hands-on portfolio milestones from Beginner to Advanced',
    topics: [
      'Project 1: To-Do App (AsyncStorage, FlatList)',
      'Project 2: Weather App (API integration, City search, Error handling)',
      'Project 3: E-commerce App (Auth, Product listing, Cart & Redux Toolkit)',
      'Project 4: Restaurant Booking App (Table booking, QR code, Payments, Admin API)'
    ]
  }
];

const PROJECTS = [
  {
    id: 'proj-todo',
    number: '01',
    title: 'To-Do App',
    difficulty: 'Beginner',
    features: [
      'Add, edit, and delete tasks',
      'Persist tasks locally with AsyncStorage',
      'Render performant scrollable lists with FlatList'
    ]
  },
  {
    id: 'proj-weather',
    number: '02',
    title: 'Weather App',
    difficulty: 'Beginner',
    features: [
      'REST API integration (Fetch / Axios)',
      'Search weather by city name',
      'Loading indicators and graceful error handling'
    ]
  },
  {
    id: 'proj-ecom',
    number: '03',
    title: 'E-commerce App',
    difficulty: 'Intermediate',
    features: [
      'JWT Authentication (Login & Register)',
      'Dynamic product listing and details',
      'Shopping cart, checkout flow & Redux Toolkit state'
    ]
  },
  {
    id: 'proj-restaurant',
    number: '04',
    title: 'Restaurant Booking App',
    difficulty: 'Advanced',
    features: [
      'Interactive table booking & availability',
      'QR code generation / scanning',
      'Payment gateway integration & Admin panel API'
    ]
  }
];

const INTERVIEW_QUESTIONS = [
  {
    id: 'iq-1',
    difficulty: 'Beginner',
    question: 'What is React Native, and how does it differ from React.js?',
    answer:
      'React.js is a JavaScript library for building web UIs that render to the browser DOM using HTML and CSS. React Native is a framework for building cross-platform native mobile apps (iOS and Android) using React and JavaScript, compiling down to real native UI components (e.g., UIView on iOS and android.view.View on Android) instead of a WebView or browser DOM.'
  },
  {
    id: 'iq-2',
    difficulty: 'Beginner',
    question: 'What is JSX in React Native?',
    answer:
      'JSX (JavaScript XML) is a syntax extension that lets you write declarative UI markup inside JavaScript. Unlike React for the web where JSX compiles to HTML tags like <div> or <p>, React Native JSX uses platform-agnostic primitives like <View>, <Text>, and <Image> that map directly to native mobile views.'
  },
  {
    id: 'iq-3',
    difficulty: 'Beginner',
    question: 'What are the core/fundamental components in React Native?',
    answer:
      'Key core components include <View> (layout container), <Text> (displaying text—all text must be inside <Text>), <Image> (rendering local/network images), <TextInput> (user input), <ScrollView> (scrollable container), <FlatList> (virtualized list), <Pressable> / <TouchableOpacity> (touch interactions), and <SafeAreaView> (avoiding notches/status bars).'
  },
  {
    id: 'iq-4',
    difficulty: 'Beginner',
    question: 'What is the difference between Props and State?',
    answer:
      'Props (properties) are read-only, immutable inputs passed from a parent component to a child component to configure it. State is mutable, internal data managed within a component (e.g., via useState) that triggers a re-render when updated.'
  },
  {
    id: 'iq-5',
    difficulty: 'Beginner',
    question: 'What is Fast Refresh in React Native?',
    answer:
      'Fast Refresh is a developer-experience feature that injects updated files into a running app almost instantaneously when you save changes, while preserving the local state of functional components and hooks.'
  },
  {
    id: 'iq-6',
    difficulty: 'Intermediate',
    question: 'How does styling work in React Native, and how does Flexbox differ from Web CSS?',
    answer:
      'React Native does not use CSS files; styles are JavaScript objects typically created with StyleSheet.create() for validation and performance. Layouts use the Yoga engine implementing Flexbox, with key differences from web CSS: flexDirection defaults to "column" (instead of "row"), alignContent defaults to "flex-start", and numeric dimensions are unitless density-independent pixels (dp).'
  },
  {
    id: 'iq-7',
    difficulty: 'Intermediate',
    question: 'Explain the difference between ScrollView, FlatList, and SectionList.',
    answer:
      'ScrollView renders all of its child components at once, making it suitable only for small, bounded content. FlatList lazily renders items as they scroll into the viewport (virtualization), recycling memory for long lists of uniform data. SectionList works like FlatList but groups items into sections with sticky or custom section headers.'
  },
  {
    id: 'iq-8',
    difficulty: 'Intermediate',
    question: 'Describe the purpose of AsyncStorage and when you should use alternatives.',
    answer:
      'AsyncStorage is an unencrypted, asynchronous, persistent key-value storage system for React Native, ideal for lightweight data like user preferences or app flags. Because it is unencrypted and not built for complex queries, sensitive tokens should use Secure Storage (Keychain/Keystore), and large relational datasets should use SQLite or Realm.'
  },
  {
    id: 'iq-9',
    difficulty: 'Intermediate',
    question: 'How do you handle navigation in React Native?',
    answer:
      'Navigation is commonly handled via React Navigation (JS-based with native screen primitives) or React Native Navigation (native-driven). You compose Stack Navigators (screen push/pop history), Bottom Tab Navigators, and Drawer Navigators, often nesting them and switching root stacks based on authentication state.'
  },
  {
    id: 'iq-10',
    difficulty: 'Intermediate',
    question: 'Does React Native use the Shadow DOM or Virtual DOM?',
    answer:
      'React Native does NOT use the browser DOM or Shadow DOM (which is a web standard for scoping Web Components). Instead, React Native uses React reconciliation (a Virtual-DOM-like diffing tree) combined with a Shadow Tree calculated by the Yoga layout engine to determine native view coordinates and styles.'
  },
  {
    id: 'iq-11',
    difficulty: 'Intermediate',
    question: 'What are Native Modules and when do you write one?',
    answer:
      'Native Modules allow JavaScript to invoke platform-specific native APIs (written in Java/Kotlin for Android or Objective-C/Swift for iOS) that are not exposed out-of-the-box—such as custom Bluetooth protocols, biometric hardware, or specialized SDKs.'
  },
  {
    id: 'iq-12',
    difficulty: 'Advanced',
    question: 'Explain the React Native "Bridge" and its performance bottlenecks.',
    answer:
      'In the legacy architecture, JavaScript runs on the JS thread while UI and device APIs run on Native threads. They communicate asynchronously over the Bridge by serializing and deserializing JSON batches. High-frequency events (like scroll gestures or 60fps animations) can saturate the Bridge, causing dropped frames.'
  },
  {
    id: 'iq-13',
    difficulty: 'Advanced',
    question: 'What is the React Native New Architecture (JSI, Fabric, TurboModules)?',
    answer:
      'The New Architecture replaces the asynchronous JSON Bridge with JSI (JavaScript Interface), a C++ layer allowing JS to hold direct references to native C++ host objects and invoke methods synchronously without serialization. Fabric is the new concurrent rendering system, and TurboModules enable lazy-loaded, type-safe native modules.'
  },
  {
    id: 'iq-14',
    difficulty: 'Advanced',
    question: 'How do you optimize performance in a sluggish React Native app?',
    answer:
      'Key optimizations include: tuning FlatList (keyExtractor, getItemLayout, initialNumToRender, maxToRenderPerBatch, removeClippedSubviews); memoizing components and callbacks with React.memo, useMemo, and useCallback; offloading animations to the native UI thread with Reanimated or useNativeDriver: true; optimizing image caching/sizes; and profiling with Flipper or React DevTools.'
  },
  {
    id: 'iq-15',
    difficulty: 'Advanced',
    question: 'How do you handle memory leaks and debugging in React Native CLI?',
    answer:
      'Always clean up subscriptions, timers, event listeners, and aborted network requests in useEffect cleanup functions. Avoid retaining large closures or unmounted state updates. Debug using React Native DevTools, Flipper, ADB logcat (adb logcat *:E) for native Android crashes, and Android Studio Profiler for heap/memory inspection.'
  }
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return {
    topics: {},
    plan: {},
    projects: {},
    interview: {},
    collapsedModules: {}
  };
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

const appState = loadState();
let activeTab = 'plan';
let activeWeekFilter = 'all';
let activeDiffFilter = 'all';
let searchQuery = '';
let hideCompletedTopics = false;
let allModulesCollapsed = false;
let allAnswersExpanded = false;

// DOM References
const planContainer = document.getElementById('plan-weeks-container');
const syllabusContainer = document.getElementById('syllabus-container');
const projectsContainer = document.getElementById('projects-container');
const interviewContainer = document.getElementById('interview-container');
const searchInput = document.getElementById('global-search');

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(savedTheme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.innerHTML = theme === 'dark' ? '<span>☀️</span> Light Mode' : '<span>🌙</span> Dark Mode';
  }
}

function updateProgressSummary() {
  const totalTopics = SYLLABUS_MODULES.reduce((acc, m) => acc + m.topics.length, 0);
  const doneTopics = SYLLABUS_MODULES.reduce(
    (acc, m) => acc + m.topics.filter((_, idx) => appState.topics[`${m.id}-t${idx}`]).length,
    0
  );

  const totalPlan = ONE_MONTH_PLAN.reduce((acc, w) => acc + w.days.length, 0);
  const donePlan = ONE_MONTH_PLAN.reduce(
    (acc, w) => acc + w.days.filter((d) => appState.plan[d.id]).length,
    0
  );

  const totalInterview = INTERVIEW_QUESTIONS.length;
  const doneInterview = INTERVIEW_QUESTIONS.filter((q) => appState.interview[q.id]).length;

  const totalAll = totalTopics + totalPlan + totalInterview;
  const doneAll = doneTopics + donePlan + doneInterview;
  const percent = totalAll > 0 ? Math.round((doneAll / totalAll) * 100) : 0;

  document.getElementById('overall-percent').textContent = `${percent}%`;
  document.getElementById('overall-progress-fill').style.width = `${percent}%`;
  document.getElementById('syllabus-count').textContent = `${doneTopics}/${totalTopics} topics`;
  document.getElementById('plan-count').textContent = `${donePlan}/${totalPlan} plan tasks`;
  document.getElementById('interview-count').textContent = `${doneInterview}/${totalInterview} Q&As`;
}

function matchesSearch(text) {
  if (!searchQuery) return true;
  return text.toLowerCase().includes(searchQuery.toLowerCase());
}

function renderPlan() {
  const weeks = ONE_MONTH_PLAN.filter(
    (w) => activeWeekFilter === 'all' || String(w.week) === activeWeekFilter
  );

  const filteredWeeks = weeks
    .map((w) => {
      const days = w.days.filter(
        (d) =>
          matchesSearch(d.title) ||
          matchesSearch(d.detail) ||
          matchesSearch(d.day) ||
          matchesSearch(w.title)
      );
      return { ...w, days };
    })
    .filter((w) => w.days.length > 0);

  if (filteredWeeks.length === 0) {
    planContainer.innerHTML = `<div class="empty-state">No 1-month plan items match "${escapeHtml(searchQuery)}".</div>`;
    return;
  }

  planContainer.innerHTML = filteredWeeks
    .map((w) => {
      const origWeek = ONE_MONTH_PLAN.find((x) => x.week === w.week);
      const doneCount = origWeek.days.filter((d) => appState.plan[d.id]).length;
      const totalCount = origWeek.days.length;

      const daysHtml = w.days
        .map((d) => {
          const checked = Boolean(appState.plan[d.id]);
          return `
            <label class="day-item ${checked ? 'completed' : ''}">
              <input type="checkbox" data-plan-id="${d.id}" ${checked ? 'checked' : ''} />
              <div class="day-content">
                <span class="day-label">${escapeHtml(d.day)}</span>
                <div class="day-title">${escapeHtml(d.title)}</div>
                <p class="day-detail">${escapeHtml(d.detail)}</p>
              </div>
            </label>
          `;
        })
        .join('');

      return `
        <article class="week-card">
          <div class="week-card-header">
            <div>
              <span class="week-tag">Week ${w.week}</span>
              <h3>${escapeHtml(w.title)}</h3>
              <p class="module-subtitle">${escapeHtml(w.subtitle)}</p>
            </div>
            <span class="week-progress-badge">${doneCount}/${totalCount}</span>
          </div>
          <div class="week-days-list">${daysHtml}</div>
        </article>
      `;
    })
    .join('');
}

function renderSyllabus() {
  const rendered = SYLLABUS_MODULES.map((m) => {
    const items = m.topics
      .map((topic, idx) => ({ topic, id: `${m.id}-t${idx}` }))
      .filter((item) => {
        const match = matchesSearch(item.topic) || matchesSearch(m.title);
        if (!match) return false;
        if (hideCompletedTopics && appState.topics[item.id]) return false;
        return true;
      });

    return { ...m, filteredItems: items };
  }).filter((m) => m.filteredItems.length > 0);

  if (rendered.length === 0) {
    syllabusContainer.innerHTML = `<div class="empty-state">No syllabus topics match your current filter.</div>`;
    return;
  }

  syllabusContainer.innerHTML = rendered
    .map((m) => {
      const doneCount = m.topics.filter((_, idx) => appState.topics[`${m.id}-t${idx}`]).length;
      const isCollapsed = Boolean(appState.collapsedModules[m.id]) && !searchQuery;

      const topicsHtml = m.filteredItems
        .map((item) => {
          const checked = Boolean(appState.topics[item.id]);
          return `
            <label class="topic-item ${checked ? 'completed' : ''}">
              <input type="checkbox" data-topic-id="${item.id}" ${checked ? 'checked' : ''} />
              <span>${escapeHtml(item.topic)}</span>
            </label>
          `;
        })
        .join('');

      return `
        <article class="module-card ${isCollapsed ? 'collapsed' : ''}" data-module-id="${m.id}">
          <button type="button" class="module-header" aria-expanded="${!isCollapsed}">
            <div class="module-title-wrap">
              <span class="module-num">${m.number}</span>
              <div>
                <h3 class="module-title">${escapeHtml(m.title)}</h3>
                <p class="module-subtitle">${escapeHtml(m.subtitle)}</p>
              </div>
            </div>
            <div class="module-meta">
              <span class="module-progress-pill">${doneCount}/${m.topics.length} done</span>
              <span class="chevron" aria-hidden="true">▼</span>
            </div>
          </button>
          <div class="module-body">
            <div class="topics-grid">${topicsHtml}</div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderProjects() {
  const filtered = PROJECTS.filter(
    (p) =>
      matchesSearch(p.title) ||
      matchesSearch(p.difficulty) ||
      p.features.some((f) => matchesSearch(f))
  );

  if (filtered.length === 0) {
    projectsContainer.innerHTML = `<div class="empty-state">No projects match "${escapeHtml(searchQuery)}".</div>`;
    return;
  }

  projectsContainer.innerHTML = filtered
    .map((p) => {
      const checked = Boolean(appState.projects[p.id]);
      return `
        <article class="project-card">
          <div class="project-top">
            <span class="week-tag">Project ${p.number}</span>
            <span class="diff-badge diff-${p.difficulty}">${p.difficulty}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <ul class="project-features">
            ${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
          </ul>
          <div class="project-footer">
            <label class="project-check">
              <input type="checkbox" data-project-id="${p.id}" ${checked ? 'checked' : ''} />
              <span>${checked ? 'Completed' : 'Mark as Built'}</span>
            </label>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderInterview() {
  const filtered = INTERVIEW_QUESTIONS.filter((q) => {
    const diffOk = activeDiffFilter === 'all' || q.difficulty === activeDiffFilter;
    const searchOk = matchesSearch(q.question) || matchesSearch(q.answer);
    return diffOk && searchOk;
  });

  if (filtered.length === 0) {
    interviewContainer.innerHTML = `<div class="empty-state">No interview questions match your filter.</div>`;
    return;
  }

  interviewContainer.innerHTML = filtered
    .map((q) => {
      const practiced = Boolean(appState.interview[q.id]);
      return `
        <article class="qa-card ${practiced ? 'practiced' : ''} ${allAnswersExpanded ? 'open' : ''}" data-qa-id="${q.id}">
          <div class="qa-header">
            <div class="qa-title-group">
              <span class="diff-badge diff-${q.difficulty}">${q.difficulty}</span>
              <h3 class="qa-question">${escapeHtml(q.question)}</h3>
            </div>
            <div class="qa-controls">
              <label class="qa-practiced-label" title="Mark question as practiced">
                <input type="checkbox" data-qa-check="${q.id}" ${practiced ? 'checked' : ''} />
                <span>Practiced</span>
              </label>
              <span class="chevron" aria-hidden="true">▼</span>
            </div>
          </div>
          <div class="qa-answer">
            <p>${escapeHtml(q.answer)}</p>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderAll() {
  renderPlan();
  renderSyllabus();
  renderProjects();
  renderInterview();
  updateProgressSummary();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Event Listeners
document.querySelector('.tab-list').addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  activeTab = btn.dataset.tab;

  document.querySelectorAll('.tab-btn').forEach((b) => {
    const isActive = b.dataset.tab === activeTab;
    b.classList.toggle('active', isActive);
    b.setAttribute('aria-selected', String(isActive));
  });

  document.querySelectorAll('.tab-panel').forEach((panel) => {
    const isTarget = panel.id === `panel-${activeTab}`;
    panel.classList.toggle('active', isTarget);
    panel.hidden = !isTarget;
  });
});

document.getElementById('week-filter-pills').addEventListener('click', (e) => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  activeWeekFilter = pill.dataset.week;
  document.querySelectorAll('#week-filter-pills .pill').forEach((p) => {
    p.classList.toggle('active', p.dataset.week === activeWeekFilter);
  });
  renderPlan();
});

document.getElementById('difficulty-filters').addEventListener('click', (e) => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  activeDiffFilter = pill.dataset.diff;
  document.querySelectorAll('#difficulty-filters .pill').forEach((p) => {
    p.classList.toggle('active', p.dataset.diff === activeDiffFilter);
  });
  renderInterview();
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim();
  renderAll();
});

document.getElementById('hide-completed-topics').addEventListener('change', (e) => {
  hideCompletedTopics = e.target.checked;
  renderSyllabus();
});

document.getElementById('toggle-all-modules').addEventListener('click', (e) => {
  allModulesCollapsed = !allModulesCollapsed;
  SYLLABUS_MODULES.forEach((m) => {
    appState.collapsedModules[m.id] = allModulesCollapsed;
  });
  saveState(appState);
  e.target.textContent = allModulesCollapsed ? 'Expand All' : 'Collapse All';
  renderSyllabus();
});

document.getElementById('toggle-all-answers').addEventListener('click', (e) => {
  allAnswersExpanded = !allAnswersExpanded;
  e.target.textContent = allAnswersExpanded ? 'Collapse All Answers' : 'Expand All Answers';
  renderInterview();
});

// Delegated Checkbox & Accordion Handlers
planContainer.addEventListener('change', (e) => {
  const id = e.target.dataset.planId;
  if (!id) return;
  appState.plan[id] = e.target.checked;
  saveState(appState);
  renderPlan();
  updateProgressSummary();
});

syllabusContainer.addEventListener('change', (e) => {
  const id = e.target.dataset.topicId;
  if (!id) return;
  appState.topics[id] = e.target.checked;
  saveState(appState);
  renderSyllabus();
  updateProgressSummary();
});

syllabusContainer.addEventListener('click', (e) => {
  const header = e.target.closest('.module-header');
  if (!header) return;
  const card = header.closest('.module-card');
  const modId = card.dataset.moduleId;
  const willCollapse = !card.classList.contains('collapsed');
  card.classList.toggle('collapsed', willCollapse);
  header.setAttribute('aria-expanded', String(!willCollapse));
  appState.collapsedModules[modId] = willCollapse;
  saveState(appState);
});

projectsContainer.addEventListener('change', (e) => {
  const id = e.target.dataset.projectId;
  if (!id) return;
  appState.projects[id] = e.target.checked;
  saveState(appState);
  renderProjects();
});

interviewContainer.addEventListener('change', (e) => {
  const id = e.target.dataset.qaCheck;
  if (!id) return;
  appState.interview[id] = e.target.checked;
  saveState(appState);
  const card = e.target.closest('.qa-card');
  if (card) card.classList.toggle('practiced', e.target.checked);
  updateProgressSummary();
});

interviewContainer.addEventListener('click', (e) => {
  if (e.target.closest('.qa-practiced-label')) return;
  const header = e.target.closest('.qa-header');
  if (!header) return;
  const card = header.closest('.qa-card');
  card.classList.toggle('open');
});

document.getElementById('theme-toggle').addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

document.getElementById('reset-progress').addEventListener('click', () => {
  if (!window.confirm('Reset all completed topics, 1-month plan tasks, projects, and interview progress?')) {
    return;
  }
  appState.topics = {};
  appState.plan = {};
  appState.projects = {};
  appState.interview = {};
  saveState(appState);
  renderAll();
});

// Boot
initTheme();
renderAll();
