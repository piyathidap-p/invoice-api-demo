import assert from "node:assert/strict";
import { test } from "node:test";
import { findInvoice } from "../src/invoices/repository";
import { renderReceipt } from "../src/receipts/receipt";

test("shows the total in baht", () => {
  assert.match(renderReceipt(findInvoice("acme", "INV-001")!), /Total: 963\.00 THB/);
});
