import {
  CATEGORIES,
  createProposal,
  filterEvents,
  formatDate,
  formatPrice,
  formatTime,
  isPast,
  isStoredEvent,
  sortEvents,
  todayISO,
  validateEvent,
} from "./core.mjs?v=2";

const STORAGE_KEYS = {
  proposals: "dmc-mine",
  favorites: "dmc-favs",
};

const state = {
  route: parseRoute(),
  officialEvents: [],
  proposals: readStoredList(STORAGE_KEYS.proposals),
  favorites: readStoredList(STORAGE_KEYS.favorites),
  loading: true,
  loadError: false,
  category: "tous",
  query: "",
  confirmation: null,
  formDraft: {
    titre: "",
    categorie: "",
    date: "",
    heure: "",
    lieu: "",
    description: "",
    email: "",
  },
  formErrors: {},
};

const main = document.querySelector("[data-main]");
const liveRegion = document.querySelector("[data-live-region]");
const embedded = window.self !== window.top;

function parseRoute() {
  const route = window.location.hash.slice(1) || "/";
  return route.startsWith("/") ? route : "/";
}

function readStoredList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(value)) return [];
    if (key === STORAGE_KEYS.favorites) {
      return [...new Set(value.filter((id) => typeof id === "string"))];
    }
    return value.filter(isStoredEvent);
  } catch {
    return [];
  }
}

function persist(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function createIcon(name) {
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  icon.setAttribute("class", "icon");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("viewBox", "0 0 24 24");
  const paths = {
    music: ["M9 18V5l10-2v13", "M9 9l10-2"],
    pencil: ["M4 20l4-1 11-11-3-3L5 16l-1 4Z", "M14 7l3 3"],
    image: ["M3 5h18v14H3V5Z", "M3 16l5-5 4 4 3-3 5 5"],
    star: ["m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"],
    chat: ["M4 5h16v11H8l-4 4V5Z", "M8 9h8M8 12h5"],
    heart: ["M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"],
    check: ["m5 12 4 4L19 6"],
    alert: ["M12 3 2 21h20L12 3Z", "M12 9v5M12 18h.01"],
    calendar: ["M4 5h16v16H4V5Z", "M8 3v4M16 3v4M4 10h16"],
    clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z", "M12 6v6l4 2"],
    pin: ["M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z", "M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"],
    euro: ["M18 7a8 8 0 1 0 0 10", "M5 10h11M5 14h9"],
  };
  for (const pathData of paths[name] || []) {
    const path = document.createElementNS(namespace, "path");
    path.setAttribute("d", pathData);
    icon.append(path);
  }
  return icon;
}

function categoryFor(id) {
  return CATEGORIES.find((category) => category.id === id);
}

function allEvents() {
  return sortEvents([
    ...state.officialEvents,
    ...state.proposals.filter(isStoredEvent),
  ]);
}

function updateFavoriteCount() {
  const validIds = new Set(allEvents().map((event) => event.id));
  const count = state.favorites.filter((id) => validIds.has(id)).length;
  document.querySelector("[data-favorite-count]").textContent = String(count);
  document.querySelector("[data-favorite-label]").textContent = `, ${count} favori${count === 1 ? "" : "s"}`;
}

function announce(message) {
  liveRegion.textContent = "";
  window.requestAnimationFrame(() => {
    liveRegion.textContent = message;
  });
}

function favoriteCount() {
  const validIds = new Set(allEvents().map((event) => event.id));
  return state.favorites.filter((id) => validIds.has(id)).length;
}

function setMetadata(title, description) {
  document.title = title;
  document.querySelector('meta[name="description"]').setAttribute("content", description);
}

function focusHeading(target) {
  window.requestAnimationFrame(() => {
    const element = target ? document.querySelector(target) : document.querySelector("h1");
    if (element) {
      element.tabIndex = -1;
      element.focus();
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  });
}

function navigate(route) {
  state.route = route;
  if (embedded) {
    render();
  } else {
    window.location.hash = route;
  }
}

function createLink(className, text, route, label) {
  const link = createElement("a", className, text);
  link.href = `#${route}`;
  link.dataset.route = route;
  if (label) link.setAttribute("aria-label", label);
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(route);
  });
  return link;
}

