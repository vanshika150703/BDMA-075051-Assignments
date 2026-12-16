# Campus Food Delivery System — Project Report

**Submitted by:** Vanshika Gupta  
**Roll Number:** 075051

## 1. Problem statement
Campus students need a convenient way to order meals from nearby food outlets. The database must represent students, restaurants, menus, orders and payments while supporting common operational questions such as order history, restaurant sales and popular menu items.

## 2. Objectives
- Design a document-oriented MongoDB database.
- Identify entities, attributes and relationships.
- Explain where embedding and referencing are appropriate.
- Load synthetic sample records.
- Apply basic validation and data-cleaning rules.
- Demonstrate useful aggregation and lookup queries.

## 3. Database design
The database is named `campus_food_delivery` and contains five collections: students, restaurants, menu_items, orders and payments.

### Relationships
- One restaurant offers many menu items.
- One student can place many orders.
- One order contains one or more item snapshots.
- An order may have a payment record.
- References use MongoDB ObjectIds to connect related documents.

### Embedding vs referencing
Order line items are embedded inside an order because they are normally read together and preserve the name and price at the time of purchase. Students, restaurants, menu items and payments are separate collections because they have independent lifecycles and can be queried or updated independently. Orders store references to the student and restaurant.

## 4. Data model
**students:** name, email, phone, hostel, created_at  
**restaurants:** name, location, cuisine, is_open, rating  
**menu_items:** restaurant_id, name, category, price, is_available  
**orders:** student_id, restaurant_id, items[], subtotal, delivery_fee, total, status, placed_at  
**payments:** order_id, method, amount, status, paid_at

## 5. Data quality and validation
The sample data is synthetic. The design applies these checks:
- Required names and identifiers must be present.
- Email values should be lower-case and unique.
- Prices and payment amounts must be non-negative.
- Ratings must be within the 0–5 range.
- Order totals should equal subtotal plus delivery fee.
- Orders must reference existing students and restaurants.
- Order items must have a positive quantity and a non-negative unit price.

The setup script uses small representative records and creates indexes for common lookups. The cleaning log documents the validation policy and expected handling of invalid records.

## 6. Example business questions
- What orders has a particular student placed?
- Which restaurants have the highest order volume?
- What are the most frequently ordered menu items?
- What is the total successful payment value by payment method?
- Which orders are still being prepared or delivered?

Runnable examples are provided in `mongodb/queries.js`.

## 7. Conclusion
This project demonstrates how MongoDB can model a small transactional application using a mix of embedded documents and references. The design keeps order details together while avoiding unnecessary duplication of student and restaurant master data.
