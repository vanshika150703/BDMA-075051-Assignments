// Assignment 1 validation checks. Run after setup.js in mongosh.
const d=db.getSiblingDB("campus_food_delivery");
const checks={
 duplicateStudentEmails:d.students.aggregate([{$group:{_id:"$email",n:{$sum:1}}},{$match:{n:{$gt:1}}}]).itcount(),
 orphanMenuItems:d.menu_items.aggregate([{$lookup:{from:"restaurants",localField:"restaurant_id",foreignField:"_id",as:"r"}},{$match:{r:{$size:0}}}]).itcount(),
 orphanOrders:d.orders.aggregate([{$lookup:{from:"students",localField:"student_id",foreignField:"_id",as:"s"}},{$lookup:{from:"restaurants",localField:"restaurant_id",foreignField:"_id",as:"r"}},{$match:{$or:[{s:{$size:0}},{r:{$size:0}}]}}]).itcount(),
 orphanPayments:d.payments.aggregate([{$lookup:{from:"orders",localField:"order_id",foreignField:"_id",as:"o"}},{$match:{o:{$size:0}}}]).itcount(),
 invalidTotals:d.orders.aggregate([{$match:{$expr:{$ne:["$total",{$add:["$subtotal","$delivery_fee"]}]}}}]).itcount(),
 negativePrices:d.menu_items.countDocuments({price:{$lt:0}})
};
printjson(checks);