function createFavoriteButton(event) {
  const isFavorite = state.favorites.includes(event.id);
  const button = createElement("button", "btn favorite-button");
  button.type = "button";
  button.setAttribute("aria-pressed", String(isFavorite));
  button.setAttribute(
    "aria-label",
    `${isFavorite ? "Retirer" : "Ajouter"} ${event.titre} ${isFavorite ? "des" : "aux"} favoris`,
  );
  button.append(createIcon("heart"), document.createTextNode("Favori"));
  button.addEventListener("click", () => toggleFavorite(event));
  return button;
}

function toggleFavorite(event) {
  const index = state.favorites.indexOf(event.id);
  if (index >= 0) {
    state.favorites.splice(index, 1);
  } else {
    state.favorites.push(event.id);
  }
  persist(STORAGE_KEYS.favorites, state.favorites);
  updateFavoriteCount();
  const action = index >= 0 ? "retiré des" : "ajouté aux";
  const count = favoriteCount();
  announce(`${event.titre} ${action} favoris. ${count} favori${count === 1 ? "" : "s"}.`);
  const button = document.querySelector(`[data-favorite-id="${CSS.escape(event.id)}"]`);
  if (button) {
    const isFavorite = state.favorites.includes(event.id);
    button.setAttribute("aria-pressed", String(isFavorite));
    button.setAttribute(
      "aria-label",
      `${isFavorite ? "Retirer" : "Ajouter"} ${event.titre} ${isFavorite ? "des" : "aux"} favoris`,
    );
  }
}

function createCategoryChip(categoryId) {
  const category = categoryFor(categoryId);
  const chip = createElement("span", `category-chip cat-${categoryId}`);
  if (category) {
    chip.append(createIcon(category.icon), document.createTextNode(category.label));
  }
  return chip;
}

function createPastBadge() {
  const badge = createElement("span", "past-badge");
  badge.append(createIcon("check"), document.createTextNode("Terminé"));
  return badge;
}

function createDateBlock(event) {
  const [year, month, day] = event.date.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const past = isPast(event);
  const block = createElement("time", `date-block${past ? " date-block--past" : ""}`);
  block.dateTime = event.date;
  block.append(
    createElement("span", "date-block__weekday", formatDate(event.date, { weekday: "short" })),
    createElement("span", "date-block__day", String(day)),
    createElement("span", "date-block__month", formatDate(event.date, { month: "short" })),
  );
  return block;
}

function createEventCard(event) {
  const past = isPast(event);
  const item = createElement("li");
  const article = createElement("article", `event-card${past ? " event-card--past" : ""}`);
  const content = createElement("div", "event-card__content");
  const meta = createElement("div", "event-card__meta");
  meta.append(createCategoryChip(event.categorie));
  if (past) meta.append(createPastBadge());

  const title = createElement("h2", "event-card__title");
  const titleLink = createLink("", event.titre, `/evenement/${event.id}`);
  title.append(titleLink);

  const details = createElement("div", "event-card__details");
  details.append(
    createElement("p", "", formatDate(event.date, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })),
    createElement("p", "", formatTime(event.heure)),
    createElement("p", "", event.lieu),
    createElement("p", "", formatPrice(event)),
  );

  const actions = createElement("div", "event-card__actions");
  const detailLink = createLink("btn", "Voir le détail", `/evenement/${event.id}`, `Voir le détail : ${event.titre}`);
  const favoriteButton = createFavoriteButton(event);
  favoriteButton.dataset.favoriteId = event.id;
  actions.append(detailLink, favoriteButton);
  content.append(meta, title, details, actions);
  article.append(createDateBlock(event), content);
  item.append(article);
  return item;
}

function createEventGrid(events) {
  const list = createElement("ul", "event-grid");
  for (const event of events) list.append(createEventCard(event));
  return list;
}

function createMessage(title, text, actionText, actionRoute) {
  const panel = createElement("section", "message-panel");
  panel.append(createElement("h2", "", title), createElement("p", "", text));
  if (actionText && actionRoute) panel.append(createLink("btn btn-primary", actionText, actionRoute));
  return panel;
}

