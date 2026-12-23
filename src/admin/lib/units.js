// Pure helpers for the Akagali / Isibo pick-lists (the admin picks units by NAME; the code is only the stored value).

/** Option label of an Akagali. The code is shown only when two Akagali share a name, so they can still be told apart. */
export function akagaliOptions(units) {
  const count = new Map();
  for (const u of units) count.set(u.name, (count.get(u.name) || 0) + 1);
  return units.map((u) => ({ value: String(u.code), label: count.get(u.name) > 1 ? `${u.name} (code ${u.code})` : u.name }));
}

/** Option label of an Isibo: its name and Umudugudu, plus the Akagali when the list spans several. */
export function isiboOptions(units) {
  const cells = new Set(units.map((u) => u.akagali && u.akagali.code));
  return units.map((u) => ({ value: String(u.code), label: `${u.name} · ${u.village}${cells.size > 1 && u.akagali ? ` · ${u.akagali.name}` : ''}` }));
}
