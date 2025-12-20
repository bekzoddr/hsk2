// Add this debug code at the beginning of init() function
function init() {
  console.log("App initializing...");
  console.log(
    "Saved state from localStorage:",
    localStorage.getItem("hsk2TrainerState")
  );

  // Rest of your init code...
}
// HSK 2 Vocabulary Data (same as provided)
const hsk2Vocabulary = [
  // A
  // B
  {
    hanzi: "吧",
    pinyin: "ba",
    meaning: "particle for suggestion/request",
    category: "particle",
  },
  { hanzi: "白", pinyin: "bái", meaning: "white", category: "color" },
  { hanzi: "百", pinyin: "bǎi", meaning: "hundred", category: "number" },
  { hanzi: "帮助", pinyin: "bāngzhù", meaning: "to help", category: "verb" },
  { hanzi: "报纸", pinyin: "bàozhǐ", meaning: "newspaper", category: "object" },
  { hanzi: "比", pinyin: "bǐ", meaning: "than", category: "preposition" },
  { hanzi: "别", pinyin: "bié", meaning: "don't", category: "adverb" },
  { hanzi: "宾馆", pinyin: "bīnguǎn", meaning: "hotel", category: "place" },
  // C
  { hanzi: "长", pinyin: "cháng", meaning: "long", category: "adjective" },
  { hanzi: "唱歌", pinyin: "chànggē", meaning: "to sing", category: "verb" },
  { hanzi: "出", pinyin: "chū", meaning: "to go out", category: "verb" },
  { hanzi: "穿", pinyin: "chuān", meaning: "to wear", category: "verb" },
  {
    hanzi: "次",
    pinyin: "cì",
    meaning: "time (frequency)",
    category: "measure word",
  },
  { hanzi: "从", pinyin: "cóng", meaning: "from", category: "preposition" },
  { hanzi: "错", pinyin: "cuò", meaning: "wrong", category: "adjective" },
  // D
  {
    hanzi: "打篮球",
    pinyin: "dǎ lánqiú",
    meaning: "to play basketball",
    category: "verb",
  },
  { hanzi: "大家", pinyin: "dàjiā", meaning: "everyone", category: "pronoun" },
  { hanzi: "但是", pinyin: "dànshì", meaning: "but", category: "conjunction" },
  { hanzi: "到", pinyin: "dào", meaning: "to arrive", category: "verb" },
  {
    hanzi: "得",
    pinyin: "de",
    meaning: "structural particle",
    category: "particle",
  },
  { hanzi: "等", pinyin: "děng", meaning: "to wait", category: "verb" },
  {
    hanzi: "弟弟",
    pinyin: "dìdi",
    meaning: "younger brother",
    category: "family",
  },
  { hanzi: "第一", pinyin: "dìyī", meaning: "first", category: "number" },
  { hanzi: "懂", pinyin: "dǒng", meaning: "to understand", category: "verb" },
  {
    hanzi: "对",
    pinyin: "duì",
    meaning: "to (towards)",
    category: "preposition",
  },
  // F
  { hanzi: "房间", pinyin: "fángjiān", meaning: "room", category: "place" },
  { hanzi: "非常", pinyin: "fēicháng", meaning: "very", category: "adverb" },
  {
    hanzi: "服务员",
    pinyin: "fúwùyuán",
    meaning: "waiter/staff",
    category: "occupation",
  },
  // G
  { hanzi: "高", pinyin: "gāo", meaning: "tall", category: "adjective" },
  { hanzi: "告诉", pinyin: "gàosu", meaning: "to tell", category: "verb" },
  {
    hanzi: "哥哥",
    pinyin: "gēge",
    meaning: "older brother",
    category: "family",
  },
  { hanzi: "给", pinyin: "gěi", meaning: "to give", category: "verb" },
  {
    hanzi: "公共汽车",
    pinyin: "gōnggòng qìchē",
    meaning: "bus",
    category: "transport",
  },
  { hanzi: "公司", pinyin: "gōngsī", meaning: "company", category: "place" },
  { hanzi: "贵", pinyin: "guì", meaning: "expensive", category: "adjective" },
  // H
  { hanzi: "还", pinyin: "hái", meaning: "still", category: "adverb" },
  { hanzi: "孩子", pinyin: "háizi", meaning: "child", category: "family" },
  {
    hanzi: "好吃",
    pinyin: "hǎochī",
    meaning: "delicious",
    category: "adjective",
  },
  { hanzi: "黑", pinyin: "hēi", meaning: "black", category: "color" },
  { hanzi: "红", pinyin: "hóng", meaning: "red", category: "color" },
  {
    hanzi: "火车站",
    pinyin: "huǒchēzhàn",
    meaning: "train station",
    category: "place",
  },
  // J
  { hanzi: "机场", pinyin: "jīchǎng", meaning: "airport", category: "place" },
  { hanzi: "鸡蛋", pinyin: "jīdàn", meaning: "egg", category: "food" },
  {
    hanzi: "件",
    pinyin: "jiàn",
    meaning: "measure word for clothes",
    category: "measure word",
  },
  { hanzi: "叫", pinyin: "jiào", meaning: "to call", category: "verb" },
  { hanzi: "教室", pinyin: "jiàoshì", meaning: "classroom", category: "place" },
  {
    hanzi: "介绍",
    pinyin: "jièshào",
    meaning: "to introduce",
    category: "verb",
  },
  { hanzi: "进", pinyin: "jìn", meaning: "to enter", category: "verb" },
  { hanzi: "近", pinyin: "jìn", meaning: "near", category: "adjective" },
  { hanzi: "就", pinyin: "jiù", meaning: "then", category: "adverb" },
  // K
  { hanzi: "咖啡", pinyin: "kāfēi", meaning: "coffee", category: "drink" },
  { hanzi: "开始", pinyin: "kāishǐ", meaning: "to start", category: "verb" },
  { hanzi: "考试", pinyin: "kǎoshì", meaning: "exam", category: "noun" },
  { hanzi: "可能", pinyin: "kěnéng", meaning: "maybe", category: "adverb" },
  { hanzi: "可以", pinyin: "kěyǐ", meaning: "can", category: "modal verb" },
  { hanzi: "课", pinyin: "kè", meaning: "class", category: "noun" },
  { hanzi: "快乐", pinyin: "kuàilè", meaning: "happy", category: "adjective" },
  // L
  { hanzi: "离", pinyin: "lí", meaning: "away from", category: "preposition" },
  { hanzi: "两", pinyin: "liǎng", meaning: "two", category: "number" },
  { hanzi: "零", pinyin: "líng", meaning: "zero", category: "number" },
  { hanzi: "路", pinyin: "lù", meaning: "road", category: "noun" },
  { hanzi: "旅游", pinyin: "lǚyóu", meaning: "to travel", category: "verb" },
  { hanzi: "慢", pinyin: "màn", meaning: "slow", category: "adjective" },
  { hanzi: "忙", pinyin: "máng", meaning: "busy", category: "adjective" },
  { hanzi: "每", pinyin: "měi", meaning: "every", category: "pronoun" },
  {
    hanzi: "妹妹",
    pinyin: "mèimei",
    meaning: "younger sister",
    category: "family",
  },
  { hanzi: "门", pinyin: "mén", meaning: "door", category: "noun" },
  { hanzi: "面条", pinyin: "miàntiáo", meaning: "noodles", category: "food" },
  // N
  { hanzi: "男", pinyin: "nán", meaning: "male", category: "adjective" },
  { hanzi: "牛奶", pinyin: "niúnǎi", meaning: "milk", category: "drink" },
  { hanzi: "女", pinyin: "nǚ", meaning: "female", category: "adjective" },
  // P
  {
    hanzi: "旁边",
    pinyin: "pángbiān",
    meaning: "next to",
    category: "location",
  },
  { hanzi: "跑步", pinyin: "pǎobù", meaning: "to run", category: "verb" },
  { hanzi: "便宜", pinyin: "piányi", meaning: "cheap", category: "adjective" },
  { hanzi: "票", pinyin: "piào", meaning: "ticket", category: "noun" },
  // Q
  { hanzi: "妻子", pinyin: "qīzi", meaning: "wife", category: "family" },
  { hanzi: "起床", pinyin: "qǐchuáng", meaning: "to get up", category: "verb" },
  { hanzi: "千", pinyin: "qiān", meaning: "thousand", category: "number" },
  { hanzi: "铅笔", pinyin: "qiānbǐ", meaning: "pencil", category: "object" },
  { hanzi: "晴", pinyin: "qíng", meaning: "sunny", category: "weather" },
  { hanzi: "去年", pinyin: "qùnián", meaning: "last year", category: "time" },
  // R
  { hanzi: "让", pinyin: "ràng", meaning: "to let", category: "verb" },
  { hanzi: "日", pinyin: "rì", meaning: "day", category: "time" },
  // S
  {
    hanzi: "上班",
    pinyin: "shàngbān",
    meaning: "to go to work",
    category: "verb",
  },
  { hanzi: "身体", pinyin: "shēntǐ", meaning: "body", category: "noun" },
  {
    hanzi: "生病",
    pinyin: "shēngbìng",
    meaning: "to get sick",
    category: "verb",
  },
  { hanzi: "生日", pinyin: "shēngrì", meaning: "birthday", category: "time" },
  { hanzi: "时间", pinyin: "shíjiān", meaning: "time", category: "noun" },
  { hanzi: "事情", pinyin: "shìqing", meaning: "matter", category: "noun" },
  { hanzi: "手表", pinyin: "shǒubiǎo", meaning: "watch", category: "object" },
  {
    hanzi: "手机",
    pinyin: "shǒujī",
    meaning: "mobile phone",
    category: "object",
  },
  { hanzi: "说话", pinyin: "shuōhuà", meaning: "to speak", category: "verb" },
  { hanzi: "送", pinyin: "sòng", meaning: "to give/send", category: "verb" },
  {
    hanzi: "虽然",
    pinyin: "suīrán",
    meaning: "although",
    category: "conjunction",
  },
  { hanzi: "所以", pinyin: "suǒyǐ", meaning: "so", category: "conjunction" },
  // T
  { hanzi: "它", pinyin: "tā", meaning: "it", category: "pronoun" },
  {
    hanzi: "踢足球",
    pinyin: "tī zúqiú",
    meaning: "to play soccer",
    category: "verb",
  },
  { hanzi: "题", pinyin: "tí", meaning: "question", category: "noun" },
  { hanzi: "跳舞", pinyin: "tiàowǔ", meaning: "to dance", category: "verb" },
  // W
  { hanzi: "外", pinyin: "wài", meaning: "outside", category: "location" },
  { hanzi: "完", pinyin: "wán", meaning: "to finish", category: "verb" },
  { hanzi: "玩", pinyin: "wán", meaning: "to play", category: "verb" },
  { hanzi: "晚上", pinyin: "wǎnshang", meaning: "evening", category: "time" },
  { hanzi: "往", pinyin: "wǎng", meaning: "towards", category: "preposition" },
  {
    hanzi: "为什么",
    pinyin: "wèishénme",
    meaning: "why",
    category: "question",
  },
  { hanzi: "问", pinyin: "wèn", meaning: "to ask", category: "verb" },
  {
    hanzi: "问题",
    pinyin: "wèntí",
    meaning: "question/problem",
    category: "noun",
  },
  // X
  { hanzi: "西瓜", pinyin: "xīguā", meaning: "watermelon", category: "food" },
  { hanzi: "希望", pinyin: "xīwàng", meaning: "to hope", category: "verb" },
  { hanzi: "洗", pinyin: "xǐ", meaning: "to wash", category: "verb" },
  { hanzi: "小时", pinyin: "xiǎoshí", meaning: "hour", category: "time" },
  { hanzi: "笑", pinyin: "xiào", meaning: "to laugh", category: "verb" },
  { hanzi: "新", pinyin: "xīn", meaning: "new", category: "adjective" },
  { hanzi: "姓", pinyin: "xìng", meaning: "surname", category: "noun" },
  { hanzi: "休息", pinyin: "xiūxi", meaning: "to rest", category: "verb" },
  { hanzi: "雪", pinyin: "xuě", meaning: "snow", category: "weather" },
  // Y
  { hanzi: "颜色", pinyin: "yánsè", meaning: "color", category: "noun" },
  { hanzi: "眼睛", pinyin: "yǎnjing", meaning: "eye", category: "body" },
  { hanzi: "羊肉", pinyin: "yángròu", meaning: "mutton", category: "food" },
  { hanzi: "药", pinyin: "yào", meaning: "medicine", category: "noun" },
  { hanzi: "要", pinyin: "yào", meaning: "to want", category: "verb" },
  { hanzi: "也", pinyin: "yě", meaning: "also", category: "adverb" },
  {
    hanzi: "一下",
    pinyin: "yíxià",
    meaning: "a little/once",
    category: "measure",
  },
  { hanzi: "已经", pinyin: "yǐjīng", meaning: "already", category: "adverb" },
  { hanzi: "一起", pinyin: "yìqǐ", meaning: "together", category: "adverb" },
  { hanzi: "意思", pinyin: "yìsi", meaning: "meaning", category: "noun" },
  {
    hanzi: "因为",
    pinyin: "yīnwèi",
    meaning: "because",
    category: "conjunction",
  },
  { hanzi: "阴", pinyin: "yīn", meaning: "cloudy", category: "weather" },
  { hanzi: "游泳", pinyin: "yóuyǒng", meaning: "to swim", category: "verb" },
  {
    hanzi: "右边",
    pinyin: "yòubiān",
    meaning: "right side",
    category: "direction",
  },
  { hanzi: "鱼", pinyin: "yú", meaning: "fish", category: "food" },
  { hanzi: "远", pinyin: "yuǎn", meaning: "far", category: "adjective" },
  {
    hanzi: "运动",
    pinyin: "yùndòng",
    meaning: "to exercise",
    category: "verb",
  },
  // Z
  { hanzi: "再", pinyin: "zài", meaning: "again", category: "adverb" },
  { hanzi: "早上", pinyin: "zǎoshang", meaning: "morning", category: "time" },
  { hanzi: "丈夫", pinyin: "zhàngfu", meaning: "husband", category: "family" },
  { hanzi: "找", pinyin: "zhǎo", meaning: "to look for", category: "verb" },
  {
    hanzi: "着",
    pinyin: "zhe",
    meaning: "particle for action in progress",
    category: "particle",
  },
  { hanzi: "真", pinyin: "zhēn", meaning: "really", category: "adverb" },
  {
    hanzi: "正在",
    pinyin: "zhèngzài",
    meaning: "in the process of",
    category: "adverb",
  },
  { hanzi: "知道", pinyin: "zhīdào", meaning: "to know", category: "verb" },
  { hanzi: "准备", pinyin: "zhǔnbèi", meaning: "to prepare", category: "verb" },
  { hanzi: "走", pinyin: "zǒu", meaning: "to walk", category: "verb" },
  { hanzi: "最", pinyin: "zuì", meaning: "most", category: "adverb" },
  {
    hanzi: "左边",
    pinyin: "zuǒbian",
    meaning: "left side",
    category: "direction",
  },
];

