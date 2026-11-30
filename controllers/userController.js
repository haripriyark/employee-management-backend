const User = require('../models/User');
const { asyncHandler } = require('../utils/asyncHandler');
const { AppError } = require("../utils/AppError");
const { validateObjectId } = require('../utils/validateObjectId');
const { ROLES, ROLE_PERMISSIONS } = require('../constants/roles');


const getUsers = asyncHandler(async (req, res) => {
    const users = await User.find().select('-password');
    res.status(200).json({
        message: users.length ? 'Users fetched successfully' : 'No users found',
        success: true,
        data: users
    })
});

const updateUserRole = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;
    if (!validateObjectId(id)) {
        throw new AppError('Invalid user id', 400);
    }
    const isValidRole = validateRole(role);
    if (!isValidRole) {
        throw new AppError('Invalid role', 400);
    }
    const updates = {
        role: role.toLowerCase(),
        permissions: [...ROLE_PERMISSIONS[role.toLowerCase()]]
    };
    const user = await User.findByIdAndUpdate(id, updates, { returnDocument: 'after', runValidators: true });
    if (!user) {
        throw new AppError('User not found', 404);
    }
    res.status(200).json({
        success: true,
        message: 'User role and permissions updated successfully',
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            permissions: user.permissions,
            isActive: user.isActive
        },
    })
});
const validateRole = (role) => {
    return ROLES[role.toUpperCase()] === role.toLowerCase();
}
module.exports = {
    getUsers,
    updateUserRole
}