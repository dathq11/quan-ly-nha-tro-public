-- Improve list/query latency for dashboard, invoices, and transactions.
CREATE INDEX "Property_userId_createdAt_idx" ON "Property"("userId", "createdAt");

CREATE INDEX "Invoice_createdAt_idx" ON "Invoice"("createdAt");
CREATE INDEX "Invoice_status_createdAt_idx" ON "Invoice"("status", "createdAt");

CREATE INDEX "Transaction_date_idx" ON "Transaction"("date");
CREATE INDEX "Transaction_type_date_idx" ON "Transaction"("type", "date");
CREATE INDEX "Transaction_propertyId_date_idx" ON "Transaction"("propertyId", "date");
CREATE INDEX "Transaction_roomId_date_idx" ON "Transaction"("roomId", "date");
