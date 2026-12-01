const User = require('../models/User');
const { asyncHandler } = require('../utils/asyncHandler');
const { AppError } = require("../utils/AppError");
const { validateObjectId } = require('../utils/validateObjectId');
const { validateRole } = require('../utils/validateRole');
const { validatePermission } = require('../utils/validatePermission');
const { ROLE_PERMISSIONS } = require('../constants/roles');
const { formatUserResponse } = require('../utils/formatUserResponse');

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
const addPermission = asyncHandler(async (req, res) => {
    const { id } = req.params;
    if (!validateObjectId(id)) {
        throw new AppError('Invalid user id', 400);
    }
    const { permission } = req.body;
    const isValidPermission = validatePermission(permission);
    if (!isValidPermission) {
        throw new AppError('Invalid permission', 400);
    }
    const user = await User.findById(id);
    if (!user) {
        throw new AppError("User not found", 404);
    }
    if (user.permissions.includes(permission)) {
        throw new AppError('Permission already assigned', 409);
    }
    user.permissions.push(permission);
    const updatedUser = await user.save();
    res.status(200).json({
        message: 'Permission added sucessfully',
        success: true,
        user: formatUserResponse(updatedUser)
    })
})
const removePermission = asyncHandler(async (req, res) => {
    const { id, permission } = req.params;
    if (!validateObjectId(id)) {
        throw new AppError('Invalid user Id', 400);
    }
    if (!validatePermission(permission)) {
        throw new AppError('Invalid permission', 400);
    }
    const user = await User.findById(id);
    if (!user) {
        throw new AppError("User not found", 404);
    }
    if (!user.permissions.includes(permission)) {
        throw new AppError('Permission not found to remove.', 404);
    }
    user.permissions = user.permissions.filter(userPermission => userPermission !== permission);
    const updatedUser = await user.save();
    res.status(200).json({
        message: 'Permission removed successfully',
        success: true,
        user: formatUserResponse(updatedUser)
    })
})
module.exports = {
    getUsers,
    updateUserRole,
    addPermission,
    removePermission
}