// Application State
const appState = {
  currentMode: "flashcards",
  currentIndex: 0,
  shuffledVocabulary: [],
  isShuffled: false,
  isDarkMode: false,
  showHanziFirst: true,
  hideHanzi: false, // Changed from hidePinyin to hideHanzi
  autoPlayAudio: true,
  reviewedWords: 0,
  wordRatings: {},
  currentCategory: "all",
  quizState: {
    isActive: false,
    currentQuestion: 0,
    score: 0,
    questions: [],
    totalQuestions: 10,
  },
  sortAZ: true,
};

// DOM Elements
const elements = {
  // Mode toggles
  modeTabs: document.querySelectorAll(".mode-tab"),
  modeContents: document.querySelectorAll(".mode-content"),
  currentMode: document.getElementById("current-mode"),

  // Theme toggle
  themeToggle: document.getElementById("theme-toggle"),

  // Flashcard elements
  flashcard: document.getElementById("flashcard"),
  hanziDisplay: document.getElementById("hanzi-display"),
  pinyinDisplay: document.getElementById("pinyin-display"),
  meaningDisplay: document.getElementById("meaning-display"),
  cardCategory: document.getElementById("card-category"),
  cardNumber: document.getElementById("card-number"),
  backCategory: document.getElementById("back-category"),
  backNumber: document.getElementById("back-number"),

  // Buttons
  audioBtn: document.getElementById("audio-btn"),
  backAudioBtn: document.getElementById("back-audio-btn"),
  flipBtn: document.getElementById("flip-btn"),
  backFlipBtn: document.getElementById("back-flip-btn"),
  prevBtn: document.getElementById("prev-btn"),
  nextBtn: document.getElementById("next-btn"),
  shuffleBtn: document.getElementById("shuffle-btn"),
  resetBtn: document.getElementById("reset-btn"),

  // Settings
  audioToggle: document.getElementById("audio-toggle"),
  showHanziToggle: document.getElementById("show-hanzi"),
  hideHanziToggle: document.getElementById("hide-hanzi"), // Changed ID

  // Stats
  totalWords: document.getElementById("total-words"),
  reviewedWords: document.getElementById("reviewed-words"),
  progressFill: document.getElementById("progress-fill"),
  wordsShown: document.getElementById("words-shown"),

  // Categories
  categoryList: document.getElementById("category-list"),
  categoryFilter: document.getElementById("category-filter"),

  // Cards View
  cardsGrid: document.getElementById("cards-grid"),
  searchInput: document.getElementById("search-input"),
  sortBtn: document.getElementById("sort-btn"),

  // Quiz
  quizMode: document.getElementById("quiz-mode"),
  quizCurrent: document.getElementById("quiz-current"),
  quizTotal: document.getElementById("quiz-total"),
  quizScore: document.getElementById("quiz-score"),
  quizQuestionText: document.getElementById("quiz-question-text"),
  quizHanzi: document.getElementById("quiz-hanzi"),
  quizPinyin: document.getElementById("quiz-pinyin"),
  quizOptions: document.getElementById("quiz-options"),
  quizFeedback: document.getElementById("quiz-feedback"),
  startQuizBtn: document.getElementById("start-quiz"),
  nextQuestionBtn: document.getElementById("next-question"),
  restartQuizBtn: document.getElementById("restart-quiz"),

  // Rating stars
  ratingStars: document.querySelectorAll(".rating-stars i"),

  // Audio
  pronunciationAudio: document.getElementById("pronunciation-audio"),
};

