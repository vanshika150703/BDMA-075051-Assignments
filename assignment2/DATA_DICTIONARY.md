# Assignment 2 — Data Dictionary

| Field | Type | Meaning / unit | Allowed values / validation | Missing allowed? |
|---|---|---|---|---|
| customers._id | String | Customer key | Unique C-prefixed ID | No |
| customers.customer_name | String | Fictional customer label | Non-empty | No |
| customers.signup_date | Date string | Signup date | ISO date | No |
| products._id | String | Product key | Unique PR-prefixed ID | No |
| products.name | String | Product name | Non-empty | No |
| products.category | String | Product category | Electronics, Stationery, Home & Living | No |
| products.unit_price | Number | Unit selling price, INR | Non-negative | No |
| orders._id | String | Order key | Unique ORD-prefixed ID | No |
| orders.customer_id | String | Customer reference | Must match customers._id | No |
| orders.order_date | ISO date string / BSON Date | Order date | Valid date | No |
| orders.region | String | Delivery region | North, South, East, West | No |
| orders.channel | String | Order channel | Website, Mobile App | No |
| orders.status | String | Order state | delivered in this sample | No |
| orders.promised_delivery_days | Integer | Promised lead time, days | Positive integer | No |
| orders.actual_delivery_days | Integer | Actual lead time, days | Positive integer | No |
| orders.delivery_late | Boolean | Actual exceeds promised | Must agree with day fields | No |
| orders.items | Array[Object] | Embedded purchase line | Product reference valid; quantity positive; unit_price non-negative | No |
| orders.order_revenue | Number | Order sales value, INR | Sum(quantity × unit_price) | No |