function createConfirmation() {
  if (!state.confirmation) return null;
  const panel = createElement("section", "panel panel--confirmation");
  panel.id = "confirmation";
  panel.tabIndex = -1;
  panel.setAttribute("role", "status");
  const { title, persisted } = state.confirmation;
  panel.append(
    createElement("h2", "", "Votre événement est dans l'agenda"),
    createElement("p", "", `« ${title} » a été ajouté.${persisted ? "" : " Il ne sera pas conservé après le rechargement."}`),
  );
  const actions = createElement("div", "actions");
  actions.append(
    createLink("btn btn-primary", "Voir sa page", `/evenement/${state.confirmation.id}`),
    createElement("button", "btn", "Fermer ce message"),
  );
  actions.lastElementChild.type = "button";
  actions.lastElementChild.addEventListener("click", () => {
    state.confirmation = null;
    render();
  });
  panel.append(actions);
  return panel;
}

function createFilterPanel() {
  const panel = createElement("section", "filter-panel");
  panel.setAttribute("aria-label", "Recherche et filtres");
  const searchRow = createElement("div", "search-row");
  const field = createElement("div", "search-field");
  const label = createElement("label", "", "Rechercher un événement");
  label.htmlFor = "search";
  const input = createElement("input");
  input.id = "search";
  input.type = "search";
  input.value = state.query;
  input.setAttribute("aria-describedby", "search-help");
  field.append(
    label,
    input,
    createElement("span", "form-help", "Titre, lieu ou description", "search-help"),
  );
  field.lastElementChild.id = "search-help";
  const reset = createElement("button", "btn", "Réinitialiser");
  reset.type = "button";
  searchRow.append(field, reset);

  const filters = createElement("ul", "filter-list");
  const filterOptions = [{ id: "tous", label: "Tous", icon: "star" }, ...CATEGORIES];
  for (const option of filterOptions) {
    const item = createElement("li");
    const button = createElement("button", "filter-chip");
    button.type = "button";
    button.dataset.category = option.id;
    button.setAttribute("aria-pressed", String(state.category === option.id));
    button.append(createIcon(option.icon), document.createTextNode(option.label));
    item.append(button);
    filters.append(item);
  }

  input.addEventListener("input", () => {
    state.query = input.value;
    updateAgendaResults();
  });
  reset.addEventListener("click", () => {
    state.category = "tous";
    state.query = "";
    input.value = "";
    for (const button of filters.querySelectorAll("[data-category]")) {
      button.setAttribute("aria-pressed", String(button.dataset.category === "tous"));
    }
    updateAgendaResults();
    input.focus();
  });
  for (const button of filters.querySelectorAll("[data-category]")) {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      for (const candidate of filters.querySelectorAll("[data-category]")) {
        candidate.setAttribute("aria-pressed", String(candidate === button));
      }
      updateAgendaResults();
    });
  }
  panel.append(searchRow, filters);
  return panel;
}

function resultsText(count) {
  if (count === 0) return "Aucun événement trouvé";
  return `${count} événement${count === 1 ? " trouvé" : "s trouvés"}`;
}

function updateAgendaResults() {
  const events = filterEvents(allEvents(), state.category, state.query);
  const count = document.querySelector("[data-results-count]");
  const results = document.querySelector("[data-results]");
  if (!count || !results) return;
  count.textContent = resultsText(events.length);
  results.replaceChildren();
  if (events.length) {
    results.append(createEventGrid(events));
  } else if (allEvents().length) {
    const panel = createMessage(
      "Aucun événement ne correspond",
      "Essayez une autre recherche ou réinitialisez les filtres.",
      "Réinitialiser la recherche",
      "/",
    );
    const resetButton = panel.querySelector("a");
    resetButton.addEventListener("click", (event) => {
      event.preventDefault();
      state.category = "tous";
      state.query = "";
      const search = document.querySelector("#search");
      search.value = "";
      for (const button of document.querySelectorAll("[data-category]")) {
        button.setAttribute("aria-pressed", String(button.dataset.category === "tous"));
      }
      updateAgendaResults();
      search.focus();
    });
    results.append(panel);
  }
}