// Initialize the application
function init() {
  // Set initial vocabulary order
  appState.shuffledVocabulary = [...hsk2Vocabulary];

  // Update UI elements
  updateStats();
  populateCategories();
  populateCategoryFilter();
  setupEventListeners();

  // Load saved state from localStorage
  loadState();

  // Initialize the first flashcard
  updateFlashcard();

  // Populate cards view
  populateCardsGrid();

  // Update footer
  elements.wordsShown.textContent = appState.shuffledVocabulary.length;
}

// Update statistics display
function updateStats() {
  elements.totalWords.textContent = hsk2Vocabulary.length;
  elements.reviewedWords.textContent = appState.reviewedWords;

  const progress = Math.min(
    100,
    (appState.reviewedWords / hsk2Vocabulary.length) * 100
  );
  elements.progressFill.style.width = `${progress}%`;
}

// Populate categories sidebar
function populateCategories() {
  const categories = [...new Set(hsk2Vocabulary.map((word) => word.category))];

  elements.categoryList.innerHTML = "";

  // Add "All" category
  const allCategory = document.createElement("div");
  allCategory.className = `category-item ${
    appState.currentCategory === "all" ? "active" : ""
  }`;
  allCategory.textContent = "All Categories";
  allCategory.dataset.category = "all";
  elements.categoryList.appendChild(allCategory);

  // Add each category
  categories.forEach((category) => {
    const categoryItem = document.createElement("div");
    categoryItem.className = `category-item ${
      appState.currentCategory === category ? "active" : ""
    }`;
    categoryItem.textContent =
      category.charAt(0).toUpperCase() + category.slice(1);
    categoryItem.dataset.category = category;

    // Count words in this category
    const count = hsk2Vocabulary.filter(
      (word) => word.category === category
    ).length;
    const countSpan = document.createElement("span");
    countSpan.className = "category-count";
    countSpan.textContent = count;
    categoryItem.appendChild(countSpan);

    elements.categoryList.appendChild(categoryItem);
  });
}

