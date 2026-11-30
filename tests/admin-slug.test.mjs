import test from "node:test";
import assert from "node:assert/strict";
import { createAdminSlug } from "../lib/admin-slug.ts";
import { normalizeAdminProperty } from "../netlify/lib/admin-properties.mts";
import { normalizeContentRecord } from "../netlify/lib/admin-content.mts";

test("new Thai properties have independent valid keys and preserve submitted data", () => {
  const input = { name: "ทดสอบ", location: "ปทุมธานี", area: "2–4 ไร่", price: "10 ล้านต่อไร่", status: "พร้อมขาย", images: ["https://example.com/land.jpg"] };
  const first = normalizeAdminProperty({ ...input, slug: createAdminSlug("land") });
  const second = normalizeAdminProperty({ ...input, slug: createAdminSlug("land") });
  assert.equal(first.ok, true);
  assert.equal(second.ok, true);
  assert.notEqual(first.property.slug, second.property.slug);
  assert.equal(first.property.name, input.name);
  assert.deepEqual(first.property.images, input.images);
});

test("automatic content keys pass server validation without depending on a Latin title", () => {
  for (const kind of ["services", "articles", "promotions"]) {
    const first = createAdminSlug(kind);
    assert.equal(normalizeContentRecord(kind, { slug: first, title: "ทดสอบ", enabled: true }).ok, true);
    assert.notEqual(first, createAdminSlug(kind));
  }
});
