# Assignment 1 Data Dictionary — Campus Food Delivery

All people and transactions are synthetic. Currency is INR. MongoDB `_id` values are stable string business identifiers in this exercise, matching the JSON dataset.

| Collection | Field | Type | Meaning | Allowed values / range | Missing allowed? |
|---|---|---|---|---|---|
| students | _id | String | Student key | S001 etc.; unique | No |
| students | name | String | Fictional student name | Non-empty | No |
| students | email | String | Fictional email | Lowercase, unique | No |
| students | phone | String | Fictional contact | 10-digit string | No |
| students | hostel | String | Hostel | Non-empty | No |
| students | created_at | Date | Profile creation date | Valid date | No |
| restaurants | _id | String | Restaurant key | R001 etc.; unique | No |
| restaurants | name | String | Restaurant name | Non-empty | No |
| restaurants | location | String | Campus location | Non-empty | No |
| restaurants | cuisine | String | Cuisine category | Indian, Asian, Healthy | No |
| restaurants | is_open | Boolean | Ordering availability | true/false | No |
| restaurants | rating | Number | Rating | 0–5 | No |
| menu_items | _id | String | Menu item key | M001 etc.; unique | No |
| menu_items | restaurant_id | String | Parent restaurant | Existing R key | No |
| menu_items | name | String | Item name | Non-empty | No |
| menu_items | category | String | Menu category | Main, Starter | No |
| menu_items | price | Number | Price in INR | >= 0 | No |
| menu_items | is_available | Boolean | Item availability | true/false | No |
| orders | _id | String | Order key | O001 etc.; unique | No |
| orders | student_id | String | Student reference | Existing S key | No |
| orders | restaurant_id | String | Restaurant reference | Existing R key | No |
| orders | items | Array | Embedded order-line snapshots | At least one item | No |
| orders.items | menu_item_id | String | Menu item reference | Existing M key | No |
| orders.items | quantity | Integer | Units ordered | Positive | No |
| orders.items | unit_price | Number | Snapshot price in INR | >= 0 | No |
| orders | subtotal | Number | Sum of line amounts | >= 0 | No |
| orders | delivery_fee | Number | Delivery fee in INR | >= 0 | No |
| orders | total | Number | Subtotal + delivery fee | Exact arithmetic | No |
| orders | status | String | Order state | placed, preparing, delivered, cancelled | No |
| orders | placed_at | Date | Order timestamp | Valid date | No |
| payments | _id | String | Payment key | P001 etc.; unique | No |
| payments | order_id | String | Order reference | Existing O key | No |
| payments | method | String | Payment mode | UPI, Card, Cash | No |
| payments | amount | Number | Payment amount in INR | >= 0 | No |
| payments | status | String | Payment state | successful, pending, failed | No |
| payments | paid_at | Date | Payment timestamp | Valid date | No |

Missing values are not valid in the supplied sample. If a future import has an unknown optional value, represent it as null only after documenting why; required identifiers, amounts, dates and relationships must not be null.
