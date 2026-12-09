import { createServer } from "node:http";
import { findInvoice } from "./invoices/repository";
import { renderReceipt } from "./receipts/receipt";

// Demo only: there is no authentication, so run it locally.
const server = createServer((req, res) => {
  const match = req.url?.match(/^\/tenants\/([\w-]+)\/invoices\/([\w-]+)\/receipt$/);
  const invoice = match ? findInvoice(match[1], match[2]) : undefined;
  res.writeHead(invoice ? 200 : 404, { "content-type": "text/plain; charset=utf-8" });
  res.end(invoice ? renderReceipt(invoice) : "Not found");
});

server.listen(3000, "127.0.0.1", () => console.log("http://127.0.0.1:3000"));