function renderAgenda() {
  setMetadata(
    "Dans mon coin — l'agenda culturel et associatif du quartier",
    "Dans mon coin : concerts, ateliers, expositions et fêtes de quartier à venir près de chez vous.",
  );
  main.append(
    createElement("h1", "", "Ce qui se passe dans mon coin"),
    createElement("p", "intro", "Concerts, ateliers, expositions et rencontres à découvrir dans le quartier des Tilleuls."),
  );
  const confirmation = createConfirmation();
  if (confirmation) main.append(confirmation);
  if (state.loadError) {
    const warning = createElement("section", "panel");
    warning.append(
      createElement("h2", "", "Le programme officiel n'a pas pu être chargé"),
      createElement("p", "", "Vous pouvez continuer à consulter les propositions enregistrées sur cet appareil."),
      createElement("button", "btn", "Réessayer"),
    );
    warning.lastElementChild.type = "button";
    warning.lastElementChild.addEventListener("click", loadEvents);
    main.append(warning);
  }

  const events = allEvents();
  if (!events.length) {
    const panel = createMessage(
      "Le calendrier est vide pour le moment",
      "Vous pouvez proposer le premier événement du quartier.",
      "Proposer un événement",
      "/proposer",
    );
    if (state.loadError) {
      const retry = createElement("button", "btn", "Réessayer");
      retry.type = "button";
      retry.addEventListener("click", loadEvents);
      panel.append(retry);
    }
    main.append(panel);
  } else {
    main.append(createFilterPanel());
  }
  const count = createElement("p", "results-count");
  count.dataset.resultsCount = "";
  count.setAttribute("aria-live", "polite");
  count.setAttribute("aria-atomic", "true");
  count.textContent = resultsText(filterEvents(events, state.category, state.query).length);
  const results = createElement("div");
  results.dataset.results = "";
  main.append(count, results);
  if (events.length) {
    const filtered = filterEvents(events, state.category, state.query);
    if (filtered.length) results.append(createEventGrid(filtered));
    else updateAgendaResults();
  }
  if (state.confirmation) focusHeading("#confirmation");
  else focusHeading();
}

function renderFavorites() {
  setMetadata(
    "Mes favoris — Dans mon coin",
    "Retrouvez les événements du quartier que vous avez mis de côté.",
  );
  main.append(
    createElement("h1", "", "Mes favoris"),
    createElement("p", "intro", "Les événements que vous souhaitez retrouver facilement."),
  );
  const favorites = allEvents().filter((event) => state.favorites.includes(event.id));
  const count = createElement("p", "results-count");
  count.setAttribute("aria-live", "polite");
  count.setAttribute("aria-atomic", "true");
  count.textContent = `${favorites.length} événement${favorites.length === 1 ? " en favori" : "s en favori"}`;
  main.append(count);
  if (favorites.length) {
    main.append(createEventGrid(favorites));
  } else {
    main.append(createMessage(
      "Vous n'avez pas encore de favori",
      "Utilisez le bouton « Favori » sur une carte pour retrouver cet événement ici.",
      "Voir l'agenda",
      "/",
    ));
  }
  focusHeading();
}

function renderDetail() {
  let id;
  try {
    id = decodeURIComponent(state.route.slice("/evenement/".length));
  } catch {
    id = "";
  }
  const event = allEvents().find((candidate) => candidate.id === id);
  if (!event) {
    setMetadata(
      "Événement introuvable — Dans mon coin",
      "Cet événement n'existe pas ou n'est plus au programme de Dans mon coin.",
    );
    main.append(
      createElement("h1", "", "Événement introuvable"),
      createElement("p", "", "Cet événement n'existe pas ou n'est plus au programme. Le lien est peut-être incomplet."),
      createLink("btn btn-primary", "Retour à la liste", "/"),
    );
    focusHeading();
    return;
  }

  const description = `${formatDate(event.date, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })}, ${formatTime(event.heure)}, ${event.lieu}. ${event.description}`.slice(0, 160);
  setMetadata(`${event.titre} — Dans mon coin`, description);
  const detail = createElement("article", "detail");
  const header = createElement("header", "detail__header");
  const backTop = createLink("btn", "Retour à la liste", "/");
  const meta = createElement("div", "detail__meta");
  meta.append(createCategoryChip(event.categorie));
  if (isPast(event)) meta.append(createPastBadge());
  const title = createElement("h1", "", event.titre);
  title.tabIndex = -1;
  const info = createElement("dl", "info-list");
  const entries = [
    ["Date", formatDate(event.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })],
    ["Heure", formatTime(event.heure)],
    ["Lieu", event.lieu],
    ["Adresse", event.adresse || "Adresse à préciser"],
    ["Organisateur", event.organisateur || "Non précisé"],
    ["Prix", formatPrice(event)],
  ];
  for (const [term, definition] of entries) {
    info.append(createElement("dt", "", term), createElement("dd", "", definition));
  }
  const descriptionSection = createElement("section", "detail__description");
  descriptionSection.append(
    createElement("h2", "", "À propos"),
    createElement("p", "", event.description),
  );
  const actions = createElement("div", "actions");
  const favorite = createFavoriteButton(event);
  favorite.dataset.favoriteId = event.id;
  actions.append(favorite, createLink("btn", "Retour à la liste", "/"));
  header.append(backTop, meta, title);
  detail.append(header, info, descriptionSection, actions);
  main.append(detail);
  focusHeading();
}

