# Assignment 1 Cleaning and Validation Log

## Source and scope
Original synthetic campus food-delivery records authored for this assignment. The standalone JSON dataset contains 19 documents across five collections. `mongodb/setup.js` loads the same logical records into MongoDB using explicit string IDs so that identifiers match the JSON source and references are consistent.

## Validation checks
The provided source has 3 students, 3 restaurants, 5 menu items, 4 orders and 4 payments (19 documents total).
- Unique IDs: all identifiers are unique within their collection.
- Required fields: all sample records contain required fields.
- Types: dates are converted to BSON Date; prices, totals, quantities and ratings are numeric; flags are Boolean.
- Ranges: prices, fees and payments are non-negative; quantities are positive; ratings are between 0 and 5.
- Categories/statuses: values follow the allowed lists in DATA_DICTIONARY.md.
- References: every menu item's restaurant exists; every order's student and restaurant exist; every order line's menu item exists; every payment's order exists.
- Arithmetic: each order subtotal equals the sum of quantity × unit price; total equals subtotal + delivery fee.

## Before/after evidence
| Collection | Source records | Loaded records | Rejected | Reason |
|---|---:|---:|---:|---|
| students | 3 | 3 | 0 | No invalid records in authored sample |
| restaurants | 3 | 3 | 0 | No invalid records in authored sample |
| menu_items | 5 | 5 | 0 | No invalid records in authored sample |
| orders | 4 | 4 | 0 | No invalid records in authored sample |
| payments | 4 | 4 | 0 | No invalid records in authored sample |
| **Total** | **19** | **19** | **0** | **No records removed or silently altered** |

The dataset is intentionally clean. The log records checks performed and outcomes; it does not invent data-quality defects.
