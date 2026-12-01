const express = require("express");
const router = express.Router();
const { PERMISSIONS } = require("../constants/permissions");

const { authenticate } = require("../middleware/authenticate.js");
const { authorize } = require("../middleware/authorize.js");
const { authorizePermission } = require("../middleware/authorizePermission.js");

const { createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee } = require('../controllers/employeeController');

// authorize(
//     "admin",
//     "hr",
//     "manager",
//     "employee"
// )

// router.get('/', getAllEmployees);
// router.get('/:id', getEmployeeById);
// router.post('/', createEmployee);
// router.put('/:id', updateEmployee);
// router.delete('/:id', deleteEmployee);

router.use(authenticate);
router.get('/', authorizePermission(PERMISSIONS.EMPLOYEE_READ), getAllEmployees)
router.get('/:id', authorizePermission(PERMISSIONS.EMPLOYEE_READ), getEmployeeById);
router.post('/', authorizePermission(PERMISSIONS.EMPLOYEE_CREATE), createEmployee);
router.put('/:id', authorizePermission(PERMISSIONS.EMPLOYEE_UPDATE), updateEmployee);
router.delete('/:id', authorizePermission(PERMISSIONS.EMPLOYEE_DELETE), deleteEmployee);

router.delete(
    "/test-delete",

    authorizePermission(PERMISSIONS.EMPLOYEE_DELETE),
    (req, res) => {
        res.json({
            message: "Delete allowed"
        });
    }
);

router.get('/filter', (req, res) => {
    const { department, experience, location } = req.query;
    res.send({ department, experience, location });
})


module.exports = router;