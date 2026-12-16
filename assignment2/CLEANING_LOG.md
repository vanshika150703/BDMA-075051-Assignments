# Assignment 2 Cleaning and Validation Log

## Source and preparation
All 96 records were generated specifically for this assignment using a deterministic rule-based script (see `queries/generate_dataset.js`). They are fictional, not observations from a company or public dataset. No external personal data or third-party licence is involved.

## Checks and results
- Record count: 96 before and after validation.
- Unique `order_id`: 96 distinct keys; 0 duplicates.
- Required fields: 0 missing values across required fields.
- Category, city, channel, segment and payment method: all values belong to the documented allowed lists.
- Numeric plausibility: units 1–4; order value positive; promised duration 2–4 days; actual duration 1–5 days.
- Delivery status consistency: `Late` exactly when actual delivery days exceed promised days; 0 mismatches.
- Types: `units`, delivery durations and order value are numeric; `returned` is Boolean; date strings parse as ISO dates.
- Date range: 2026-01-01 through 2026-03-31; 0 out-of-period records.

## Before/after summary
| Measure | Before | After |
|---|---:|---:|
| Records | 96 | 96 |
| Duplicate order IDs | 0 | 0 |
| Missing required values | 0 | 0 |
| Invalid category/status/date/range records | 0 | 0 |
| Removed or altered records | 0 | 0 |

No issues were found, so no records were removed or silently changed. The validation script reports checks rather than inventing cleaning problems. The cleaned dataset is identical to the authored source.
