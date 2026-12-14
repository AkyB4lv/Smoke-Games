// Add your games here. Example entry:
// {
//   id: "my-game",
//   title: "My Game",
//   url: "https://example.com",
//   genre: "Action",
//   tags: ["Instant Play", "Free to Play"],
//   featured: true,
//   description: "Short description of the game.",
//   image: "https://example.com/cover.jpg"
// }
const GAMES = [
  {
    id: "fortnite-2",
    title: "FORTNITE 2",
    url: "https://akyb4lv.github.io/Game/",
    genre: "Action",
    tags: ["Instant Play", "Free to Play"],
    featured: true,
    description: "Play FORTNITE 2 directly in your browser.",
    image: "Smoke_logo.png"
  }
];

const state = {
  genre: "all",
  tag: null,
  search: "",
  featuredIndex: 0
};

const heroCard = document.getElementById("heroCard");
const carouselDots = document.getElementById("carouselDots");
const gameGrid = document.getElementById("gameGrid");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const catalogTitle = document.getElementById("catalogTitle");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");

const featuredGames = GAMES.filter((g) => g.featured);

function renderFeatured() {
  const featuredSection = document.getElementById("featured");
  if (featuredGames.length === 0) {
    if (featuredSection) featuredSection.hidden = true;
    return;
  }
  if (featuredSection) featuredSection.hidden = false;
  const game = featuredGames[state.featuredIndex % featuredGames.length];

  heroCard.innerHTML = `
    <div class="hero-media">
      <img src="${game.image}" alt="${game.title}" loading="lazy" />
    </div>
    <div class="hero-info">
      <div>
        <h3 class="hero-title">${game.title}</h3>
        <p class="hero-desc">${game.description}</p>
        <div class="tag-row">
          <span class="tag-chip">${game.genre}</span>
          ${game.tags.map((t) => `<span class="tag-chip">${t}</span>`).join("")}
        </div>
      </div>
      <div class="hero-footer">
        <span class="price-badge">FREE TO PLAY</span>
        <a href="${game.url}" target="_blank" rel="noopener noreferrer" class="btn-play">
          Play Now &#8599;
        </a>
      </div>
    </div>
  `;

  carouselDots.innerHTML = featuredGames
    .map(
      (_, idx) =>
        `<button class="dot-btn ${idx === state.featuredIndex ? "active" : ""}" data-dot="${idx}" aria-label="Show featured game ${idx + 1}"></button>`
    )
    .join("");
}

function getFilteredGames() {
  return GAMES.filter((game) => {
    const matchesGenre = state.genre === "all" || game.genre === state.genre;
    const matchesTag = !state.tag || game.tags.includes(state.tag);
    const q = state.search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      game.title.toLowerCase().includes(q) ||
      game.description.toLowerCase().includes(q) ||
      game.genre.toLowerCase().includes(q) ||
      game.tags.some((t) => t.toLowerCase().includes(q));
    return matchesGenre && matchesTag && matchesSearch;
  });
}

