/* ============================================================
   Dua Deck — random dua generator
   Demonstrates: functions, loops, arrays, objects
   ============================================================ */

// ---------- DATA ----------
// Array of dua OBJECTS. Each one is a labelled bundle of data —
// exactly what we covered with objects in class.
const duas = [
  {
    category: "Daily",
    arabic: "بِسْمِ اللَّهِ",
    translit: "Bismillah",
    meaning: "Said before starting something, like a meal — 'In the name of Allah.'",
  },
  {
    category: "Gratitude",
    arabic: "الْحَمْدُ لِلَّهِ",
    translit: "Alhamdulillah",
    meaning: "'All praise is for Allah' — said after finishing a meal or receiving good news.",
  },
  {
    category: "Protection",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    translit: "A'udhu bi kalimatillahi t-tammati min sharri ma khalaq",
    meaning: "A request for protection in the perfect words of Allah from the harm of anything He created.",
  },
  {
    category: "Travel",
    arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ",
    translit: "Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin",
    meaning: "Said when setting off on a journey, acknowledging that Allah made this means of travel possible.",
  },
  {
    category: "Knowledge",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    translit: "Rabbi zidni 'ilma",
    meaning: "A short request — 'My Lord, increase me in knowledge.'",
  },
  {
    category: "Forgiveness",
    arabic: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
    translit: "Rabbighfir li wa tub 'alayya innaka anta t-tawwabu r-rahim",
    meaning: "Asking Allah for forgiveness and to accept one's repentance.",
  },
  {
    category: "Family",
    arabic: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    translit: "Rabbi rhamhuma kama rabbayani saghira",
    meaning: "A dua for one's parents — asking Allah to have mercy on them as they raised us when we were small.",
  },
  {
    category: "Daily",
    arabic: "اللَّهُمَّ لاَ سَهْلَ إِلاَّ مَا جَعَلْتَهُ سَهْلاً",
    translit: "Allahumma la sahla illa ma ja'altahu sahla",
    meaning: "'Nothing is easy except what You make easy' — a dua for ease before a difficult task.",
  },
];

// ---------- STATE ----------
let activeCategory = "All";
let drawCount = 0;

// ---------- FUNCTIONS ----------

// Loop through the duas array to collect the unique categories
function getCategories(list) {
  const categories = ["All"];
  for (let i = 0; i < list.length; i++) {
    const cat = list[i].category;
    if (!categories.includes(cat)) {
      categories.push(cat);
    }
  }
  return categories;
}

// Filter the duas down to the active category
function filterByCategory(list, category) {
  if (category === "All") return list;
  return list.filter((dua) => dua.category === category);
}

// Pick a random dua object from a given array
function getRandomDua(list) {
  const index = Math.floor(Math.random() * list.length);
  return list[index];
}

// ---------- RENDERING ----------

function buildFilters() {
  const nav = document.getElementById("filters");
  const categories = getCategories(duas);

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat === activeCategory ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
    nav.appendChild(btn);
  });
}

function renderDua(dua) {
  document.getElementById("card-category").textContent = dua.category;
  document.getElementById("card-arabic").textContent = dua.arabic;
  document.getElementById("card-translit").textContent = dua.translit;
  document.getElementById("card-meaning").textContent = dua.meaning;

  const card = document.getElementById("card");
  card.classList.add("flip");
  setTimeout(() => card.classList.remove("flip"), 200);
}

function updateCounter() {
  const label = drawCount === 1 ? "dua drawn" : "duas drawn";
  document.getElementById("counter").textContent = `${drawCount} ${label}`;
}

// ---------- EVENTS ----------

document.getElementById("draw-btn").addEventListener("click", () => {
  const pool = filterByCategory(duas, activeCategory);
  const dua = getRandomDua(pool);
  renderDua(dua);
  drawCount++;
  updateCounter();
});

// ---------- INIT ----------
buildFilters();
updateCounter();
