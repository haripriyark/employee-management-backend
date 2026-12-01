const express = require("express");
const router = express.Router();
const { PERMISSIONS } = require("../constants/permissions");

const { authenticate } = require("../middleware/authenticate.js");
const { authorizePermission } = require("../middleware/authorizePermission.js");

const { getUsers,
    updateUserRole,
    addPermission,
    removePermission
} = require('../controllers/userController');

router.get('/', authenticate, authorizePermission(PERMISSIONS.USER_READ), getUsers);
router.patch('/:id/role', authenticate, authorizePermission(PERMISSIONS.USER_UPDATE),
    updateUserRole);
router.post('/:id/permissions', authenticate, authorizePermission(PERMISSIONS.USER_UPDATE), addPermission);
router.delete('/:id/permissions/:permission', authenticate, authorizePermission(PERMISSIONS.USER_UPDATE), removePermission);
module.exports = router;