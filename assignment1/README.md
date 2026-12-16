# Assignment 1 — MongoDB Basics & Data Preparation

**Submitted by:** Vanshika Gupta  
**Roll Number:** 075051

## Domain and purpose
A fictional campus food-delivery service. Each document represents one student, restaurant, menu item, order or payment. All records are synthetic and generated for this academic exercise.

## Collections and relationships
Students (3), restaurants (3), menu_items (5), orders (4), payments (4): 19 documents total. One student can place many orders; restaurants have many menu items and orders; payments reference orders. Order line-item snapshots are embedded in orders to preserve purchase-time names and prices. Stable string IDs are consistent between the JSON dataset and MongoDB import.

## Files
- dataset/campus_food_delivery_dataset.json — source data.
- mongodb/setup.js — reproducible loader.
- mongodb/queries.js — filters, projections, sorting, counts and $lookup/aggregation examples.
- DATA_DICTIONARY.md — fields, types, units and valid/missing-value rules.
- CLEANING_LOG.md — checks and before/after counts.
- VALIDATION_CHECKS.js — runnable referential-integrity and arithmetic checks.

## Run from repository root
```bash
mongosh < assignment1/mongodb/setup.js
mongosh < assignment1/mongodb/queries.js
mongosh < assignment1/VALIDATION_CHECKS.js
```
The setup script drops and recreates only campus_food_delivery. Run only when you are comfortable replacing that assignment database.

## AI-use disclosure
[Student to complete this statement before submission, as required by the course policy.]
