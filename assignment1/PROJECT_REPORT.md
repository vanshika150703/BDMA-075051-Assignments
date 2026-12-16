# Campus Food Delivery System — Project Report

**Submitted by:** Vanshika Gupta  
**Roll Number:** 075051

## 1. Problem statement
Campus students need a convenient way to order meals from nearby food outlets. The database represents students, restaurants, menus, orders and payments while supporting operational queries.

## 2. Source and scope
All 19 documents are original synthetic academic records. No real student or payment information is used. The standalone JSON and MongoDB setup use the same string identifiers.

## 3. Entities and relationships
- One restaurant offers many menu items.
- One student can place many orders.
- One order belongs to one student and one restaurant and embeds item snapshots.
- A payment references an order.

## 4. Embedding vs referencing
Order line items are embedded because they are normally read with the order and preserve the purchase-time name and price. Students, restaurants, menu items and payments are separate collections with independent lifecycles. Orders reference students and restaurants; menu items reference restaurants; payments reference orders.

## 5. Data quality and validation
The data dictionary documents field meaning, type, allowed values and nullability. The cleaning log records duplicate, missing-value, range, arithmetic and reference checks with before/after counts. All 19 synthetic records pass; no invalid records were fabricated or silently removed.

## 6. MongoDB basics
Run `mongosh < mongodb/setup.js`, then execute `mongodb/queries.js`. Queries demonstrate filters, projections, sorting, counts, lookups and aggregation pipelines.

## 7. Limitations
The dataset is small and fictional. It demonstrates MongoDB design and query syntax, not real customer demand.
