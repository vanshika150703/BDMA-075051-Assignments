# Data Cleaning and Validation Log

## Data source
All sample records in this project are synthetic and authored for demonstration. No external personal data is used.

## Rules applied in the model
1. Trim whitespace from names and text fields.
2. Store email addresses in lower-case and enforce uniqueness.
3. Treat phone numbers as strings to preserve leading digits and formatting.
4. Store prices and totals as numeric values in INR.
5. Reject negative prices, fees and payment amounts.
6. Restrict restaurant ratings to the inclusive range 0–5.
7. Restrict order status to placed, preparing, delivered or cancelled.
8. Check that each order's student and restaurant references exist.
9. Preserve item name and unit price in the order's embedded item snapshot.
10. Calculate order total as subtotal plus delivery fee.

## Validation outcome
The MongoDB setup script inserts only records that conform to the stated model. The provided sample dataset is intentionally clean; therefore, no invalid sample rows are silently discarded. If a future import contains invalid values, it should be quarantined for review rather than silently corrected.

## Reproducibility
Run `mongosh < mongodb/setup.js` to recreate the demonstration database. The script drops and recreates only the `campus_food_delivery` database, so do not run it against a database containing important data.
