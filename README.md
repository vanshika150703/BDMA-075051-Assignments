# Campus Food Delivery System (MongoDB Assignment)

**Submitted by:** Vanshika Gupta  
**Roll Number:** 075051

A MongoDB mini-project modelling a campus food delivery platform. It demonstrates document design, collections, relationships, embedding vs referencing, data validation, and practical queries.

## Scenario
Students order food from campus-area restaurants. The system stores student profiles, restaurants, menu items, orders, and payment records.

## Collections
- `students` — student details and campus contact information
- `restaurants` — restaurant profiles
- `menu_items` — items offered by restaurants
- `orders` — order header, ordered-item snapshots, status and totals
- `payments` — payment transactions linked to orders

## Run
1. Install MongoDB Community Server and MongoDB Shell (`mongosh`).
2. Open a terminal in this repository.
3. Run: `mongosh < mongodb/setup.js`
4. Use the sample queries in `mongodb/queries.js`.

All records are synthetic and created for academic demonstration only. No real student or payment information is used.
