// Campus Food Delivery System — reproducible MongoDB setup.
// WARNING: drops and recreates campus_food_delivery only.
const target=db.getSiblingDB("campus_food_delivery");
target.dropDatabase();
const students=target.collection("students"), restaurants=target.collection("restaurants"), menu=target.collection("menu_items"), orders=target.collection("orders"), payments=target.collection("payments");
students.insertMany([
{_id:"S001",name:"Aarav Sharma",email:"aarav.sharma@example.edu",phone:"9000000001",hostel:"Hostel A",created_at:new Date("2026-01-10")},
{_id:"S002",name:"Diya Mehta",email:"diya.mehta@example.edu",phone:"9000000002",hostel:"Hostel B",created_at:new Date("2026-01-12")},
{_id:"S003",name:"Kabir Singh",email:"kabir.singh@example.edu",phone:"9000000003",hostel:"Hostel C",created_at:new Date("2026-01-15")}
]);
students.createIndex({email:1},{unique:true});
restaurants.insertMany([
{_id:"R001",name:"Campus Bites",location:"Student Centre",cuisine:"Indian",is_open:true,rating:4.4},
{_id:"R002",name:"The Noodle Box",location:"North Gate",cuisine:"Asian",is_open:true,rating:4.2},
{_id:"R003",name:"Green Bowl",location:"Library Lane",cuisine:"Healthy",is_open:false,rating:4.6}
]);
menu.insertMany([
{_id:"M001",restaurant_id:"R001",name:"Paneer Wrap",category:"Main",price:120,is_available:true},
{_id:"M002",restaurant_id:"R001",name:"Masala Dosa",category:"Main",price:100,is_available:true},
{_id:"M003",restaurant_id:"R002",name:"Veg Hakka Noodles",category:"Main",price:150,is_available:true},
{_id:"M004",restaurant_id:"R002",name:"Spring Rolls",category:"Starter",price:90,is_available:true},
{_id:"M005",restaurant_id:"R003",name:"Chickpea Salad",category:"Main",price:140,is_available:false}
]);
orders.insertMany([
{_id:"O001",student_id:"S001",restaurant_id:"R001",items:[{menu_item_id:"M001",name:"Paneer Wrap",quantity:2,unit_price:120}],subtotal:240,delivery_fee:20,total:260,status:"delivered",placed_at:new Date("2026-02-01T12:15:00Z")},
{_id:"O002",student_id:"S002",restaurant_id:"R002",items:[{menu_item_id:"M003",name:"Veg Hakka Noodles",quantity:1,unit_price:150},{menu_item_id:"M004",name:"Spring Rolls",quantity:1,unit_price:90}],subtotal:240,delivery_fee:20,total:260,status:"preparing",placed_at:new Date("2026-02-02T13:00:00Z")},
{_id:"O003",student_id:"S001",restaurant_id:"R001",items:[{menu_item_id:"M002",name:"Masala Dosa",quantity:1,unit_price:100}],subtotal:100,delivery_fee:15,total:115,status:"placed",placed_at:new Date("2026-02-03T08:30:00Z")},
{_id:"O004",student_id:"S003",restaurant_id:"R002",items:[{menu_item_id:"M003",name:"Veg Hakka Noodles",quantity:2,unit_price:150}],subtotal:300,delivery_fee:20,total:320,status:"cancelled",placed_at:new Date("2026-02-04T18:10:00Z")}
]);
orders.createIndex({student_id:1,placed_at:-1}); orders.createIndex({restaurant_id:1,status:1});
payments.insertMany([
{_id:"P001",order_id:"O001",method:"UPI",amount:260,status:"successful",paid_at:new Date("2026-02-01T12:20:00Z")},
{_id:"P002",order_id:"O002",method:"Card",amount:260,status:"pending",paid_at:new Date("2026-02-02T13:01:00Z")},
{_id:"P003",order_id:"O003",method:"UPI",amount:115,status:"successful",paid_at:new Date("2026-02-03T08:35:00Z")},
{_id:"P004",order_id:"O004",method:"Cash",amount:320,status:"failed",paid_at:new Date("2026-02-04T18:11:00Z")}
]);
printjson({students:students.countDocuments(),restaurants:restaurants.countDocuments(),menu_items:menu.countDocuments(),orders:orders.countDocuments(),payments:payments.countDocuments()});
