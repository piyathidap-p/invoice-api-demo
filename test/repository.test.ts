import assert from "node:assert/strict";
import { test } from "node:test";
import { findInvoice } from "../src/invoices/repository";

test("keeps tenants separate", () => {
  assert.equal(findInvoice("acme", "INV-001")?.customer, "Somchai");
  assert.equal(findInvoice("globex", "INV-001")?.customer, "Suda");
  assert.equal(findInvoice("other", "INV-001"), undefined);
});
