const { PERMISSIONS } = require('../constants/permissions');

const validatePermission = (permission) => {
    return Object.values(PERMISSIONS).includes(permission);
}
module.exports = { validatePermission }