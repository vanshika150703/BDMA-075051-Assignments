# Assignment 2 — Business Problems

**Student:** Vanshika Gupta  
**Roll number:** 075051

## Dataset provenance and scope
The source is an original synthetic online-retail dataset generated specifically for this assignment. It is not downloaded, scraped, or copied from a third party. All customer identities and transactions are fictional; no third-party licence applies. It covers 1 January–1 February 2026 and contains 12 customer records, 6 product records and 32 order records. One order document represents one completed fictional order; its purchased line-item snapshot is embedded.

## Problem 1 — Where should fulfilment operations investigate delivery delays?
- **Stakeholder:** Head of fulfilment operations.
- **Decision:** Which region should be prioritised for a delivery-process review?
- **Population and period:** All 32 delivered synthetic orders in the dataset period.
- **Metric:** Late-delivery rate = late orders / all orders in a region × 100. Late means actual delivery days exceed promised delivery days.
- **Fields:** region, delivery_late, promised_delivery_days, actual_delivery_days.
- **Query:** First aggregation in queries.js.
- **Limitation:** Synthetic sample is small and deterministic; observed differences are not evidence about real regional performance.

## Problem 2 — Which product categories contribute most sales revenue?
- **Stakeholder:** Merchandising manager.
- **Decision:** Which category merits a closer merchandising and stock-planning review?
- **Population and period:** All embedded order lines in the 32 orders in the same period.
- **Metric:** Revenue = sum(quantity × unit_price), in INR; units sold = sum(quantity).
- **Fields:** items.category, items.quantity, items.unit_price.
- **Query:** Second aggregation in queries.js.
- **Limitation:** Revenue is not profit. Cost, margin, returns and inventory are not present.

## Data model
Customers are referenced by orders.customer_id; product master records are referenced by items.product_id. Purchased item snapshots are embedded in orders to preserve purchase-time name, category and price. IDs are unique strings. Source dates are ISO 8601 strings and the loader converts order dates to BSON Date values.

## Reproduce
From the repository root:
```bash
mongosh < assignment2/setup.js
mongosh < assignment2/queries.js
```
The loader drops and recreates only bdma_assignment2. See RESULTS.md for result tables and revenue reconciliation.
