require("dotenv").config();
const MONGODB_URI = process.env.MONGODB_URI;
const { ROLES, ROLE_PERMISSIONS } = require("./../constants/roles");
const mongoose = require('mongoose');

const User = require('./../models/User');


const seedAdmin = async () => {
    try {
        console.log("Admin seed started");
        if (!MONGODB_URI) {
            throw new Error("MONGODB_URI missing");
        }
        await mongoose.connect(MONGODB_URI);
        console.log("MongoDB connected");
        const adminExists = await User.findOne({
            email: process.env.ADMIN_EMAIL
        });
        if (adminExists) {
            console.log("Admin already exists");
            return;
        }
        const admin = await User.create({
            name: process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD,
            role: ROLES.ADMIN,
            permissions: [...ROLE_PERMISSIONS[ROLES.ADMIN]]
        });
        console.log("Admin created successfully");
        console.log("ADMIN : ", {
            id: admin._id,
            email: admin.email,
            role: admin.role,
            permissions: admin.permissions
        });
    } catch (err) {
        console.error("Admin seed failed", err);
    } finally {
        await mongoose.connection.close();
        console.log("MongoDB connection closed");
    }
};

seedAdmin();