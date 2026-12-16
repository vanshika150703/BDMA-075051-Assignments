use campus_food_delivery;
// Filters, projection, sorting and counts
db.orders.find({status:"delivered"},{_id:1,student_id:1,total:1,placed_at:1}).sort({placed_at:-1});
db.orders.countDocuments({status:"cancelled"});
db.menu_items.find({is_available:true},{_id:0,name:1,price:1}).sort({price:-1});
// Relationship-aware query: orders with student name
db.orders.aggregate([{$lookup:{from:"students",localField:"student_id",foreignField:"_id",as:"student"}},{$unwind:"$student"},{$project:{_id:1,student_name:"$student.name",total:1,status:1}}]);
// Restaurant revenue excluding cancelled orders
db.orders.aggregate([{$match:{status:{$ne:"cancelled"}}},{$group:{_id:"$restaurant_id",orders:{$sum:1},revenue_inr:{$sum:"$total"}}},{$lookup:{from:"restaurants",localField:"_id",foreignField:"_id",as:"restaurant"}},{$unwind:"$restaurant"},{$project:{_id:0,restaurant:"$restaurant.name",orders:1,revenue_inr:1}},{$sort:{revenue_inr:-1}}]);
// Payment totals by method, successful only
db.payments.aggregate([{$match:{status:"successful"}},{$group:{_id:"$method",successful_amount_inr:{$sum:"$amount"}}}]);
