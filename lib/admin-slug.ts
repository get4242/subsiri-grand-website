// New records must never reuse an existing record's key, even with identical Thai titles.
export function createAdminSlug(prefix: "land" | "services" | "articles" | "promotions") {
  return `${prefix}-${crypto.randomUUID()}`;
}