// Populate category filter dropdown
function populateCategoryFilter() {
  const categories = [...new Set(hsk2Vocabulary.map((word) => word.category))];

  elements.categoryFilter.innerHTML =
    '<option value="all">All Categories</option>';

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    elements.categoryFilter.appendChild(option);
  });
}

// Setup event listeners
function setupEventListeners() {
  // Mode tabs
  elements.modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.dataset.mode;
      switchMode(mode);
    });
  });

  // Theme toggle
  elements.themeToggle.addEventListener("click", toggleTheme);

  // Flashcard buttons
  elements.audioBtn.addEventListener("click", playCurrentAudio);
  elements.backAudioBtn.addEventListener("click", playCurrentAudio);
  elements.flipBtn.addEventListener("click", flipCard);
  elements.backFlipBtn.addEventListener("click", flipCard);
  elements.prevBtn.addEventListener("click", showPreviousCard);
  elements.nextBtn.addEventListener("click", showNextCard);
  elements.shuffleBtn.addEventListener("click", shuffleVocabulary);
  elements.resetBtn.addEventListener("click", resetVocabulary);

  // Settings
  elements.audioToggle.addEventListener("change", (e) => {
    appState.autoPlayAudio = e.target.checked;
    saveState();
  });

  elements.showHanziToggle.addEventListener("change", (e) => {
    appState.showHanziFirst = e.target.checked;
    saveState();
  });

  // Changed to hideHanzi
  elements.hideHanziToggle.addEventListener("change", (e) => {
    appState.hideHanzi = e.target.checked;

    // Update flashcard to show/hide hanzi
    updateFlashcard();

    // Also update cards in cards view mode
    if (appState.currentMode === "cards-view") {
      updateCardsViewHanziVisibility();
    }

    saveState();
  });

  // Categories
  elements.categoryList.addEventListener("click", (e) => {
    const categoryItem = e.target.closest(".category-item");
    if (categoryItem) {
      const category = categoryItem.dataset.category;
      filterByCategory(category);
    }
  });

  // Cards view
  elements.categoryFilter.addEventListener("change", (e) => {
    filterByCategory(e.target.value);
  });

  elements.searchInput.addEventListener("input", filterCardsBySearch);
  elements.sortBtn.addEventListener("click", toggleSort);

  // Quiz
  elements.startQuizBtn.addEventListener("click", startQuiz);
  elements.nextQuestionBtn.addEventListener("click", showNextQuestion);
  elements.restartQuizBtn.addEventListener("click", restartQuiz);

  // Rating stars
  elements.ratingStars.forEach((star) => {
    star.addEventListener("click", () => rateCurrentWord(star.dataset.rating));
  });
}

