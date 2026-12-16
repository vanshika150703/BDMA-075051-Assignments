# Data Dictionary

Database: `campus_food_delivery`

| Collection | Field | Type | Description |
|---|---|---|---|
| students | _id | ObjectId | Primary identifier |
| students | name | String | Student's display name |
| students | email | String | Unique, lower-case email |
| students | phone | String | Synthetic contact number |
| students | hostel | String | Campus residence |
| restaurants | _id | ObjectId | Primary identifier |
| restaurants | name | String | Restaurant name |
| restaurants | location | String | Campus-area location |
| restaurants | cuisine | String | Cuisine category |
| restaurants | is_open | Boolean | Whether ordering is open |
| restaurants | rating | Number | Rating from 0 to 5 |
| menu_items | _id | ObjectId | Primary identifier |
| menu_items | restaurant_id | ObjectId | Reference to restaurants |
| menu_items | name | String | Menu item name |
| menu_items | category | String | Food category |
| menu_items | price | Number | Price in INR |
| menu_items | is_available | Boolean | Availability flag |
| orders | _id | ObjectId | Primary identifier |
| orders | student_id | ObjectId | Reference to students |
| orders | restaurant_id | ObjectId | Reference to restaurants |
| orders | items | Array | Embedded item snapshots |
| orders | subtotal | Number | Sum of item amounts |
| orders | delivery_fee | Number | Delivery fee |
| orders | total | Number | Subtotal plus delivery fee |
| orders | status | String | placed/preparing/delivered/cancelled |
| orders | placed_at | Date | Order timestamp |
| payments | _id | ObjectId | Primary identifier |
| payments | order_id | ObjectId | Reference to orders |
| payments | method | String | UPI/card/cash |
| payments | amount | Number | Amount paid in INR |
| payments | status | String | successful/pending/failed |
| payments | paid_at | Date | Payment timestamp |
