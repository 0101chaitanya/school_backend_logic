const mongoose = require('mongoose');
const StudentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    className: {
        type: String,
        required: true,
    },
    rollNumber: {
        type: String,
        required: true,
    },
    parentPhoneNo: {
        type: String,
        required: true,
    },
    parentEmail: {
        type: String,
    },
    address: {
        type: String,
    },


})
const StudentModel = mongoose.model('Student', StudentSchema);

module.exports = {
    StudentModel
};
