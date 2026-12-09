CREATE TABLE invoices (
  id          TEXT    NOT NULL,
  tenant_id   TEXT    NOT NULL,
  customer    TEXT    NOT NULL,
  items       JSONB   NOT NULL,
  discount    INTEGER NOT NULL DEFAULT 0,
  status      TEXT    NOT NULL DEFAULT 'unpaid',
  is_paid     BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (tenant_id, id)
);
