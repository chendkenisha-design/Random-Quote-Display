/* ==========================================================================
   CURATED LOCAL DATABASE (60 Quotes across 6 Categories)
   ========================================================================== */
const LOCAL_QUOTES = [
  // INSPIRATION
  { id: 1, text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "inspiration" },
  { id: 2, text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "inspiration" },
  { id: 3, text: "It always seems impossible until it's done.", author: "Nelson Mandela", category: "inspiration" },
  { id: 4, text: "Act as if what you do makes a difference. It does.", author: "William James", category: "inspiration" },
  { id: 5, text: "The best way to predict your future is to create it.", author: "Abraham Lincoln", category: "inspiration" },
  { id: 6, text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman", category: "inspiration" },
  { id: 7, text: "You define your own life. Don't let other people write your script.", author: "Oprah Winfrey", category: "inspiration" },
  { id: 8, text: "Nothing is impossible, the word itself says 'I'm possible!'", author: "Audrey Hepburn", category: "inspiration" },
  { id: 9, text: "The bad news is time flies. The good news is you're the pilot.", author: "Michael Altshuler", category: "inspiration" },
  { id: 10, text: "Limit your 'always' and your 'nevers'.", author: "Amy Poehler", category: "inspiration" },

  // WISDOM
  { id: 11, text: "Knowing yourself is the beginning of all wisdom.", author: "Aristotle", category: "wisdom" },
  { id: 12, text: "The only true wisdom is in knowing you know nothing.", author: "Socrates", category: "wisdom" },
  { id: 13, text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu", category: "wisdom" },
  { id: 14, text: "Do not go where the path may lead, go instead where there is no path and leave a trail.", author: "Ralph Waldo Emerson", category: "wisdom" },
  { id: 15, text: "Life is not a problem to be solved, but a reality to be experienced.", author: "Søren Kierkegaard", category: "wisdom" },
  { id: 16, text: "We do not inherit the earth from our ancestors, we borrow it from our children.", author: "Native American Proverb", category: "wisdom" },
  { id: 17, text: "Turn your wounds into wisdom.", author: "Oprah Winfrey", category: "wisdom" },
  { id: 18, text: "Silence is a source of great strength.", author: "Lao Tzu", category: "wisdom" },
  { id: 19, text: "Wonder is the beginning of wisdom.", author: "Socrates", category: "wisdom" },
  { id: 20, text: "A wise man adapts himself to circumstances, as water shapes itself to the vessel that contains it.", author: "Chinese Proverb", category: "wisdom" },

  // SUCCESS
  { id: 21, text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "success" },
  { id: 22, text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau", category: "success" },
  { id: 23, text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "success" },
  { id: 24, text: "I find that the harder I work, the more luck I seem to have.", author: "Thomas Jefferson", category: "success" },
  { id: 25, text: "The secret of success is to do the common thing uncommonly well.", author: "John D. Rockefeller Jr.", category: "success" },
  { id: 26, text: "Opportunities don't happen. You create them.", author: "Chris Grosser", category: "success" },
  { id: 27, text: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller", category: "success" },
  { id: 28, text: "Success is walking from failure to failure with no loss of enthusiasm.", author: "Winston Churchill", category: "success" },
  { id: 29, text: "The real test is not whether you avoid this failure, because you won't. It's whether you let it harden or shame you into inaction, or whether you learn from it; whether you choose to persevere.", author: "Barack Obama", category: "success" },
  { id: 30, text: "I fail-safe when I try my hardest.", author: "Unknown", category: "success" },

  // LIFE
  { id: 31, text: "In the end, it's not the years in your life that count. It's the life in your years.", author: "Abraham Lincoln", category: "life" },
  { id: 32, text: "Life is what happens when you're busy making other plans.", author: "John Lennon", category: "life" },
  { id: 33, text: "You only live once, but if you do it right, once is enough.", author: "Mae West", category: "life" },
  { id: 34, text: "Many of life's failures are people who did not realize how close they were to success when they gave up.", author: "Thomas A. Edison", category: "life" },
  { id: 35, text: "Live in the sunshine, swim the sea, drink the wild air.", author: "Ralph Waldo Emerson", category: "life" },
  { id: 36, text: "Good friends, good books, and a sleepy conscience: this is the ideal life.", author: "Mark Twain", category: "life" },
  { id: 37, text: "Life is short, and it is up to you to make it sweet.", author: "Sarah Louise Delany", category: "life" },
  { id: 38, text: "The purpose of our lives is to be happy.", author: "Dalai Lama", category: "life" },
  { id: 39, text: "Life is a succession of lessons which must be lived to be understood.", author: "Helen Keller", category: "life" },
  { id: 40, text: "Get busy living or get busy dying.", author: "Stephen King", category: "life" },

  // CREATIVITY
  { id: 41, text: "Creativity is intelligence having fun.", author: "Albert Einstein", category: "creativity" },
  { id: 42, text: "You can't use up creativity. The more you use, the more you have.", author: "Maya Angelou", category: "creativity" },
  { id: 43, text: "Every child is an artist. The problem is how to remain an artist once he grows up.", author: "Pablo Picasso", category: "creativity" },
  { id: 44, text: "An idea that is not dangerous is unworthy of being called an idea at all.", author: "Oscar Wilde", category: "creativity" },
  { id: 45, text: "Art is the elimination of the unnecessary.", author: "Pablo Picasso", category: "creativity" },
  { id: 46, text: "To live a creative life, we must lose our fear of being wrong.", author: "Joseph Chilton Pearce", category: "creativity" },
  { id: 47, text: "Creativity requires courage.", author: "Henri Matisse", category: "creativity" },
  { id: 48, text: "The chief enemy of creativity is good sense.", author: "Pablo Picasso", category: "creativity" },
  { id: 49, text: "Make visible what, without you, might perhaps never have been seen.", author: "Robert Bresson", category: "creativity" },
  { id: 50, text: "Creativity is a wild mind and a disciplined eye.", author: "Dorothy Parker", category: "creativity" },

  // MINDFULNESS
  { id: 51, text: "Be present in all things and thankful for all things.", author: "Maya Angelou", category: "mindfulness" },
  { id: 52, text: "The present moment is filled with joy and happiness. If you are attentive, you will see it.", author: "Thich Nhat Hanh", category: "mindfulness" },
  { id: 53, text: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.", author: "Thich Nhat Hanh", category: "mindfulness" },
  { id: 54, text: "Rule your mind or it will rule you.", author: "Horace", category: "mindfulness" },
  { id: 55, text: "Quiet the mind and the soul will speak.", author: "Ma Jaya Sati Bhagavati", category: "mindfulness" },
  { id: 56, text: "Breathe in deeply to bring your mind home to your body.", author: "Thich Nhat Hanh", category: "mindfulness" },
  { id: 57, text: "Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.", author: "Buddha", category: "mindfulness" },
  { id: 58, text: "Mindfulness isn't difficult, we just need to remember to do it.", author: "Sharon Salzberg", category: "mindfulness" },
  { id: 59, text: "The little things? The little moments? They aren't little.", author: "Jon Kabat-Zinn", category: "mindfulness" },
  { id: 60, text: "Be here now.", author: "Ram Dass", category: "mindfulness" }
];

/* ==========================================================================
   APPLICATION STATE
   ========================================================================== */
let currentQuote = null;
let currentCategory = "all";
let displayedQuoteHistory = []; // Keep track of the last 10 displayed quotes to prevent consecutive repeats
const HISTORY_LIMIT = 10;
let favoriteQuotes = [];

// Speech synthesis speech reference
let currentSpeechUtterance = null;
let isSpeaking = false;

/* ==========================================================================
   DOM ELEMENTS
   ========================================================================== */
const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const quoteCategoryEl = document.getElementById("quote-category");
const newQuoteBtn = document.getElementById("new-quote-btn");
const favoriteQuoteBtn = document.getElementById("favorite-quote-btn");
const copyBtn = document.getElementById("copy-btn");
const speakBtn = document.getElementById("speak-btn");
const audioWavesEl = document.getElementById("audio-waves");
const themeToggleBtn = document.getElementById("theme-toggle");
const toggleFavoritesBtn = document.getElementById("toggle-favorites-btn");
const closeDrawerBtn = document.getElementById("close-drawer-btn");
const drawerOverlay = document.getElementById("drawer-overlay");
const favoritesDrawer = document.getElementById("favorites-drawer");
const favListContainer = document.getElementById("fav-list-container");
const favSearchInput = document.getElementById("fav-search");
const clearAllFavsBtn = document.getElementById("clear-all-favs");
const favCountBadge = document.getElementById("fav-count");
const categoryChips = document.querySelectorAll(".category-chip");
const shareToggleBtn = document.getElementById("share-toggle-btn");
const shareMenu = document.getElementById("share-menu");
const shareItems = document.querySelectorAll(".share-item");
const toastContainer = document.getElementById("toast-container");
const quoteCard = document.getElementById("quote-card");

/* ==========================================================================
   INIT & EVENT LISTENERS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Load Favorites from LocalStorage
  loadFavorites();
  
  // Set User Theme
  initTheme();
  
  // Load First Quote
  getNewQuote();
  
  // Wire up main actions
  newQuoteBtn.addEventListener("click", () => getNewQuote());
  favoriteQuoteBtn.addEventListener("click", toggleFavoriteCurrentQuote);
  copyBtn.addEventListener("click", copyCurrentQuoteToClipboard);
  speakBtn.addEventListener("click", toggleSpeech);
  
  // Theme Toggle
  themeToggleBtn.addEventListener("click", toggleTheme);
  
  // Favorites Drawer toggling
  toggleFavoritesBtn.addEventListener("click", openFavoritesDrawer);
  closeDrawerBtn.addEventListener("click", closeFavoritesDrawer);
  drawerOverlay.addEventListener("click", closeFavoritesDrawer);
  
  // Favorites Actions
  favSearchInput.addEventListener("input", filterFavorites);
  clearAllFavsBtn.addEventListener("click", clearAllFavorites);
  
  // Category Filtering
  categoryChips.forEach(chip => {
    chip.addEventListener("click", (e) => {
      // Toggle Active chip classes
      categoryChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      
      // Update state
      currentCategory = chip.dataset.category;
      getNewQuote();
    });
  });

  // Share menu toggle
  shareToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    shareMenu.classList.toggle("show");
  });

  // Close share menu clicking elsewhere
  document.addEventListener("click", () => {
    shareMenu.classList.remove("show");
  });

  // Handle share clicks
  shareItems.forEach(item => {
    item.addEventListener("click", (e) => {
      const platform = e.currentTarget.dataset.platform;
      shareQuote(platform);
    });
  });
});

/* ==========================================================================
   CORE QUOTE LOGIC
   ========================================================================== */

/**
 * Retrieves a new quote, attempting API fetch when "All" is active, 
 * falling back gracefully to the rich local dataset.
 */
async function getNewQuote() {
  stopSpeaking(); // Reset speech if speaking
  
  // Visual indicators
  newQuoteBtn.disabled = true;
  newQuoteBtn.classList.add("loading");
  
  let selectedQuote = null;
  
  // Try fetching API only if "all" category is selected and we're online
  if (currentCategory === "all" && navigator.onLine) {
    try {
      selectedQuote = await fetchRandomQuoteFromAPI();
    } catch (err) {
      console.warn("API quote fetch failed, using local database:", err);
      // Fallback will happen naturally below since selectedQuote remains null
    }
  }
  
  // Fallback or specific category: Get from local list
  if (!selectedQuote) {
    selectedQuote = getLocalQuoteWithNoConsecutiveRepeats();
  }
  
  if (selectedQuote) {
    // Record in history to prevent repeats
    addToHistory(selectedQuote.id || selectedQuote.text);
    currentQuote = selectedQuote;
    displayQuote(selectedQuote);
  }
  
  setTimeout(() => {
    newQuoteBtn.disabled = false;
    newQuoteBtn.classList.remove("loading");
  }, 300);
}

/**
 * Attempts to fetch a random quote from dummyjson API
 */
async function fetchRandomQuoteFromAPI() {
  // Use a controller to abort if it takes too long (e.g. 2.5 seconds timeout)
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), 2500);
  
  try {
    const res = await fetch("https://dummyjson.com/quotes/random", { signal: controller.signal });
    clearTimeout(id);
    
    if (!res.ok) throw new Error("HTTP error " + res.status);
    
    const data = await res.json();
    return {
      text: data.quote,
      author: data.author,
      category: "inspiration" // API quote mapped default
    };
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

/**
 * Grabs a quote from the local database filtering by active category,
 * preventing consecutive repeats by inspecting recent history.
 */
function getLocalQuoteWithNoConsecutiveRepeats() {
  // Filter by category
  const filtered = currentCategory === "all" 
    ? LOCAL_QUOTES 
    : LOCAL_QUOTES.filter(q => q.category === currentCategory);
    
  if (filtered.length === 0) return null;
  if (filtered.length === 1) return filtered[0];
  
  // Keep picking a random quote until we get one that is not in our recent history
  let picked = null;
  let attempts = 0;
  const maxAttempts = 30; // Safety threshold
  
  do {
    const randomIndex = Math.floor(Math.random() * filtered.length);
    picked = filtered[randomIndex];
    attempts++;
  } while (displayedQuoteHistory.includes(picked.id) && attempts < maxAttempts);
  
  return picked;
}

/**
 * Appends Quote ID/Identifier to history stack and enforces limits.
 */
function addToHistory(identifier) {
  displayedQuoteHistory.push(identifier);
  if (displayedQuoteHistory.length > HISTORY_LIMIT) {
    displayedQuoteHistory.shift();
  }
}

/**
 * Animates and displays the quote on the DOM.
 */
function displayQuote(quote) {
  // Fade out elements
  quoteTextEl.classList.add("fade-out");
  quoteAuthorEl.classList.add("fade-out");
  quoteCategoryEl.classList.add("fade-out");
  
  // Wait for fade out animation to finish, then swap content and fade in
  setTimeout(() => {
    quoteTextEl.textContent = quote.text;
    quoteAuthorEl.textContent = quote.author || "Unknown";
    
    // Capitalize category name
    const catFormatted = quote.category.charAt(0).toUpperCase() + quote.category.slice(1);
    quoteCategoryEl.textContent = catFormatted;
    
    // Update Favorite heart icon active state
    updateFavoriteButtonUI(isQuoteInFavorites(quote));
    
    // Remove fade-out and apply fade-in
    quoteTextEl.classList.remove("fade-out");
    quoteAuthorEl.classList.remove("fade-out");
    quoteCategoryEl.classList.remove("fade-out");
    
    quoteTextEl.classList.add("fade-in");
    quoteAuthorEl.classList.add("fade-in");
    quoteCategoryEl.classList.add("fade-in");
    
    // Remove fade-in class after it finishes
    setTimeout(() => {
      quoteTextEl.classList.remove("fade-in");
      quoteAuthorEl.classList.remove("fade-in");
      quoteCategoryEl.classList.remove("fade-in");
    }, 300);
    
  }, 250);
}

/* ==========================================================================
   FAVORITES SYSTEM (LOCAL STORAGE)
   ========================================================================== */

/**
 * Loads favorite quotes list from localStorage.
 */
function loadFavorites() {
  const stored = localStorage.getItem("inspire_favorites");
  if (stored) {
    try {
      favoriteQuotes = JSON.parse(stored);
    } catch (e) {
      favoriteQuotes = [];
    }
  }
  updateFavoritesBadge();
  renderFavoritesList();
}

/**
 * Saves favorite quotes list to localStorage.
 */
function saveFavorites() {
  localStorage.setItem("inspire_favorites", JSON.stringify(favoriteQuotes));
  updateFavoritesBadge();
  renderFavoritesList();
}

/**
 * Checks if a specific quote is already saved.
 */
function isQuoteInFavorites(quote) {
  return favoriteQuotes.some(fav => fav.text.toLowerCase().trim() === quote.text.toLowerCase().trim());
}

/**
 * Adds or removes the currently shown quote from the favorites list.
 */
function toggleFavoriteCurrentQuote() {
  if (!currentQuote) return;
  
  const isFav = isQuoteInFavorites(currentQuote);
  
  if (isFav) {
    // Remove it
    favoriteQuotes = favoriteQuotes.filter(fav => fav.text.toLowerCase().trim() !== currentQuote.text.toLowerCase().trim());
    showToast("<i class='fa-regular fa-heart-broken'></i> Removed from Favorites");
    updateFavoriteButtonUI(false);
  } else {
    // Add it
    favoriteQuotes.push({
      text: currentQuote.text,
      author: currentQuote.author,
      category: currentQuote.category || "inspiration"
    });
    showToast("<i class='fa-solid fa-heart'></i> Saved to Favorites");
    updateFavoriteButtonUI(true);
  }
  saveFavorites();
}

/**
 * Renders the HTML structure for favorites drawer based on filters.
 */
function renderFavoritesList(filterText = "") {
  // Clear container
  favListContainer.innerHTML = "";
  
  // Filter list
  const query = filterText.toLowerCase().trim();
  const filtered = favoriteQuotes.filter(fav => 
    fav.text.toLowerCase().includes(query) || 
    fav.author.toLowerCase().includes(query)
  );
  
  if (filtered.length === 0) {
    favListContainer.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-folder-open empty-icon"></i>
        <p>${query ? 'No matching quotes' : 'No saved quotes yet'}</p>
        <span>${query ? 'Try searching something else.' : 'Click the heart icon on any quote to save it here.'}</span>
      </div>
    `;
    return;
  }
  
  filtered.forEach((fav, index) => {
    const item = document.createElement("div");
    item.className = "fav-item";
    
    item.innerHTML = `
      <p class="fav-text">"${fav.text}"</p>
      <div class="fav-author-row">
        <span class="fav-author">— ${fav.author}</span>
        <div class="fav-actions">
          <button class="fav-action-btn load-fav" title="Load Quote" aria-label="Load Quote">
            <i class="fa-solid fa-expand"></i>
          </button>
          <button class="fav-action-btn copy-fav" title="Copy Text" aria-label="Copy Text">
            <i class="fa-regular fa-copy"></i>
          </button>
          <button class="fav-action-btn delete-fav" title="Delete Saved Quote" aria-label="Delete Saved Quote">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
    
    // Wire up events inside the favorite item
    item.querySelector(".load-fav").addEventListener("click", () => {
      currentQuote = fav;
      displayQuote(fav);
      closeFavoritesDrawer();
      showToast("<i class='fa-solid fa-arrow-right-to-bracket'></i> Quote loaded");
    });
    
    item.querySelector(".copy-fav").addEventListener("click", () => {
      navigator.clipboard.writeText(`"${fav.text}" — ${fav.author}`);
      showToast("<i class='fa-solid fa-circle-check'></i> Copied!");
    });
    
    item.querySelector(".delete-fav").addEventListener("click", () => {
      favoriteQuotes = favoriteQuotes.filter(f => f.text !== fav.text);
      saveFavorites();
      
      // If the deleted quote is the one currently displayed, update the heart button state
      if (currentQuote && currentQuote.text === fav.text) {
        updateFavoriteButtonUI(false);
      }
      showToast("<i class='fa-regular fa-trash-can'></i> Deleted");
    });
    
    favListContainer.appendChild(item);
  });
}

/**
 * Filter handler for keyboard typing in favorites search.
 */
function filterFavorites(e) {
  renderFavoritesList(e.target.value);
}

/**
 * Deletes all stored favorite quotes.
 */
function clearAllFavorites() {
  if (favoriteQuotes.length === 0) return;
  
  if (confirm("Are you sure you want to clear all favorite quotes? This cannot be undone.")) {
    favoriteQuotes = [];
    saveFavorites();
    updateFavoriteButtonUI(false);
    showToast("<i class='fa-solid fa-dumpster-fire'></i> Cleared all favorites");
  }
}

/**
 * Updates the floating badge counter in the header.
 */
function updateFavoritesBadge() {
  const count = favoriteQuotes.length;
  favCountBadge.textContent = count;
  if (count > 0) {
    favCountBadge.style.transform = "scale(1)";
  } else {
    favCountBadge.style.transform = "scale(0)";
  }
}

/**
 * Updates UI of heart button on the main quote card.
 */
function updateFavoriteButtonUI(isActive) {
  const heartIcon = favoriteQuoteBtn.querySelector("i");
  if (isActive) {
    favoriteQuoteBtn.classList.add("active");
    heartIcon.className = "fa-solid fa-heart";
  } else {
    favoriteQuoteBtn.classList.remove("active");
    heartIcon.className = "fa-regular fa-heart";
  }
}

/* ==========================================================================
   FAVORITES DRAWER OPEN/CLOSE
   ========================================================================== */
function openFavoritesDrawer() {
  stopSpeaking(); // Silence text to speech
  favoritesDrawer.classList.add("active");
  drawerOverlay.classList.add("active");
  favSearchInput.value = "";
  renderFavoritesList();
  favSearchInput.focus();
}

function closeFavoritesDrawer() {
  favoritesDrawer.classList.remove("active");
  drawerOverlay.classList.remove("active");
}

/* ==========================================================================
   SPEECH SYNTHESIS (TEXT TO SPEECH)
   ========================================================================== */

/**
 * Reads aloud or halts reading of the active quote.
 */
function toggleSpeech() {
  if (!currentQuote) return;
  
  if (isSpeaking) {
    stopSpeaking();
  } else {
    startSpeaking();
  }
}

function startSpeaking() {
  if (!('speechSynthesis' in window)) {
    showToast("<i class='fa-solid fa-triangle-exclamation'></i> Speech synthesis not supported in this browser.");
    return;
  }
  
  window.speechSynthesis.cancel(); // Stop any pending utterances
  
  const textToSpeak = `${currentQuote.text}. By ${currentQuote.author || "Unknown"}`;
  currentSpeechUtterance = new SpeechSynthesisUtterance(textToSpeak);
  
  // Set clean parameters
  currentSpeechUtterance.rate = 0.95; // Slightly slower for clear dictation
  currentSpeechUtterance.pitch = 1.0;
  
  // Visualizer events
  currentSpeechUtterance.onstart = () => {
    isSpeaking = true;
    speakBtn.classList.add("speaking");
    speakBtn.title = "Stop Reading";
  };
  
  currentSpeechUtterance.onend = () => {
    cleanupSpeechUI();
  };
  
  currentSpeechUtterance.onerror = () => {
    cleanupSpeechUI();
  };
  
  window.speechSynthesis.speak(currentSpeechUtterance);
}

function stopSpeaking() {
  if ('speechSynthesis' in window && isSpeaking) {
    window.speechSynthesis.cancel();
    cleanupSpeechUI();
  }
}

function cleanupSpeechUI() {
  isSpeaking = false;
  speakBtn.classList.remove("speaking");
  speakBtn.title = "Read Aloud";
  currentSpeechUtterance = null;
}

/* ==========================================================================
   CLIPBOARD & SOCIAL SHARING
   ========================================================================== */

/**
 * Copies the current quote string to clipboard.
 */
function copyCurrentQuoteToClipboard() {
  if (!currentQuote) return;
  
  const fullText = `"${currentQuote.text}" — ${currentQuote.author}`;
  
  if (navigator.clipboard) {
    navigator.clipboard.writeText(fullText)
      .then(() => {
        showToast("<i class='fa-solid fa-copy'></i> Quote copied to clipboard!");
      })
      .catch(err => {
        fallbackCopyText(fullText);
      });
  } else {
    fallbackCopyText(fullText);
  }
}

/**
 * Legacy browser copy fallback.
 */
function fallbackCopyText(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  // Avoid scrolling
  textArea.style.top = "0";
  textArea.style.left = "0";
  textArea.style.position = "fixed";
  
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  
  try {
    const successful = document.execCommand('copy');
    if (successful) {
      showToast("<i class='fa-solid fa-copy'></i> Quote copied to clipboard!");
    } else {
      showToast("Unable to copy quote.");
    }
  } catch (err) {
    showToast("Unable to copy quote.");
  }
  
  document.body.removeChild(textArea);
}

/**
 * Handles social share clicks
 */
function shareQuote(platform) {
  if (!currentQuote) return;
  
  const text = `"${currentQuote.text}" — ${currentQuote.author}`;
  const encodedText = encodeURIComponent(text);
  let shareUrl = "";
  
  if (platform === "twitter") {
    shareUrl = `https://twitter.com/intent/tweet?text=${encodedText}`;
  } else if (platform === "whatsapp") {
    shareUrl = `https://api.whatsapp.com/send?text=${encodedText}`;
  }
  
  if (shareUrl) {
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  }
}

/* ==========================================================================
   THEME TOGGLING (DARK / LIGHT)
   ========================================================================== */
function initTheme() {
  const savedTheme = localStorage.getItem("inspire_theme");
  
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  } else {
    // Detect system preferred colors
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = prefersDark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("inspire_theme", newTheme);
  
  showToast(newTheme === "dark" 
    ? "<i class='fa-solid fa-moon'></i> Switched to Dark Mode" 
    : "<i class='fa-solid fa-sun'></i> Switched to Light Mode"
  );
}

/* ==========================================================================
   TOAST NOTIFICATION GENERATOR
   ========================================================================== */
function showToast(messageHtml) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = messageHtml;
  
  toastContainer.appendChild(toast);
  
  // Remove toast from DOM after animations complete
  setTimeout(() => {
    toast.remove();
  }, 3000); // matches the 2.7s delay + 0.3s transition in CSS
}
