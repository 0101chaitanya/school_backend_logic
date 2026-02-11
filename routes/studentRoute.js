const {StudentModel} = require("../models/StudentModel")
const express = require("express");

const studentRouter = express.Router();

studentRouter.post("/enroll", async (req, res) => {
    const {
        name,
        email,
        password,
        className,
        rollNumber,
        parentPhoneNo,
        parentEmail,
        address
    } = req.body, newStudent = new StudentModel({
        address,
        className,
        email,
        name, parentEmail, parentPhoneNo, password, rollNumber

    });
    await newStudent.save();
    return res.status(201).json({
        message: `Student ${name} created`
    });
});

studentRouter.get("/get-all", async (req, res) => {

    const students = await StudentModel.find();
    return res.status(200).json(students);
})
studentRouter.put("/:id", async (req, res) => {
    console.log(req.body);
    const studentId = req.params.id;
    const received = req.body,
        updateStudent = await StudentModel.findByIdAndUpdate(
            studentId,
            {...received},
            {new: true},
        );
    if (!updateStudent) {
        return res.status(400).json({"message": `student with id: ${studentId} not found in database`});
    }
    return res.status(200).json({"message": `Student ${received.name} updated successfully`});
})
studentRouter.delete("/:id", async (req, res) => {
    const studentId = req.params.id;
    await StudentModel.findByIdAndDelete(studentId)
    return res.status(200).json({"message": `Student with id ${studentId} deleted successfully`});
})


module.exports = {studentRouter};


/*
* name: {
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
        type: Number,
        required: true,
    },
    parentPhoneNo: {
        type: Number,
        required: true,
    },
    parentEmail: {
        type: String,
    },
    address: {
        type: String,
    },
* */