// Switch between study modes
function switchMode(mode) {
  // Update active tab
  elements.modeTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.mode === mode);
  });

  // Update active content
  elements.modeContents.forEach((content) => {
    content.classList.toggle("active", content.id === `${mode}-mode`);
  });

  // Update current mode in state and footer
  appState.currentMode = mode;
  elements.currentMode.textContent =
    mode === "flashcards"
      ? "Flashcards"
      : mode === "cards-view"
      ? "Cards View"
      : "Quiz";

  // Save state
  saveState();

  // Handle mode-specific initializations
  if (mode === "quiz" && !appState.quizState.isActive) {
    resetQuizUI();
  }
}

// Toggle dark/light theme
function toggleTheme() {
  appState.isDarkMode = !appState.isDarkMode;
  document.body.classList.toggle("dark-mode", appState.isDarkMode);

  // Update button text and icon
  const icon = elements.themeToggle.querySelector("i");
  const text =
    elements.themeToggle.querySelector("span") || elements.themeToggle;

  if (appState.isDarkMode) {
    icon.className = "fas fa-sun";
    elements.themeToggle.textContent = "";
    elements.themeToggle.appendChild(icon);
    elements.themeToggle.appendChild(document.createTextNode(" Light Mode"));
  } else {
    icon.className = "fas fa-moon";
    elements.themeToggle.textContent = "";
    elements.themeToggle.appendChild(icon);
    elements.themeToggle.appendChild(document.createTextNode(" Dark Mode"));
  }

  saveState();
}

// Update flashcard with current word
function updateFlashcard() {
  if (appState.shuffledVocabulary.length === 0) return;

  const word = appState.shuffledVocabulary[appState.currentIndex];

  // Update front of card
  elements.hanziDisplay.textContent = word.hanzi;
  elements.pinyinDisplay.textContent = word.pinyin;
  elements.meaningDisplay.textContent = word.meaning;
  elements.cardCategory.textContent = word.category;
  elements.cardNumber.textContent = `${appState.currentIndex + 1}/${
    appState.shuffledVocabulary.length
  }`;

  // Handle HANZI visibility (not pinyin)
  if (appState.hideHanzi) {
    elements.hanziDisplay.style.display = "none";
    elements.hanziDisplay.classList.add("hidden");
  } else {
    elements.hanziDisplay.style.display = "block";
    elements.hanziDisplay.classList.remove("hidden");
  }

  // Update back of card
  elements.backCategory.textContent = word.category;
  elements.backNumber.textContent = `${appState.currentIndex + 1}/${
    appState.shuffledVocabulary.length
  }`;

  // Update hanzi visibility on back of card too
  const backHanzi = document.querySelector(".flashcard-back .hanzi-display");
  if (backHanzi) {
    if (appState.hideHanzi) {
      backHanzi.style.display = "none";
      backHanzi.classList.add("hidden");
    } else {
      backHanzi.style.display = "block";
      backHanzi.classList.remove("hidden");
    }
  }

  // Update rating stars
  updateRatingStars();

  // Auto-play audio if enabled
  if (appState.autoPlayAudio) {
    setTimeout(playCurrentAudio, 300);
  }

  // Mark as reviewed if not already
  if (!appState.wordRatings[word.hanzi]) {
    appState.reviewedWords++;
    updateStats();
  }

  // Reset card flip state
  elements.flashcard.classList.remove("flipped");

  // Save state
  saveState();
}

// Update hanzi visibility in cards view
function updateCardsViewHanziVisibility() {
  const cards = document.querySelectorAll(".vocab-card .card-hanzi");
  cards.forEach((cardHanzi) => {
    if (appState.hideHanzi) {
      cardHanzi.style.display = "none";
      cardHanzi.classList.add("hidden");
    } else {
      cardHanzi.style.display = "block";
      cardHanzi.classList.remove("hidden");
    }
  });
}

