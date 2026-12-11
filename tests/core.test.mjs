import test from "node:test";
import assert from "node:assert/strict";
import {
  filterEvents,
  isPast,
  sortEvents,
  validateEvent,
} from "../scripts/core.mjs";

const events = [
  { id: "past", titre: "Chorale", lieu: "Église", description: "Concert", categorie: "concert", date: "2026-12-05", heure: "18:00" },
  { id: "future", titre: "Atelier récup", lieu: "Maison", description: "Couture", categorie: "atelier", date: "2026-12-12", heure: "10:00" },
];

test("sortEvents places upcoming events first and past events last", () => {
  assert.deepEqual(sortEvents(events, "2026-12-11").map((event) => event.id), ["future", "past"]);
});

test("isPast does not mark today's event as past", () => {
  assert.equal(isPast({ date: "2026-12-11" }, "2026-12-11"), false);
});

test("isPast rejects malformed dates", () => {
  assert.equal(isPast({ date: "2026-02-31" }, "2026-12-11"), false);
});

test("filterEvents combines category and accent-insensitive search", () => {
  assert.deepEqual(
    filterEvents(events, "concert", "eglise").map((event) => event.id),
    ["past"],
  );
});

test("validateEvent rejects past dates and short fields", () => {
  const errors = validateEvent({
    titre: "Lo",
    categorie: "inconnu",
    date: "2026-12-10",
    heure: "",
    lieu: "",
    description: "Trop court",
    email: "prenom@",
  }, "2026-12-11");

  assert.equal(errors.titre !== undefined, true);
  assert.equal(errors.date, "La date doit être aujourd'hui ou plus tard.");
  assert.equal(errors.description !== undefined, true);
  assert.equal(errors.email !== undefined, true);
});
