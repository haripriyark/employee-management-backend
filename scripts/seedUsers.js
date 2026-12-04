require("dotenv").config();
const MONGODB_URI = process.env.MONGODB_URI;
const { ROLES, ROLE_PERMISSIONS } = require("./../constants/roles");
const mongoose = require('mongoose');

const User = require('./../models/User');

const seedUser = async ({
    name,
    email,
    password,
    role
}) => {
    if (!ROLE_PERMISSIONS[role]) {
        throw new Error(`Unknown role: ${role}`);
    }
    const userExists = await User.findOne({ email });
    if (userExists) {
        console.log(`User-${email} exists`);
        return;
    }
    const user = await User.create({
        name,
        email,
        password,
        role,
        permissions: [...ROLE_PERMISSIONS[role]]
    });
    console.log(`Created ${role}:${email} : `, {
        id: user._id,
        email: user.email,
        role: user.role,
        permissions: user.permissions
    });
}

const seedUsers = async () => {
    try {
        console.log("Users seed started");
        if (!MONGODB_URI) {
            throw new Error("MONGODB_URI missing");
        }
        await mongoose.connect(MONGODB_URI);
        console.log("MongoDB connected");
        for (const user of users) {
            await seedUser(user)
        }
    } catch (err) {
        console.error("Users seed failed", err);
    } finally {
        await mongoose.connection.close();
        console.log("MongoDB connection closed");
    }
}

const users = [
    {
        name: process.env.ADMIN_NAME,
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        role: ROLES.ADMIN
    },
    {
        name: process.env.HR_NAME,
        email: process.env.HR_EMAIL,
        password: process.env.HR_PASSWORD,
        role: ROLES.HR
    },
    {
        name: process.env.MANAGER_NAME,
        email: process.env.MANAGER_EMAIL,
        password: process.env.MANAGER_PASSWORD,
        role: ROLES.MANAGER
    },
]
seedUsers();