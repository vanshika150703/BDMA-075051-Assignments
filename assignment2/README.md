# Assignment 2 — Two Business Problems, Analysed With MongoDB

**Submitted by:** Vanshika Gupta  
**Roll Number:** 075051

This assignment uses a different dataset from Assignment 1: an original synthetic online-retail dataset with 12 customers, 6 products and 32 orders, covering 2026-01-01 to 2026-02-01. One document represents one fictional completed order.

## Business questions
1. Where should fulfilment operations investigate delivery delays? The metric is late orders divided by all orders in each region.
2. Which product categories contribute most sales revenue? Revenue is sum(quantity × unit_price), in INR.

## Provenance and licence
The data is generated specifically for this assignment; it is not copied, scraped or purchased from a third party. All customer and transaction records are fictional. No external licence applies. Do not present these records as real market observations.

## Files
- dataset/online_retail_orders.json — dataset source.
- setup.js — reproducible loader.
- queries.js — two aggregation pipelines and revenue reconciliation.
- BUSINESS_PROBLEMS.md — stakeholders, decisions, population, metrics and limitations.
- DATA_DICTIONARY.md — field definitions and validation rules.
- CLEANING_LOG.md — data quality checks and counts.
- RESULTS.md — output tables, interpretations and recommendations.

## Run from repository root
```bash
mongosh < assignment2/setup.js
mongosh < assignment2/queries.js
```
The loader drops and recreates only bdma_assignment2.

## AI-use disclosure
[Student to complete this statement before submission, as required by the course policy.]
