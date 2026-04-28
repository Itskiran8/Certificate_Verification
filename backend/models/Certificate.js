// const mongoose = require("mongoose");

// const certificateSchema = new mongoose.Schema({
//   certificateId: String,
//   studentName: String,
//   domain: String,
//   startDate: String,
//   endDate: String
// });

// module.exports = mongoose.model("Certificate", certificateSchema);

const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({

certificateId:String,
studentName:String,

eventName:String,

issuerType:String,

organization:String,

domain:String,

startDate:String,
endDate:String,

issueDate:String,

certificateType:String,

signatory1Name: String,
signatory2Name: String


});

module.exports = mongoose.model("Certificate",certificateSchema);