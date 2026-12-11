export const CATEGORIES = [
  { id: "concert", label: "Concert", icon: "music" },
  { id: "atelier", label: "Atelier", icon: "pencil" },
  { id: "exposition", label: "Exposition", icon: "image" },
  { id: "fete", label: "Fête de quartier", icon: "star" },
  { id: "conference", label: "Conférence", icon: "chat" },
];

export function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function todayISO(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isPast(event, today = todayISO()) {
  return isValidDate(event.date) && event.date < today;
}

export function sortEvents(events, today = todayISO()) {
  return [...events].sort((left, right) => {
    const leftPast = isPast(left, today);
    const rightPast = isPast(right, today);
    if (leftPast !== rightPast) return leftPast ? 1 : -1;
    const dateDifference = left.date.localeCompare(right.date);
    if (dateDifference !== 0) return leftPast ? -dateDifference : dateDifference;
    return (left.heure || "").localeCompare(right.heure || "");
  });
}

export function filterEvents(events, category, query) {
  const normalizedQuery = normalizeText(query);
  return events.filter((event) => {
    const categoryMatches = category === "tous" || event.categorie === category;
    const searchable = normalizeText(`${event.titre} ${event.lieu} ${event.description}`);
    return categoryMatches && (!normalizedQuery || searchable.includes(normalizedQuery));
  });
}

export function formatDate(date, options) {
  if (!isValidDate(date)) return "Date à préciser";
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("fr-FR", options).format(
    new Date(year, month - 1, day),
  );
}

export function formatTime(value) {
  if (!/^\d{2}:\d{2}$/.test(value || "")) return "Heure à préciser";
  const [hours, minutes] = value.split(":");
  return `${Number(hours)} h${minutes === "00" ? "" : ` ${minutes}`}`;
}

export function formatPrice(event) {
  if (event.gratuit) return event.prix || "Gratuit";
  return event.prix || "Prix à préciser";
}

export function validateEvent(values, today = todayISO()) {
  const errors = {};
  const title = values.titre.trim();
  const location = values.lieu.trim();
  const description = values.description.trim();
  const email = values.email.trim();

  if (title.length < 3) errors.titre = "Le titre doit contenir au moins 3 caractères.";
  if (!CATEGORIES.some((category) => category.id === values.categorie)) {
    errors.categorie = "Choisissez un type d'événement.";
  }
  if (!isValidDate(values.date)) {
    errors.date = "Saisissez une date valide.";
  } else if (values.date < today) {
    errors.date = "La date doit être aujourd'hui ou plus tard.";
  }
  if (values.heure && !/^([01]\d|2[0-3]):[0-5]\d$/.test(values.heure)) {
    errors.heure = "Saisissez une heure valide.";
  }
  if (!location) errors.lieu = "Indiquez le lieu.";
  if (description.length < 20) {
    errors.description = "La description doit contenir au moins 20 caractères.";
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Saisissez une adresse e-mail valide.";
  }

  return errors;
}

export function isStoredEvent(value) {
  return (
    value &&
    typeof value === "object" &&
    typeof value.id === "string" &&
    typeof value.titre === "string" &&
    CATEGORIES.some((category) => category.id === value.categorie) &&
    isValidDate(value.date) &&
    typeof value.lieu === "string" &&
    typeof value.description === "string"
  );
}

export function createProposal(values, now = new Date()) {
  const slug = normalizeText(values.titre)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50);
  return {
    id: `u-${slug}-${now.getTime()}`,
    titre: values.titre.trim(),
    categorie: values.categorie,
    date: values.date,
    heure: values.heure || "",
    lieu: values.lieu.trim(),
    adresse: "",
    description: values.description.trim(),
    organisateur: "Proposé par un habitant",
    gratuit: true,
    prix: "À préciser auprès de l'organisateur",
    email: values.email.trim(),
  };
}
