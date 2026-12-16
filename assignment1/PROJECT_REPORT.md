# Campus Food Delivery System — Assignment 1 Project Report

**Submitted by:** Vanshika Gupta  
**Roll Number:** 075051

## 1. Problem statement
A fictional campus food-delivery service needs a document database to represent students, restaurants, menu items, orders and payments. The model should support operational questions such as order history, restaurant order volume, popular items and successful payment totals.

## 2. Dataset and scope
The dataset is original synthetic academic data, not real student or payment information. It contains 19 documents: 3 students, 3 restaurants, 5 menu items, 4 orders and 4 payments. The JSON file is the readable source; the mongosh loader creates the same logical records in the campus_food_delivery database.

## 3. Entities and relationships
- A student can place many orders: orders.student_id references students._id.
- A restaurant offers many menu items and can receive many orders.
- An order references one student and one restaurant.
- A payment references an order through payments.order_id.
- Order line items are embedded snapshots with menu item ID, name, quantity and purchase-time unit price.

Stable string IDs (S001, R001, M001, O001, P001) are used consistently in the JSON dataset and MongoDB import. They are not MongoDB ObjectIds.

## 4. Embedding versus referencing
Order line items are embedded because they are small, are read with the order, and preserve the historical item name and price. Students, restaurants, menu items and payments are separate collections because they have independent lifecycles and are queried independently. Orders use references to students and restaurants; menu items reference restaurants; payments reference orders.

## 5. Data dictionary and validation
The data dictionary defines field meanings, types, units, allowed values and whether missing values are permitted. Validation checks cover unique emails, valid references, non-negative prices, valid statuses and order arithmetic. The supplied sample is deliberately clean; the cleaning log records 19 source documents, zero removals and 19 retained documents. No invalid records are fabricated.

## 6. MongoDB demonstrations
The query file demonstrates filters, projections, sorting, counts, $lookup joins and aggregation pipelines. The validation script checks duplicate student emails, orphan references, invalid totals and negative menu prices. Expected summary values are provided in QUICK_RESULTS.md for comparison after running the scripts.

## 7. Reproducibility
From the repository root:
```bash
mongosh < assignment1/mongodb/setup.js
mongosh < assignment1/mongodb/queries.js
mongosh < assignment1/VALIDATION_CHECKS.js
```
The setup script drops and recreates only the campus_food_delivery database. Run it only when replacing that assignment database is acceptable.

## 8. Conclusion
The model combines embedded order-line snapshots with references to master entities. The structure is reproducible, the sample data is documented and the included queries demonstrate basic MongoDB operations and relationship-aware analysis.
