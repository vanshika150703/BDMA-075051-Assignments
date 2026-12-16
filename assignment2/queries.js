// Run after mongosh < assignment2/setup.js
use bdma_assignment2;

// Problem 1: delivery reliability by region.
// Denominator = all delivered orders in the region; numerator = orders where actual > promised.
db.orders.aggregate([
 {$group:{_id:"$region",orders:{$sum:1},late_orders:{$sum:{$cond:["$delivery_late",1,0]}},
  late_rate:{$avg:{$cond:["$delivery_late",1,0]}},avg_actual_days:{$avg:"$actual_delivery_days"}}},
 {$project:{_id:0,region:"$_id",orders:1,late_orders:1,late_rate_pct:{$round:[{$multiply:["$late_rate",100]},1]},avg_actual_days:{$round:["$avg_actual_days",2]}}},
 {$sort:{late_rate_pct:-1,orders:-1}}
]);

// Problem 2: product-category commercial performance.
// Revenue = sum(quantity * unit_price); orders = count of order line occurrences in this one-line-per-order sample.
db.orders.aggregate([
 {$unwind:"$items"},
 {$group:{_id:"$items.category",order_lines:{$sum:1},units_sold:{$sum:"$items.quantity"},
  revenue:{$sum:{$multiply:["$items.quantity","$items.unit_price"]}}}},
 {$project:{_id:0,category:"$_id",order_lines:1,units_sold:1,revenue:1}},
 {$sort:{revenue:-1}}
]);

// Reconciliation: order-level revenue must equal the sum of line-level extended values.
db.orders.aggregate([
 {$unwind:"$items"},
 {$group:{_id:null,line_revenue:{$sum:{$multiply:["$items.quantity","$items.unit_price"]}},orders:{$addToSet:"$_id"}}},
 {$project:{_id:0,line_revenue:1,order_count:{$size:"$orders"}}}
]);
