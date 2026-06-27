// studentschema.js
const mongoose = require('mongoose');
const employee= new mongoose.Schema({

id: Number,
firstName: String,
lastName:String,
email:String,
phoneNumber:Number,
hireDate:Number,
salary:Number,
managerId:Number,
departmentId:Number,

});
module.exports = mongoose.model(
'employee', employee, 'employees');