// Play audio for current word
function playCurrentAudio() {
  const word = appState.shuffledVocabulary[appState.currentIndex];

  // Use Google TTS API for pronunciation
  const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&q=${encodeURIComponent(
    word.hanzi
  )}`;

  elements.pronunciationAudio.src = audioUrl;
  elements.pronunciationAudio.play().catch((e) => {
    console.warn("Audio playback failed:", e);
    // Fallback: Use browser's SpeechSynthesis if available
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(word.hanzi);
      utterance.lang = "zh-CN";
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  });

  // Add visual feedback
  const currentAudioBtn = elements.flashcard.classList.contains("flipped")
    ? elements.backAudioBtn
    : elements.audioBtn;
  currentAudioBtn.classList.add("pulse");
  setTimeout(() => currentAudioBtn.classList.remove("pulse"), 1000);
}

// Flip the flashcard
function flipCard() {
  elements.flashcard.classList.toggle("flipped");
}

// Show previous card
function showPreviousCard() {
  if (appState.currentIndex > 0) {
    appState.currentIndex--;
    updateFlashcard();
  } else {
    // Loop to the end
    appState.currentIndex = appState.shuffledVocabulary.length - 1;
    updateFlashcard();
  }
}

// Show next card
function showNextCard() {
  if (appState.currentIndex < appState.shuffledVocabulary.length - 1) {
    appState.currentIndex++;
    updateFlashcard();
  } else {
    // Loop to the beginning
    appState.currentIndex = 0;
    updateFlashcard();
  }
}

// Shuffle vocabulary
function shuffleVocabulary() {
  // Create a copy of the vocabulary
  const shuffled = [...appState.shuffledVocabulary];

  // Fisher-Yates shuffle algorithm
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  appState.shuffledVocabulary = shuffled;
  appState.currentIndex = 0;
  appState.isShuffled = true;

  updateFlashcard();
  populateCardsGrid();

  // Visual feedback
  elements.shuffleBtn.classList.add("pulse");
  setTimeout(() => elements.shuffleBtn.classList.remove("pulse"), 1000);

  saveState();
}

// Reset vocabulary to original order
function resetVocabulary() {
  appState.shuffledVocabulary = [...hsk2Vocabulary];
  appState.currentIndex = 0;
  appState.isShuffled = false;

  updateFlashcard();
  populateCardsGrid();

  // Visual feedback
  elements.resetBtn.classList.add("pulse");
  setTimeout(() => elements.resetBtn.classList.remove("pulse"), 1000);

  saveState();
}

// Filter by category
function filterByCategory(category) {
  appState.currentCategory = category;

  // Update category list active state
  document.querySelectorAll(".category-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.category === category);
  });

  // Update category filter
  elements.categoryFilter.value = category;

  // Update flashcards and cards view
  if (category === "all") {
    appState.shuffledVocabulary = appState.isShuffled
      ? shuffleArray([...hsk2Vocabulary])
      : [...hsk2Vocabulary];
  } else {
    const filtered = hsk2Vocabulary.filter(
      (word) => word.category === category
    );
    appState.shuffledVocabulary = appState.isShuffled
      ? shuffleArray([...filtered])
      : [...filtered];
  }

  appState.currentIndex = 0;

  // Update UI based on current mode
  if (appState.currentMode === "flashcards") {
    updateFlashcard();
  } else if (appState.currentMode === "cards-view") {
    populateCardsGrid();
  }

  // Update words shown
  elements.wordsShown.textContent = appState.shuffledVocabulary.length;

  saveState();
}

// Helper function to shuffle array
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Populate cards grid for cards view
function populateCardsGrid() {
  elements.cardsGrid.innerHTML = "";

  appState.shuffledVocabulary.forEach((word, index) => {
    const card = document.createElement("div");
    card.className = "vocab-card fade-in";
    card.dataset.index = index;

    // Add class based on word type
    if (word.hanzi.length === 1) {
      card.classList.add("hanzi");
    }

    card.innerHTML = `
            <div class="card-hanzi" ${
              appState.hideHanzi ? 'style="display: none;"' : ""
            }>${word.hanzi}</div>
            <div class="card-pinyin">${word.pinyin}</div>
            <div class="card-meaning">${word.meaning}</div>
            <div class="card-category">${word.category}</div>
        `;

    card.addEventListener("click", () => {
      // Switch to flashcards mode and show this word
      switchMode("flashcards");
      appState.currentIndex = index;
      updateFlashcard();
    });

    elements.cardsGrid.appendChild(card);
  });
}

// Filter cards by search input
function filterCardsBySearch() {
  const searchTerm = elements.searchInput.value.toLowerCase();

  if (!searchTerm) {
    // Show all cards
    document.querySelectorAll(".vocab-card").forEach((card) => {
      card.style.display = "flex";
    });
    return;
  }

  // Filter cards based on search term
  document.querySelectorAll(".vocab-card").forEach((card) => {
    const hanzi = card.querySelector(".card-hanzi").textContent.toLowerCase();
    const pinyin = card.querySelector(".card-pinyin").textContent.toLowerCase();
    const meaning = card
      .querySelector(".card-meaning")
      .textContent.toLowerCase();
    const category = card
      .querySelector(".card-category")
      .textContent.toLowerCase();

    if (
      hanzi.includes(searchTerm) ||
      pinyin.includes(searchTerm) ||
      meaning.includes(searchTerm) ||
      category.includes(searchTerm)
    ) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

// Toggle sort order
function toggleSort() {
  appState.sortAZ = !appState.sortAZ;

  // Sort vocabulary
  appState.shuffledVocabulary.sort((a, b) => {
    if (appState.sortAZ) {
      return a.hanzi.localeCompare(b.hanzi);
    } else {
      return b.hanzi.localeCompare(a.hanzi);
    }
  });

  // Update UI
  populateCardsGrid();

  // Update button text
  elements.sortBtn.innerHTML = appState.sortAZ
    ? '<i class="fas fa-sort-alpha-down"></i> Sort A-Z'
    : '<i class="fas fa-sort-alpha-up"></i> Sort Z-A';

  saveState();
}

// Update rating stars for current word
function updateRatingStars() {
  const word = appState.shuffledVocabulary[appState.currentIndex];
  const rating = appState.wordRatings[word.hanzi] || 0;

  elements.ratingStars.forEach((star) => {
    const starRating = parseInt(star.dataset.rating);
    star.classList.toggle("active", starRating <= rating);
  });
}

// Rate current word
function rateCurrentWord(rating) {
  const word = appState.shuffledVocabulary[appState.currentIndex];
  appState.wordRatings[word.hanzi] = parseInt(rating);

  updateRatingStars();
  saveState();
}

// Quiz functionality
function startQuiz() {
  // Reset quiz state
  appState.quizState = {
    isActive: true,
    currentQuestion: 0,
    score: 0,
    questions: [],
    totalQuestions: Math.min(10, appState.shuffledVocabulary.length),
  };

  // Generate quiz questions
  generateQuizQuestions();

  // Update UI
  elements.quizCurrent.textContent = "1";
  elements.quizTotal.textContent = appState.quizState.totalQuestions;
  elements.quizScore.textContent = "0";

  elements.startQuizBtn.style.display = "none";
  elements.nextQuestionBtn.disabled = false;
  elements.restartQuizBtn.style.display = "none";

  // Show first question
  showQuizQuestion();
}

function generateQuizQuestions() {
  // Select random words for the quiz
  const availableWords = [...appState.shuffledVocabulary];
  const selectedWords = [];

  for (let i = 0; i < appState.quizState.totalQuestions; i++) {
    if (availableWords.length === 0) break;

    const randomIndex = Math.floor(Math.random() * availableWords.length);
    selectedWords.push(availableWords[randomIndex]);
    availableWords.splice(randomIndex, 1);
  }

  // Create question objects
  appState.quizState.questions = selectedWords.map((word) => {
    // Generate wrong answers
    const wrongAnswers = [];
    const allMeanings = hsk2Vocabulary.map((w) => w.meaning);

    while (wrongAnswers.length < 3) {
      const randomIndex = Math.floor(Math.random() * allMeanings.length);
      const wrongAnswer = allMeanings[randomIndex];

      if (wrongAnswer !== word.meaning && !wrongAnswers.includes(wrongAnswer)) {
        wrongAnswers.push(wrongAnswer);
      }
    }

    // Combine correct and wrong answers and shuffle
    const allAnswers = [word.meaning, ...wrongAnswers];
    const shuffledAnswers = shuffleArray([...allAnswers]);

    return {
      word: word,
      correctAnswer: word.meaning,
      answers: shuffledAnswers,
      userAnswer: null,
      isCorrect: false,
    };
  });
}

function showQuizQuestion() {
  const question =
    appState.quizState.questions[appState.quizState.currentQuestion];

  // Update question text
  elements.quizQuestionText.textContent = "What is the meaning of this word?";
  elements.quizHanzi.textContent = question.word.hanzi;
  elements.quizPinyin.textContent = question.word.pinyin;

  // Handle hanzi visibility in quiz
  if (appState.hideHanzi) {
    elements.quizHanzi.style.display = "none";
    elements.quizHanzi.classList.add("hidden");
  } else {
    elements.quizHanzi.style.display = "block";
    elements.quizHanzi.classList.remove("hidden");
  }

  // Clear previous options and feedback
  elements.quizOptions.innerHTML = "";
  elements.quizFeedback.innerHTML = "";
  elements.quizFeedback.className = "quiz-feedback";

  // Create answer options
  question.answers.forEach((answer, index) => {
    const option = document.createElement("button");
    option.className = "quiz-option";
    option.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;
    option.dataset.answer = answer;

    option.addEventListener("click", () => checkQuizAnswer(answer));

    elements.quizOptions.appendChild(option);
  });

  // Update question counter
  elements.quizCurrent.textContent = appState.quizState.currentQuestion + 1;
}

function checkQuizAnswer(selectedAnswer) {
  const question =
    appState.quizState.questions[appState.quizState.currentQuestion];

  // Record user's answer
  question.userAnswer = selectedAnswer;
  question.isCorrect = selectedAnswer === question.correctAnswer;

  // Update score if correct
  if (question.isCorrect) {
    appState.quizState.score++;
    elements.quizScore.textContent = appState.quizState.score;
  }

  // Disable all options
  document.querySelectorAll(".quiz-option").forEach((option) => {
    option.disabled = true;

    // Highlight correct and incorrect answers
    if (option.dataset.answer === question.correctAnswer) {
      option.classList.add("correct");
    } else if (
      option.dataset.answer === selectedAnswer &&
      !question.isCorrect
    ) {
      option.classList.add("incorrect");
    }
  });

  // Show feedback
  elements.quizFeedback.textContent = question.isCorrect
    ? `Correct! "${question.word.hanzi}" means "${question.correctAnswer}".`
    : `Incorrect. "${question.word.hanzi}" means "${question.correctAnswer}".`;

  elements.quizFeedback.className = `quiz-feedback ${
    question.isCorrect ? "correct" : "incorrect"
  }`;

  // Enable next question button
  elements.nextQuestionBtn.disabled = false;

  // If this is the last question, show restart button
  if (
    appState.quizState.currentQuestion ===
    appState.quizState.totalQuestions - 1
  ) {
    elements.nextQuestionBtn.style.display = "none";
    elements.restartQuizBtn.style.display = "inline-block";
  }
}

function showNextQuestion() {
  appState.quizState.currentQuestion++;

  if (appState.quizState.currentQuestion < appState.quizState.totalQuestions) {
    showQuizQuestion();
    elements.nextQuestionBtn.disabled = true;
  } else {
    // Quiz completed
    showQuizResults();
  }
}

function showQuizResults() {
  const score = appState.quizState.score;
  const total = appState.quizState.totalQuestions;
  const percentage = Math.round((score / total) * 100);

  elements.quizQuestionText.textContent = "Quiz Complete!";
  elements.quizHanzi.textContent = `${score}/${total}`;
  elements.quizPinyin.textContent = `${percentage}%`;

  elements.quizOptions.innerHTML = "";
  elements.quizFeedback.innerHTML = `
        <p>You got ${score} out of ${total} questions correct.</p>
        <p>${
          percentage >= 80
            ? "Excellent work!"
            : percentage >= 60
            ? "Good job!"
            : "Keep practicing!"
        }</p>
    `;
  elements.quizFeedback.className = "quiz-feedback";

  elements.nextQuestionBtn.style.display = "none";
  elements.restartQuizBtn.style.display = "inline-block";
}

function restartQuiz() {
  resetQuizUI();
  startQuiz();
}

function resetQuizUI() {
  elements.quizQuestionText.textContent = "What is the meaning of this word?";
  elements.quizHanzi.textContent = "爸爸";
  elements.quizPinyin.textContent = "bàba";
  elements.quizOptions.innerHTML = "";
  elements.quizFeedback.innerHTML = "";
  elements.quizFeedback.className = "quiz-feedback";

  elements.startQuizBtn.style.display = "inline-block";
  elements.nextQuestionBtn.style.display = "inline-block";
  elements.nextQuestionBtn.disabled = true;
  elements.restartQuizBtn.style.display = "none";

  elements.quizCurrent.textContent = "1";
  elements.quizTotal.textContent = "10";
  elements.quizScore.textContent = "0";
}

// Save state to localStorage
function saveState() {
  const state = {
    isDarkMode: appState.isDarkMode,
    autoPlayAudio: appState.autoPlayAudio,
    showHanziFirst: appState.showHanziFirst,
    hideHanzi: appState.hideHanzi, // Changed to hideHanzi
    wordRatings: appState.wordRatings,
    reviewedWords: appState.reviewedWords,
    currentMode: appState.currentMode,
    currentCategory: appState.currentCategory,
    isShuffled: appState.isShuffled,
    sortAZ: appState.sortAZ,
  };

  localStorage.setItem("hsk2TrainerState", JSON.stringify(state));
}

// Load state from localStorage
function loadState() {
  const savedState = localStorage.getItem("hsk2TrainerState");

  if (savedState) {
    const state = JSON.parse(savedState);

    // Apply saved state
    appState.isDarkMode = state.isDarkMode || false;
    appState.autoPlayAudio =
      state.autoPlayAudio !== undefined ? state.autoPlayAudio : true;
    appState.showHanziFirst =
      state.showHanziFirst !== undefined ? state.showHanziFirst : true;
    appState.hideHanzi =
      state.hideHanzi !== undefined ? state.hideHanzi : false; // Changed to hideHanzi
    appState.wordRatings = state.wordRatings || {};
    appState.reviewedWords = state.reviewedWords || 0;
    appState.currentMode = state.currentMode || "flashcards";
    appState.currentCategory = state.currentCategory || "all";
    appState.isShuffled = state.isShuffled || false;
    appState.sortAZ = state.sortAZ !== undefined ? state.sortAZ : true;

    // Apply theme
    if (appState.isDarkMode) {
      document.body.classList.add("dark-mode");
      const icon = elements.themeToggle.querySelector("i");
      icon.className = "fas fa-sun";
      elements.themeToggle.textContent = "";
      elements.themeToggle.appendChild(icon);
      elements.themeToggle.appendChild(document.createTextNode(" Light Mode"));
    }

    // Apply settings
    elements.audioToggle.checked = appState.autoPlayAudio;
    elements.showHanziToggle.checked = appState.showHanziFirst;
    elements.hideHanziToggle.checked = appState.hideHanzi; // Changed to hideHanziToggle

    // Apply current mode
    switchMode(appState.currentMode);

    // Apply category filter
    if (appState.currentCategory !== "all") {
      filterByCategory(appState.currentCategory);
    }

    // Apply shuffle state
    if (appState.isShuffled) {
      shuffleVocabulary();
    }

    // Apply sort order
    if (!appState.sortAZ) {
      toggleSort(); // This will toggle to Z-A
    }
  }
}

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", init);
// Add auto-save when page is about to close
window.addEventListener("beforeunload", () => {
  saveState();
  console.log("Auto-saving state before page unload");
});