function createFormField(name, label, type, options = {}) {
  const field = createElement("div", `form-field${options.wide ? " form-field--wide" : ""}`);
  field.dataset.field = name;
  const fieldLabel = createElement("label", "", `${label} (${options.required ? "obligatoire" : "facultatif"})`);
  fieldLabel.htmlFor = name;
  let control;
  if (type === "textarea") {
    control = createElement("textarea");
  } else if (type === "select") {
    control = createElement("select");
    control.append(createElement("option", "", "Choisissez un type", ""));
    control.firstElementChild.value = "";
    for (const category of CATEGORIES) {
      const option = createElement("option", "", category.label);
      option.value = category.id;
      control.append(option);
    }
  } else {
    control = createElement("input");
    control.type = type;
  }
  control.id = name;
  control.name = name;
  control.value = state.formDraft[name];
  if (options.required) control.setAttribute("aria-required", "true");
  if (type === "date") control.min = todayISO();
  if (options.placeholder) control.placeholder = options.placeholder;
  const helpId = `${name}-help`;
  const help = createElement("span", "form-help", options.help);
  help.id = helpId;
  control.setAttribute("aria-describedby", helpId);
  field.append(fieldLabel, control, help);
  control.addEventListener("input", () => {
    state.formDraft[name] = control.value;
    if (state.formErrors[name]) {
      delete state.formErrors[name];
      clearFieldError(field, control, helpId);
    }
  });
  control.addEventListener("change", () => {
    state.formDraft[name] = control.value;
  });
  if (state.formErrors[name]) addFieldError(field, control, helpId, state.formErrors[name]);
  return field;
}

function addFieldError(field, control, helpId, message) {
  field.classList.add("form-field--error");
  control.setAttribute("aria-invalid", "true");
  control.setAttribute("aria-describedby", `${helpId} ${control.id}-error`);
  const error = createElement("span", "form-error", `Erreur : ${message}`);
  error.id = `${control.id}-error`;
  error.prepend(createIcon("alert"), document.createTextNode(" "));
  field.append(error);
}

function clearFieldError(field, control, helpId) {
  field.classList.remove("form-field--error");
  control.removeAttribute("aria-invalid");
  control.setAttribute("aria-describedby", helpId);
  field.querySelector(".form-error")?.remove();
}

function createErrorSummary() {
  const entries = Object.entries(state.formErrors);
  if (!entries.length) return null;
  const summary = createElement("section", "error-summary");
  summary.tabIndex = -1;
  summary.setAttribute("role", "alert");
  summary.append(
    createElement("h2", "", `Il y a ${entries.length} erreur${entries.length === 1 ? "" : "s"} à corriger`),
  );
  const list = createElement("ul");
  const labels = {
    titre: "Titre de l'événement",
    categorie: "Type d'événement",
    date: "Date",
    heure: "Heure de début",
    lieu: "Lieu",
    description: "Description",
    email: "Adresse e-mail",
  };
  for (const [name, message] of entries) {
    const item = createElement("li");
    const link = createElement("a", "", `${labels[name]} : ${message}`);
    link.href = `#${name}`;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.querySelector(`#${name}`).focus();
    });
    item.append(link);
    list.append(item);
  }
  summary.append(list);
  return summary;
}

