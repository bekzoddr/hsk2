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
  // People & Family
  { hanzi: "爸爸", pinyin: "bàba", meaning: "father", category: "family" },
  { hanzi: "妈妈", pinyin: "māma", meaning: "mother", category: "family" },
  { hanzi: "儿子", pinyin: "érzi", meaning: "son", category: "family" },
  { hanzi: "女儿", pinyin: "nǚ'ér", meaning: "daughter", category: "family" },
  {
    hanzi: "哥哥",
    pinyin: "gēge",
    meaning: "older brother",
    category: "family",
  },
  {
    hanzi: "弟弟",
    pinyin: "dìdi",
    meaning: "younger brother",
    category: "family",
  },
  {
    hanzi: "姐姐",
    pinyin: "jiějie",
    meaning: "older sister",
    category: "family",
  },
  {
    hanzi: "妹妹",
    pinyin: "mèimei",
    meaning: "younger sister",
    category: "family",
  },
  { hanzi: "男人", pinyin: "nánrén", meaning: "man", category: "people" },
  { hanzi: "女人", pinyin: "nǚrén", meaning: "woman", category: "people" },
  { hanzi: "孩子", pinyin: "háizi", meaning: "child", category: "people" },
  {
    hanzi: "先生",
    pinyin: "xiānsheng",
    meaning: "Mr., husband",
    category: "people",
  },
  {
    hanzi: "小姐",
    pinyin: "xiǎojiě",
    meaning: "Miss, young lady",
    category: "people",
  },

  // Time & Dates
  { hanzi: "小时", pinyin: "xiǎoshí", meaning: "hour", category: "time" },
  { hanzi: "时间", pinyin: "shíjiān", meaning: "time", category: "time" },
  { hanzi: "早上", pinyin: "zǎoshang", meaning: "morning", category: "time" },
  {
    hanzi: "晚上",
    pinyin: "wǎnshang",
    meaning: "evening, night",
    category: "time",
  },
  { hanzi: "去年", pinyin: "qùnián", meaning: "last year", category: "time" },
  {
    hanzi: "明年",
    pinyin: "míngnián",
    meaning: "next year",
    category: "time",
  },
  {
    hanzi: "后来",
    pinyin: "hòulái",
    meaning: "afterwards",
    category: "time",
  },
  {
    hanzi: "以前",
    pinyin: "yǐqián",
    meaning: "before, previously",
    category: "time",
  },
  {
    hanzi: "以后",
    pinyin: "yǐhòu",
    meaning: "after, later",
    category: "time",
  },

  // Places & Locations
  { hanzi: "公司", pinyin: "gōngsī", meaning: "company", category: "places" },
  { hanzi: "房间", pinyin: "fángjiān", meaning: "room", category: "places" },
  {
    hanzi: "门口",
    pinyin: "ménkǒu",
    meaning: "doorway, entrance",
    category: "places",
  },
  {
    hanzi: "旁边",
    pinyin: "pángbiān",
    meaning: "side, beside",
    category: "locations",
  },
  {
    hanzi: "左边",
    pinyin: "zuǒbian",
    meaning: "left side",
    category: "locations",
  },
  {
    hanzi: "右边",
    pinyin: "yòubian",
    meaning: "right side",
    category: "locations",
  },
  {
    hanzi: "外面",
    pinyin: "wàimiàn",
    meaning: "outside",
    category: "locations",
  },
  {
    hanzi: "里面",
    pinyin: "lǐmiàn",
    meaning: "inside",
    category: "locations",
  },

  // Food & Drink
  { hanzi: "水果", pinyin: "shuǐguǒ", meaning: "fruit", category: "food" },
  { hanzi: "牛奶", pinyin: "niúnǎi", meaning: "milk", category: "food" },
  { hanzi: "面包", pinyin: "miànbāo", meaning: "bread", category: "food" },
  { hanzi: "鸡蛋", pinyin: "jīdàn", meaning: "egg", category: "food" },
  { hanzi: "肉", pinyin: "ròu", meaning: "meat", category: "food" },
  { hanzi: "鱼", pinyin: "yú", meaning: "fish", category: "food" },
  { hanzi: "糖", pinyin: "táng", meaning: "sugar, candy", category: "food" },
  { hanzi: "盐", pinyin: "yán", meaning: "salt", category: "food" },

  // Daily Objects
  { hanzi: "门", pinyin: "mén", meaning: "door", category: "objects" },
  { hanzi: "窗", pinyin: "chuāng", meaning: "window", category: "objects" },
  { hanzi: "床", pinyin: "chuáng", meaning: "bed", category: "objects" },
  {
    hanzi: "灯",
    pinyin: "dēng",
    meaning: "light, lamp",
    category: "objects",
  },
  { hanzi: "钥匙", pinyin: "yàoshi", meaning: "key", category: "objects" },
  { hanzi: "纸", pinyin: "zhǐ", meaning: "paper", category: "objects" },
  { hanzi: "笔", pinyin: "bǐ", meaning: "pen", category: "objects" },
  {
    hanzi: "包",
    pinyin: "bāo",
    meaning: "bag, package",
    category: "objects",
  },

  // Clothing
  { hanzi: "鞋", pinyin: "xié", meaning: "shoes", category: "clothing" },
  {
    hanzi: "帽子",
    pinyin: "màozi",
    meaning: "hat, cap",
    category: "clothing",
  },
  { hanzi: "裤子", pinyin: "kùzi", meaning: "pants", category: "clothing" },
  { hanzi: "裙子", pinyin: "qúnzi", meaning: "skirt", category: "clothing" },

  // Colors
  { hanzi: "红", pinyin: "hóng", meaning: "red", category: "colors" },
  { hanzi: "黄", pinyin: "huáng", meaning: "yellow", category: "colors" },
  { hanzi: "蓝", pinyin: "lán", meaning: "blue", category: "colors" },
  { hanzi: "白", pinyin: "bái", meaning: "white", category: "colors" },
  { hanzi: "黑", pinyin: "hēi", meaning: "black", category: "colors" },
  { hanzi: "绿", pinyin: "lǜ", meaning: "green", category: "colors" },

  // Numbers & Measure Words
  { hanzi: "百", pinyin: "bǎi", meaning: "hundred", category: "numbers" },
  { hanzi: "千", pinyin: "qiān", meaning: "thousand", category: "numbers" },
  { hanzi: "零", pinyin: "líng", meaning: "zero", category: "numbers" },
  {
    hanzi: "块",
    pinyin: "kuài",
    meaning: "yuan (money), piece",
    category: "measure",
  },
  {
    hanzi: "元",
    pinyin: "yuán",
    meaning: "yuan (formal)",
    category: "measure",
  },
  {
    hanzi: "件",
    pinyin: "jiàn",
    meaning: "item (for clothes, matters)",
    category: "measure",
  },
  {
    hanzi: "张",
    pinyin: "zhāng",
    meaning: "sheet (for paper, tickets)",
    category: "measure",
  },
  {
    hanzi: "只",
    pinyin: "zhī",
    meaning: "measure for animals, one of a pair",
    category: "measure",
  },

  // Verbs
  { hanzi: "帮助", pinyin: "bāngzhù", meaning: "to help", category: "verbs" },
  { hanzi: "告诉", pinyin: "gàosu", meaning: "to tell", category: "verbs" },
  { hanzi: "问", pinyin: "wèn", meaning: "to ask", category: "verbs" },
  { hanzi: "回答", pinyin: "huídá", meaning: "to answer", category: "verbs" },
  {
    hanzi: "说话",
    pinyin: "shuōhuà",
    meaning: "to speak",
    category: "verbs",
  },
  { hanzi: "等", pinyin: "děng", meaning: "to wait", category: "verbs" },
  {
    hanzi: "送",
    pinyin: "sòng",
    meaning: "to give, send",
    category: "verbs",
  },
  { hanzi: "给", pinyin: "gěi", meaning: "to give", category: "verbs" },
  { hanzi: "找", pinyin: "zhǎo", meaning: "to look for", category: "verbs" },
  { hanzi: "用", pinyin: "yòng", meaning: "to use", category: "verbs" },
  { hanzi: "玩", pinyin: "wán", meaning: "to play", category: "verbs" },
  { hanzi: "跳舞", pinyin: "tiàowǔ", meaning: "to dance", category: "verbs" },
  { hanzi: "唱歌", pinyin: "chànggē", meaning: "to sing", category: "verbs" },
  { hanzi: "游泳", pinyin: "yóuyǒng", meaning: "to swim", category: "verbs" },
  {
    hanzi: "运动",
    pinyin: "yùndòng",
    meaning: "to exercise",
    category: "verbs",
  },
  { hanzi: "休息", pinyin: "xiūxi", meaning: "to rest", category: "verbs" },
  {
    hanzi: "睡觉",
    pinyin: "shuìjiào",
    meaning: "to sleep",
    category: "verbs",
  },
  {
    hanzi: "起床",
    pinyin: "qǐchuáng",
    meaning: "to get up",
    category: "verbs",
  },
  {
    hanzi: "洗澡",
    pinyin: "xǐzǎo",
    meaning: "to bathe, shower",
    category: "verbs",
  },
  { hanzi: "结婚", pinyin: "jiéhūn", meaning: "to marry", category: "verbs" },
  { hanzi: "工作", pinyin: "gōngzuò", meaning: "to work", category: "verbs" },
  { hanzi: "学习", pinyin: "xuéxí", meaning: "to study", category: "verbs" },
  { hanzi: "教", pinyin: "jiāo", meaning: "to teach", category: "verbs" },
  { hanzi: "开始", pinyin: "kāishǐ", meaning: "to begin", category: "verbs" },
  { hanzi: "结束", pinyin: "jiéshù", meaning: "to end", category: "verbs" },
  { hanzi: "完", pinyin: "wán", meaning: "to finish", category: "verbs" },
  {
    hanzi: "懂",
    pinyin: "dǒng",
    meaning: "to understand",
    category: "verbs",
  },
  {
    hanzi: "觉得",
    pinyin: "juéde",
    meaning: "to feel, think",
    category: "verbs",
  },
  { hanzi: "希望", pinyin: "xīwàng", meaning: "to hope", category: "verbs" },
  { hanzi: "要", pinyin: "yào", meaning: "to want, need", category: "verbs" },
  { hanzi: "可以", pinyin: "kěyǐ", meaning: "can, may", category: "verbs" },
  { hanzi: "应该", pinyin: "yīnggāi", meaning: "should", category: "verbs" },
  {
    hanzi: "可能",
    pinyin: "kěnéng",
    meaning: "may, might",
    category: "verbs",
  },

  // Adjectives
  { hanzi: "快", pinyin: "kuài", meaning: "fast", category: "adjectives" },
  { hanzi: "慢", pinyin: "màn", meaning: "slow", category: "adjectives" },
  { hanzi: "新", pinyin: "xīn", meaning: "new", category: "adjectives" },
  { hanzi: "旧", pinyin: "jiù", meaning: "old", category: "adjectives" },
  { hanzi: "长", pinyin: "cháng", meaning: "long", category: "adjectives" },
  { hanzi: "短", pinyin: "duǎn", meaning: "short", category: "adjectives" },
  { hanzi: "远", pinyin: "yuǎn", meaning: "far", category: "adjectives" },
  { hanzi: "近", pinyin: "jìn", meaning: "near", category: "adjectives" },
  {
    hanzi: "贵",
    pinyin: "guì",
    meaning: "expensive",
    category: "adjectives",
  },
  {
    hanzi: "便宜",
    pinyin: "piányi",
    meaning: "cheap",
    category: "adjectives",
  },
  {
    hanzi: "难",
    pinyin: "nán",
    meaning: "difficult",
    category: "adjectives",
  },
  {
    hanzi: "容易",
    pinyin: "róngyì",
    meaning: "easy",
    category: "adjectives",
  },
  { hanzi: "累", pinyin: "lèi", meaning: "tired", category: "adjectives" },
  { hanzi: "饿", pinyin: "è", meaning: "hungry", category: "adjectives" },
  { hanzi: "渴", pinyin: "kě", meaning: "thirsty", category: "adjectives" },
  { hanzi: "困", pinyin: "kùn", meaning: "sleepy", category: "adjectives" },
  { hanzi: "忙", pinyin: "máng", meaning: "busy", category: "adjectives" },
  {
    hanzi: "安静",
    pinyin: "ānjìng",
    meaning: "quiet",
    category: "adjectives",
  },
  {
    hanzi: "干净",
    pinyin: "gānjìng",
    meaning: "clean",
    category: "adjectives",
  },
  { hanzi: "脏", pinyin: "zāng", meaning: "dirty", category: "adjectives" },
  { hanzi: "对", pinyin: "duì", meaning: "correct", category: "adjectives" },
  { hanzi: "错", pinyin: "cuò", meaning: "wrong", category: "adjectives" },
  {
    hanzi: "真",
    pinyin: "zhēn",
    meaning: "real, true",
    category: "adjectives",
  },
  { hanzi: "假", pinyin: "jiǎ", meaning: "fake", category: "adjectives" },
  {
    hanzi: "重要",
    pinyin: "zhòngyào",
    meaning: "important",
    category: "adjectives",
  },
  {
    hanzi: "特别",
    pinyin: "tèbié",
    meaning: "special",
    category: "adjectives",
  },
  {
    hanzi: "一样",
    pinyin: "yíyàng",
    meaning: "same",
    category: "adjectives",
  },
  {
    hanzi: "不同",
    pinyin: "bùtóng",
    meaning: "different",
    category: "adjectives",
  },

  // Adverbs & Connectives
  { hanzi: "很", pinyin: "hěn", meaning: "very", category: "adverbs" },
  { hanzi: "太", pinyin: "tài", meaning: "too", category: "adverbs" },
  { hanzi: "最", pinyin: "zuì", meaning: "most", category: "adverbs" },
  { hanzi: "更", pinyin: "gèng", meaning: "more", category: "adverbs" },
  { hanzi: "还", pinyin: "hái", meaning: "still, also", category: "adverbs" },
  { hanzi: "就", pinyin: "jiù", meaning: "just, then", category: "adverbs" },
  { hanzi: "才", pinyin: "cái", meaning: "only then", category: "adverbs" },
  { hanzi: "一起", pinyin: "yìqǐ", meaning: "together", category: "adverbs" },
  { hanzi: "也", pinyin: "yě", meaning: "also", category: "adverbs" },
  { hanzi: "都", pinyin: "dōu", meaning: "all, both", category: "adverbs" },
  { hanzi: "只", pinyin: "zhǐ", meaning: "only", category: "adverbs" },
  {
    hanzi: "已经",
    pinyin: "yǐjīng",
    meaning: "already",
    category: "adverbs",
  },
  {
    hanzi: "正在",
    pinyin: "zhèngzài",
    meaning: "in the process of",
    category: "adverbs",
  },
  {
    hanzi: "总是",
    pinyin: "zǒngshì",
    meaning: "always",
    category: "adverbs",
  },
  {
    hanzi: "有时候",
    pinyin: "yǒu shíhou",
    meaning: "sometimes",
    category: "adverbs",
  },
  {
    hanzi: "然后",
    pinyin: "ránhòu",
    meaning: "then, after that",
    category: "connectives",
  },
  {
    hanzi: "因为",
    pinyin: "yīnwèi",
    meaning: "because",
    category: "connectives",
  },
  {
    hanzi: "所以",
    pinyin: "suǒyǐ",
    meaning: "so, therefore",
    category: "connectives",
  },
  {
    hanzi: "但是",
    pinyin: "dànshì",
    meaning: "but",
    category: "connectives",
  },
  { hanzi: "如果", pinyin: "rúguǒ", meaning: "if", category: "connectives" },

  // Question Words
  {
    hanzi: "为什么",
    pinyin: "wèishénme",
    meaning: "why",
    category: "questions",
  },
  { hanzi: "怎么", pinyin: "zěnme", meaning: "how", category: "questions" },
  { hanzi: "哪", pinyin: "nǎ", meaning: "which", category: "questions" },
  {
    hanzi: "哪个",
    pinyin: "nǎge",
    meaning: "which one",
    category: "questions",
  },
  {
    hanzi: "哪些",
    pinyin: "nǎxiē",
    meaning: "which ones",
    category: "questions",
  },

  // Other Important Words
  { hanzi: "东西", pinyin: "dōngxi", meaning: "thing", category: "other" },
  {
    hanzi: "事情",
    pinyin: "shìqing",
    meaning: "matter, affair",
    category: "other",
  },
  {
    hanzi: "问题",
    pinyin: "wèntí",
    meaning: "question, problem",
    category: "other",
  },
  { hanzi: "意思", pinyin: "yìsi", meaning: "meaning", category: "other" },
  { hanzi: "名字", pinyin: "míngzi", meaning: "name", category: "other" },
  { hanzi: "钱", pinyin: "qián", meaning: "money", category: "other" },
  { hanzi: "号", pinyin: "hào", meaning: "number, date", category: "other" },
  {
    hanzi: "身体",
    pinyin: "shēntǐ",
    meaning: "body, health",
    category: "other",
  },
  {
    hanzi: "生活",
    pinyin: "shēnghuó",
    meaning: "life, living",
    category: "other",
  },
  {
    hanzi: "生日",
    pinyin: "shēngrì",
    meaning: "birthday",
    category: "other",
  },
  { hanzi: "礼物", pinyin: "lǐwù", meaning: "gift", category: "other" },
  { hanzi: "故事", pinyin: "gùshi", meaning: "story", category: "other" },
  { hanzi: "新闻", pinyin: "xīnwén", meaning: "news", category: "other" },
  { hanzi: "音乐", pinyin: "yīnyuè", meaning: "music", category: "other" },
  { hanzi: "电影", pinyin: "diànyǐng", meaning: "movie", category: "other" },
  { hanzi: "天气", pinyin: "tiānqì", meaning: "weather", category: "other" },
  { hanzi: "季节", pinyin: "jìjié", meaning: "season", category: "other" },
  {
    hanzi: "春天",
    pinyin: "chūntiān",
    meaning: "spring",
    category: "seasons",
  },
  {
    hanzi: "夏天",
    pinyin: "xiàtiān",
    meaning: "summer",
    category: "seasons",
  },
  {
    hanzi: "秋天",
    pinyin: "qiūtiān",
    meaning: "autumn",
    category: "seasons",
  },
  {
    hanzi: "冬天",
    pinyin: "dōngtiān",
    meaning: "winter",
    category: "seasons",
  },

  // Directions
  { hanzi: "东", pinyin: "dōng", meaning: "east", category: "directions" },
  { hanzi: "西", pinyin: "xī", meaning: "west", category: "directions" },
  { hanzi: "南", pinyin: "nán", meaning: "south", category: "directions" },
  { hanzi: "北", pinyin: "běi", meaning: "north", category: "directions" },

  // Transportation
  {
    hanzi: "汽车",
    pinyin: "qìchē",
    meaning: "car",
    category: "transportation",
  },
  {
    hanzi: "公共汽车",
    pinyin: "gōnggòng qìchē",
    meaning: "bus",
    category: "transportation",
  },
  {
    hanzi: "地铁",
    pinyin: "dìtiě",
    meaning: "subway",
    category: "transportation",
  },
  {
    hanzi: "自行车",
    pinyin: "zìxíngchē",
    meaning: "bicycle",
    category: "transportation",
  },

  // Countries & Languages
  {
    hanzi: "英国",
    pinyin: "Yīngguó",
    meaning: "England, UK",
    category: "countries",
  },
  {
    hanzi: "美国",
    pinyin: "Měiguó",
    meaning: "America, USA",
    category: "countries",
  },
  {
    hanzi: "法国",
    pinyin: "Fǎguó",
    meaning: "France",
    category: "countries",
  },
  {
    hanzi: "德国",
    pinyin: "Déguó",
    meaning: "Germany",
    category: "countries",
  },
  { hanzi: "日本", pinyin: "Rìběn", meaning: "Japan", category: "countries" },
  {
    hanzi: "韩国",
    pinyin: "Hánguó",
    meaning: "Korea",
    category: "countries",
  },
  {
    hanzi: "英语",
    pinyin: "Yīngyǔ",
    meaning: "English",
    category: "languages",
  },
  { hanzi: "法语", pinyin: "Fǎyǔ", meaning: "French", category: "languages" },
  {
    hanzi: "日语",
    pinyin: "Rìyǔ",
    meaning: "Japanese",
    category: "languages",
  },
  {
    hanzi: "韩语",
    pinyin: "Hányǔ",
    meaning: "Korean",
    category: "languages",
  },

  // School & Study
  {
    hanzi: "学校",
    pinyin: "xuéxiào",
    meaning: "school",
    category: "education",
  },
  {
    hanzi: "大学",
    pinyin: "dàxué",
    meaning: "university",
    category: "education",
  },
  {
    hanzi: "教室",
    pinyin: "jiàoshì",
    meaning: "classroom",
    category: "education",
  },
  { hanzi: "考试", pinyin: "kǎoshì", meaning: "exam", category: "education" },
  {
    hanzi: "成绩",
    pinyin: "chéngjì",
    meaning: "grade, score",
    category: "education",
  },

  // Shopping
  {
    hanzi: "商店",
    pinyin: "shāngdiàn",
    meaning: "shop, store",
    category: "shopping",
  },
  {
    hanzi: "超市",
    pinyin: "chāoshì",
    meaning: "supermarket",
    category: "shopping",
  },
  {
    hanzi: "市场",
    pinyin: "shìchǎng",
    meaning: "market",
    category: "shopping",
  },

  // Health
  {
    hanzi: "医院",
    pinyin: "yīyuàn",
    meaning: "hospital",
    category: "health",
  },
  { hanzi: "医生", pinyin: "yīshēng", meaning: "doctor", category: "health" },
  { hanzi: "药", pinyin: "yào", meaning: "medicine", category: "health" },
  {
    hanzi: "生病",
    pinyin: "shēngbìng",
    meaning: "to get sick",
    category: "health",
  },
  {
    hanzi: "健康",
    pinyin: "jiànkāng",
    meaning: "health, healthy",
    category: "health",
  },

  // Emotions
  {
    hanzi: "高兴",
    pinyin: "gāoxìng",
    meaning: "happy",
    category: "emotions",
  },
  {
    hanzi: "快乐",
    pinyin: "kuàilè",
    meaning: "happy, joyful",
    category: "emotions",
  },
  { hanzi: "难过", pinyin: "nánguò", meaning: "sad", category: "emotions" },
  {
    hanzi: "生气",
    pinyin: "shēngqì",
    meaning: "angry",
    category: "emotions",
  },
  { hanzi: "害怕", pinyin: "hàipà", meaning: "afraid", category: "emotions" },
  {
    hanzi: "紧张",
    pinyin: "jǐnzhāng",
    meaning: "nervous",
    category: "emotions",
  },
  {
    hanzi: "舒服",
    pinyin: "shūfu",
    meaning: "comfortable",
    category: "emotions",
  },
  {
    hanzi: "不好意思",
    pinyin: "bù hǎoyìsi",
    meaning: "embarrassed, sorry",
    category: "emotions",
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
