const bcrypt = require("bcryptjs");
const studentModel = require("../models/studentModel");
const jwt = require("jsonwebtoken");
const register = async (req, res) => {

    try {

        const {
            full_name,
            email,
            password,
            phone,
            gender,
            course,
            year,
            address
        } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = {
            full_name,
            email,
            password: hashedPassword,
            phone,
            gender,
            course,
            year,
            address
        };

        studentModel.registerStudent(student, (err) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            res.status(201).json({
                message: "Student Registered Successfully"
            });

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


const login = (req, res) => {

    const { email, password } = req.body;

    studentModel.findStudentByEmail(email, async (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const student = result[0];

        const isMatch = await bcrypt.compare(password, student.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            {
                id: student.id,
                email: student.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.json({
            message: "Login Successful",
            token,
            student: {
    id: student.id,
    full_name: student.full_name,
    email: student.email,
    phone: student.phone,
    gender: student.gender,
    course: student.course,
    year: student.year,
    address: student.address
}
        });

    });

};




const getStudents = (req, res) => {

    studentModel.getAllStudents((err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.json(result);

    });

};




const getStudent = (req, res) => {

    studentModel.getStudentById(
        req.params.id,
        (err, result) => {

            if(err){
                return res.status(500).json({
                    message:err.message
                });
            }

            res.json(result[0]);

        }
    );

};




const updateStudent = (req, res) => {

    const student = {

        id:req.params.id,

        full_name:req.body.full_name,

        email:req.body.email,

        phone:req.body.phone,

        gender:req.body.gender,

        course:req.body.course,

        year:req.body.year,

        address:req.body.address

    };

    studentModel.updateStudent(student,(err)=>{

        if(err){

            return res.status(500).json({
                message:err.message
            });

        }

        res.json({
            message:"Student Updated Successfully"
        });

    });

};





const deleteStudent = (req, res) => {

    studentModel.deleteStudent(req.params.id, (err) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.json({
            message: "Student Deleted Successfully"
        });

    });

};




module.exports = {
    register,
    login,
    getStudents,
    getStudent,
    updateStudent,
    deleteStudent
};