function renderProposal() {
  setMetadata(
    "Proposer un événement — Dans mon coin",
    "Vous organisez un concert, un atelier ou une expo dans le quartier ? Proposez votre événement en quelques minutes.",
  );
  main.append(
    createElement("h1", "", "Proposer un événement"),
    createElement("p", "intro", "Ce site n'a pas de serveur : votre proposition est enregistrée uniquement sur cet appareil."),
  );
  const summary = createErrorSummary();
  if (summary) main.append(summary);
  const form = createElement("form", "form-panel");
  form.noValidate = true;
  const grid = createElement("div", "form-grid");
  grid.append(
    createFormField("titre", "Titre de l'événement", "text", {
      required: true,
      wide: true,
      help: "Au moins 3 caractères.",
      placeholder: "Exemple : Atelier de réparation de vélos",
    }),
    createFormField("categorie", "Type d'événement", "select", {
      required: true,
      help: "Choisissez une catégorie.",
    }),
    createFormField("date", "Date", "date", {
      required: true,
      help: "Aujourd'hui ou une date future.",
    }),
    createFormField("heure", "Heure de début", "time", {
      help: "Facultatif.",
    }),
    createFormField("lieu", "Lieu", "text", {
      required: true,
      wide: true,
      help: "Nom du lieu où se déroule l'événement.",
      placeholder: "Exemple : Maison des Habitants",
    }),
    createFormField("description", "Description", "textarea", {
      required: true,
      wide: true,
      help: "Au moins 20 caractères.",
      placeholder: "Présentez l'événement, son public et les informations utiles.",
    }),
    createFormField("email", "Votre adresse e-mail de contact", "text", {
      wide: true,
      help: "Facultatif. Cette adresse n'est jamais affichée.",
      placeholder: "prenom@example.fr",
    }),
  );
  const actions = createElement("div", "actions");
  const submit = createElement("button", "btn btn-primary", "Envoyer ma proposition");
  submit.type = "submit";
  const cancel = createElement("button", "btn", "Annuler");
  cancel.type = "button";
  cancel.addEventListener("click", () => navigate("/"));
  actions.append(submit, cancel);
  form.append(grid, actions);
  form.addEventListener("submit", handleProposalSubmit);
  main.append(form);
  if (Object.keys(state.formErrors).length) focusHeading(".error-summary");
  else focusHeading();
}

function handleProposalSubmit(event) {
  event.preventDefault();
  const errors = validateEvent(state.formDraft);
  state.formErrors = errors;
  if (Object.keys(errors).length) {
    render();
    return;
  }
  const proposal = createProposal(state.formDraft);
  state.proposals.push(proposal);
  const persisted = persist(STORAGE_KEYS.proposals, state.proposals);
  state.confirmation = {
    id: proposal.id,
    title: proposal.titre,
    persisted,
  };
  state.category = "tous";
  state.query = "";
  state.formDraft = {
    titre: "",
    categorie: "",
    date: "",
    heure: "",
    lieu: "",
    description: "",
    email: "",
  };
  state.formErrors = {};
  navigate("/");
}

function renderUnknown() {
  setMetadata(
    "Événement introuvable — Dans mon coin",
    "Cet événement n'existe pas ou n'est plus au programme de Dans mon coin.",
  );
  main.append(
    createElement("h1", "", "Événement introuvable"),
    createElement("p", "", "Cet événement n'existe pas ou n'est plus au programme. Le lien est peut-être incomplet."),
    createLink("btn btn-primary", "Retour à la liste", "/"),
  );
  focusHeading();
}

function render() {
  main.replaceChildren();
  document.querySelectorAll("[data-route]").forEach((link) => {
    if (link.dataset.route === state.route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  if (state.loading) {
    setMetadata(
      "Chargement — Dans mon coin",
      "Chargement des événements du quartier.",
    );
    main.append(createElement("p", "", "Chargement…"));
    return;
  }

  if (state.route === "/" || state.route === "/index.html") renderAgenda();
  else if (state.route === "/favoris") renderFavorites();
  else if (state.route === "/proposer") renderProposal();
  else if (state.route.startsWith("/evenement/")) renderDetail();
  else renderUnknown();
}

async function loadEvents() {
  state.loading = true;
  render();
  try {
    const response = await fetch("./events.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Format invalide");
    state.officialEvents = data.filter(isStoredEvent);
    state.loadError = false;
  } catch {
    state.officialEvents = [];
    state.loadError = true;
  } finally {
    state.loading = false;
      updateFavoriteCount();
    render();
  }
}

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
});

document.querySelectorAll("[data-route]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(link.dataset.route);
  });
});

window.addEventListener("hashchange", () => {
  state.route = parseRoute();
  render();
});

updateFavoriteCount();
loadEvents();
