# Assignment 2 Data Dictionary

Collection: `orders`. One document = one placed order. Dates use ISO `YYYY-MM-DD`; money is Indian rupees (INR); durations are whole days.

| Field | Type | Meaning | Allowed values / range | Missing allowed? |
|---|---|---|---|---|
| order_id | String | Unique order key | EC0001–EC0096 | No |
| order_date | Date (ISO string in source) | Order date | 2026-01-01 through 2026-03-31 | No |
| city | String | Delivery city | Delhi, Noida, Ghaziabad, Gurugram, Faridabad, Meerut | No |
| channel | String | Sales channel | Website, Mobile App, Marketplace | No |
| customer_segment | String | Customer group | New, Returning, Loyal | No |
| category | String | Product category | Electronics, Fashion, Home, Beauty | No |
| units | Integer | Units in order | 1–4 | No |
| order_value_inr | Number | Gross order value in INR | Positive | No |
| promised_delivery_days | Integer | Promised delivery duration | 2–4 | No |
| actual_delivery_days | Integer | Actual delivery duration | 1–5 | No |
| delivery_status | String | SLA outcome | On time, Late | No |
| returned | Boolean | Whether order was returned | true / false | No |
| payment_method | String | Payment mode | UPI, Card, COD, Net banking | No |

All fields are populated in this synthetic dataset. Null is not an accepted value for required fields. `order_id` is the business key; MongoDB also assigns an ObjectId as `_id`.
