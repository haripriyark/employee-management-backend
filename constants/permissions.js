const PERMISSIONS = {
    // Employee Management
    EMPLOYEE_CREATE: "employee:create",
    EMPLOYEE_READ: "employee:read",
    EMPLOYEE_UPDATE: "employee:update",
    EMPLOYEE_DELETE: "employee:delete",
    // User Management
    USER_CREATE: "user:create",
    USER_READ: "user:read",
    USER_UPDATE: "user:update",
    USER_DELETE: "user:delete",
    // Reports
    REPORT_VIEW: "report:view",
    REPORT_EXPORT: "report:export",
    // Profile
    PROFILE_VIEW: "profile:view",
    PROFILE_UPDATE: "profile:update"
};

module.exports = { PERMISSIONS };