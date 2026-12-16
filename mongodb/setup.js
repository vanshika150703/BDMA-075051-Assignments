// Campus Food Delivery System — MongoDB setup
// WARNING: This script drops and recreates campus_food_delivery.
const dbName = "campus_food_delivery";
const target = db.getSiblingDB(dbName);
target.dropDatabase();

const students = target.collection("students");
const restaurants = target.collection("restaurants");
const menuItems = target.collection("menu_items");
const orders = target.collection("orders");
const payments = target.collection("payments");

const studentDocs = [
  { name: "Aarav Sharma", email: "aarav.sharma@example.edu", phone: "9000000001", hostel: "Hostel A", created_at: new Date("2026-01-10") },
  { name: "Diya Mehta", email: "diya.mehta@example.edu", phone: "9000000002", hostel: "Hostel B", created_at: new Date("2026-01-12") },
  { name: "Kabir Singh", email: "kabir.singh@example.edu", phone: "9000000003", hostel: "Hostel C", created_at: new Date("2026-01-15") }
];
students.insertMany(studentDocs);
students.createIndex({ email: 1 }, { unique: true });

const restaurantDocs = [
  { name: "Campus Bites", location: "Student Centre", cuisine: "Indian", is_open: true, rating: 4.4 },
  { name: "The Noodle Box", location: "North Gate", cuisine: "Asian", is_open: true, rating: 4.2 },
  { name: "Green Bowl", location: "Library Lane", cuisine: "Healthy", is_open: false, rating: 4.6 }
];
restaurants.insertMany(restaurantDocs);

const r = restaurants.find().toArray();
menuItems.insertMany([
  { restaurant_id: r[0]._id, name: "Paneer Wrap", category: "Main", price: 120, is_available: true },
  { restaurant_id: r[0]._id, name: "Masala Dosa", category: "Main", price: 100, is_available: true },
  { restaurant_id: r[1]._id, name: "Veg Hakka Noodles", category: "Main", price: 150, is_available: true },
  { restaurant_id: r[1]._id, name: "Spring Rolls", category: "Starter", price: 90, is_available: true },
  { restaurant_id: r[2]._id, name: "Chickpea Salad", category: "Main", price: 140, is_available: false }
]);

const s = students.find().toArray();
const m = menuItems.find().toArray();
const orderDocs = [
  { student_id: s[0]._id, restaurant_id: r[0]._id, items: [{ menu_item_id: m[0]._id, name: "Paneer Wrap", quantity: 2, unit_price: 120 }], subtotal: 240, delivery_fee: 20, total: 260, status: "delivered", placed_at: new Date("2026-02-01T12:15:00Z") },
  { student_id: s[1]._id, restaurant_id: r[1]._id, items: [{ menu_item_id: m[2]._id, name: "Veg Hakka Noodles", quantity: 1, unit_price: 150 }, { menu_item_id: m[3]._id, name: "Spring Rolls", quantity: 1, unit_price: 90 }], subtotal: 240, delivery_fee: 20, total: 260, status: "preparing", placed_at: new Date("2026-02-02T13:00:00Z") },
  { student_id: s[0]._id, restaurant_id: r[0]._id, items: [{ menu_item_id: m[1]._id, name: "Masala Dosa", quantity: 1, unit_price: 100 }], subtotal: 100, delivery_fee: 15, total: 115, status: "placed", placed_at: new Date("2026-02-03T08:30:00Z") },
  { student_id: s[2]._id, restaurant_id: r[1]._id, items: [{ menu_item_id: m[2]._id, name: "Veg Hakka Noodles", quantity: 2, unit_price: 150 }], subtotal: 300, delivery_fee: 20, total: 320, status: "cancelled", placed_at: new Date("2026-02-04T18:10:00Z") }
];
orders.insertMany(orderDocs);
orders.createIndex({ student_id: 1, placed_at: -1 });
orders.createIndex({ restaurant_id: 1, status: 1 });

const o = orders.find().toArray();
payments.insertMany([
  { order_id: o[0]._id, method: "UPI", amount: 260, status: "successful", paid_at: new Date("2026-02-01T12:20:00Z") },
  { order_id: o[1]._id, method: "Card", amount: 260, status: "pending", paid_at: new Date("2026-02-02T13:01:00Z") },
  { order_id: o[2]._id, method: "UPI", amount: 115, status: "successful", paid_at: new Date("2026-02-03T08:35:00Z") },
  { order_id: o[3]._id, method: "Cash", amount: 320, status: "failed", paid_at: new Date("2026-02-04T18:11:00Z") }
]);

print("Database created: " + dbName);
printjson({
  students: students.countDocuments(),
  restaurants: restaurants.countDocuments(),
  menu_items: menuItems.countDocuments(),
  orders: orders.countDocuments(),
  payments: payments.countDocuments()
});
