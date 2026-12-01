// Student Names: Meiirzhan Kuantay, Aidar Aubenov, Miras Kadyrkhan
// Student IDs: 240116027, 240116033, 240116074
// Course: PED 379 — Web Programming
// Section: 03
// Assignment: Midterm 2 Project

(() => {
  'use strict';

  /* ========================================================================
     1. CURATED LOCAL SAMPLE DATA (Clearly distinct from Live REST API data)
     ======================================================================== */
  const CURATED_GUIDES = [
    {
      id: 'guide-cs-algorithms',
      title: 'Asymptotic Notation & Core Data Structures',
      coverLabel: 'Algorithms',
      tone: 'forest',
      category: 'Computer Science',
      format: 'Study Guide',
      level: 'Intermediate',
      duration: '35 min read',
      summary: 'Visual comparison of arrays, linked lists, hash tables, trees, and Big-O time complexity tradeoffs for technical coursework.',
      apiQuery: 'data structures algorithms'
    },
    {
      id: 'guide-math-linalg',
      title: 'Linear Algebra: Vector Spaces & Eigenvalues',
      coverLabel: 'Linear Algebra',
      tone: 'sage',
      category: 'Mathematics',
      format: 'Practice Set',
      level: 'Undergraduate',
      duration: '30 min read',
      summary: 'Step-by-step summary of matrix transformations, rank-nullity theorem, orthogonality, and diagonalization checks.',
      apiQuery: 'linear algebra'
    },
    {
      id: 'guide-hum-writing',
      title: 'Academic Research Synthesis & Citation Standards',
      coverLabel: 'Essay Writing',
      tone: 'terracotta',
      category: 'Humanities',
      format: 'Course Map',
      level: 'All Levels',
      duration: '25 min read',
      summary: 'Framework for evaluating peer-reviewed sources, structuring thesis arguments, and formatting APA/MLA citations cleanly.',
      apiQuery: 'academic writing research'
    },
    {
      id: 'guide-cs-web',
      title: 'Semantic HTML5, CSS Grid & Asynchronous JavaScript',
      coverLabel: 'Web Dev',
      tone: 'forest',
      category: 'Computer Science',
      format: 'Course Map',
      level: 'Foundational',
      duration: '25 min read',
      summary: 'Structured review of accessible DOM markup, responsive grid patterns, Promises, async/await, and REST API error states.',
      apiQuery: 'javascript web programming'
    },
    {
      id: 'guide-math-calc',
      title: 'Multivariable Calculus & Partial Derivatives',
      coverLabel: 'Calculus',
      tone: 'sage',
      category: 'Mathematics',
      format: 'Study Guide',
      level: 'Undergraduate',
      duration: '40 min read',
      summary: 'Intuition and worked rules for gradients, directional derivatives, optimization with Lagrange multipliers, and line integrals.',
      apiQuery: 'multivariable calculus'
    },
    {
      id: 'guide-sci-chem',
      title: 'Organic Chemistry Functional Groups & Mechanisms',
      coverLabel: 'Chemistry',
      tone: 'terracotta',
      category: 'Natural Sciences',
      format: 'Cheat Sheet',
      level: 'Intermediate',
      duration: '20 min read',
      summary: 'Quick-reference chart of nucleophilic substitution, elimination pathways, and stereochemistry naming rules.',
      apiQuery: 'organic chemistry'
    },
    {
      id: 'guide-sci-bio',
      title: 'Cellular Respiration & Molecular Genetics Overview',
      coverLabel: 'Biology Essentials',
      tone: 'forest',
      category: 'Natural Sciences',
      format: 'Study Guide',
      level: 'Foundational',
      duration: '30 min read',
      summary: 'Clear breakdown of glycolysis, ATP synthesis, DNA replication fidelity, and transcription regulation.',
      apiQuery: 'molecular biology'
    },
    {
      id: 'guide-hum-history',
      title: 'Primary Source Analysis in Modern World History',
      coverLabel: 'World History',
      tone: 'sage',
      category: 'Humanities',
      format: 'Study Guide',
      level: 'Foundational',
      duration: '25 min read',
      summary: 'Methodical checklist for contextualizing archival documents, identifying bias, and cross-referencing historical claims.',
      apiQuery: 'modern world history'
    },
    {
      id: 'guide-skills-spaced',
      title: 'Active Recall & Spaced Repetition Exam Blueprint',
      coverLabel: 'Exam Prep',
      tone: 'terracotta',
      category: 'Study Skills',
      format: 'Action Plan',
      level: 'All Levels',
      duration: '15 min read',
      summary: 'Evidence-based 14-day exam preparation calendar combining retrieval practice, interleaved problem sets, and review cycles.',
      apiQuery: 'learning study strategies'
    }
  ];

  const OPEN_LIBRARY_ENDPOINT = 'https://openlibrary.org/search.json';
  const SIMULATED_ERROR_ENDPOINT = 'https://api-demo-failure.invalid/search.json';
  const STORAGE_KEY = 'studyhub_queue_v1';
  const REQUEST_TIMEOUT_MS = 12000;
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ========================================================================
     2. DOM ELEMENT SELECTION
     ======================================================================== */
  const dom = {
    // Navigation & Header
    menuToggle: document.getElementById('menu-toggle'),
    primaryNav: document.getElementById('primary-navigation'),
    navLinks: Array.from(document.querySelectorAll('.nav-link')),
    navQueueCount: document.getElementById('nav-queue-count'),
    mobileBottomLinks: Array.from(document.querySelectorAll('.mobile-bottom-link')),
    mobileQueueCount: document.getElementById('mobile-queue-count'),

    // Hero Metrics & CTAs
    heroPrimaryCta: document.getElementById('hero-primary-cta'),
    metricGuidesCount: document.getElementById('metric-guides-count'),
    metricApiStatus: document.getElementById('metric-api-status'),
    metricQueueCount: document.getElementById('metric-queue-count'),

    // Curated Guides
    resourceSearchInput: document.getElementById('resource-search-input'),
    resourceClearBtn: document.getElementById('resource-clear-btn'),
    categoryFilterButtons: Array.from(document.querySelectorAll('[data-category]')),
    resourceResultsCount: document.getElementById('resource-results-count'),
    resourcesGrid: document.getElementById('resources-grid'),
    resourcesEmptyState: document.getElementById('resources-empty-state'),
    resourcesEmptyResetBtn: document.getElementById('resources-empty-reset'),
    resourcesViewAllBtn: document.getElementById('resources-view-all-btn'),

    // Live REST API Explorer
    apiViewAllBtn: document.getElementById('api-view-all-btn'),
    apiSearchForm: document.getElementById('api-search-form'),
    apiQueryInput: document.getElementById('api-query-input'),
    apiQueryError: document.getElementById('api-query-error'),
    apiSubjectSelect: document.getElementById('api-subject-select'),
    apiLimitSelect: document.getElementById('api-limit-select'),
    apiSubmitBtn: document.getElementById('api-submit-btn'),
    apiQuickTopicButtons: Array.from(document.querySelectorAll('[data-api-topic]')),
    apiSimulateErrorBtn: document.getElementById('api-simulate-error-btn'),
    apiStateBadge: document.getElementById('api-state-badge'),
    apiEndpointDisplay: document.getElementById('api-endpoint-display'),
    apiTotalFound: document.getElementById('api-total-found'),
    apiLoadingState: document.getElementById('api-loading-state'),
    apiErrorState: document.getElementById('api-error-state'),
    apiErrorMessage: document.getElementById('api-error-message'),
    apiRetryBtn: document.getElementById('api-retry-btn'),
    apiEmptyState: document.getElementById('api-empty-state'),
    apiEmptyMessage: document.getElementById('api-empty-message'),
    apiEmptyResetBtn: document.getElementById('api-empty-reset-btn'),
    apiResultsGrid: document.getElementById('api-results-grid'),

    // Personal Study Queue
    queueList: document.getElementById('queue-list'),
    queueEmptyState: document.getElementById('queue-empty-state'),
    queueProgressText: document.getElementById('queue-progress-text'),
    queueProgressBar: document.getElementById('queue-progress-bar'),
    queueFilterButtons: Array.from(document.querySelectorAll('[data-queue-filter]')),
    queueClearBtn: document.getElementById('queue-clear-btn'),
    queueStatusAnnouncement: document.getElementById('queue-status-announcement'),

    // Contact / Resource Suggestion Form
    contactForm: document.getElementById('resource-suggestion-form'),
    contactName: document.getElementById('contact-name'),
    contactEmail: document.getElementById('contact-email'),
    contactCategory: document.getElementById('contact-category'),
    contactType: document.getElementById('contact-type'),
    contactMessage: document.getElementById('contact-message'),
    contactMessageCounter: document.getElementById('contact-message-counter'),
    contactConsent: document.getElementById('contact-consent'),
    contactResetBtn: document.getElementById('contact-reset-btn'),
    formSuccessCard: document.getElementById('form-success-card'),
    submissionSummaryList: document.getElementById('submission-summary-list')
  };

  /* ========================================================================
     3. APPLICATION STATE
     ======================================================================== */
  const state = {
    guideSearchTerm: '',
    guideCategory: 'all',
    queueFilter: 'all',
    studyQueue: loadStudyQueue(),
    apiWorks: [],
    apiQuery: 'data structures',
    apiSubject: 'all',
    apiLimit: '6',
    isApiLoading: false,
    simulateApiError: false,
    activeAbortController: null,
    formTouched: new Set()
  };

  /* ========================================================================
     4. STORAGE & UTILITY HELPERS
     ======================================================================== */
  function loadStudyQueue() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function saveStudyQueue() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.studyQueue));
    } catch (error) {
      // Ignore storage quota or private browsing errors gracefully.
    }
  }

  function isInQueue(itemId) {
    return state.studyQueue.some((entry) => entry.id === itemId);
  }

  function announceQueueChange(message) {
    dom.queueStatusAnnouncement.textContent = message;
  }

  function toggleHidden(element, shouldHide) {
    if (!element) return;
    element.classList.toggle('is-hidden', shouldHide);
  }

  /* ========================================================================
     5. NAVIGATION & SCROLL SPY
     ======================================================================== */
  function setMobileMenuOpen(isOpen) {
    dom.menuToggle.setAttribute('aria-expanded', String(isOpen));
    dom.primaryNav.classList.toggle('is-open', isOpen);
  }

  function setActiveNavLink(targetHash) {
    dom.navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === targetHash;
      link.classList.toggle('is-active', isMatch);
    });
    dom.mobileBottomLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === targetHash;
      link.classList.toggle('is-active', isMatch);
    });
  }

  function setupNavigation() {
    dom.menuToggle.addEventListener('click', () => {
      const currentlyOpen = dom.menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!currentlyOpen);
    });

    dom.navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const href = link.getAttribute('href');
        if (href) setActiveNavLink(href);
        setMobileMenuOpen(false);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && dom.primaryNav.classList.contains('is-open')) {
        setMobileMenuOpen(false);
        dom.menuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        dom.primaryNav.classList.contains('is-open') &&
        !dom.primaryNav.contains(event.target) &&
        !dom.menuToggle.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    });

    if ('IntersectionObserver' in window) {
      const sections = Array.from(document.querySelectorAll('main section[id]')).filter(
        (section) => section.id !== 'discovery'
      );
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNavLink(`#${entry.target.id}`);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((section) => observer.observe(section));
    }

    if (dom.heroPrimaryCta) {
      dom.heroPrimaryCta.addEventListener('click', () => {
        setActiveNavLink('#resources');
      });
    }
  }

  /* ========================================================================
     6. CURATED RESOURCES SEARCH, FILTERING & RENDERING
     ======================================================================== */
  function getFilteredGuides() {
    const query = state.guideSearchTerm.trim().toLowerCase();

    return CURATED_GUIDES.filter((guide) => {
      const matchesCategory =
        state.guideCategory === 'all' || guide.category === state.guideCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const searchableText = [
        guide.title,
        guide.category,
        guide.format,
        guide.level,
        guide.summary
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  }

  function createGuideCardElement(guide) {
    const card = document.createElement('article');
    card.className = 'resource-card';

    const mainRow = document.createElement('div');
    mainRow.className = 'guide-card-main';

    const coverTile = document.createElement('div');
    coverTile.className = `guide-cover-tile tone-${guide.tone || 'forest'}`;
    coverTile.setAttribute('aria-hidden', 'true');
    const coverLabel = document.createElement('span');
    coverLabel.textContent = guide.coverLabel || guide.category;
    coverTile.appendChild(coverLabel);

    const body = document.createElement('div');
    body.className = 'guide-card-body';

    const metaRow = document.createElement('div');
    metaRow.className = 'card-meta-row';

    const formatBadge = document.createElement('span');
    formatBadge.className = 'format-badge';
    formatBadge.textContent = guide.format;

    const categoryBadge = document.createElement('span');
    categoryBadge.className = 'category-badge';
    categoryBadge.textContent = guide.category;

    metaRow.append(formatBadge, categoryBadge);

    const title = document.createElement('h3');
    title.textContent = guide.title;

    const summary = document.createElement('p');
    summary.textContent = guide.summary;

    const details = document.createElement('div');
    details.className = 'resource-details';

    const durationSpan = document.createElement('span');
    durationSpan.className = 'duration-tag';
    durationSpan.textContent = guide.duration;

    const levelSpan = document.createElement('span');
    levelSpan.textContent = guide.level;

    details.append(durationSpan, levelSpan);
    body.append(metaRow, title, summary, details);
    mainRow.append(coverTile, body);

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const saved = isInQueue(guide.id);
    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = saved ? 'btn btn-saved btn-sm' : 'btn btn-primary btn-sm';
    saveBtn.textContent = saved ? 'In Study Queue ✓' : 'Add to Study Queue';
    saveBtn.setAttribute('aria-pressed', String(saved));
    saveBtn.addEventListener('click', () => {
      toggleQueueItem({
        id: guide.id,
        title: guide.title,
        source: 'Curated Guide',
        category: guide.category,
        meta: `${guide.format} • ${guide.duration}`,
        url: '#resources'
      });
    });

    const apiJumpBtn = document.createElement('button');
    apiJumpBtn.type = 'button';
    apiJumpBtn.className = 'btn btn-secondary btn-sm';
    apiJumpBtn.textContent = 'Find Related Books';
    apiJumpBtn.addEventListener('click', () => {
      launchRelatedBookSearch(guide.apiQuery);
    });

    actions.append(saveBtn, apiJumpBtn);
    card.append(mainRow, actions);
    return card;
  }

  function renderCuratedGuides() {
    const filtered = getFilteredGuides();
    dom.resourcesGrid.textContent = '';

    dom.resourceResultsCount.textContent = `Showing ${filtered.length} of ${CURATED_GUIDES.length} curated guides`;
    dom.metricGuidesCount.textContent = `${CURATED_GUIDES.length} Guides`;

    if (filtered.length === 0) {
      toggleHidden(dom.resourcesGrid, true);
      toggleHidden(dom.resourcesEmptyState, false);
      return;
    }

    toggleHidden(dom.resourcesGrid, false);
    toggleHidden(dom.resourcesEmptyState, true);

    const fragment = document.createDocumentFragment();
    filtered.forEach((guide) => {
      fragment.appendChild(createGuideCardElement(guide));
    });
    dom.resourcesGrid.appendChild(fragment);
  }

  function resetGuideFilters() {
    state.guideSearchTerm = '';
    state.guideCategory = 'all';
    dom.resourceSearchInput.value = '';

    dom.categoryFilterButtons.forEach((button) => {
      const isAll = button.dataset.category === 'all';
      button.classList.toggle('is-active', isAll);
      button.setAttribute('aria-pressed', String(isAll));
    });

    renderCuratedGuides();
  }

  function launchRelatedBookSearch(topicQuery) {
    state.simulateApiError = false;
    state.apiQuery = topicQuery;
    state.apiSubject = 'all';
    dom.apiQueryInput.value = topicQuery;
    dom.apiSubjectSelect.value = 'all';
    clearApiQueryError();

    const apiSection = document.getElementById('api-explorer');
    if (apiSection) {
      apiSection.scrollIntoView({ behavior: 'smooth' });
    }
    fetchData();
  }

  /* ========================================================================
     7. REST API INTEGRATION (OPEN LIBRARY SEARCH API)
     ======================================================================== */
  function buildApiRequestUrl(query, subject, limit, simulateError) {
    if (simulateError) {
      return `${SIMULATED_ERROR_ENDPOINT}?q=${encodeURIComponent(query)}`;
    }

    const params = new URLSearchParams({
      q: query,
      fields: 'key,title,author_name,first_publish_year,edition_count,cover_i,subject',
      limit: String(limit)
    });

    if (subject && subject !== 'all') {
      params.set('subject', subject);
    }

    return `${OPEN_LIBRARY_ENDPOINT}?${params.toString()}`;
  }

  function setApiUiState(mode, options = {}) {
    const badgeClasses = {
      idle: 'status-badge status-idle',
      loading: 'status-badge status-loading',
      success: 'status-badge status-success',
      empty: 'status-badge status-empty',
      error: 'status-badge status-error'
    };

    const badgeLabels = {
      idle: 'Ready',
      loading: 'Loading…',
      success: '200 OK',
      empty: '0 Matches',
      error: 'Request Failed'
    };

    dom.apiStateBadge.className = badgeClasses[mode] || badgeClasses.idle;
    dom.apiStateBadge.textContent = options.badgeText || badgeLabels[mode] || 'Ready';

    if (options.endpoint) {
      dom.apiEndpointDisplay.textContent = options.endpoint;
    }
    if (typeof options.totalFound !== 'undefined') {
      dom.apiTotalFound.textContent = String(options.totalFound);
    }

    toggleHidden(dom.apiLoadingState, mode !== 'loading');
    toggleHidden(dom.apiErrorState, mode !== 'error');
    toggleHidden(dom.apiEmptyState, mode !== 'empty');
    toggleHidden(dom.apiResultsGrid, mode !== 'success');

    dom.apiSubmitBtn.disabled = mode === 'loading';
    dom.apiSubmitBtn.textContent = mode === 'loading' ? 'Searching…' : 'Search Catalog';

    if (mode === 'loading') {
      dom.metricApiStatus.textContent = 'Fetching Live JSON…';
    } else if (mode === 'success') {
      dom.metricApiStatus.textContent = 'Live JSON Connected';
    } else if (mode === 'empty') {
      dom.metricApiStatus.textContent = '0 Results Found';
    } else if (mode === 'error') {
      dom.metricApiStatus.textContent = 'Connection Error';
    }
  }

  function createBookCardElement(book, index) {
    const card = document.createElement('article');
    card.className = 'book-card';

    const header = document.createElement('div');
    header.className = 'book-header';

    const coverImg = document.createElement('img');
    coverImg.className = 'book-cover';
    coverImg.width = 72;
    coverImg.height = 100;
    coverImg.loading = 'lazy';
    coverImg.alt = `Cover for ${book.title || 'Untitled academic work'}`;

    if (book.cover_i) {
      coverImg.addEventListener('error', () => {
        if (!coverImg.src.endsWith('book-placeholder.svg')) {
          coverImg.src = 'assets/images/book-placeholder.svg';
        }
      });
      coverImg.addEventListener('load', () => {
        if (coverImg.naturalWidth <= 2 && !coverImg.src.endsWith('book-placeholder.svg')) {
          coverImg.src = 'assets/images/book-placeholder.svg';
        }
      });
      coverImg.src = `https://covers.openlibrary.org/b/id/${encodeURIComponent(String(book.cover_i))}-M.jpg?default=false`;
    } else {
      coverImg.src = 'assets/images/book-placeholder.svg';
    }

    const meta = document.createElement('div');
    meta.className = 'book-meta';

    const titleEl = document.createElement('h3');
    titleEl.className = 'book-title';
    titleEl.textContent = book.title || 'Untitled Work';

    const authorEl = document.createElement('p');
    authorEl.className = 'book-author';
    const authors = Array.isArray(book.author_name) && book.author_name.length > 0
      ? book.author_name.slice(0, 2).join(', ')
      : 'Author unlisted';
    authorEl.textContent = `By ${authors}`;

    const statsRow = document.createElement('div');
    statsRow.className = 'book-stats';

    const yearTag = document.createElement('span');
    yearTag.className = 'book-stat-tag';
    yearTag.textContent = book.first_publish_year
      ? `First pub: ${book.first_publish_year}`
      : 'Year unavailable';

    const editionsTag = document.createElement('span');
    editionsTag.className = 'book-stat-tag';
    editionsTag.textContent = `${book.edition_count || 1} edition${book.edition_count === 1 ? '' : 's'}`;

    statsRow.append(yearTag, editionsTag);
    meta.append(titleEl, authorEl, statsRow);
    header.append(coverImg, meta);

    const subjectsEl = document.createElement('p');
    subjectsEl.className = 'book-subjects';
    const subjectPreview = Array.isArray(book.subject) && book.subject.length > 0
      ? `Topics: ${book.subject.slice(0, 4).join(' • ')}`
      : 'Topics: General academic reference';
    subjectsEl.textContent = subjectPreview;

    const workId = book.key || `work-${index}`;
    const openLibraryUrl = book.key
      ? `https://openlibrary.org${book.key}`
      : 'https://openlibrary.org/';

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const queueId = `ol-${workId}`;
    const saved = isInQueue(queueId);

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = saved ? 'btn btn-saved btn-sm' : 'btn btn-primary btn-sm';
    saveBtn.textContent = saved ? 'In Study Queue ✓' : 'Save to Queue';
    saveBtn.setAttribute('aria-pressed', String(saved));
    saveBtn.addEventListener('click', () => {
      toggleQueueItem({
        id: queueId,
        title: book.title || 'Untitled Work',
        source: 'Open Library API',
        category: state.apiSubject === 'all' ? 'Academic Book' : state.apiSubject,
        meta: `${authors}${book.first_publish_year ? ` • ${book.first_publish_year}` : ''}`,
        url: openLibraryUrl
      });
    });

    const externalLink = document.createElement('a');
    externalLink.className = 'btn btn-secondary btn-sm';
    externalLink.href = openLibraryUrl;
    externalLink.target = '_blank';
    externalLink.rel = 'noopener noreferrer';
    externalLink.textContent = 'View Record ↗';

    actions.append(saveBtn, externalLink);
    card.append(header, subjectsEl, actions);
    return card;
  }

  function renderApiResults(works) {
    dom.apiResultsGrid.textContent = '';
    const fragment = document.createDocumentFragment();
    works.forEach((book, index) => {
      fragment.appendChild(createBookCardElement(book, index));
    });
    dom.apiResultsGrid.appendChild(fragment);
  }

  async function fetchData() {
    const query = state.apiQuery.trim();
    if (!query) {
      showApiQueryError('Please enter a subject, title, or author keyword to search.');
      return;
    }

    if (state.activeAbortController) {
      state.activeAbortController.abort();
    }

    const controller = new AbortController();
    state.activeAbortController = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    const requestUrl = buildApiRequestUrl(
      query,
      state.apiSubject,
      state.apiLimit,
      state.simulateApiError
    );

    state.isApiLoading = true;
    setApiUiState('loading', {
      endpoint: requestUrl,
      totalFound: '…'
    });

    try {
      const response = await fetch(requestUrl, {
        method: 'GET',
        headers: {
          Accept: 'application/json'
        },
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error(`Open Library responded with HTTP ${response.status} (${response.statusText || 'Request failed'}).`);
      }

      const data = await response.json();

      if (!data || !Array.isArray(data.docs)) {
        throw new Error('Received an unexpected JSON structure from the Open Library API.');
      }

      const totalFound = typeof data.numFound === 'number' ? data.numFound : data.docs.length;
      state.apiWorks = data.docs;

      if (data.docs.length === 0) {
        state.apiWorks = [];
        dom.apiEmptyMessage.textContent = `Open Library returned 0 works for "${query}". Try a broader term or reset to a suggested textbook search.`;
        setApiUiState('empty', {
          endpoint: requestUrl,
          totalFound: '0'
        });
        return;
      }

      renderApiResults(data.docs);
      setApiUiState('success', {
        endpoint: requestUrl,
        totalFound: `${totalFound.toLocaleString()} (showing ${data.docs.length})`
      });
    } catch (error) {
      if (error && error.name === 'AbortError' && state.activeAbortController !== controller) {
        return;
      }

      const isTimeout = error && error.name === 'AbortError';
      const detail = isTimeout
        ? 'The API request timed out after 12 seconds. Check your internet connection and retry.'
        : state.simulateApiError
          ? 'Simulated network failure triggered for error-state demonstration. Click "Retry Request" to reconnect to Open Library.'
          : (error && error.message) || 'Network failure occurred while requesting Open Library data.';

      dom.apiErrorMessage.textContent = detail;
      setApiUiState('error', {
        endpoint: requestUrl,
        totalFound: 'Error'
      });
    } finally {
      window.clearTimeout(timeoutId);
      if (state.activeAbortController === controller) {
        state.activeAbortController = null;
        state.isApiLoading = false;
      }
    }
  }

  function showApiQueryError(message) {
    dom.apiQueryInput.classList.add('is-invalid');
    dom.apiQueryInput.setAttribute('aria-invalid', 'true');
    dom.apiQueryError.textContent = message;
  }

  function clearApiQueryError() {
    dom.apiQueryInput.classList.remove('is-invalid');
    dom.apiQueryInput.setAttribute('aria-invalid', 'false');
    dom.apiQueryError.textContent = '';
  }

  /* ========================================================================
     8. PERSONAL STUDY QUEUE
     ======================================================================== */
  function toggleQueueItem(item) {
    const existingIndex = state.studyQueue.findIndex((entry) => entry.id === item.id);

    if (existingIndex >= 0) {
      const removed = state.studyQueue[existingIndex];
      state.studyQueue.splice(existingIndex, 1);
      announceQueueChange(`Removed "${removed.title}" from your study queue.`);
    } else {
      state.studyQueue.unshift({
        ...item,
        completed: false,
        addedAt: new Date().toISOString()
      });
      announceQueueChange(`Added "${item.title}" to your study queue.`);
    }

    saveStudyQueue();
    syncQueueDependents();
  }

  function toggleQueueCompleted(itemId) {
    const target = state.studyQueue.find((entry) => entry.id === itemId);
    if (!target) return;

    target.completed = !target.completed;
    saveStudyQueue();
    announceQueueChange(
      target.completed
        ? `Marked "${target.title}" as completed.`
        : `Marked "${target.title}" as in progress.`
    );
    syncQueueDependents();
  }

  function removeQueueItem(itemId) {
    const target = state.studyQueue.find((entry) => entry.id === itemId);
    state.studyQueue = state.studyQueue.filter((entry) => entry.id !== itemId);
    saveStudyQueue();
    if (target) {
      announceQueueChange(`Removed "${target.title}" from your study queue.`);
    }
    syncQueueDependents();
  }

  function clearStudyQueue() {
    if (state.studyQueue.length === 0) return;
    state.studyQueue = [];
    saveStudyQueue();
    announceQueueChange('Cleared all items from your study queue.');
    syncQueueDependents();
  }

  function getFilteredQueue() {
    if (state.queueFilter === 'pending') {
      return state.studyQueue.filter((item) => !item.completed);
    }
    if (state.queueFilter === 'completed') {
      return state.studyQueue.filter((item) => item.completed);
    }
    return state.studyQueue;
  }

  function renderStudyQueue() {
    const total = state.studyQueue.length;
    const completedCount = state.studyQueue.filter((item) => item.completed).length;
    const percent = total > 0 ? Math.round((completedCount / total) * 100) : 0;

    dom.navQueueCount.textContent = String(total);
    if (dom.mobileQueueCount) {
      dom.mobileQueueCount.textContent = String(total);
    }
    dom.metricQueueCount.textContent = `${total} Saved`;
    dom.queueProgressText.textContent = `${completedCount} of ${total} completed`;
    dom.queueProgressBar.style.width = `${percent}%`;
    dom.queueClearBtn.disabled = total === 0;

    const visibleItems = getFilteredQueue();
    dom.queueList.textContent = '';

    if (visibleItems.length === 0) {
      toggleHidden(dom.queueList, true);
      toggleHidden(dom.queueEmptyState, false);

      const emptyHeading = dom.queueEmptyState.querySelector('h3');
      const emptyParagraph = dom.queueEmptyState.querySelector('p');
      if (total === 0) {
        emptyHeading.textContent = 'Your study queue is currently empty';
        emptyParagraph.textContent = 'Save any curated study guide or live Open Library book above to start building your study plan.';
      } else {
        emptyHeading.textContent = `No ${state.queueFilter} items in your queue`;
        emptyParagraph.textContent = 'Switch the filter tab above to see your remaining saved study items.';
      }
      return;
    }

    toggleHidden(dom.queueList, false);
    toggleHidden(dom.queueEmptyState, true);

    const fragment = document.createDocumentFragment();
    visibleItems.forEach((item) => {
      const li = document.createElement('li');
      li.className = item.completed ? 'queue-item is-completed' : 'queue-item';

      const mainDiv = document.createElement('div');
      mainDiv.className = 'queue-item-main';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'queue-checkbox';
      checkbox.checked = Boolean(item.completed);
      checkbox.id = `queue-check-${item.id.replace(/[^a-zA-Z0-9_-]/g, '')}`;
      checkbox.setAttribute('aria-label', `Mark "${item.title}" as completed`);
      checkbox.addEventListener('change', () => {
        toggleQueueCompleted(item.id);
      });

      const textWrap = document.createElement('div');
      const titleLabel = document.createElement('label');
      titleLabel.className = 'queue-item-title';
      titleLabel.setAttribute('for', checkbox.id);
      titleLabel.textContent = item.title;

      const metaDiv = document.createElement('div');
      metaDiv.className = 'queue-item-meta';

      const sourceSpan = document.createElement('span');
      sourceSpan.textContent = item.source;

      const categorySpan = document.createElement('span');
      categorySpan.textContent = `• ${item.category}`;

      const detailSpan = document.createElement('span');
      detailSpan.textContent = `• ${item.meta}`;

      metaDiv.append(sourceSpan, categorySpan, detailSpan);
      textWrap.append(titleLabel, metaDiv);
      mainDiv.append(checkbox, textWrap);

      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'queue-item-actions';

      if (item.url && item.url.startsWith('https://')) {
        const openLink = document.createElement('a');
        openLink.className = 'btn btn-ghost btn-sm';
        openLink.href = item.url;
        openLink.target = '_blank';
        openLink.rel = 'noopener noreferrer';
        openLink.textContent = 'Open ↗';
        actionsDiv.appendChild(openLink);
      }

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'btn btn-outline-danger btn-sm';
      removeBtn.textContent = 'Remove';
      removeBtn.setAttribute('aria-label', `Remove "${item.title}" from study queue`);
      removeBtn.addEventListener('click', () => {
        removeQueueItem(item.id);
      });

      actionsDiv.appendChild(removeBtn);
      li.append(mainDiv, actionsDiv);
      fragment.appendChild(li);
    });

    dom.queueList.appendChild(fragment);
  }

  function syncQueueDependents() {
    renderStudyQueue();
    renderCuratedGuides();
    if (state.apiWorks.length > 0 && !dom.apiResultsGrid.classList.contains('is-hidden')) {
      renderApiResults(state.apiWorks);
    }
  }

  /* ========================================================================
     9. CLIENT-SIDE FORM VALIDATION
     ======================================================================== */
  const formRules = [
    {
      field: dom.contactName,
      errorEl: document.getElementById('contact-name-error'),
      validate(value) {
        const trimmed = value.trim();
        if (!trimmed) return 'Please enter your full name.';
        if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
        if (trimmed.length > 80) return 'Full name must not exceed 80 characters.';
        return '';
      }
    },
    {
      field: dom.contactEmail,
      errorEl: document.getElementById('contact-email-error'),
      validate(value) {
        const trimmed = value.trim();
        if (!trimmed) return 'Please provide an email address.';
        if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address (for example, name@university.edu).';
        return '';
      }
    },
    {
      field: dom.contactCategory,
      errorEl: document.getElementById('contact-category-error'),
      validate(value) {
        if (!value) return 'Please select a subject category.';
        return '';
      }
    },
    {
      field: dom.contactType,
      errorEl: document.getElementById('contact-type-error'),
      validate(value) {
        if (!value) return 'Please choose a submission type.';
        return '';
      }
    },
    {
      field: dom.contactMessage,
      errorEl: document.getElementById('contact-message-error'),
      validate(value) {
        const trimmed = value.trim();
        if (!trimmed) return 'Please describe the resource or question.';
        if (trimmed.length < 15) {
          return `Please write at least 15 characters (${trimmed.length}/15 entered).`;
        }
        if (trimmed.length > 600) return 'Message cannot exceed 600 characters.';
        return '';
      }
    },
    {
      field: dom.contactConsent,
      errorEl: document.getElementById('contact-consent-error'),
      isCheckbox: true,
      validate() {
        if (!dom.contactConsent.checked) {
          return 'Please confirm you understand this submission is validated locally in your browser.';
        }
        return '';
      }
    }
  ];

  function applyFieldValidationResult(rule, errorMessage) {
    const { field, errorEl, isCheckbox } = rule;
    const hasError = Boolean(errorMessage);

    errorEl.textContent = errorMessage;
    field.setAttribute('aria-invalid', String(hasError));

    if (!isCheckbox) {
      field.classList.toggle('is-invalid', hasError);
      field.classList.toggle('is-valid', !hasError && Boolean(field.value.trim()));
    }

    return !hasError;
  }

  function validateSingleRule(rule) {
    const errorMessage = rule.validate(rule.field.value);
    return applyFieldValidationResult(rule, errorMessage);
  }

  function updateMessageCounter() {
    const length = dom.contactMessage.value.length;
    dom.contactMessageCounter.textContent = `${length} / 600`;
  }

  function renderSubmissionSummary(values) {
    dom.submissionSummaryList.textContent = '';

    const summaryItems = [
      { label: 'Name', value: values.fullName, full: false },
      { label: 'Email', value: values.email, full: false },
      { label: 'Category', value: values.category, full: false },
      { label: 'Submission Type', value: values.submissionType, full: false },
      { label: 'Details', value: values.message, full: true },
      { label: 'Validated At', value: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }), full: true }
    ];

    summaryItems.forEach((item) => {
      const wrapper = document.createElement('div');
      if (item.full) wrapper.className = 'summary-full';

      const dt = document.createElement('dt');
      dt.textContent = item.label;

      const dd = document.createElement('dd');
      dd.textContent = item.value;

      wrapper.append(dt, dd);
      dom.submissionSummaryList.appendChild(wrapper);
    });
  }

  function resetContactFormState(hideSuccessBanner = true) {
    dom.contactForm.reset();
    state.formTouched.clear();
    updateMessageCounter();

    formRules.forEach((rule) => {
      rule.errorEl.textContent = '';
      rule.field.setAttribute('aria-invalid', 'false');
      rule.field.classList.remove('is-invalid', 'is-valid');
    });

    if (hideSuccessBanner) {
      toggleHidden(dom.formSuccessCard, true);
    }
  }

  function setupContactForm() {
    formRules.forEach((rule) => {
      const eventName = rule.isCheckbox || rule.field.tagName === 'SELECT' ? 'change' : 'input';

      rule.field.addEventListener('blur', () => {
        state.formTouched.add(rule.field.id);
        validateSingleRule(rule);
      });

      rule.field.addEventListener(eventName, () => {
        if (rule.field === dom.contactMessage) {
          updateMessageCounter();
        }
        if (state.formTouched.has(rule.field.id) || rule.field.getAttribute('aria-invalid') === 'true') {
          validateSingleRule(rule);
        }
      });
    });

    dom.contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalidField = null;
      let isFormValid = true;

      formRules.forEach((rule) => {
        state.formTouched.add(rule.field.id);
        const fieldValid = validateSingleRule(rule);
        if (!fieldValid) {
          isFormValid = false;
          if (!firstInvalidField) {
            firstInvalidField = rule.field;
          }
        }
      });

      if (!isFormValid) {
        toggleHidden(dom.formSuccessCard, true);
        if (firstInvalidField) {
          firstInvalidField.focus();
        }
        return;
      }

      const validatedValues = {
        fullName: dom.contactName.value.trim(),
        email: dom.contactEmail.value.trim(),
        category: dom.contactCategory.value,
        submissionType: dom.contactType.value,
        message: dom.contactMessage.value.trim()
      };

      renderSubmissionSummary(validatedValues);
      resetContactFormState(false);
      toggleHidden(dom.formSuccessCard, false);
      dom.formSuccessCard.focus();
    });

    dom.contactResetBtn.addEventListener('click', () => {
      resetContactFormState(true);
    });
  }

  /* ========================================================================
     10. EVENT LISTENERS & INITIALIZATION
     ======================================================================== */
  function setupResourceEvents() {
    dom.resourceSearchInput.addEventListener('input', (event) => {
      state.guideSearchTerm = event.target.value;
      renderCuratedGuides();
    });

    dom.categoryFilterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selectedCategory = button.dataset.category || 'all';
        state.guideCategory = selectedCategory;

        dom.categoryFilterButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });

        renderCuratedGuides();
      });
    });

    dom.resourceClearBtn.addEventListener('click', resetGuideFilters);
    dom.resourcesEmptyResetBtn.addEventListener('click', resetGuideFilters);
    if (dom.resourcesViewAllBtn) {
      dom.resourcesViewAllBtn.addEventListener('click', () => {
        resetGuideFilters();
        dom.resourcesGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  }

  function setupApiEvents() {
    dom.apiSearchForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const query = dom.apiQueryInput.value.trim();
      if (!query) {
        showApiQueryError('Please enter a topic, textbook title, or author before searching.');
        dom.apiQueryInput.focus();
        return;
      }

      clearApiQueryError();
      state.simulateApiError = false;
      state.apiQuery = query;
      state.apiSubject = dom.apiSubjectSelect.value;
      state.apiLimit = dom.apiLimitSelect.value;
      fetchData();
    });

    dom.apiQueryInput.addEventListener('input', () => {
      if (dom.apiQueryInput.value.trim()) {
        clearApiQueryError();
      }
    });

    dom.apiSubjectSelect.addEventListener('change', () => {
      state.simulateApiError = false;
      state.apiSubject = dom.apiSubjectSelect.value;
      if (dom.apiQueryInput.value.trim()) {
        state.apiQuery = dom.apiQueryInput.value.trim();
        fetchData();
      }
    });

    dom.apiLimitSelect.addEventListener('change', () => {
      state.simulateApiError = false;
      state.apiLimit = dom.apiLimitSelect.value;
      if (dom.apiQueryInput.value.trim()) {
        state.apiQuery = dom.apiQueryInput.value.trim();
        fetchData();
      }
    });

    dom.apiQuickTopicButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const topic = button.dataset.apiTopic || 'data structures';
        state.simulateApiError = false;
        state.apiQuery = topic;
        state.apiSubject = 'all';
        dom.apiQueryInput.value = topic;
        dom.apiSubjectSelect.value = 'all';
        clearApiQueryError();
        fetchData();
      });
    });

    dom.apiSimulateErrorBtn.addEventListener('click', () => {
      state.simulateApiError = true;
      fetchData();
    });

    dom.apiRetryBtn.addEventListener('click', () => {
      state.simulateApiError = false;
      fetchData();
    });

    dom.apiEmptyResetBtn.addEventListener('click', () => {
      state.simulateApiError = false;
      state.apiQuery = 'computer science';
      state.apiSubject = 'all';
      dom.apiQueryInput.value = 'computer science';
      dom.apiSubjectSelect.value = 'all';
      clearApiQueryError();
      fetchData();
    });

    if (dom.apiViewAllBtn) {
      dom.apiViewAllBtn.addEventListener('click', () => {
        state.simulateApiError = false;
        state.apiLimit = '12';
        dom.apiLimitSelect.value = '12';
        if (!dom.apiQueryInput.value.trim()) {
          state.apiQuery = 'data structures';
          dom.apiQueryInput.value = 'data structures';
        } else {
          state.apiQuery = dom.apiQueryInput.value.trim();
        }
        clearApiQueryError();
        fetchData();
      });
    }
  }

  function setupQueueEvents() {
    dom.queueFilterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        state.queueFilter = button.dataset.queueFilter || 'all';
        dom.queueFilterButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        renderStudyQueue();
      });
    });

    dom.queueClearBtn.addEventListener('click', clearStudyQueue);
  }

  function init() {
    setupNavigation();
    setupResourceEvents();
    setupApiEvents();
    setupQueueEvents();
    setupContactForm();

    renderCuratedGuides();
    renderStudyQueue();
    updateMessageCounter();

    // Load an initial live academic catalog query so visitors immediately see real API data.
    fetchData();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
