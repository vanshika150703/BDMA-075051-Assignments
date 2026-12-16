# Assignment 2 — Two Business Problems Analysed with MongoDB

**Submitted by:** Vanshika Gupta  
**Roll Number:** 075051

## Dataset and scope
This assignment uses a different dataset from Assignment 1: 96 original, synthetic e-commerce order records covering 1 January–31 March 2026. One document represents one placed order. The data was authored deterministically for this assignment; it is not scraped, purchased, or copied from a third party. All customers, orders and values are fictional. There are no external usage restrictions; do not describe the data as real market evidence.

## Business problem 1 — Where is delivery reliability weakest?
- **Stakeholder:** Head of fulfilment.
- **Decision:** Which city should receive operational investigation and delivery-capacity improvement first?
- **Population/period:** All 96 placed orders in the dataset, January–March 2026; city-level groups with at least 10 orders are ranked.
- **Metric:** On-time delivery rate = on-time orders / all orders in the city × 100. Average delivery time is a supporting measure.
- **Why this data answers it:** city, delivery status, promised days and actual delivery days are recorded for every order.

## Business problem 2 — Which product categories have the highest return burden?
- **Stakeholder:** Category manager.
- **Decision:** Which category should be investigated first for product quality, sizing or listing-information improvements?
- **Population/period:** All 96 placed orders, January–March 2026.
- **Metric:** Return rate = returned orders / all orders in category × 100. Order count and gross order value are shown as context.
- **Why this data answers it:** category, returned flag and order value are present for every order.

## Run the analysis
1. Install MongoDB Server and mongosh.
2. From this folder run `mongosh < queries/load_dataset.js`.
3. Run `mongosh < queries/analysis.js`.
4. Compare output with `results/verified_results.json`.

The load script drops and recreates only `bdma_assignment2`; do not run it if that database contains work you need.

## Validation and limitations
See `DATA_DICTIONARY.md`, `CLEANING_LOG.md`, and `results/verified_results.json`. The dataset is synthetic and small. Findings illustrate query logic only and cannot establish actual customer behaviour or causal effects. City/category differences may be influenced by the deterministic generation design.
