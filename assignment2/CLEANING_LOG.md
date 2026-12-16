# Assignment 2 — Data Quality and Validation Log

## Source
Original synthetic dataset generated for this assignment; no third-party source, no real personal information and no external licence. See dataset/online_retail_orders.json for the complete source.

## Validation checks
- Unique customer, product and order IDs within their respective entities.
- Required fields present.
- Every order customer_id matches a customer.
- Every embedded product_id matches a product.
- Quantities are positive integers; prices and revenue are non-negative.
- delivery_late agrees with actual_delivery_days > promised_delivery_days.
- order_revenue equals sum(quantity × unit_price) for every order.
- Order dates parse as ISO 8601 timestamps.
- Region, category and channel values are consistent.

## Before/after counts
| Entity | Before | Removed/repaired | After |
|---|---:|---:|---:|
| Customers | 12 | 0 | 12 |
| Products | 6 | 0 | 6 |
| Orders | 32 | 0 | 32 |

The source is generated to conform to the schema. No invalid records are invented or silently removed. These are checks of the supplied synthetic data, not an external raw-data cleaning exercise.