function renderCatalog() {
  const filtered = getFilteredGames();
  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "game" : "games"}`;

  if (state.tag) {
    catalogTitle.textContent = state.tag.toUpperCase();
  } else if (state.genre !== "all") {
    catalogTitle.textContent = `${state.genre.toUpperCase()} GAMES`;
  } else {
    catalogTitle.textContent = "ALL WEB GAMES";
  }

  if (filtered.length === 0) {
    gameGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  gameGrid.innerHTML = filtered
    .map(
      (game) => `
      <a class="game-card" href="${game.url}" target="_blank" rel="noopener noreferrer">
        <img class="game-thumb" src="${game.image}" alt="${game.title}" loading="lazy" />
        <div class="game-body">
          <h3 class="game-title">${game.title}</h3>
          <p class="game-desc">${game.description}</p>
          <div class="game-meta">
            <span class="game-genre">${game.genre}</span>
            <span class="game-launch">Play Now &#8599;</span>
          </div>
        </div>
      </a>
    `
    )
    .join("");
}

function setActiveButtons() {
  document.querySelectorAll(".sidebar-link[data-genre]").forEach((btn) => {
    btn.classList.toggle("active", !state.tag && btn.dataset.genre === state.genre);
  });
  document.querySelectorAll(".sidebar-link[data-tag]").forEach((btn) => {
    btn.classList.toggle("active", state.tag === btn.dataset.tag);
  });
  document.querySelectorAll(".subnav-btn").forEach((btn) => {
    const f = btn.dataset.filter;
    const isActive =
      (f === "all" && state.genre === "all" && !state.tag) ||
      (f === state.genre && !state.tag);
    btn.classList.toggle("active", isActive);
  });
}

// Event Listeners
document.getElementById("prevFeatured").addEventListener("click", () => {
  state.featuredIndex = (state.featuredIndex - 1 + featuredGames.length) % featuredGames.length;
  renderFeatured();
});

document.getElementById("nextFeatured").addEventListener("click", () => {
  state.featuredIndex = (state.featuredIndex + 1) % featuredGames.length;
  renderFeatured();
});

carouselDots.addEventListener("click", (e) => {
  const btn = e.target.closest(".dot-btn");
  if (!btn) return;
  state.featuredIndex = Number(btn.dataset.dot);
  renderFeatured();
});

document.querySelectorAll(".sidebar-link[data-genre]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.genre = btn.dataset.genre;
    state.tag = null;
    setActiveButtons();
    renderCatalog();
  });
});

document.querySelectorAll(".sidebar-link[data-tag]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.tag = btn.dataset.tag;
    state.genre = "all";
    setActiveButtons();
    renderCatalog();
  });
});

document.querySelectorAll(".subnav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    if (f === "New & Noteworthy") {
      state.genre = "all";
      state.tag = "Instant Play";
    } else {
      state.genre = f;
      state.tag = null;
    }
    setActiveButtons();
    renderCatalog();
  });
});

searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  searchClear.hidden = state.search.length === 0;
  renderCatalog();
});

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  state.search = "";
  searchClear.hidden = true;
  renderCatalog();
});

document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  state.genre = "all";
  state.tag = null;
  state.search = "";
  searchInput.value = "";
  searchClear.hidden = true;
  setActiveButtons();
  renderCatalog();
});

// Auth0 Configuration
const AUTH0_CONFIG = {
  domain: "smoke-games.eu.auth0.com",
  clientId: "bGfZUmyEfRmJpPe4BdXlR0GWDO2iKSxT"
};

let auth0Client = null;

async function initAuth0() {
  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const userProfile = document.getElementById("userProfile");
  const userAvatar = document.getElementById("userAvatar");
  const userName = document.getElementById("userName");

  if (
    typeof auth0 === "undefined" ||
    AUTH0_CONFIG.domain.startsWith("YOUR_") ||
    AUTH0_CONFIG.clientId.startsWith("YOUR_")
  ) {
    loginBtn.addEventListener("click", () => {
      alert("Add your Auth0 Domain and Client ID in app.js to enable login.");
    });
    return;
  }

  auth0Client = await auth0.createAuth0Client({
    domain: AUTH0_CONFIG.domain,
    clientId: AUTH0_CONFIG.clientId,
    authorizationParams: {
      redirect_uri: window.location.origin + window.location.pathname
    }
  });

  if (window.location.search.includes("error=")) {
    const params = new URLSearchParams(window.location.search);
    console.error("Auth0 error:", params.get("error"), params.get("error_description"));
    window.history.replaceState({}, document.title, window.location.pathname);
    return;
  }

  if (window.location.search.includes("code=") && window.location.search.includes("state=")) {
    await auth0Client.handleRedirectCallback();
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  const isAuthenticated = await auth0Client.isAuthenticated();
  if (isAuthenticated) {
    const user = await auth0Client.getUser();
    loginBtn.hidden = true;
    signupBtn.hidden = true;
    userProfile.hidden = false;
    userName.textContent = user.name || user.email || "Player";
    if (user.picture) {
      userAvatar.src = user.picture;
      userAvatar.hidden = false;
    } else {
      userAvatar.hidden = true;
    }
  } else {
    loginBtn.hidden = false;
    signupBtn.hidden = false;
    userProfile.hidden = true;
  }

  loginBtn.addEventListener("click", () => auth0Client.loginWithRedirect());
  signupBtn.addEventListener("click", () =>
    auth0Client.loginWithRedirect({
      authorizationParams: { screen_hint: "signup" }
    })
  );
  logoutBtn.addEventListener("click", () =>
    auth0Client.logout({
      logoutParams: { returnTo: window.location.origin + window.location.pathname }
    })
  );
}

// Initial render
renderFeatured();
renderCatalog();
initAuth0();
