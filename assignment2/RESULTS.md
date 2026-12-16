# Assignment 2 — Results and Interpretation

## Problem 1: Delivery delay by region

| Region | Orders | Late orders | Late rate | Average actual days |
|---|---:|---:|---:|---:|
| North | 8 | 3 | 37.5% | 4.25 |
| West | 8 | 3 | 37.5% | 4.38 |
| East | 8 | 4 | 50% | 5 |
| South | 8 | 2 | 25% | 3.88 |

**Interpretation:** The highest observed late rate identifies a candidate for further operational investigation. Always consider the denominator alongside the percentage. The sample is synthetic and cannot establish real-world regional performance or causal reasons for delays.

**Recommendation:** Review routes, carrier allocation and delivery promises in the region with the highest observed rate, then validate with a larger real operational dataset before changing capacity or service commitments.

## Problem 2: Revenue by product category

| Category | Order-line occurrences | Units sold | Revenue (INR) |
|---|---:|---:|---:|
| Electronics | 11 | 14 | 14686 |
| Home & Living | 14 | 17 | 9483 |
| Stationery | 7 | 9 | 1991 |

**Interpretation:** Category revenue combines price and unit volume. It does not measure profitability because product costs, discounts, returns and fulfilment costs are absent.

**Recommendation:** Treat the highest-revenue category as a candidate for merchandising review, then add margin, stockout and return information before making an assortment or inventory decision.

## Reconciliation
- Customers: 12; products: 6; orders: 32.
- Order-level revenue total: INR 26160.
- Embedded line revenue total: INR 26160.
- The two totals reconcile exactly because every order contains one line item in this teaching dataset.

## Limitations
1. All observations are synthetic and not market evidence.
2. The sample is small and generated deterministically for query practice.
3. It has no costs, margins, returns, inventory, carrier identities or satisfaction measures.
4. Regional lateness associations are descriptive, not causal.
