// Run these commands in mongosh after setup.js.
use campus_food_delivery;

// 1. List all delivered orders with student names.
db.orders.aggregate([
  { $match: { status: "delivered" } },
  { $lookup: { from: "students", localField: "student_id", foreignField: "_id", as: "student" } },
  { $unwind: "$student" },
  { $project: { _id: 1, student: "$student.name", total: 1, placed_at: 1, status: 1 } }
]);

// 2. Order count and revenue by restaurant (exclude cancelled orders).
db.orders.aggregate([
  { $match: { status: { $ne: "cancelled" } } },
  { $group: { _id: "$restaurant_id", order_count: { $sum: 1 }, revenue: { $sum: "$total" } } },
  { $lookup: { from: "restaurants", localField: "_id", foreignField: "_id", as: "restaurant" } },
  { $unwind: "$restaurant" },
  { $project: { _id: 0, restaurant: "$restaurant.name", order_count: 1, revenue: 1 } },
  { $sort: { revenue: -1 } }
]);

// 3. Most frequently ordered items.
db.orders.aggregate([
  { $unwind: "$items" },
  { $group: { _id: "$items.name", units_sold: { $sum: "$items.quantity" } } },
  { $sort: { units_sold: -1 } }
]);

// 4. Successful payment total by method.
db.payments.aggregate([
  { $match: { status: "successful" } },
  { $group: { _id: "$method", successful_amount: { $sum: "$amount" } } },
  { $sort: { successful_amount: -1 } }
]);

// 5. Find a student's order history (replace the email as needed).
const student = db.students.findOne({ email: "aarav.sharma@example.edu" });
db.orders.find({ student_id: student._id }).sort({ placed_at: -1 });

// 6. Menu available at each restaurant.
db.menu_items.aggregate([
  { $match: { is_available: true } },
  { $lookup: { from: "restaurants", localField: "restaurant_id", foreignField: "_id", as: "restaurant" } },
  { $unwind: "$restaurant" },
  { $project: { _id: 0, restaurant: "$restaurant.name", item: "$name", price: 1 } }
]);
