const { ROLES } = require('../constants/roles');

const validateRole = (role) => {
    return ROLES[role.toUpperCase()] === role.toLowerCase();
}
module.exports = { validateRole };